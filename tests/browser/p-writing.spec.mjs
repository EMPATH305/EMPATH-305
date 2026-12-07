import { expect, test } from '@playwright/test';
import { readingAudit } from './reading-audit.mjs';

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST, OPTIONS' };
for (const width of [375, 1440]) {
  test(`P writing keeps copy, drafts and submission behavior at ${width}px`, async ({ page }, info) => {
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
          : { headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, id: 'fixture-shard' } }) });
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
    await page.clock.setFixedTime(new Date('2026-12-05T05:00:00Z'));
    await page.goto('/room-p.html');
    await page.waitForFunction(() => typeof window.submitP === 'function' && !!window.EmpathSafety);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.p-writing-surface .presence-spark')).toHaveCount(1);
    await expect(page.locator('.p-writing-surface [style]')).toHaveCount(0);
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    const input = page.locator('#p-input');
    const submit = page.locator('#p-submit-btn');
    const draft = '願你今天能慢慢呼吸。';
    await input.fill(draft);
    await expect(page.locator('#p-char')).toHaveText(`${draft.length} / 500`);
    await input.focus();
    await expect(input).toHaveCSS('outline-style', 'solid');
    const headerTop = await page.locator('#room-p > .room-tag').evaluate(el => el.getBoundingClientRect().top + scrollY);
    expect(headerTop).toBeGreaterThan(await page.locator('body > nav').evaluate(el => el.getBoundingClientRect().height));
    await expect(page.locator('.p-writing-surface')).toHaveCSS('padding-left', '0px');
    await expect(page.locator('#p-canvas')).toBeVisible();
    await expect(page.locator('#p-board.reading-surface')).toHaveCount(0);
    await expect(page.locator('.crisis-support')).toBeVisible();
    // Show offscreen legacy stages in the full-page capture without editing their behavior.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('#room-p > .step-wrapper').nth(1)).toHaveCSS('opacity', '1');
    await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
    await info.attach(`p-writing-${width}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await input.fill('a'.repeat(510));
    await expect(input).toHaveValue('a'.repeat(500));
    await expect(page.locator('#p-char')).toHaveText('500 / 500');
    await input.fill(draft);
    for (const lang of ['en', 'ja', 'es', 'fr', 'de', 'zh-cn', 'zh']) {
      await page.evaluate(lang => window.switchLang(lang), lang);
      await expect(input).toHaveValue(draft);
      await expect(submit).toHaveText(await submit.getAttribute('data-' + lang));
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    await page.locator('.p-writing-surface .presence-spark').evaluate(el => el.classList.add('show'));
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.evaluate(() => window.toggleHSP());
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await submit.click();
    await expect.poll(() => submissions.length).toBe(1);
    await expect(page.locator('#toast')).toContainText('暫時無法送出');
    await expect(input).toHaveValue(draft);
    await page.clock.setFixedTime(new Date('2026-12-05T05:01:00Z'));
    await submit.click();
    await expect(input).toHaveValue('');
    await expect(submit).toHaveText('已接住');
    expect(submissions).toHaveLength(2);
    expect(submissions[0].room).toBe('p');
    expect(submissions[0].text).toBe(draft);
    expect(submissions[1].requestId).toBe(submissions[0].requestId);
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await expect(submit).toHaveText('以金接住裂痕');
    await expect(submit).toHaveCSS('pointer-events', 'auto');
    await expect(page.locator('#empath-safe-mode')).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
