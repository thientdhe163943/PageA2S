// Homepage: Azure-style sticky in-page nav (with scroll spy), the "Lĩnh vực" accordion and scroll reveal.
(() => {
  const nav = document.querySelector('.az-subnav');
  if (nav) {
    // A 1px sentinel just above the nav tells us when it has become stuck to the top.
    const sentinel = document.createElement('div');
    sentinel.style.cssText = 'height:1px;margin-top:-1px';
    nav.before(sentinel);
    new IntersectionObserver(([e]) => nav.classList.toggle('is-stuck', !e.isIntersecting)).observe(sentinel);

    // Scroll spy: the active link is the last section whose top has passed the sticky nav; none above the first.
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links.map((a) => document.querySelector(a.hash));
    let ticking = false;
    const spy = () => {
      ticking = false;
      let current = -1;
      sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) current = i; });
      links.forEach((a, i) => a.classList.toggle('is-active', i === current));
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    spy();
  }

  const acc = document.querySelector('.az-acc');
  if (acc) {
    const media = [...document.querySelectorAll('.az-media img')];
    acc.addEventListener('click', (e) => {
      const head = e.target.closest('.az-acc-head');
      if (!head) return;
      acc.querySelectorAll('.az-acc-head').forEach((h) => {
        const on = h === head;
        h.setAttribute('aria-expanded', on);
        h.parentElement.classList.toggle('is-open', on);
        document.getElementById(h.getAttribute('aria-controls')).inert = !on;
      });
      media.forEach((img) => img.classList.toggle('is-active', img.dataset.media === head.dataset.media));
    });
  }

  // Ecosystem industry tabs (WAI-ARIA tabs: click, arrows, Home/End).
  const tablist = document.querySelector('.az-tabs');
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tablist.addEventListener('click', (e) => { const t = e.target.closest('[role="tab"]'); if (t) select(t); });
    tablist.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const t = tabs[(next + tabs.length) % tabs.length];
      t.focus();
      select(t);
    });
  }

  // Fade sections up as they scroll into view; content stays visible without JS or with reduced motion.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const items = document.querySelectorAll('.az-home .az-section .home-container > :not(.az-products-grid), .az-products-grid > *');
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        reveal.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach((el) => {
      el.classList.add('az-reveal');
      const grid = el.parentElement;
      if (grid.classList.contains('az-products-grid')) el.style.transitionDelay = ([...grid.children].indexOf(el) % 4) * 60 + 'ms';
      reveal.observe(el);
    });
  }
})();
