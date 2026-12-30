(() => {
  const languages = { vi: 'Tiếng Việt', en: 'English', ja: '日本語' };
  const labels = { vi: 'Ngôn ngữ', en: 'Language', ja: '言語' };
  const storageKey = 'asa.language';
  const control = document.createElement('details');
  control.className = 'site-language';
  control.innerHTML = `<summary><img alt="" width="24" height="16"><span></span></summary>
    <div class="language-options" role="group"></div>`;
  const trigger = control.querySelector('summary');
  const options = control.querySelector('.language-options');
  const buttons = Object.entries(languages).map(([code, name]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.lang = code;
    button.innerHTML = `<img src="/assets/flags/${code}.svg" alt="" width="24" height="16">${name}`;
    button.addEventListener('click', () => {
      control.open = false;
      trigger.focus();
      if (code !== document.documentElement.lang) change(code, true);
    });
    options.append(button);
    return button;
  });
  document.querySelector('.neural-header .header-actions').prepend(control);
  function dismiss(event) {
    if (!control.contains(event.target)) control.open = false;
  }
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);
  control.addEventListener('keydown', event => {
    if (event.key === 'Escape' && control.open) {
      event.stopPropagation();
      control.open = false;
      trigger.focus();
    }
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    control.open = true;
    const index = buttons.indexOf(document.activeElement);
    const next = event.key === 'ArrowDown' ? index + 1 : (index <= 0 ? buttons.length : index) - 1;
    buttons[next % buttons.length].focus();
  });

  let messages = {};
  const originals = new WeakMap();
  const normalize = text => text.trim().replace(/\s+/g, ' ');
  function translate(text) {
    const key = normalize(text);
    if (!Object.hasOwn(messages, key)) return text;
    return text.replace(text.trim(), () => messages[key]);
  }
  window.siteText = translate;

  // Keep the Vietnamese source on the original text/attribute node, not in markup.
  function localize(node) {
    const previous = originals.get(node);
    const source = previous?.value === node.nodeValue ? previous.source : node.nodeValue;
    const value = translate(source);
    if (node.nodeValue !== value) {
      originals.set(node, { source, value });
      node.nodeValue = value;
    }
  }
  // Dynamic controls write Vietnamese strings after the initial render.
  const observer = new MutationObserver(records => {
    for (const { target, attributeName, addedNodes } of records) {
      if (attributeName) {
        const label = target.getAttributeNode(attributeName);
        if (label) localize(label);
      }
      for (const node of addedNodes) {
        if (node.nodeType === Node.TEXT_NODE) localize(node);
      }
    }
  });
  function render() {
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.data.trim() || node.parentElement.closest('script,style,textarea,.site-language,[translate="no"]')) continue;
      localize(node);
    }
    for (const attribute of ['alt', 'aria-label', 'placeholder', 'title', 'content']) {
      for (const element of document.querySelectorAll(`[${attribute}]`)) {
        if (!control.contains(element)) localize(element.getAttributeNode(attribute));
      }
    }
    observer.disconnect();
    if (document.documentElement.lang !== 'vi') {
      const targets = '.mobile-toggle, .insight-share-status, #contact-copy-status, .recruit-copy-status, .ai-lab-walk-toggle';
      for (const target of document.querySelectorAll(targets)) {
        observer.observe(target, { attributeFilter: ['aria-label'], childList: true });
      }
    }
    document.dispatchEvent(new Event('site-language'));
  }

  function display(code) {
    document.documentElement.lang = code;
    trigger.setAttribute('aria-label', `${labels[code]}: ${languages[code]}`);
    trigger.querySelector('img').src = `/assets/flags/${code}.svg`;
    trigger.querySelector('span').textContent = code === 'ja' ? '日本語' : code.toUpperCase();
    options.setAttribute('aria-label', labels[code]);
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.lang === code));
  }
  async function change(code, updateURL) {
    control.setAttribute('aria-busy', 'true');
    for (const button of buttons) button.disabled = true;
    try {
      if (code !== 'vi') {
        const response = await fetch(`/assets/locales/${code}.json?v=3`);
        if (!response.ok) throw new Error(`Language pack: ${response.status}`);
        messages = await response.json();
      } else messages = {};
      display(code);
      render();
      try { localStorage.setItem(storageKey, code); } catch { /* Storage is optional. */ }
      if (updateURL) {
        const url = new URL(location.href);
        url.searchParams.set('lang', code);
        history.replaceState(history.state, '', url);
      }
    } catch (error) {
      console.error(error);
    } finally {
      control.removeAttribute('aria-busy');
      for (const button of buttons) button.disabled = false;
    }
  }
  function preferred() {
    const requested = new URLSearchParams(location.search).get('lang');
    if (Object.hasOwn(languages, requested)) return requested;
    try {
      const stored = localStorage.getItem(storageKey);
      if (Object.hasOwn(languages, stored)) return stored;
    } catch { /* Use the source language. */ }
    return 'vi';
  }
  display('vi');
  document.addEventListener('DOMContentLoaded', () => {
    const code = preferred();
    if (code !== 'vi' || location.search.includes('lang=')) change(code, false);
  });
  addEventListener('pageshow', event => {
    if (event.persisted && preferred() !== document.documentElement.lang) change(preferred(), false);
  });
})();
