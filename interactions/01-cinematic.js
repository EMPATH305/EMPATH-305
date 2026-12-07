/* ===== INLINE BLOCK 1 ===== */
/* ===== EMPATH CINEMATIC INTERACTION SYSTEM ===== */
(() => {
  'use strict';
  if (window.__EMPATH_CINEMATIC_SYSTEM__) return;
  window.__EMPATH_CINEMATIC_SYSTEM__ = true;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function setupNoise() {
    if (document.documentElement.classList.contains('empath-home-page')) return;
    if (document.querySelector('.aw-site-noise')) return;
    const noise = document.createElement('div');
    noise.className = 'aw-site-noise';
    noise.setAttribute('aria-hidden', 'true');
    document.body.appendChild(noise);
  }

  function setupRoomStages() {
    const selector = [
      '.room-tag', '.room-title-wrap', '.desc-wrap', '.e-mode-toggle',
      '.input-area', '#e-draw-wrap', '.m-input-wrap', '.step-wrapper',
      '.a-warning-mask', '.h-journey'
    ].join(',');
    const items = qsa(selector).filter(element => !element.closest('.reading-surface, .p-reading-panel'));
    items.forEach((element, index) => {
      element.classList.add('aw-stage');
      element.style.setProperty('--aw-delay', Math.min(index * 110, 660) + 'ms');
    });
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      items.forEach(element => element.classList.add('aw-in'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('aw-in');
        else if (Math.abs(entry.boundingClientRect.top) > window.innerHeight * 1.25) {
          entry.target.classList.remove('aw-in');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    items.forEach(element => observer.observe(element));
  }

  function setupHeroParallax() {
    const hero = document.querySelector('#hero');
    const backgroundText = document.querySelector('.hero-bg-text');
    if (!hero || !backgroundText) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const disabled = reduceMotion.matches || window.innerWidth < 768;
      const offset = disabled ? 0 : Math.min(window.scrollY * 0.3, window.innerHeight * 0.35);
      backgroundText.style.setProperty('--hero-parallax-y', offset.toFixed(2) + 'px');
    };
    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    reduceMotion.addEventListener?.('change', requestUpdate);
    update();
  }

  function setupMagneticButtons() {
    if (!finePointer.matches || reduceMotion.matches) return;
    qsa('.send-btn, .door-btn').filter(button => !button.closest('.reading-surface')).forEach(button => {
      button.classList.add('is-magnetic');
      button.addEventListener('pointermove', event => {
        const rect = button.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
        button.style.setProperty('--magnetic-x', Math.max(-8, Math.min(8, x)).toFixed(2) + 'px');
        button.style.setProperty('--magnetic-y', Math.max(-8, Math.min(8, y)).toFixed(2) + 'px');
      });
      button.addEventListener('pointerleave', () => {
        button.style.setProperty('--magnetic-x', '0px');
        button.style.setProperty('--magnetic-y', '0px');
      });
    });
  }

  function setupSplitTitles() {
    const processedText = new WeakMap();
    const split = title => {
      const text = title.textContent || '';
      if (processedText.get(title) === text && title.querySelector('.aw-title-char')) return;
      processedText.set(title, text);
      title.setAttribute('aria-label', text);
      title.replaceChildren(...Array.from(text).map((character, index) => {
        const span = document.createElement('span');
        span.className = 'aw-title-char';
        span.setAttribute('aria-hidden', 'true');
        span.style.setProperty('--char-index', index);
        span.textContent = character === ' ' ? '\u00a0' : character;
        return span;
      }));
    };
    const titles = qsa('.room-title').filter(title => !title.closest('.reading-surface'));
    titles.forEach(split);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('aw-title-in', entry.isIntersecting));
    }, { threshold: 0.35 });
    titles.forEach(title => observer.observe(title));
    const mutations = new MutationObserver(records => {
      records.forEach(record => {
        const title = record.target.nodeType === Node.TEXT_NODE
          ? record.target.parentElement?.closest('.room-title')
          : record.target.closest?.('.room-title');
        if (title && !title.querySelector('.aw-title-char')) {
          split(title);
          observer.observe(title);
        }
      });
    });
    titles.forEach(title => mutations.observe(title, { childList: true, characterData: true, subtree: true }));
  }

  function setupCursorStates() {
    document.documentElement.classList.remove('aw-custom-cursor');
    const cursor = document.querySelector('#cursor-glow');
    if (cursor) cursor.hidden = true;
  }

  // Keep backend-owned audio behavior intact; normalize only its decorative icon.
  function protectDecorativeGlyph(glyph) {
    glyph.setAttribute('translate', 'no');
    glyph.classList.add('notranslate');
  }

  function setupHomePresentation() {
    if (!document.querySelector('nav.home-surface')) return;
    qsa('.utility-tool > span[aria-hidden="true"], #creator-btn > span[aria-hidden="true"], .home-control-glyph[aria-hidden="true"], .daily-mood > span[aria-hidden="true"], .door-btn .dl[aria-hidden="true"]').forEach(protectDecorativeGlyph);
    const warmthDoor = document.querySelector('.home-surface .door-btn[data-d="T"]');
    if (warmthDoor) {
      // Retain the return-echo cue as a colored rule, without backend glow styles.
      const normalizeEcho = () => {
        if (!warmthDoor.style.boxShadow) return;
        warmthDoor.classList.add('has-return-echo');
        warmthDoor.style.removeProperty('box-shadow');
        warmthDoor.style.removeProperty('border-color');
      };
      normalizeEcho();
      new MutationObserver(normalizeEcho).observe(warmthDoor, { attributes: true, attributeFilter: ['style'] });
    }
    // Preserve the backend's ten-second cooldown without fading readable controls.
    const spark = document.querySelector('.utility-dock #fortune-spark');
    if (spark) {
      const normalizeCooldown = () => {
        spark.classList.toggle('is-resting', spark.style.pointerEvents === 'none');
        if (spark.style.opacity) spark.style.removeProperty('opacity');
      };
      normalizeCooldown();
      new MutationObserver(normalizeCooldown).observe(spark, { attributes: true, attributeFilter: ['style'] });
    }
    const audio = document.getElementById('audio-btn');
    if (audio) {
      const normalizeIcon = () => {
        for (const node of Array.from(audio.childNodes)) {
          if (node.nodeType === Node.TEXT_NODE && /[🔊🔇]/u.test(node.textContent)) {
            node.textContent = node.textContent.replace(/[🔊🔇]\uFE0F?/gu, '');
          }
        }
        if (!audio.querySelector('.home-control-glyph')) {
          const icon = document.createElement('span');
          icon.className = 'home-control-glyph';
          icon.setAttribute('aria-hidden', 'true');
          icon.textContent = '音';
          audio.prepend(icon);
        }
        protectDecorativeGlyph(audio.querySelector('.home-control-glyph'));
      };
      normalizeIcon();
      new MutationObserver(normalizeIcon).observe(audio, { childList: true, characterData: true, subtree: true });
    }
  }

  function setupArchivePresentation() {
    const archive = document.getElementById('h-long-term');
    if (!archive) return;
    const normalize = () => {
      for (const element of archive.querySelectorAll('#weather-text, .share-action-box [data-zh]')) {
        for (const node of element.childNodes) {
          if (node.nodeType !== Node.TEXT_NODE) continue;
          const clean = node.textContent.replace(/[✦🌧🌌]\uFE0F?/gu, '').trim();
          if (clean !== node.textContent) node.textContent = clean;
        }
      }
      // Firebase chooses the weather state; this surface supplies its visual dot.
      document.getElementById('weather-dot')?.style.removeProperty('background');
    };
    normalize();
    new MutationObserver(normalize).observe(archive, { childList: true, characterData: true, subtree: true });
  }

  function setupEReadingPresentation() {
    const feed = document.querySelector('#room-e .e-feed-container');
    if (!feed) return;
    const markContent = () => {
      for (const element of feed.querySelectorAll('.data-state, .e-msg > div:not(.content-safety-actions), .e-msg-img')) {
        element.classList.add('reading-surface');
      }
    };
    // Only presentation classes: preserve user text and all safety controls.
    markContent();
    new MutationObserver(markContent).observe(feed, { childList: true, subtree: true });
  }

  function setupAPresentation() {
    const room = document.querySelector('#room-a.reading-room');
    if (!room) return;
    const normalize = () => {
      for (const element of room.querySelectorAll('.sand-msg-text, .sand-timer-wrap, #a-feed-wrapper > .data-state')) {
        element.classList.add('reading-surface');
      }
      // Fixed ornaments only. Visitor words and protected consent/safety UI are untouched.
      for (const element of room.querySelectorAll('#gravity-btn, #blow-btn, #a-submit-btn, .a-note')) {
        for (const node of element.childNodes) {
          if (node.nodeType !== Node.TEXT_NODE) continue;
          const clean = node.textContent.replace(/[📳🌬✨✦∗]\uFE0F?/gu, '');
          if (clean !== node.textContent) node.textContent = clean;
        }
      }
    };
    normalize();
    new MutationObserver(normalize).observe(room, { childList: true, characterData: true, subtree: true });
  }

  function setupPWritingPresentation() {
    const surface = document.querySelector('.p-writing-surface');
    if (!surface) return;
    const normalize = () => {
      for (const node of surface.querySelector('#p-submit-btn')?.childNodes || []) {
        if (node.nodeType !== Node.TEXT_NODE) continue;
        const clean = node.textContent.replace(/^✨\s*/, '');
        if (clean !== node.textContent) node.textContent = clean;
      }
    };
    normalize();
    new MutationObserver(normalize).observe(surface, { childList: true, characterData: true, subtree: true });
  }

  function setupPReadingPresentation() {
    const panel = document.querySelector('.p-reading-panel');
    if (!panel) return;
    const normalize = () => {
      for (const element of panel.querySelectorAll('.shard-text, .shard-healed-tag, .shard-expand, .kintsugi-pagination, .kintsugi-loading, .data-state')) {
        element.classList.add('reading-surface');
      }
      // Strip only fixed ornamental glyphs, never visitor text or safety labels.
      for (const element of panel.querySelectorAll('.p-canvas-hint, .shard-healed-tag')) {
        for (const node of element.childNodes) {
          if (node.nodeType !== Node.TEXT_NODE) continue;
          const clean = node.textContent.replace(/[✦∗]/gu, '');
          if (clean !== node.textContent) node.textContent = clean;
        }
      }
    };
    normalize();
    new MutationObserver(normalize).observe(panel, { childList: true, characterData: true, subtree: true });
  }

  function setupTReadingPresentation() {
    const panel = document.querySelector('.t-reading-panel');
    if (!panel) return;
    const markContent = () => {
      for (const element of panel.querySelectorAll('.data-state, .t-pagination, .echo-btn')) {
        element.classList.add('reading-surface');
      }
      for (const element of panel.querySelectorAll('.warmth-item > div:not(.warmth-pulse, .content-safety-actions)')) {
        element.classList.add('warmth-message', 'reading-surface');
      }
      for (const glyph of panel.querySelectorAll('.echo-btn .heart')) {
        if (glyph.textContent !== '脈') glyph.textContent = '脈';
        glyph.setAttribute('aria-hidden', 'true');
        protectDecorativeGlyph(glyph);
      }
    };
    // Never replace a message or button: retain user text, labels and event listeners.
    markContent();
    new MutationObserver(markContent).observe(panel, { childList: true, subtree: true });
  }

  function setupTWritingPresentation() {
    const surface = document.querySelector('.t-writing-column');
    if (!surface) return;
    const normalizeNotice = () => {
      const submit = surface.querySelector('#t-submit-btn');
      for (const node of submit?.childNodes || []) {
        if (node.nodeType !== Node.TEXT_NODE) continue;
        const clean = node.textContent.replace(/^✨\s*/, '');
        if (clean !== node.textContent) node.textContent = clean;
      }
      const notice = surface.querySelector('#my-warmth-echo-msg');
      if (!notice) return;
      // The backend owns the message/count; the stylesheet owns its presentation.
      if (notice.hasAttribute('style')) notice.removeAttribute('style');
      for (const node of notice.childNodes) {
        if (node.nodeType !== Node.TEXT_NODE) continue;
        const clean = node.textContent.replace(/^✦\s*/, '');
        if (clean !== node.textContent) node.textContent = clean;
      }
    };
    normalizeNotice();
    new MutationObserver(normalizeNotice).observe(surface, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['style'] });
  }

  function setupWritingPresentation() {
    const surface = document.querySelector('.e-writing-surface');
    if (!surface) return;
    const normalize = () => {
      for (const element of surface.querySelectorAll('.e-warning, .e-mode-btn, .e-tool-btn')) {
        for (const node of element.childNodes) {
          if (node.nodeType !== Node.TEXT_NODE) continue;
          const clean = node.textContent.replace(/[⌨✍🗑✦∗]\uFE0F?/gu, '').trim();
          if (clean !== node.textContent) node.textContent = clean;
        }
      }
    };
    normalize();
    new MutationObserver(normalize).observe(surface, { childList: true, characterData: true, subtree: true });
  }

  function setupReadingNotes() {
    const room = document.querySelector('.reading-room');
    const description = room?.querySelector('.desc-wrap');
    if (!description) return;
    const moveNote = () => {
      const note = room.querySelector('#collective-date-whisper');
      if (!note) return false;
      // Keep occasional date copy inside the measured reading area so the
      // existing star layout reserves space for its actual translated height.
      if (note.parentElement !== description) description.appendChild(note);
      if (room.id === 'room-m') requestAnimationFrame(() => {
        window.resizeCanvas?.('m');
        window.drawStars?.();
      });
      return true;
    };
    if (moveNote()) return;
    const observer = new MutationObserver(() => {
      if (moveNote()) observer.disconnect();
    });
    observer.observe(description.parentElement, { childList: true });
  }

  function init() {
    document.body.classList.add('aw-ready');
    setupNoise();
    setupHomePresentation();
    setupReadingNotes();
    setupWritingPresentation();
    setupTWritingPresentation();
    setupPWritingPresentation();
    setupAPresentation();
    setupPReadingPresentation();
    setupTReadingPresentation();
    setupEReadingPresentation();
    setupArchivePresentation();
    setupRoomStages();
    setupHeroParallax();
    setupMagneticButtons();
    setupSplitTitles();
    setupCursorStates();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

