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

test('return entry follows every supported language without the external translator', async ({ page }, info) => {
  test.skip(!info.project.metadata.exactWidthAudit, 'Run once per engine.');
  await page.addInitScript(() => {
    localStorage.setItem('empath_language', 'zh');
    localStorage.setItem('empath_last_visit', String(Date.now() - 3600000));
    localStorage.setItem('empath_last_room', 'a');
    sessionStorage.setItem('empath_concept_entry_seen', 'true');
  });
  await page.route(/translate\.google\.com|cloudfunctions\.net|firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/, route => route.abort());
  await page.goto('/');
  const entry = page.locator('#primary-entry-cta');
  await expect(entry).toHaveAttribute('href', 'room-a.html');
  for (const [language, copy] of Object.entries({
    zh: '繼續上次的 Room A', en: 'Continue Room A', 'en-uk': 'Continue Room A',
    'zh-cn': '继续上次的 Room A', ja: '部屋 A の続きを見る', fr: 'Reprendre la salle A',
    de: 'Raum A fortsetzen', es: 'Continuar en la sala A', uk: 'Повернутися до кімнати A', pl: 'Wróć do pokoju A'
  })) {
    await page.evaluate(lang => window.switchLang(lang, { silent: true }), language);
    await expect(entry).toHaveText(copy);
    await expect(entry).toHaveAttribute('href', 'room-a.html');
  }
  await page.evaluate(() => window.switchLang('zh', { silent: true }));
  await expect(entry).toHaveText('繼續上次的 Room A');
  await expect(page.locator('.nav-letters')).toHaveAttribute('translate', 'no');
  await expect(page.locator('.footer-letters')).toHaveAttribute('translate', 'no');
  expect(await page.locator('.nav-letter').allTextContents()).toEqual(['E', 'M', 'P', 'A', 'T', 'H']);
});

for (const [path, selectors] of [
  ['/room-a.html', ['#gravity-btn']],
  ['/room-h.html', ['span[data-zh="生成我的靈魂足跡卡"]', 'button[data-zh="把這個空間傳給需要的人"]']]
]) {
  test(`utility copy has native translations on ${path}`, async ({ page }, info) => {
    test.skip(!info.project.metadata.exactWidthAudit, 'Run once per engine.');
    await page.addInitScript(() => {
      localStorage.setItem('empath_language', 'zh');
      sessionStorage.setItem('empath_concept_entry_seen', 'true');
    });
    await page.route(/translate\.google\.com|cloudfunctions\.net|firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/, route => route.abort());
    await page.goto(path);
    await page.waitForFunction(() => typeof window.switchLang === 'function');
    for (const language of ['en','en-uk','fr','de','es','ja','uk','pl','zh-cn','zh']) {
      await page.evaluate(lang => window.switchLang(lang, { silent: true }), language);
      for (const selector of selectors) {
        const slot = page.locator(selector);
        const expected = await slot.getAttribute(`data-${language === 'en-uk' ? 'en' : language}`);
        expect(expected).toBeTruthy();
        await expect(slot).toHaveText(expected);
      }
    }
  });
}
