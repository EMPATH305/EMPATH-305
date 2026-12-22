import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { readingAudit } from './reading-audit.mjs';
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST, OPTIONS' };
const original = readFileSync(new URL('../../firebase-app.js', import.meta.url), 'utf8');
const needle = "(snapshot) => {\n        const feed = document.getElementById('a-feed');";
if (!original.includes(needle)) throw new Error('A snapshot boundary changed; inspect the renderer before updating this fixture.');
// Expose the existing snapshot callback, without duplicating or replacing its rendering logic.
const fixtureSource = original.replace(needle, "window.__fixtureRenderA = (snapshot) => {\n        const feed = document.getElementById('a-feed');")
  .replace('function handleDataError(room,error) {', 'window.__fixtureDataError = handleDataError;\nwindow.__fixtureDisconnect = unsubscribeAll;\nfunction handleDataError(room,error) {');
async function prepare(page, submit, runningClock = false) {
  await page.route(/\/firebase-app\.js\?/, route => route.fulfill({ contentType: 'application/javascript', body: fixtureSource }));
  await page.route(/firebasejs\/10\.8\.1\/firebase-app-check\.js$/, route => route.fulfill({ contentType: 'application/javascript', body: 'export class ReCaptchaEnterpriseProvider {} export function initializeAppCheck() {}' }));
  await page.route(/cloudfunctions\.net/i, route => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (route.request().url().includes('submitRoomContent') && submit) return submit(route);
    return route.fulfill({ headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, totalVisitors: 0 } }) });
  });
  await page.route(/https:\/\/translate\.(?:google\.com|googleapis\.com|googleusercontent\.com)\//i, route => route.abort());
  await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i, route => route.abort());
  await page.addInitScript(() => {
    sessionStorage.setItem('empath_concept_entry_seen', 'true');
    localStorage.setItem('empath_hsp_hint_shown', 'true');
    window.__sensorRequests = { gravity: 0, mic: 0 };
    Object.defineProperty(window, 'DeviceOrientationEvent', { configurable: true, value: class { static async requestPermission() { window.__sensorRequests.gravity++; return window.__gravityPermission || 'denied'; } } });
    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: {
        async getUserMedia() {
          window.__sensorRequests.mic++;
          throw new DOMException('Fixture denied', 'NotAllowedError');
        }
      }
    });
  });
  if (runningClock) await page.clock.install({ time: new Date('2026-12-06T04:00:00Z') });
  else await page.clock.setFixedTime(new Date('2026-12-06T04:00:00Z'));
  await page.goto('/room-a.html');
  await page.waitForFunction(() => !!window.__fixtureRenderA && typeof window.submitA === 'function' && !!window.EmpathSafety);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#a-feed-wrapper > .data-state')).toHaveAttribute('data-status', /^(empty|error)$/);
}
async function render(page) {
  await page.evaluate(() => {
    const now = Date.now();
    window.__fixtureRenderA({ forEach: cb => [
      { id: 'fixture-long', text: '長文測試。\n\n' + '今天的重量，可以慢慢放下。'.repeat(26) + '\n🌧 ✦', life: 3600000 },
      { id: 'fixture-literal', text: '<img src=x onerror="window.fixtureXSS=true"> https://example.test/' + 'long'.repeat(60), life: 86400000 },
      { id: 'fixture-expired', text: 'Expired fixture must not render', life: -1 }
    ].forEach(item => cb({ id: item.id, data: () => ({ text: item.text, absoluteTime: now, lifespan: item.life, expireAt: { toMillis: () => now + item.life } }) })) });
  });
}
for (const width of [375, 1440]) {
  test(`A composition, witness and sensor permissions at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const submissions = [];
    await prepare(page, route => {
      submissions.push(route.request().postDataJSON().data);
      return route.fulfill(submissions.length === 1
        ? { status: 500, headers: cors, contentType: 'application/json', body: JSON.stringify({ error: { status: 'INTERNAL', message: 'Fixture unavailable' } }) }
        : { headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, id: 'fixture-a', roomStats: { totalReleased: 43, sameKind: 8 } } }) });
    });
    const input = page.locator('#a-input'), submit = page.locator('#a-submit-btn');
    const draft = '願你今天能慢慢呼吸。';
    await expect(page.locator('#a-release-witness')).toBeHidden();
    await expect(page.locator('.a-writing-surface .presence-spark')).toHaveCount(1);
    await expect(page.locator('.a-writing-surface [style]')).toHaveCount(0);
    await expect(page.locator('#sand-canvas')).toBeVisible();
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await input.fill('a'.repeat(510));
    await expect(input).toHaveValue('a'.repeat(500));
    await expect(page.locator('#a-char')).toHaveText('500 / 500');
    await input.fill(draft); await input.focus();
    await expect(input).toHaveCSS('outline-style', 'solid');
    for (const value of ['1', '60', '1440']) { await page.locator('#a-timer-select').selectOption(value); await expect(page.locator('#a-timer-select')).toHaveValue(value); }
    const category = page.locator('[name="a-weight-kind"][value="relationship"]');
    await category.focus(); await page.keyboard.press('Space'); await expect(category).toBeChecked();
    for (const lang of ['en', 'ja', 'es', 'fr', 'de', 'zh-cn', 'zh']) {
      await page.evaluate(lang => window.switchLang(lang), lang);
      await expect(input).toHaveValue(draft); await expect(category).toBeChecked();
      await expect(submit).toHaveText(await submit.getAttribute('data-' + lang));
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    await page.locator('#a-timer-select').selectOption('60');
    await submit.click(); await expect.poll(() => submissions.length).toBe(1);
    await expect(page.locator('#toast')).toContainText('暫時無法送出');
    await expect(input).toHaveValue(draft); await expect(category).toBeChecked();
    await expect(page.locator('#a-timer-select')).toHaveValue('60');
    await expect(page.locator('#a-release-witness')).toBeHidden();
    await page.clock.setFixedTime(new Date('2026-12-06T04:01:00Z'));
    await submit.click(); await expect(input).toHaveValue('');
    await expect(page.locator('[name="a-weight-kind"][value="unnamed"]')).toBeChecked();
    expect(submissions).toHaveLength(2);
    expect(submissions[0]).toMatchObject({ room: 'a', text: draft, lifespan: 3600000, weightKind: 'relationship' });
    expect(submissions[1].requestId).toBe(submissions[0].requestId);
    await expect(page.locator('#a-release-witness-copy')).toContainText('42');
    await expect(page.locator('#a-release-witness-copy')).toContainText('7');
    await expect(page.locator('#a-release-witness-copy')).not.toContainText(draft);
    await expect(submit).toHaveText('交給時間帶走');
    // Resume the page through the real post-submission dialog before testing its controls.
    await expect(page.locator('#tonight-echo')).toHaveAttribute('aria-hidden', 'false');
    await page.locator('#tonight-echo-close').click();
    await expect(page.locator('#tonight-echo')).toHaveAttribute('aria-hidden', 'true');
    for (const lang of ['en', 'ja', 'es', 'fr', 'de', 'zh-cn', 'zh']) {
      await page.evaluate(lang => window.switchLang(lang), lang);
      await expect(page.locator('#a-release-witness-copy')).toContainText('42');
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    const geometry = await page.evaluate(() => {
      const rect = s => { const r = document.querySelector(s).getBoundingClientRect(); return { x:r.x,y:r.y,right:r.right,bottom:r.bottom }; };
      return { intro:rect('.a-introduction'),write:rect('.a-writing-surface'),feed:rect('#a-feed-wrapper'), count:rect('#a-collective-count'),witness:rect('#a-release-witness') };
    });
    expect(geometry.feed.y).toBeGreaterThan(geometry.write.bottom);
    expect(geometry.witness.y).toBeGreaterThan(geometry.count.bottom);
    if (width === 375) expect(geometry.write.y).toBeGreaterThan(geometry.intro.bottom);
    else expect(geometry.write.x).toBeGreaterThan(geometry.intro.right);
    expect(await page.evaluate(() => window.__sensorRequests)).toEqual({ gravity: 0, mic: 0 });
    await page.locator('#blow-btn').click(); await expect(page.locator('#toast')).toContainText('無法取得麥克風權限');
    await expect(page.locator('#blow-btn')).toBeVisible();
    await page.locator('#gravity-btn').click(); await expect(page.locator('#gravity-btn')).toBeVisible();
    await page.evaluate(() => { window.__gravityPermission = 'granted'; });
    await page.locator('#gravity-btn').click(); await expect(page.locator('#gravity-btn')).toBeHidden();
    expect(await page.evaluate(() => window.__sensorRequests)).toEqual({ gravity: 2, mic: 1 });
    await page.evaluate(() => window.toggleHSP()); expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.emulateMedia({ reducedMotion: 'reduce' }); expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.locator('[onclick="window.hideAFeed()"]').click();
    await expect(page.locator('#a-warning-mask')).toContainText('已隱藏他人留言');
    await expect(page.locator('#a-feed')).toBeHidden();
    await expect(page.locator('#empath-safe-mode')).toBeHidden();
  });
  test(`A original sand renderer, consent and safety at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await prepare(page); await render(page);
    await expect(page.locator('#a-warning-mask')).toBeVisible();
    await expect(page.locator('#a-feed')).toBeHidden();
    await expect(page.locator('.sand-msg')).toHaveCount(2);
    await page.locator('[onclick="window.acceptARead()"]').click();
    await expect(page.locator('#a-warning-mask')).toBeHidden();
    await expect(page.locator('#a-feed')).toHaveCSS('filter', 'blur(0px)');
    expect(await page.evaluate(() => sessionStorage.getItem('empath_a_accepted'))).toBe('true');
    const first = page.locator('.sand-msg').first();
    await expect(first.locator('.sand-msg-text')).toContainText('🌧 ✦');
    await expect(page.locator('.sand-msg-text').nth(1)).toContainText('<img src=x');
    expect(await page.evaluate(() => window.fixtureXSS)).toBeUndefined();
    expect(await first.locator('.sand-msg-text').evaluate(el => el.scrollHeight <= el.clientHeight+1)).toBe(true);
    await expect(first).toHaveCSS('box-shadow', 'none'); await expect(first).toHaveCSS('backdrop-filter', 'none');
    await expect(first.locator('.sand-timer-fill')).toHaveCSS('background-image', 'none');
    await expect(first.locator('.sand-timer-bar')).toBeHidden();
    await expect(first.locator('.sand-time-left')).toBeVisible();
    expect(await page.locator('#room-a').evaluate(el => getComputedStyle(el, '::before').animationName)).toBe('none');
    await expect(page.locator('.content-safety-actions.reading-surface')).toHaveCount(0);
    const report = first.locator('[data-safety-copy="report"]');
    await report.click(); await expect(page.locator('[data-report-reason]').first()).toBeFocused();
    await page.keyboard.press('Escape'); await expect(report).toBeFocused();
    for (const lang of ['en', 'ja', 'es', 'fr', 'de', 'zh-cn', 'zh']) {
      await page.evaluate(lang => window.switchLang(lang), lang);
      await expect(first.locator('.sand-msg-text')).toContainText('🌧 ✦');
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    await page.evaluate(() => window.toggleHSP()); expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.emulateMedia({ reducedMotion: 'reduce' }); expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.evaluate(() => window.toggleHSP()); await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(page.locator('#toast')).not.toHaveClass(/show/); await expect(page.locator('#toast')).toHaveCSS('opacity','0');
    await page.evaluate(() => { document.activeElement?.blur(); scrollTo({top:0,behavior:'instant'}); });
    await info.attach(`a-room-${width}.png`, { body: await page.screenshot({ fullPage:true }), contentType:'image/png' });
    await first.locator('[data-safety-copy="hide"]').click();
    expect(await page.evaluate(() => window.EmpathSafety.isHidden('sand','fixture-long'))).toBe(true);
    await render(page); await expect(page.locator('.sand-msg')).toHaveCount(1);
    // Snapshot filtering remains in addition to the independently tested local clock.
    await page.clock.setFixedTime(new Date('2026-12-07T05:00:00Z'));
    await page.evaluate(() => window.__fixtureRenderA({ forEach: cb => cb({ id:'expired-later',data:()=>({text:'Gone',expireAt:{toMillis:()=>Date.now()-1}}) }) }));
    await expect(page.locator('.sand-msg')).toHaveCount(0);
    await expect(page.locator('#a-feed-wrapper > .data-state')).toHaveAttribute('data-status', 'empty');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('#empath-safe-mode')).toBeHidden();
  });
}

test('A expires locally, preserves consent and refreshes after page suspension', async ({ page }) => {
  await prepare(page, undefined, true);
  await page.evaluate(() => {
    const expires = Date.now() + 61000;
    window.__fixtureRenderA({ forEach: cb => cb({ id:'local-expiry', data:()=>({ text:'Only this local clock removes me', lifespan:61000, expireAt:{toMillis:()=>expires} }) }) });
  });
  await expect(page.locator('.sand-msg')).toHaveCount(1);
  await expect(page.locator('#a-feed')).toBeHidden();
  await page.evaluate(() => window.switchLang('en', {silent:true}));
  await expect(page.locator('.sand-time-left')).toHaveText('1m left');
  await page.clock.runFor(2000);
  await expect(page.locator('.sand-time-left')).toHaveText('0m left');
  const width = await page.locator('.sand-timer-fill').evaluate(el => parseFloat(el.style.width));
  expect(width).toBeLessThan(100); expect(width).toBeGreaterThan(90);
  await page.clock.fastForward(60000);
  await expect(page.locator('.sand-msg')).toHaveCount(0);
  await expect(page.locator('#a-feed-wrapper > .data-state')).toHaveAttribute('data-status','empty');
  await expect(page.locator('#a-warning-mask')).toBeVisible();
  await expect(page.locator('#a-feed')).toBeHidden();
  await page.evaluate(() => {
    window.__emptyMutations = 0;
    new MutationObserver(records => window.__emptyMutations += records.length).observe(document.querySelector('#a-feed-wrapper > .data-state'), {childList:true,subtree:true});
  });
  await page.clock.runFor(5000);
  expect(await page.evaluate(() => window.__emptyMutations)).toBe(0);
  await render(page);
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide')));
  await page.clock.fastForward(86401000);
  await expect(page.locator('.sand-msg')).toHaveCount(2);
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted:true })));
  await expect(page.locator('.sand-msg')).toHaveCount(0);
  // The SDK may emit an empty cache snapshot on resume; that is also a valid result.
  await expect(page.locator('#a-feed-wrapper > .data-state')).toHaveAttribute('data-status', /^(empty|loading|error)$/);
  // Isolate the clock from later SDK snapshots, then exercise the real error renderer.
  await page.evaluate(() => window.__fixtureDisconnect());
  await render(page);
  await page.evaluate(() => window.__fixtureDataError('a', new Error('Fixture offline')));
  await expect(page.locator('#a-feed-wrapper .data-state-retry')).toBeVisible();
  await page.clock.fastForward(86401000);
  await expect(page.locator('.sand-msg')).toHaveCount(0);
  await expect(page.locator('#a-feed-wrapper > .data-state')).toHaveAttribute('data-status','error');
  await expect(page.locator('#a-feed-wrapper .data-state-retry')).toBeVisible();
});

test('late translation loads apply only the latest language, including a return to Chinese', async ({ page }) => {
  await prepare(page);
  await page.evaluate(() => {
    window.__loads = []; window.__translated = [];
    window.ensureGoogleTranslate = () => new Promise(resolve => window.__loads.push(resolve));
    window.switchLang('en', {silent:true}); window.switchLang('ja', {silent:true}); window.switchLang('fr', {silent:true});
    const select = document.createElement('select'); select.className='goog-te-combo';
    for (const lang of ['en','ja','fr','de','zh-TW']) select.add(new Option(lang,lang));
    select.addEventListener('change', () => window.__translated.push(select.value)); document.body.append(select);
    window.__loads[2](); window.__loads[0](); window.__loads[1]();
  });
  await expect.poll(() => page.evaluate(() => window.__translated)).toEqual(['fr']);
  await expect(page.locator('#a-submit-btn')).toHaveText('Le confier au temps');
  await page.evaluate(() => {
    document.querySelector('.goog-te-combo').remove();
    window.switchLang('de', {silent:true}); window.switchLang('zh', {silent:true});
    const select = document.createElement('select'); select.className='goog-te-combo';
    select.add(new Option('de','de')); select.add(new Option('zh-TW','zh-TW'));
    select.addEventListener('change', () => window.__translated.push(select.value)); document.body.append(select);
    window.__loads[3]();
  });
  // Drain the delayed engine completion before checking that it did not dispatch German.
  await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 50)));
  expect(await page.evaluate(() => window.__translated)).toEqual(['fr']);
  await expect(page.locator('#a-submit-btn')).toHaveText('交給時間帶走');
  await expect(page.locator('html')).toHaveAttribute('lang','zh-Hant');
});

test('submission feedback restores the current language after its delay', async ({ page }) => {
  await prepare(page, route => route.fulfill({ headers:cors, contentType:'application/json', body:JSON.stringify({data:{accepted:true,id:'fixture-language',roomStats:{totalReleased:1,sameKind:1}}}) }));
  await page.locator('#a-input').fill('測試成功提示期間切換語言');
  await page.locator('#a-submit-btn').click();
  await expect(page.locator('#a-submit-btn')).toHaveCSS('pointer-events','none');
  await page.evaluate(() => { document.querySelector('#a-submit-btn').innerHTML = '<font style="vertical-align: inherit;">Old feedback</font>'; });
  await expect(page.locator('#a-submit-btn')).toContainText('已接住');
  await page.evaluate(() => window.switchLang('fr', {silent:true}));
  await expect(page.locator('#a-submit-btn')).toHaveCSS('pointer-events','auto');
  await expect(page.locator('#a-submit-btn')).toHaveText('Le confier au temps');
});


test('late translation writes preserve native controls, sand originals and draft focus', async ({ page }) => {
  await prepare(page); await render(page);
  const input = page.locator('#a-input');
  await input.fill('尚未送出的原文 🌧'); await input.focus();
  const originals = await page.locator('.sand-msg-text').allTextContents();
  await page.evaluate(() => {
    window.switchLang('pl', {silent:true});
    window.switchLang('fr', {silent:true});
    const stale = '<font style="vertical-align: inherit;"><font style="vertical-align: inherit;">Old translation</font></font>';
    document.querySelector('#a-submit-btn').innerHTML = stale;
    document.querySelectorAll('.sand-msg-text').forEach(el => { el.innerHTML = stale; });
    document.querySelector('#a-input').placeholder = 'Old placeholder';
  });
  await expect(page.locator('#a-submit-btn')).toHaveText('Le confier au temps');
  await expect(page.locator('#a-submit-btn')).toHaveAttribute('translate', 'no');
  await expect.poll(() => page.locator('.sand-msg-text').allTextContents()).toEqual(originals);
  await expect(page.locator('.sand-msg-text font')).toHaveCount(0);
  await expect(input).toHaveAttribute('placeholder', await input.getAttribute('data-fr-ph'));
  await expect(input).toHaveValue('尚未送出的原文 🌧'); await expect(input).toBeFocused();
});
