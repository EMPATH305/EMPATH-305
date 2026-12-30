import { test, expect } from '@playwright/test';

for (const path of ['/', '/room-e.html']) {
  test(`first language selection waits for populated translator on ${path}`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Run once per engine.');
    await page.addInitScript(() => {
      localStorage.setItem('empath_language', 'zh');
      sessionStorage.setItem('empath_concept_entry_seen', 'true');
    });
    await page.route(/firebase-app-check\.js/, route => route.fulfill({ contentType: 'application/javascript', body: 'export class ReCaptchaEnterpriseProvider {} export function initializeAppCheck() {}' }));
    await page.route(/cloudfunctions\.net|firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/, route => route.abort());
    await page.route('https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit', route => route.fulfill({
      contentType: 'application/javascript',
      body: `window.__translated = [];
        window.google = { translate: { TranslateElement: function() {
          window.__populateTranslator = () => {
            const select = document.createElement('select');
            select.className = 'goog-te-combo';
            document.getElementById('google_translate_element').append(select);
            window.__insertLanguages = () => {
              for (const lang of ['zh-TW','en','fr','ja']) select.add(new Option(lang,lang));
              select.addEventListener('change', () => window.__translated.push(select.value));
            };
          };
        } } };
        window.googleTranslateElementInit();`
    }));
    await page.goto(path);
    await page.waitForFunction(() => typeof window.switchLang === 'function');
    await page.evaluate(() => window.switchLang('fr', { silent: true }));
    await page.waitForFunction(() => typeof window.__populateTranslator === 'function');
    await page.evaluate(() => window.__populateTranslator());
    // A second request while the empty select exists must still wait for options.
    await page.evaluate(() => window.switchLang('ja', { silent: true }));
    expect(await page.evaluate(() => window.__translated)).toEqual([]);
    await page.evaluate(() => window.__insertLanguages());
    await expect.poll(() => page.evaluate(() => window.__translated)).toEqual(['ja']);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
    await page.evaluate(() => window.switchLang('zh', { silent: true }));
    await expect.poll(() => page.evaluate(() => window.__translated)).toEqual(['ja', 'zh-TW']);
  });
}
