/* Once per navigation: initial content enters, then sections reveal on scroll. */
(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window)) return;
  const pending = new Set();
  const running = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      observer.unobserve(element);
      pending.delete(element);
      element.dataset.pageEnter = 'entered';
      const animation = element.animate([
        { opacity: 0, transform: 'translateY(40px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 950, delay: Number(element.dataset.pageDelay || 0), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      running.add(animation);
      animation.finished.catch(() => {}).finally(() => running.delete(animation));
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('main > .section').forEach(section => {
    const container = section.querySelector('.container,.site-container');
    if (!container) return;
    const cards = [...container.querySelectorAll('.product-card,.page-feature-card,.team-card,.steps > article,.news-card,.news-row,.article-block,.press-item,.company-services > article,.company-heart > article,.metric,.leader,.ceo,.org-col,.flagship,.info-card')];
    const headings = [...container.children].filter(element => element.matches('.eyebrow,h2,.section-intro,.section-head,.reference-about-overview,.contact-page-grid,.page-prose,.privacy-prose'));
    const elements = [...new Set([...headings, ...cards])];
    if (!elements.length) elements.push(container);
    elements.forEach((element, index) => {
      // Do not animate an element twice through both a parent and a child.
      if (elements.some(parent => parent !== element && parent.contains(element))) return;
      element.dataset.pageEnter = 'pending';
      element.dataset.pageDelay = String((index % 3) * 60);
      pending.add(element);
      observer.observe(element);
    });
  });
  function revealAll() {
    observer.disconnect();
    pending.forEach(element => element.dataset.pageEnter = 'entered');
    pending.clear();
    running.forEach(animation => animation.cancel());
    running.clear();
  }
  preference.addEventListener('change', () => { if (preference.matches) revealAll(); });
  addEventListener('pageshow', event => { if (event.persisted) revealAll(); });
})();
