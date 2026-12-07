import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { readingAudit } from './reading-audit.mjs';

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST, OPTIONS' };
// Keep the original model implementation and expose its instance only in this test route.
// This replaces the data boundary; production rendering and click handlers are unchanged.
const modelSource = readFileSync(new URL('../../room-t-feed.mjs', import.meta.url), 'utf8')
  .replace('export function createRoomTFeedModel(', 'function originalRoomTFeedModel(')
  + '\nexport function createRoomTFeedModel(options) { const model = originalRoomTFeedModel(options); window.__fixtureTModel = model; return model; }';

async function prepare(page, react = route => route.fulfill({ headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true } }) })) {
  await page.route('**/room-t-feed.mjs', route => route.fulfill({ contentType: 'application/javascript', body: modelSource }));
  await page.route(/firebasejs\/10\.8\.1\/firebase-app-check\.js$/, route => route.fulfill({ contentType: 'application/javascript', body: 'export class ReCaptchaEnterpriseProvider {} export function initializeAppCheck() {}' }));
  await page.route(/cloudfunctions\.net/i, route => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (route.request().url().includes('reactToRoomContent')) return react(route);
    return route.fulfill({ headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, totalVisitors: 0 } }) });
  });
  await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i, route => route.abort());
  // This suite checks authored translations and literal visitor text. External
  // translation can rewrite both; its loader ordering is tested separately.
  await page.route(/https:\/\/translate\.(?:google\.com|googleapis\.com|googleusercontent\.com)\//i, route => route.abort());
  await page.addInitScript(() => {
    sessionStorage.setItem('empath_concept_entry_seen', 'true');
    localStorage.setItem('empath_hsp_hint_shown', 'true');
  });
  await page.goto('/room-t.html');
  await page.waitForFunction(() => !!window.__fixtureTModel && typeof window.renderTWarmthFeed === 'function' && !!window.EmpathSafety);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.t-reading-panel .data-state')).toHaveAttribute('data-status', /^(empty|error)$/);
}

for (const width of [375, 1440]) {
  test(`T reading, pagination and real resonance handlers at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const requests = [];
    await prepare(page, route => {
      const data = route.request().postDataJSON().data;
      requests.push(data);
      const duplicate = data.targetId === 'fixture-literal';
      const failure = requests.length === 1;
      return route.fulfill(duplicate || failure
        ? { status: duplicate ? 409 : 500, headers: cors, contentType: 'application/json', body: JSON.stringify({ error: { status: duplicate ? 'ALREADY_EXISTS' : 'INTERNAL', message: 'Fixture response' } }) }
        : { headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true } }) });
    });
    const long = '長文測試。\n\n' + '每一段話，都可以慢慢讀。'.repeat(24) + '\n🌧 ✦';
    await page.evaluate(long => {
      window.__fixtureTModel.setRecords([
        { id: 'fixture-long', data: { text: long } },
        { id: 'fixture-literal', data: { text: '<img src=x onerror="window.fixtureXSS=true"> is only text.' } },
        ...Array.from({ length: 6 }, (_, i) => ({ id: `fixture-${i}`, data: { text: i === 5 ? 'https://example.test/' + 'long'.repeat(70) : `第 ${i + 3} 則測試訊息。` } }))
      ]);
      window.renderTWarmthFeed();
      document.querySelector('.t-reading-panel .data-state').hidden = true;
    }, long);
    await expect(page.locator('.warmth-message')).toHaveCount(6);
    await expect(page.locator('.warmth-message').first()).toHaveText(long);
    await expect(page.locator('.warmth-message').nth(1)).toContainText('<img src=x');
    expect(await page.evaluate(() => window.fixtureXSS)).toBeUndefined();
    await expect(page.locator('.echo-btn .heart')).toHaveText(Array(6).fill('脈'));
    await expect(page.locator('.echo-btn .heart').first()).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('#t-feed')).toHaveCSS('overflow-y', 'visible');
    await expect(page.locator('#t-feed')).toHaveCSS('max-height', 'none');
    await expect(page.locator('.warmth-pulse').first()).toBeHidden();
    await expect(page.locator('.content-safety-actions.reading-surface')).toHaveCount(0);
    await expect(page.locator('.warmth-item .content-safety-actions button').first()).toHaveCSS('font-size', '10px');
    for (const el of await page.locator('.t-reading-panel, .warmth-item').all()) {
      await expect(el).toHaveCSS('box-shadow', 'none');
      await expect(el).toHaveCSS('backdrop-filter', 'none');
    }
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.locator('.t-load-more').click();
    await expect(page.locator('.warmth-message')).toHaveCount(8);
    await expect(page.locator('.t-page-status')).toHaveText('已看見 8／8 則');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.locator('.t-load-more').click();
    await expect(page.locator('.warmth-message')).toHaveCount(6);
    const first = page.locator('#btn-fixture-long');
    await first.focus();
    // Exercise keyboard focus after the preceding mouse pagination clicks.
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(first).toBeFocused();
    await expect(first).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page.locator('#toast')).toContainText('共鳴沒有送出');
    await expect(first).not.toHaveClass(/pulsed/);
    expect(await page.evaluate(() => localStorage.getItem('echoed_fixture-long'))).toBeNull();
    await first.click();
    await expect(page.locator('#toast')).toContainText('Echo Pulse Sent');
    await expect(first).toHaveClass(/pulsed/);
    expect(requests.map(r => r.targetId)).toEqual(['fixture-long', 'fixture-long']);
    expect(requests.every(r => r.kind === 'warmth')).toBe(true);
    await first.click();
    expect(requests).toHaveLength(2);
    const duplicate = page.locator('#btn-fixture-literal');
    await duplicate.click();
    await expect(page.locator('#toast')).toContainText('這份共鳴已經送達');
    await expect(duplicate).toHaveClass(/pulsed/);
    await duplicate.click();
    expect(requests).toHaveLength(3);
    const report = page.locator('.warmth-item').first().locator('[data-safety-copy="report"]');
    await report.click();
    await expect(page.locator('#content-report-dialog')).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('[data-report-reason]').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(report).toBeFocused();
    // Capture once the transient original interaction feedback has finished.
    await expect(page.locator('.echo-ripple')).toHaveCount(0);
    await expect(page.locator('#toast')).not.toHaveClass(/show/);
    await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
    await info.attach(`t-reading-${width}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
    for (const lang of ['en', 'ja', 'es', 'fr', 'de', 'zh-cn', 'zh']) {
      await page.evaluate(lang => window.switchLang(lang), lang);
      await expect(page.locator('.warmth-message').first()).toHaveText(long);
      await expect(first).toHaveClass(/pulsed/);
      await expect(first.locator('.heart')).toHaveText('脈');
      await expect(first.locator('.heart')).toHaveAttribute('translate', 'no');
      await expect(first.locator('.heart')).toHaveClass(/notranslate/);
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    await page.locator('.warmth-item').first().locator('[data-safety-copy="hide"]').click();
    await expect(page.locator('#t-feed')).not.toContainText('長文測試');
    expect(await page.evaluate(() => window.EmpathSafety.isHidden('warmth', 'fixture-long'))).toBe(true);
    await expect(page.locator('.t-page-status')).toHaveText('已看見 6／7 則');
    await page.evaluate(() => window.toggleHSP());
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('#empath-safe-mode')).toBeHidden();
  });

  test(`T loading, empty and error reading surfaces at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await prepare(page);
    await expect(page.locator('.warmth-item')).toHaveCount(0);
    await expect(page.locator('#t-pagination')).toBeHidden();
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    // DOM fixtures verify layout only; these do not test Firestore retry behavior.
    for (const status of ['loading', 'empty', 'error']) {
      await page.evaluate(status => {
        const state = document.querySelector('.t-reading-panel .data-state');
        state.hidden = false; state.dataset.status = status;
        const text = document.createElement('span'); text.textContent = 'Reading state fixture: ' + status;
        state.replaceChildren(text);
        if (status === 'error') {
          const help = document.createElement('span'); help.className = 'embedded-browser-help'; help.textContent = 'Browser help fixture.';
          const retry = document.createElement('button'); retry.type = 'button'; retry.className = 'data-state-retry'; retry.textContent = 'CALL ONCE MORE';
          state.append(help, retry);
        }
      }, status);
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
      expect(await page.locator('.t-reading-panel .data-state').evaluate(el => getComputedStyle(el, '::before').content)).toBe('none');
    }
  });
}
