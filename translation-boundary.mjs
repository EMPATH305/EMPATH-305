// Translation ownership is a display safeguard, not a privacy or script sandbox.
// Original text stays in memory, never in a data attribute or an HTML string.
const originalText = new WeakMap();
const nativeSelector = '[data-zh]';
const originalSelector = '[data-empath-original]';
const googleMarkup = 'font[style*="vertical-align"]';
const languages = ['zh', 'zh-cn', 'en', 'ja', 'es', 'fr', 'de', 'uk', 'pl'];

export function preserveOriginalText(element, value) {
  if (!element) return;
  const text = typeof value === 'string' ? value : '';
  originalText.set(element, text);
  element.setAttribute('data-empath-original', '');
  element.setAttribute('translate', 'no');
  element.classList.add('notranslate');
  element.textContent = text;
}

export function createTranslationBoundary({ document, getLanguage, MutationObserver = globalThis.MutationObserver }) {
  const owned = new WeakMap();
  const target = () => getLanguage() === 'en-uk' ? 'en' : getLanguage();
  const exact = (element, suffix = '') => element.getAttribute(`data-${target()}${suffix}`);

  function release(element, state) {
    if (state.translate === null) element.removeAttribute('translate');
    else element.setAttribute('translate', state.translate);
    if (!state.notranslate) element.classList.remove('notranslate');
    owned.delete(element);
  }

  function update(element, reset = false) {
    if (!element.matches || element.matches(originalSelector)) return;
    let state = owned.get(element);
    // Follow the existing truthy fallback semantics. Missing translations remain
    // available to Google, including Ukrainian and Polish where coverage is partial.
    if (!element.matches(nativeSelector) || !exact(element)) {
      if (state) release(element, state);
      return;
    }
    if (!state) {
      // Dynamically inserted copy often starts in Chinese even while another
      // language is active. Apply its exact translation before excluding Google.
      if (!reset) element.innerHTML = exact(element);
      state = { translate: element.getAttribute('translate'), notranslate: element.classList.contains('notranslate'), html: element.innerHTML };
      owned.set(element, state);
      element.setAttribute('translate', 'no');
      element.classList.add('notranslate');
    }
    if (reset) state.html = element.innerHTML;
    else if (element.querySelector(googleMarkup)) {
      // A request started in a previous language may ignore newly added flags.
      // Restore only this leaf copy slot; its button, listeners and focus survive.
      element.innerHTML = state.html;
    } else {
      // Keep legitimate application/presentation changes (including temporary
      // success labels and emoji removal). Do not fight other DOM observers.
      state.html = element.innerHTML;
    }
  }

  function restoreOriginal(element) {
    if (!originalText.has(element)) return;
    const text = originalText.get(element);
    if (element.textContent !== text || element.children.length) element.textContent = text;
  }

  function restoreAttributes(element) {
    for (const [suffix, attribute] of [['-ph', 'placeholder'], ['-title', 'title']]) {
      const value = exact(element, suffix);
      if (element.hasAttribute(`data-zh${suffix}`) && value && element.getAttribute(attribute) !== value) element.setAttribute(attribute, value);
    }
  }

  function scan(root, reset = false) {
    if (root.nodeType === 1) {
      update(root, reset);
      restoreOriginal(root);
      restoreAttributes(root);
    }
    root.querySelectorAll?.(`${nativeSelector}, ${originalSelector}, [data-zh-ph], [data-zh-title]`).forEach(element => {
      update(element, reset);
      restoreOriginal(element);
      restoreAttributes(element);
    });
  }

  const observer = new MutationObserver(records => {
    const affected = new Set();
    const added = new Set();
    for (const record of records) {
      const element = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      if (!element) continue;
      affected.add(element);
      const owner = element.closest(`${nativeSelector}, ${originalSelector}`);
      if (owner) affected.add(owner);
      for (const node of record.addedNodes || []) if (node.nodeType === 1) added.add(node);
    }
    for (const element of affected) {
      if (!element.isConnected) continue;
      restoreOriginal(element);
      update(element);
      restoreAttributes(element);
    }
    for (const element of added) if (element.isConnected) scan(element);
  });

  function refresh() { scan(document, true); }
  // Application writes can precede a late Google write in the same task. Capture
  // temporary feedback synchronously instead of depending on observer ordering.
  function write(element, html) {
    element.innerHTML = html;
    update(element, true);
  }
  refresh();
  observer.observe(document.documentElement, {
    childList: true, subtree: true, characterData: true, attributes: true,
    attributeFilter: ['placeholder', 'title', ...languages.flatMap(lang => [`data-${lang}`, `data-${lang}-ph`, `data-${lang}-title`])]
  });
  return Object.freeze({ refresh, write, disconnect: () => observer.disconnect() });
}
