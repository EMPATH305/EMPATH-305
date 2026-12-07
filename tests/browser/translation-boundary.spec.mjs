import { expect, test } from '@playwright/test';

async function mount(page) {
  await page.route('**/translation-fixture.html', route => route.fulfill({ contentType: 'text/html; charset=utf-8', body: `<!doctype html><meta charset="utf-8">
    <button id="native" data-zh="送出" data-en="Send" data-fr="Envoyer">Send</button>
    <p id="partial" data-zh="原文" data-en="Fallback">Fallback</p>
    <p id="excluded" translate="no" class="notranslate" data-zh="星" data-en="Star">Star</p>
    <input id="draft" data-zh-ph="寫下" data-en-ph="Write" data-fr-ph="Écrire" data-zh-title="提示" data-en-title="Hint">
    <div id="e-feed"></div><div id="h-events"></div><div id="unlocked-letters"></div>` }));
  await page.goto('/translation-fixture.html');
  await page.evaluate(async () => {
    const module = await import('/translation-boundary.mjs');
    window.language = 'en';
    window.boundary = module.createTranslationBoundary({ document, getLanguage: () => window.language });
    window.original = module.preserveOriginalText;
    window.switchFixture = language => {
      window.language = language;
      document.querySelectorAll('[data-zh]').forEach(el => { el.innerHTML = el.getAttribute(`data-${language === 'en-uk' ? 'en' : language}`) || el.getAttribute('data-en') || el.getAttribute('data-zh'); });
      window.boundary.refresh();
    };
    window.lateTranslation = element => { element.innerHTML = '<font style="vertical-align: inherit;"><font style="vertical-align: inherit;">Stale translation</font></font>'; };
  });
}

test('translation ownership follows exact coverage and preserves pre-existing exclusions', async ({ page }) => {
  await mount(page);
  await expect(page.locator('#native')).toHaveAttribute('translate', 'no');
  await page.locator('#draft').fill('A draft 🌧');
  await page.locator('#draft').focus();
  for (const language of ['uk', 'pl']) {
    await page.evaluate(lang => window.switchFixture(lang), language);
    await expect(page.locator('#native')).not.toHaveAttribute('translate');
    await expect(page.locator('#native')).not.toHaveClass(/notranslate/);
    await expect(page.locator('#excluded')).toHaveAttribute('translate', 'no');
    await expect(page.locator('#excluded')).toHaveClass('notranslate');
    await page.evaluate(() => window.lateTranslation(document.querySelector('#partial')));
    await expect(page.locator('#partial')).toHaveText('Stale translation');
  }
  await page.evaluate(() => window.switchFixture('fr'));
  await expect(page.locator('#native')).toHaveText('Envoyer');
  await expect(page.locator('#native')).toHaveAttribute('translate', 'no');
  await expect(page.locator('#partial')).not.toHaveAttribute('translate');
  await page.evaluate(() => {
    const input = document.querySelector('#draft'); input.placeholder = 'Old translation'; input.title = 'Google fallback title';
    window.lateTranslation(document.querySelector('#native'));
  });
  await expect(page.locator('#native')).toHaveText('Envoyer');
  await expect(page.locator('#draft')).toHaveAttribute('placeholder', 'Écrire');
  // French has no authored title here; leave that attribute available to the engine.
  await expect(page.locator('#draft')).toHaveAttribute('title', 'Google fallback title');
  await expect(page.locator('#draft')).toHaveValue('A draft 🌧');
  await expect(page.locator('#draft')).toBeFocused();
  await page.evaluate(() => window.switchFixture('en-uk'));
  await expect(page.locator('#native')).toHaveText('Send');
  await expect(page.locator('#draft')).toHaveAttribute('title', 'Hint');
});

test('late Google markup preserves temporary feedback, normalized copy, listeners and dynamic nodes', async ({ page }) => {
  await mount(page);
  await page.locator('#native').focus();
  await page.evaluate(() => {
    const button = document.querySelector('#native');
    window.clicks = 0; button.addEventListener('click', () => window.clicks++);
    window.boundary.write(button, '✨ Caught');
    window.lateTranslation(button); // Same task as the application's write.
  });
  await expect(page.locator('#native')).toHaveText('✨ Caught');
  await page.evaluate(() => { document.querySelector('#native').textContent = 'Caught'; });
  await page.evaluate(() => window.lateTranslation(document.querySelector('#native')));
  await expect(page.locator('#native')).toHaveText('Caught');
  await expect(page.locator('#native')).toBeFocused();
  await page.keyboard.press('Enter');
  expect(await page.evaluate(() => window.clicks)).toBe(1);
  await page.evaluate(() => {
    const label = document.createElement('span'); label.id = 'dynamic';
    label.setAttribute('data-zh', '重試'); label.setAttribute('data-en', 'Retry'); label.textContent = '重試'; document.body.append(label);
  });
  await expect(page.locator('#dynamic')).toHaveAttribute('translate', 'no');
  await expect(page.locator('#dynamic')).toHaveText('Retry');
  await page.evaluate(() => window.lateTranslation(document.querySelector('#dynamic')));
  await expect(page.locator('#dynamic')).toHaveText('Retry');
  // Mutation delivery must settle, not enter a feedback loop with normalization.
  expect(await page.evaluate(async () => {
    let changes = 0; const observer = new MutationObserver(records => { changes += records.length; });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    await new Promise(resolve => setTimeout(resolve, 100)); observer.disconnect(); return changes;
  })).toBe(0);
  await page.evaluate(() => document.querySelector('#dynamic').removeAttribute('data-zh'));
  await expect(page.locator('#dynamic')).not.toHaveAttribute('translate');
  await expect(page.locator('#dynamic')).not.toHaveClass(/notranslate/);
});

test('original public messages and private letters remain literal through late translation and clearing', async ({ page }) => {
  await mount(page);
  const text = '<img src=x onerror="window.xss=true"> 原文 🌧 ✦';
  await page.evaluate(async text => {
    const { createRoomEFeedView } = await import('/room-e-feed.mjs');
    const { createSoulView } = await import('/soul-view.mjs');
    createRoomEFeedView({ document, translate: zh => zh, formatTime: () => '' }).setRecords([{ id: 'original', data: { text } }]);
    const view = createSoulView({ document, t: zh => zh, getLanguage: () => 'en', getJourney: () => ({ events: [] }) });
    view.renderTimelineHTML('m', text, '10:00');
    view.renderFutureLetters([{ content: text, createdAt: 1, unlockDate: 2 }], 3);
    window.expected = [...document.querySelectorAll('[data-empath-original]')].map(el => el.textContent);
    document.querySelectorAll('[data-empath-original]').forEach(window.lateTranslation);
  }, text);
  await expect(page.locator('[data-empath-original]')).toHaveCount(3);
  await expect.poll(() => page.locator('[data-empath-original]').allTextContents()).toEqual(await page.evaluate(() => window.expected));
  await expect(page.locator('[data-empath-original] img, [data-empath-original] font')).toHaveCount(0);
  for (const element of await page.locator('[data-empath-original]').all()) {
    await expect(element).toHaveAttribute('translate', 'no');
    await expect(element).toHaveAttribute('data-empath-original', '');
  }
  expect(await page.evaluate(() => window.xss)).toBeUndefined();
  await page.evaluate(() => {
    const letter = document.querySelector('.future-letter-content');
    window.original(letter, ''); window.lateTranslation(letter);
  });
  await expect(page.locator('.future-letter-content')).toHaveText('');
});
