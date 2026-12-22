import { expect, test } from '@playwright/test';
import { readingAudit } from './reading-audit.mjs';

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST, OPTIONS' };
for (const width of [375, 1440]) {
  test(`T writing keeps copy, drafts and submission behavior at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    // Exercise the real submission handler with isolated backend/attestation boundaries.
    await page.route(/firebasejs\/10\.8\.1\/firebase-app-check\.js$/, route => route.fulfill({ contentType: 'application/javascript', body: 'export class ReCaptchaEnterpriseProvider {} export function initializeAppCheck() {}' }));
    const submissions = [];
    await page.route(/cloudfunctions\.net/i, async route => {
      if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      if (route.request().url().includes('submitRoomContent')) {
        submissions.push(route.request().postDataJSON().data);
        return route.fulfill(submissions.length === 1
          ? { status: 500, headers: cors, contentType: 'application/json', body: JSON.stringify({ error: { status: 'INTERNAL', message: 'Fixture unavailable' } }) }
          : { headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, id: 'fixture-warmth' } }) });
      }
      return route.fulfill({ headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, totalVisitors: 0 } }) });
    });
    // Test authored translations independently of the asynchronous external translator.
    await page.route(/https:\/\/translate\.(?:google\.com|googleapis\.com|googleusercontent\.com)\//i, route => route.abort());
    await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i, route => route.abort());
    await page.addInitScript(() => {
      sessionStorage.setItem('empath_concept_entry_seen', 'true');
      localStorage.setItem('empath_hsp_hint_shown', 'true');
    });
    await page.clock.setFixedTime(new Date('2026-12-04T05:00:00Z'));
    await page.goto('/room-t.html');
    await page.waitForFunction(() => typeof window.submitT === 'function' && !!window.EmpathSafety);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.t-writing-column .presence-spark')).toHaveCount(1);
    await expect(page.locator('.echo-heart')).toHaveText('脈');
    await expect(page.locator('.echo-heart')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.echo-heart')).toHaveCSS('animation-name', 'none');
    const pulse = () => page.locator('.echo-pulse-ring').evaluate(el => {
      const style = getComputedStyle(el, '::after');
      return { name: style.animationName, iterations: style.animationIterationCount, height: style.height };
    });
    expect(await pulse()).toEqual({ name: 't-echo-line', iterations: '1', height: '1px' });
    await expect(page.locator('.t-writing-column [style]')).toHaveCount(0);
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    const input = page.locator('#t-input');
    const submit = page.locator('#t-submit-btn');
    const draft = '願你今天能慢慢呼吸。';
    await input.fill(draft);
    await expect(page.locator('#t-char')).toHaveText(`${draft.length} / 500`);
    await input.focus();
    await expect(input).toHaveCSS('outline-style', 'solid');
    const headerTop = await page.locator('#room-t > .room-tag').evaluate(el => el.getBoundingClientRect().top + scrollY);
    expect(headerTop).toBeGreaterThan(await page.locator('body > nav').evaluate(el => el.getBoundingClientRect().height));
    const columns = await page.locator('.t-layout > div').evaluateAll(els => els.map(el => ({ top: el.getBoundingClientRect().top, left: el.getBoundingClientRect().left })));
    if (width === 375) expect(columns[1].top).toBeLessThan(columns[0].top);
    else expect(columns[1].left).toBeLessThan(columns[0].left);
    await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
    await info.attach(`t-writing-${width}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
    await input.fill('a'.repeat(510));
    await expect(input).toHaveValue('a'.repeat(500));
    await expect(page.locator('#t-char')).toHaveText('500 / 500');
    await input.fill(draft);
    for (const lang of ['en', 'ja', 'es', 'fr', 'de', 'zh-cn', 'zh']) {
      await page.evaluate(lang => window.switchLang(lang), lang);
      await expect(input).toHaveValue(draft);
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    // A presentation fixture for the backend-generated return notice, including updates.
    // This tests normalization, not Firestore delivery or notification counting.
    await page.evaluate(() => {
      const notice = document.createElement('div'); notice.id = 'my-warmth-echo-msg';
      notice.style.cssText = 'color:var(--amber);font-size:13px;letter-spacing:1px;animation:pulse-spark 3s infinite';
      notice.textContent = '✦ 宇宙回聲：你上次送出的溫暖，已被陌生人共鳴了 2 次。';
      document.querySelector('.t-send-panel').appendChild(notice);
      document.querySelector('.t-writing-column .presence-spark').classList.add('show');
    });
    const notice = page.locator('#my-warmth-echo-msg');
    await expect(notice).toHaveText('宇宙回聲：你上次送出的溫暖，已被陌生人共鳴了 2 次。');
    await expect(notice).not.toHaveAttribute('style');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await notice.evaluate(el => { el.textContent = '✦ 宇宙回聲：你上次送出的溫暖，已被陌生人共鳴了 3 次。'; });
    await expect(notice).toContainText('3 次。');
    await expect(notice).not.toContainText('✦');
    await page.evaluate(() => window.toggleHSP());
    expect((await pulse()).name).toBe('none');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(() => window.toggleHSP());
    expect((await pulse()).name).toBe('none');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await submit.click();
    await expect.poll(() => submissions.length).toBe(1);
    await expect(page.locator('#toast')).toContainText('暫時無法送出');
    await expect(input).toHaveValue(draft);
    await page.clock.setFixedTime(new Date('2026-12-04T05:01:00Z'));
    await submit.click();
    await expect(input).toHaveValue('');
    await expect(submit).toHaveText('已接住');
    expect(submissions).toHaveLength(2);
    expect(submissions[0].room).toBe('t');
    expect(submissions[0].text).toBe(draft);
    expect(submissions[1].requestId).toBe(submissions[0].requestId);
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await expect(submit).toHaveText('把溫暖送出去');
    await expect(submit).toHaveCSS('pointer-events', 'auto');
    await expect(page.locator('#empath-safe-mode')).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
