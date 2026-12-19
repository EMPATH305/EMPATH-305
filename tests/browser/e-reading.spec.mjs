import { expect, test } from '@playwright/test';
import { readingAudit } from './reading-audit.mjs';
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST, OPTIONS' };

async function prepare(page, receive) {
  // Bypass third-party attestation only in this isolated UI test; no production request is sent.
  await page.route(/firebasejs\/10\.8\.1\/firebase-app-check\.js$/, route => route.fulfill({ contentType: 'application/javascript', body: 'export class ReCaptchaEnterpriseProvider {} export function initializeAppCheck() {}' }));
  await page.route(/cloudfunctions\.net/i, async route => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (route.request().url().includes('receiveDriftLetter')) return receive(route);
    return route.fulfill({ headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { accepted: true, totalVisitors: 0 } }) });
  });
  await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i, route => route.abort());
  await page.addInitScript(() => {
    sessionStorage.setItem('empath_concept_entry_seen', 'true');
    localStorage.setItem('empath_hsp_hint_shown', 'true');
  });
  await page.clock.setFixedTime(new Date('2026-12-02T15:00:00Z'));
  await page.goto('/room-e.html');
  await page.waitForFunction(() => typeof window.receiveDriftLetter === 'function' && !!window.EmpathSafety);
  await page.evaluate(() => document.fonts.ready);
  // Wait for the initial cache snapshot before replacing the data boundary with fixtures.
  await expect(page.locator('.e-feed-container .data-state')).toHaveAttribute('data-status', /^(empty|error)$/);
}

for (const width of [375, 1440]) {
  test(`E public and private reading at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    const privateText = '這是一封測試用的信。\n\n' + '文字可以慢慢讀，不必擠在一起。'.repeat(12) + '\n🌧 ✦ <script>text only</script>';
    await prepare(page, async route => {
      await gate;
      return route.fulfill({ headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { available: true, id: 'fixture-letter', text: privateText } }) });
    });
    // The production view/model render local records; only the Firestore boundary is replaced.
    await page.evaluate(async () => {
      const { createRoomEFeedView } = await import('/room-e-feed.mjs');
      const image = document.createElement('canvas'); image.width = 240; image.height = 120;
      const ctx = image.getContext('2d'); ctx.strokeStyle = '#EFE8DA'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(20, 80); ctx.lineTo(160, 30); ctx.stroke();
      const view = createRoomEFeedView({ document,
        translate: (...copy) => copy[Math.max(0, ['zh', 'en', 'ja', 'es', 'fr', 'de', 'zh-cn'].indexOf(window.currentLang))],
        formatTime: () => '23:00',
        createContentActions: (...args) => window.EmpathSafety.createContentActions(...args)
      });
      view.setRecords([
        { id: 'fixture-long', data: { text: '長文測試。\n\n' + '願每一句話都有自己的空間。'.repeat(30) + '\n🌧 ✦' } },
        { id: 'fixture-drawing', data: { image: image.toDataURL() } },
        { id: 'fixture-literal', data: { text: '<img src=x onerror="window.fixtureXSS=true"> is only text.' } },
        { id: 'fixture-four', data: { text: 'Fourth fixture message.' } },
        { id: 'fixture-url', data: { text: 'https://example.test/' + 'long'.repeat(70) } }
      ]);
      window.toggleEFeed = () => view.toggle();
      window.renderEFeed = () => view.render();
      document.querySelector('.e-feed-container .data-state').hidden = true;
    });
    await expect(page.locator('.e-msg')).toHaveCount(3);
    await expect(page.locator('.e-msg-img')).toBeVisible();
    await expect(page.locator('.e-msg').first()).toContainText('🌧 ✦');
    await expect(page.locator('.e-msg').nth(2)).toContainText('<img src=x');
    expect(await page.evaluate(() => window.fixtureXSS)).toBeUndefined();
    await expect(page.locator('.e-msg .content-safety-actions.reading-surface')).toHaveCount(0);
    await expect(page.locator('.e-msg .content-safety-actions button').first()).toHaveCSS('font-size', '10px');
    await expect(page.locator('.e-feed-container')).toHaveCSS('overflow', 'visible');
    await expect(page.locator('#e-feed-fade')).toBeHidden();
    const bottom = await page.locator('.e-feed-container').evaluate(el => el.getBoundingClientRect().bottom);
    expect(await page.locator('#e-expand-btn').evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(bottom);
    for (const selector of ['.e-msg', '.e-drift-dock', '.e-drift-letter']) {
      for (const el of await page.locator(selector).all()) {
        await expect(el).toHaveCSS('box-shadow', 'none');
        await expect(el).toHaveCSS('backdrop-filter', 'none');
      }
    }
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.locator('#e-expand-btn').click();
    await expect(page.locator('.e-msg')).toHaveCount(5);
    await expect(page.locator('#e-expand-btn')).toContainText('收起');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.locator('#e-expand-btn').click();
    await expect(page.locator('.e-msg')).toHaveCount(3);
    const report = page.locator('.e-msg').first().locator('[data-safety-copy="report"]');
    await report.click();
    await expect(page.locator('#content-report-dialog')).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('[data-report-reason]').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.locator('#content-report-dialog')).toHaveAttribute('aria-hidden', 'true');
    await expect(report).toBeFocused();
    const receive = page.locator('#e-drift-receive-btn');
    await receive.click();
    await expect(receive).toBeDisabled();
    await expect(receive).toHaveAttribute('aria-busy', 'true');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    release();
    await expect(page.locator('#e-drift-letter')).toBeVisible();
    await expect(page.locator('#e-drift-letter-text')).toHaveText(privateText);
    await expect(receive).toBeEnabled();
    await expect(receive).not.toHaveAttribute('aria-busy');
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
    await info.attach(`e-reading-${width}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
    for (const lang of ['en', 'ja', 'es', 'fr', 'de', 'zh-cn']) {
      await page.evaluate(lang => window.switchLang(lang), lang);
      await expect(page.locator('#e-drift-letter-text')).toHaveText(privateText);
      await expect(page.locator('.e-msg')).toHaveCount(3);
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    await page.locator('#e-drift-letter-actions [data-safety-copy="hide"]').click();
    await expect(page.locator('#e-drift-letter')).toBeHidden();
    expect(await page.evaluate(() => window.EmpathSafety.isHidden('drift_letters', 'fixture-letter'))).toBe(true);
    await page.locator('.e-msg').first().locator('[data-safety-copy="hide"]').click();
    expect(await page.evaluate(() => window.EmpathSafety.isHidden('emotions', 'fixture-long'))).toBe(true);
    await expect(page.locator('#e-feed')).not.toContainText('長文測試');
    await page.evaluate(() => window.toggleHSP());
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('#empath-safe-mode')).toBeHidden();
  });

  test(`E no-letter and failure states at ${width}px`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({ width, height: 900 });
    let calls = 0;
    await prepare(page, route => {
      calls++;
      return route.fulfill(calls === 1
        ? { headers: cors, contentType: 'application/json', body: JSON.stringify({ data: { available: false } }) }
        : { status: 500, headers: cors, contentType: 'application/json', body: JSON.stringify({ error: { status: 'INTERNAL', message: 'Fixture unavailable' } }) });
    });
    await page.locator('#e-drift-receive-btn').click();
    await expect(page.locator('#e-drift-status')).toContainText('今天海面很安靜');
    await expect(page.locator('#e-drift-letter')).toBeHidden();
    await page.locator('#e-drift-receive-btn').click();
    await expect(page.locator('#e-drift-status')).toContainText('請再等');
    expect(calls).toBe(1);
    await page.clock.setFixedTime(new Date('2026-12-02T15:01:00Z'));
    await page.locator('#e-drift-receive-btn').click();
    await expect(page.locator('#e-drift-status')).toContainText('請稍後再試');
    await expect(page.locator('#e-drift-receive-btn')).toBeEnabled();
    expect(calls).toBe(2);
    // Layout fixtures for public loading / empty / error states; request logic is unchanged.
    for (const status of ['loading', 'empty', 'error']) {
      await page.evaluate(status => {
        const state = document.querySelector('.e-feed-container .data-state');
        state.hidden = false; state.dataset.status = status;
        const copy = document.createElement('span'); copy.textContent = 'Reading state fixture: ' + status;
        state.replaceChildren(copy);
        if (status === 'error') {
          const help = document.createElement('span'); help.className = 'embedded-browser-help'; help.textContent = 'Browser help fixture.';
          const retry = document.createElement('button'); retry.className = 'data-state-retry'; retry.textContent = 'Retry';
          state.append(help, retry);
        }
      }, status);
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    }
    await info.attach(`e-reading-states-${width}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
  });
}
