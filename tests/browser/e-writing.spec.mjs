import { expect, test } from '@playwright/test';
import { readingAudit } from './reading-audit.mjs';

for (const width of [375, 1440]) {
  test(`E writing controls preserve drafts and drawing at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.route(/cloudfunctions\.net/i, r => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, totalVisitors: 0 } }) }));
    // Test authored translations independently of the asynchronous external translator.
    await page.route(/https:\/\/translate\.(?:google\.com|googleapis\.com|googleusercontent\.com)\//i, route => route.abort());
    await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i, r => r.abort());
    await page.addInitScript(() => {
      sessionStorage.setItem('empath_concept_entry_seen', 'true');
      localStorage.setItem('empath_hsp_hint_shown', 'true');
    });
    await page.clock.setFixedTime(new Date('2026-12-02T12:00:00Z'));
    await page.goto('/room-e.html');
    await page.waitForFunction(() => typeof window.setEMode === 'function');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('#room-e')).toHaveCSS('display', width > 1000 ? 'grid' : 'block');
    const input = page.locator('#e-input');
    await expect(page.locator('.e-writing-surface .presence-spark')).toHaveCount(1);
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    const top = await page.locator('.e-writing-surface').evaluate(el => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThan(await page.locator('body > nav').evaluate(el => el.getBoundingClientRect().bottom));
    await input.fill('這是一段測試文字。');
    await expect(page.locator('#e-char')).toHaveText('9 / 500');
    await page.locator('#e-delivery-drift').click();
    await expect(page.locator('#e-delivery-drift')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#e-submit-btn')).toHaveText('把信裝進瓶子');
    await input.focus();
    await expect(input).toHaveCSS('outline-style', 'solid');
    await page.evaluate(() => { document.activeElement.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
    await info.attach(`e-writing-${width}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
    await page.locator('#btn-mode-draw').click();
    await expect(input).toBeHidden();
    await expect(page.locator('#e-delivery-choice')).toBeHidden();
    const canvas = page.locator('#e-draw-canvas');
    await expect(canvas).toBeVisible();
    await expect.poll(() => canvas.evaluate(el => el.width)).toBeGreaterThan(100);
    await canvas.scrollIntoViewIfNeeded();
    const before = await canvas.evaluate(el => el.toDataURL());
    const box = await canvas.boundingBox();
    await page.mouse.move(box.x + 30, box.y + 40);
    await page.mouse.down();
    await page.mouse.move(box.x + 140, box.y + 100, { steps: 12 });
    await page.mouse.up();
    await expect.poll(() => canvas.evaluate(el => el.toDataURL())).not.toBe(before);
    const toolsTop = await page.locator('.e-draw-tools').evaluate(el => el.getBoundingClientRect().top);
    expect(toolsTop).toBeGreaterThanOrEqual(box.y + box.height);
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await info.attach(`e-drawing-${width}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
    await page.locator('.e-tool-btn').click();
    await expect.poll(() => canvas.evaluate(el => el.toDataURL())).toBe(before);
    await page.locator('#btn-mode-text').click();
    await expect(input).toHaveValue('這是一段測試文字。');
    await expect(page.locator('#e-delivery-public')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#e-submit-btn')).toHaveText('把它留在這裡');
    await input.fill('a'.repeat(510));
    await expect(input).toHaveValue('a'.repeat(500));
    await expect(page.locator('#e-char')).toHaveText('500 / 500');
    await input.fill('');
    for (const lang of ['en', 'ja', 'es', 'fr', 'de', 'zh-cn', 'zh']) {
      await page.evaluate(lang => window.switchLang(lang), lang);
      await expect(page.locator('.e-mode-toggle')).not.toContainText(/[⌨✍🗑✦]/u);
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    await page.locator('.presence-spark').evaluate(el => el.classList.add('show'));
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.evaluate(() => window.toggleHSP());
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await expect(page.locator('.crisis-support')).toBeVisible();
    await expect(page.locator('.e-writing-surface .crisis-support')).toHaveCount(0);
    await expect(page.locator('#empath-safe-mode')).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
