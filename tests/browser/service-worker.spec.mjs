import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../../', import.meta.url));
const source = await readFile(new URL('../../sw.js', import.meta.url), 'utf8');
const { version } = JSON.parse(await readFile(new URL('../../package.json', import.meta.url), 'utf8'));
const current = `empath-cache-v${version}`;
const baselineCommit = 'a45780fbf81d2424875dabd36cbb1afb888a74fa';
function baselineFile(path) {
  return execFileSync('git', ['show', `${baselineCommit}:${path}`], { cwd: root, maxBuffer: 8 * 1024 * 1024 });
}
// A deliberately minimal previous worker, not a reconstruction of a production release.
const previous = `self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));`;

test.use({ serviceWorkers: 'allow' });

async function fixture(workerSource = source) {
  const state = { workerSource, failAsset: false, baseline: false };
  const server = createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    res.setHeader('Cache-Control', 'no-store');
    // Read the real public shell without executing app code or contacting production services.
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'none'; worker-src 'self'; style-src 'self' 'unsafe-inline'");
    if (path === '/EMPATH-305/sw.js') {
      res.setHeader('Content-Type', 'text/javascript');
      res.end(state.workerSource);
      return;
    }
    if (path === '/EMPATH-305/test-harness.html') {
      res.setHeader('Content-Type', 'text/html');
      res.end('<!doctype html><title>Worker acceptance</title><textarea aria-label="draft"></textarea>');
      return;
    }
    if (!path.startsWith('/EMPATH-305/') || (state.failAsset && path.endsWith('/styles.css'))) {
      res.writeHead(503).end('Unavailable');
      return;
    }
    const relative = path.slice('/EMPATH-305/'.length) || 'index.html';
    const filename = resolve(root, relative);
    if (!filename.startsWith(root.endsWith(sep) ? root : root + sep)) {
      res.writeHead(404).end();
      return;
    }
    const mime = filename.endsWith('.html') ? 'text/html' : filename.endsWith('.css') ? 'text/css'
      : /\.(m?js)$/.test(filename) ? 'text/javascript' : filename.endsWith('.json') ? 'application/json' : 'image/png';
    try {
      const body = state.baseline ? baselineFile(relative) : await readFile(filename);
      // Keep an old HTTP-cache entry so the release install must bypass it.
      if (relative === 'styles.css') res.setHeader('Cache-Control', 'public, max-age=3600');
      res.setHeader('Content-Type', mime);
      res.end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { state, url: `http://127.0.0.1:${server.address().port}/EMPATH-305/`,
    close: () => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }) };
}

async function register(page) {
  await page.evaluate(async () => {
    await navigator.serviceWorker.register('./sw.js');
    await navigator.serviceWorker.ready;
  });
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
}

async function updateWorker(page) {
  return page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration();
    const installed = new Promise(resolve => {
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'activated' || worker.state === 'redundant') resolve(worker.state);
        });
      }, { once: true });
    });
    await registration.update();
    return installed;
  });
}

test('real worker preserves unrelated caches and serves the scoped shell offline', async ({ page, context }, info) => {
  test.skip(!info.project.metadata.exactWidthAudit, 'One real worker run per browser engine.');
  const app = await fixture();
  try {
    await page.goto(app.url + 'test-harness.html');
    await page.evaluate(async () => {
      const other = await caches.open('other-app-v1');
      await other.put('./styles.css', new Response('OTHER APP'));
      const old = await caches.open('empath-cache-v0-test');
      await old.put('./styles.css', new Response('STALE'));
    });
    await register(page);
    expect(await page.evaluate(() => caches.keys())).toEqual(expect.arrayContaining([current, 'other-app-v1']));
    expect(await page.evaluate(() => caches.keys())).not.toContain('empath-cache-v0-test');
    await context.setOffline(true);
    const css = await page.evaluate(async v => {
      const response = await fetch(`./styles.css?v=${v}`);
      return { ok: response.ok, text: await response.text() };
    }, version);
    expect(css.ok).toBe(true);
    expect(css.text).toBe(await readFile(new URL('../../styles.css', import.meta.url), 'utf8'));
    const response = await page.goto(app.url + 'room-e.html?offline-check=1', { waitUntil: 'domcontentloaded' });
    expect(response.fromServiceWorker()).toBe(true);
    expect(response.ok()).toBe(true);
    await expect(page.locator('#e-input')).toBeVisible();
    expect(await page.evaluate(async () => (await (await caches.open('other-app-v1')).match('./styles.css')).text())).toBe('OTHER APP');
  } finally {
    await context.setOffline(false);
    await app.close();
  }
});

for (const failInstall of [false, true]) {
  test(`real worker ${failInstall ? 'failed install keeps the active worker' : 'update keeps the open draft without reloading'}`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'One real worker run per browser engine.');
    const app = await fixture(previous);
    try {
      await page.goto(app.url + 'test-harness.html');
      await register(page);
      await page.getByRole('textbox').fill('更新時仍保留這段草稿');
      await page.evaluate(() => { window.originalController = navigator.serviceWorker.controller; });
      app.state.workerSource = source;
      app.state.failAsset = failInstall;
      const state = await updateWorker(page);
      expect(state).toBe(failInstall ? 'redundant' : 'activated');
      await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller === window.originalController)).toBe(failInstall);
      await expect(page.getByRole('textbox')).toHaveValue('更新時仍保留這段草稿');
      if (!failInstall) expect(await page.evaluate(() => caches.keys())).toContain(current);
    } finally {
      await app.close();
    }
  });
}

test('24.16.0 shell survives a failed upgrade and retries into the current offline release', async ({ page, context }, info) => {
  test.skip(!info.project.metadata.exactWidthAudit, 'One release upgrade run per browser engine.');
  expect(JSON.parse(baselineFile('package.json').toString()).version).toBe('24.16.0');
  const oldCSS = baselineFile('styles.css').toString();
  const newCSS = await readFile(new URL('../../styles.css', import.meta.url), 'utf8');
  expect(newCSS).not.toBe(oldCSS);
  const app = await fixture(baselineFile('sw.js').toString());
  app.state.baseline = true;
  try {
    await page.goto(app.url + 'test-harness.html');
    await register(page);
    await page.goto(app.url + 'room-e.html', { waitUntil: 'domcontentloaded' });
    await page.locator('#e-input').fill('從舊版升級仍保留這段草稿');
    await page.evaluate(async () => {
      window.originalController = navigator.serviceWorker.controller;
      const other = await caches.open('other-app-after-old-install');
      await other.put('./other.txt', new Response('PRESERVE'));
    });
    expect(await page.evaluate(() => caches.keys())).toContain('empath-cache-v24.16.0');
    expect(await page.evaluate(async () => (await fetch('./styles.css')).text())).toBe(oldCSS);

    app.state.baseline = false;
    app.state.workerSource = source;
    app.state.failAsset = true;
    expect(await updateWorker(page)).toBe('redundant');
    expect(await page.evaluate(() => navigator.serviceWorker.controller === window.originalController)).toBe(true);
    await expect(page.locator('#e-input')).toHaveValue('從舊版升級仍保留這段草稿');
    await context.setOffline(true);
    expect(await page.evaluate(async () => (await fetch('./styles.css?v=24.16.0')).text())).toBe(oldCSS);
    await context.setOffline(false);

    app.state.failAsset = false;
    expect(await updateWorker(page)).toBe('activated');
    await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller === window.originalController)).toBe(false);
    await expect(page.locator('#e-input')).toHaveValue('從舊版升級仍保留這段草稿');
    expect(await page.evaluate(() => caches.keys())).not.toContain('empath-cache-v24.16.0');
    expect(await page.evaluate(() => caches.keys())).toContain(current);
    expect(await page.evaluate(async () => (await (await caches.open('other-app-after-old-install')).match('./other.txt')).text())).toBe('PRESERVE');

    await context.setOffline(true);
    expect(await page.evaluate(async v => (await fetch(`./styles.css?v=${v}`)).text(), version)).toBe(newCSS);
    for (const path of ['index.html', 'room-e.html', 'room-m.html', 'room-p.html', 'room-a.html', 'room-t.html', 'room-h.html']) {
      const response = await page.goto(app.url + path + '?upgrade-check=1', { waitUntil: 'domcontentloaded' });
      expect(response.fromServiceWorker()).toBe(true);
      expect(response.ok()).toBe(true);
      expect(await response.text()).toBe(await readFile(resolve(root, path), 'utf8'));
    }
  } finally {
    await context.setOffline(false);
    await app.close();
  }
});
