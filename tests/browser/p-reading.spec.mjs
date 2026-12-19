import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { readingAudit } from './reading-audit.mjs';

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST, OPTIONS' };
// Expose the real model only at the test data boundary; keep rendering and handlers intact.
const modelSource = readFileSync(new URL('../../room-p-model.mjs', import.meta.url), 'utf8')
  .replace('export function createRoomPShardModel(', 'function originalRoomPShardModel(')
  + '\nexport function createRoomPShardModel() { const model = originalRoomPShardModel(); window.__fixturePModel = model; return model; }';

async function prepare(page, react) {
  await page.route('**/room-p-model.mjs', route => route.fulfill({ contentType: 'application/javascript', body: modelSource }));
  await page.route(/firebasejs\/10\.8\.1\/firebase-app-check\.js$/, route => route.fulfill({ contentType: 'application/javascript', body: 'export class ReCaptchaEnterpriseProvider {} export function initializeAppCheck() {}' }));
  await page.route(/cloudfunctions\.net/i, route => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (route.request().url().includes('reactToRoomContent') && react) return react(route);
    return route.fulfill({ headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, totalVisitors: 0 } }) });
  });
  await page.route(/https:\/\/translate\.(?:google\.com|googleapis\.com|googleusercontent\.com)\//i, route => route.abort());
  await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i, route => route.abort());
  await page.addInitScript(() => {
    sessionStorage.setItem('empath_concept_entry_seen', 'true');
    localStorage.setItem('empath_hsp_hint_shown', 'true');
  });
  await page.goto('/room-p.html');
  await page.waitForFunction(() => !!window.__fixturePModel && typeof window.renderPShards === 'function' && !!window.EmpathSafety);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.p-reading-panel .data-state')).toHaveAttribute('data-status', /^(empty|error)$/);
}

for (const width of [375, 1440]) {
  test(`P public reading and original repair controls at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const requests = [];
    await prepare(page, route => {
      const data = route.request().postDataJSON().data;
      requests.push(data);
      const duplicate = data.targetId === 'fixture-literal';
      return route.fulfill(duplicate || requests.length === 1
        ? { status: duplicate ? 409 : 500, headers: cors, contentType: 'application/json', body: JSON.stringify({ error: { status: duplicate ? 'ALREADY_EXISTS' : 'INTERNAL', message: 'Fixture response' } }) }
        : { headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, changed: true } }) });
    });
    const long = '長文測試。\n\n' + '每一道裂紋，都可以慢慢讀。'.repeat(24) + '\n🌧 ✦';
    await page.evaluate(long => {
      const records = [
        { id: 'fixture-long', data: { text: long } },
        { id: 'fixture-literal', data: { text: '<img src=x onerror="window.fixtureXSS=true"> is only text.' } },
        ...Array.from({ length: 12 }, (_, i) => ({ id: `fixture-${i}`, data: { text: i === 11 ? 'https://example.test/' + 'long'.repeat(70) : `第 ${i + 3} 片測試碎片。`, healed: i === 0 } }))
      ];
      window.__fixturePModel.setRecords(records);
      window.pShardRecords = window.__fixturePModel.getRecords();
      window.pShardDataReady = true;
      document.querySelector('.p-reading-panel .data-state').hidden = true;
      document.dispatchEvent(new CustomEvent('empath:p-shards-updated'));
      window.drawKintsugiVessel();
    }, long);
    await expect(page.locator('.shard')).toHaveCount(12);
    const first = page.locator('.shard').first();
    await expect(first.locator('.shard-text')).toHaveText(long);
    await expect(page.locator('.shard-text').nth(1)).toContainText('<img src=x');
    expect(await page.evaluate(() => window.fixtureXSS)).toBeUndefined();
    await expect(first.locator('.shard-expand')).toBeVisible();
    await first.locator('.shard-expand').click();
    await expect(first).toHaveClass(/is-text-expanded/);
    expect(await first.locator('.shard-text').evaluate(el => el.scrollHeight <= el.clientHeight + 1)).toBe(true);
    expect(requests).toHaveLength(0);
    await first.locator('.shard-expand').click();
    await expect(first).not.toHaveClass(/is-text-expanded/);
    for (const el of await page.locator('.p-vessel, .shard').all()) {
      await expect(el).toHaveCSS('box-shadow', 'none');
      await expect(el).toHaveCSS('backdrop-filter', 'none');
      await expect(el).toHaveCSS('clip-path', 'none');
    }
    await expect(page.locator('.shard-glow').first()).toBeHidden();
    await expect(page.locator('.content-safety-actions.reading-surface')).toHaveCount(0);
    await expect(first.locator('.content-safety-actions button').first()).toHaveCSS('font-size', '10px');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.locator('.kintsugi-load-more').click();
    await expect(page.locator('.shard')).toHaveCount(14);
    await expect(page.locator('.kintsugi-load-more')).toBeHidden();
    await expect(page.locator('.kintsugi-page-status')).toHaveText('已看見 14／14 片');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await first.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(first).toBeFocused();
    await expect(first).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page.locator('#toast')).toContainText('暫時無法修補');
    await expect(first).not.toHaveClass(/healed/);
    await expect(first).not.toHaveAttribute('aria-busy');
    await page.keyboard.press('Enter');
    await expect(first).toHaveClass(/healed/);
    await expect(first).not.toHaveAttribute('tabindex');
    await expect(first.locator('.shard-healed-tag')).toHaveText('已修補');
    expect(requests.map(r => r.targetId)).toEqual(['fixture-long', 'fixture-long']);
    expect(requests.every(r => r.kind === 'shard')).toBe(true);
    await first.locator('.shard-text').click();
    expect(requests).toHaveLength(2);
    await page.locator('.shard').nth(1).locator('.shard-text').click();
    await expect(page.locator('#toast')).toContainText('這道裂紋已被你的金光接住');
    await expect(page.locator('.shard').nth(1)).toHaveClass(/healed/);
    const report = first.locator('[data-safety-copy="report"]');
    await report.click();
    await expect(page.locator('#content-report-dialog')).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('[data-report-reason]').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(report).toBeFocused();
    expect(requests).toHaveLength(3);
    for (const lang of ['en', 'ja', 'es', 'fr', 'de', 'zh-cn', 'zh']) {
      await page.evaluate(lang => window.switchLang(lang), lang);
      await expect(first.locator('.shard-text')).toHaveText(long);
      await expect(first.locator('.shard-healed-tag')).not.toContainText('✦');
      await expect(page.locator('.p-canvas-hint')).not.toContainText('✦');
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    await expect(page.locator('#toast')).not.toHaveClass(/show/);
    await expect(page.locator('#toast')).toHaveCSS('opacity', '0');
    await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
    await info.attach(`p-reading-${width}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
    await first.locator('[data-safety-copy="hide"]').click();
    await expect(page.locator('#p-board')).not.toContainText('長文測試');
    expect(await page.evaluate(() => window.EmpathSafety.isHidden('shards', 'fixture-long'))).toBe(true);
    await page.evaluate(() => window.toggleHSP());
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('#empath-safe-mode')).toBeHidden();
    // Renderer still uses its original 380 CSS-pixel height after layout changes.
    expect(await page.locator('#p-canvas').evaluate(el => el.height / Math.min(2, devicePixelRatio))).toBe(380);
  });

  test(`P loading, empty and error reading layout at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await prepare(page);
    for (const status of ['loading', 'empty', 'error']) {
      // Layout fixtures only; these do not establish production Firestore retry behavior.
      await page.evaluate(status => {
        const el = document.querySelector('.p-reading-panel .data-state');
        el.hidden = false; el.dataset.status = status;
        const text = document.createElement('span'); text.textContent = 'Reading state fixture: ' + status;
        el.replaceChildren(text);
        if (status === 'error') {
          const help = document.createElement('span'); help.className = 'embedded-browser-help'; help.textContent = 'Browser help fixture.';
          const retry = document.createElement('button'); retry.className = 'data-state-retry'; retry.textContent = 'CALL ONCE MORE';
          el.append(help, retry);
        }
      }, status);
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
      expect(await page.locator('.p-reading-panel .data-state').evaluate(el => getComputedStyle(el, '::before').content)).toBe('none');
    }
  });
}
