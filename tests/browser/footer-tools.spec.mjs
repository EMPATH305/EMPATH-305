import { expect, test } from '@playwright/test';
import { readingAudit } from './reading-audit.mjs';

for (const width of [375, 1440]) for (const room of ['index', 'e', 'm', 'p', 'a', 't', 'h']) {
  test(`${room} footer and utility controls at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await page.route(/cloudfunctions\.net/i, r => r.fulfill({contentType:'application/json', body:JSON.stringify({data:{accepted:true,totalVisitors:0,count:1}})}));
    await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i, r => r.abort());
    await page.addInitScript(() => {
      sessionStorage.setItem('empath_concept_entry_seen', 'true');
      localStorage.setItem('empath_hsp_hint_shown', 'true');
    });
    await page.goto(room === 'index' ? '/index.html' : `/room-${room}.html`);
    await page.waitForFunction(() => typeof window.switchLang === 'function');
    await page.evaluate(() => document.fonts.ready);
    const dock = page.locator('.utility-dock');
    await expect(dock).toBeHidden();
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(dock).toBeVisible();
    const glyphs = dock.locator('.utility-tool > span[aria-hidden="true"]');
    const glyphText = await glyphs.allTextContents();
    for (const glyph of await glyphs.all()) {
      await expect(glyph).toHaveAttribute('translate', 'no');
      await expect(glyph).toHaveClass(/notranslate/);
    }
    const controls = await dock.locator('button').evaluateAll(buttons => buttons.filter(b => b.getClientRects().length).map(b => {
      const r=b.getBoundingClientRect(); return {id:b.id,x:r.x,y:r.y,right:r.right,bottom:r.bottom,w:r.width,h:r.height};
    }));
    expect(controls).toHaveLength(room === 'index' ? 3 : 4);
    for (const [i, r] of controls.entries()) {
      expect(r.w).toBeGreaterThanOrEqual(44); expect(r.h).toBeGreaterThanOrEqual(44);
      expect(r.x).toBeGreaterThanOrEqual(0); expect(r.right).toBeLessThanOrEqual(width);
      expect(r.bottom).toBeLessThanOrEqual(900);
      if (i) expect(r.x).toBeGreaterThanOrEqual(controls[i-1].right + 7);
    }
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await expect(page.locator('footer')).not.toContainText(/✦|\p{Emoji_Presentation}/u);
    await expect(dock).not.toContainText(/✦|\p{Emoji_Presentation}/u);
    for (const link of await page.locator('footer a[target="_blank"]').all()) await expect(link).toHaveAttribute('rel', /noopener/);
    if (room === 'h') await info.attach(`footer-tools-${width}.png`, {body:await page.screenshot(),contentType:'image/png'});
    // Real handlers and modal focus management, with no backend writes.
    if (room !== 'index') {
      await page.locator('#creator-btn').click();
      await expect(page.locator('#creator-modal')).toHaveAttribute('aria-hidden','false');
      await expect.poll(() => page.locator('#creator-modal').evaluate(el => el.contains(document.activeElement))).toBe(true);
      await page.keyboard.press('Escape');
      await expect(page.locator('#creator-modal')).toHaveAttribute('aria-hidden','true');
      await expect(page.locator('#creator-btn')).toBeFocused();
    }
    await page.locator('#breathe-btn').click();
    await expect(page.locator('#breathe-overlay')).toHaveAttribute('aria-hidden','false');
    await expect.poll(() => page.locator('#breathe-overlay').evaluate(el => el.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('#breathe-overlay')).toHaveAttribute('aria-hidden','true');
    await expect(page.locator('#breathe-btn')).toBeFocused();
    await page.locator('#fortune-spark').click();
    await expect(page.locator('#fortune-display')).toHaveAttribute('aria-hidden','false');
    await expect.poll(() => page.locator('#fortune-display').evaluate(el => el.contains(document.activeElement))).toBe(true);
    await expect(page.locator('#fortune-text')).not.toBeEmpty();
    await page.keyboard.press('Escape');
    await expect(page.locator('#fortune-spark')).toBeFocused();
    await expect(page.locator('#fortune-spark')).toHaveClass(/is-resting/);
    await expect(page.locator('#fortune-spark')).toHaveCSS('pointer-events','none');
    await expect(page.locator('#fortune-spark')).toHaveCSS('opacity','1');
    await page.locator('footer [onclick="window.openPrivacy()"]').click();
    await expect(page.locator('#privacy-modal')).toHaveAttribute('aria-hidden','false');
    await expect.poll(() => page.locator('#privacy-modal').evaluate(el => el.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('footer [onclick="window.openPrivacy()"]')).toBeFocused();
    await page.evaluate(() => window.switchLang('de'));
    await expect(glyphs).toHaveText(glyphText);
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.locator('footer').scrollIntoViewIfNeeded();
    if (room === 'h') await info.attach(`footer-tools-${width}-german.png`, {body:await page.screenshot(),contentType:'image/png'});
    await page.evaluate(() => window.toggleHSP());
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    // Isolate dock geometry from live scroll/resize updates to the root viewport variable.
    // This checks CSS reservation, not a real mobile keyboard.
    await dock.evaluate(el => el.style.setProperty('--empath-vv-bottom','180px'));
    await expect.poll(async () => { const r = await dock.boundingBox(); return r.y + r.height; }).toBeLessThanOrEqual(704);
    await dock.evaluate(el => el.style.removeProperty('--empath-vv-bottom'));
    await page.locator('#btt-btn').click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(dock).toBeHidden();
  });
}
