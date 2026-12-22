import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const css = read('styles.css').replace(/\/\*[\s\S]*?\*\//g, '');

test('shared room stylesheet stays within the agreed visual budget', () => {
  assert((css.match(/!important/g) || []).length <= 200);
  assert.equal((css.match(/(?:-webkit-)?backdrop-filter\s*:/g) || []).length, 0);
  assert.equal((css.match(/box-shadow\s*:/g) || []).length, 0);
  assert((css.match(/(?:linear|radial|conic)-gradient\(/g) || []).length <= 10);
  assert.equal((css.match(/\binfinite\b/g) || []).length, 2);
  assert.match(css, /\.breathe-circle\s*\{[^}]*animation:[^;]*infinite/);
  assert.match(css, /\.silent-breathing-light span\s*\{[^}]*animation:[^;]*infinite/);
  assert.doesNotMatch(css, /(?:Cormorant Garamond|Noto Sans TC|Georgia)/);
});

test('room release assets and cache use the package version', () => {
  const { version } = JSON.parse(read('package.json'));
  assert.equal(JSON.parse(read('package-lock.json')).version, version);
  assert.equal(JSON.parse(read('package-lock.json')).packages[''].version, version);
  assert(read('sw.js').includes(`'empath-cache-v${version}'`));
  for (const page of ['index', 'room-e', 'room-m', 'room-p', 'room-a', 'room-t', 'room-h']) {
    const html = read(`${page}.html`);
    for (const asset of ['styles.css', 'firebase-app.js', 'interactions.js']) {
      assert(html.includes(`${asset}?v=${version}`), `${page}: stale ${asset}`);
    }
    assert.doesNotMatch(html, /fonts\.googleapis[^"\n]*(?:Cormorant|Sans)/);
  }
});

test('E M P T H only retain runtime visibility inline styles', () => {
  for (const room of ['e', 'm', 'p', 't', 'h']) {
    const html = read(`room-${room}.html`);
    const inline = [...html.matchAll(/\bstyle="([^"]*)"/g)].map(m => m[1]);
    assert.deepEqual(inline, ['display:none;', 'display:none;'], room);
    const visibleSource = html.replace(/<!--[\s\S]*?-->/g, '').replace(/[©®™]/g, '');
    assert.equal(/[\p{Extended_Pictographic}✦]/u.test(visibleSource), false, `${room}: decorative symbol remains`);
  }
});
