import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const pages = ['index.html', ...'empath'.split('').map(room => `room-${room}.html`)];
function loader(page) {
  const html = readFileSync(new URL(`../${page}`, import.meta.url), 'utf8');
  return html.slice(html.indexOf('    let translateLoadPromise = null;'), html.indexOf('\n  })();', html.indexOf('    let translateLoadPromise = null;')));
}
function setup() {
  let select = null;
  let script = null;
  let observer;
  let timeout;
  let disconnected = false;
  const context = {
    Promise, Error,
    document: {
      querySelector: selector => selector === '.goog-te-combo' ? select : script,
      getElementById: () => ({}),
      createElement: () => ({ dataset: {}, remove() { script = null; } }),
      head: { appendChild(value) { script = value; } }
    },
    MutationObserver: class {
      constructor(callback) { observer = callback; }
      observe() {}
      disconnect() { disconnected = true; }
    },
    setTimeout(callback) { timeout = callback; return 1; },
    clearTimeout() { timeout = null; }
  };
  context.window = context;
  vm.runInNewContext(loader('index.html'), context);
  return {
    context,
    construct() {
      context.google = { translate: { TranslateElement: function() {} } };
      context.googleTranslateElementInit();
    },
    insert(options) { select = { options }; observer(); },
    expire() { timeout(); },
    fail() { script.onerror(); },
    get script() { return script; },
    get cleaned() { return disconnected && timeout === null; }
  };
}

test('seven pages use the same translation readiness contract', () => {
  for (const page of pages) assert.equal(loader(page), loader('index.html'), page);
});
test('constructor completion and an empty select do not resolve first selection', async () => {
  const h = setup();
  let resolved = false;
  const pending = h.context.ensureGoogleTranslate().then(() => { resolved = true; });
  h.construct();
  await Promise.resolve();
  assert.equal(resolved, false);
  h.insert([]);
  await Promise.resolve();
  assert.equal(resolved, false);
  h.insert(['zh-TW', 'fr']);
  await pending;
  assert.equal(resolved, true);
  assert.equal(h.cleaned, true);
});
test('concurrent language requests share one pending engine load', async () => {
  const h = setup();
  const first = h.context.ensureGoogleTranslate();
  const script = h.script;
  assert.equal(first, h.context.ensureGoogleTranslate());
  assert.equal(script, h.script);
  h.construct(); h.insert(['zh-TW', 'fr']);
  await first;
});
test('script failure cleans up and permits retry', async () => {
  const h = setup();
  const first = h.context.ensureGoogleTranslate();
  const failedScript = h.script;
  h.fail();
  await assert.rejects(first, /failed to become ready/);
  assert.equal(h.cleaned, true);
  const retry = h.context.ensureGoogleTranslate();
  assert.notEqual(h.script, failedScript);
  h.construct(); h.insert(['zh-TW', 'fr']); await retry;
});
test('a stalled widget times out and can finish on a later attempt', async () => {
  const h = setup();
  const first = h.context.ensureGoogleTranslate();
  h.construct(); h.expire();
  await assert.rejects(first, /failed to become ready/);
  assert.equal(h.cleaned, true);
  const retry = h.context.ensureGoogleTranslate();
  h.insert(['zh-TW', 'fr']); await retry;
});

test('room identifiers are excluded from machine translation on all pages', () => {
  for (const page of pages) {
    const html = readFileSync(new URL(`../${page}`, import.meta.url), 'utf8');
    for (const slot of ['nav-letters', 'footer-letters']) {
      assert.match(html, new RegExp(`class="${slot} notranslate" translate="no"`), page);
    }
  }
});
