/* Homepage navigation and once-only reveals; banner animations are independent. */
(() => {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.main-nav');
  nav.id = 'main-navigation';
  toggle.setAttribute('aria-controls', nav.id);
  function closeMenu(focus = false) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Mở menu');
    if (focus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('click', event => { if (!event.target.closest('header')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open') && document.querySelector('#products-toggle')?.getAttribute('aria-expanded') !== 'true') closeMenu(true);
  });
  matchMedia('(max-width:1050px)').addEventListener('change', () => closeMenu());

  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window)) return;
  const animations = new Set();
  const pending = new Set();
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    observer.unobserve(element);
    pending.delete(element);
    const animation = element.animate([
      { opacity: 0, transform: 'translateY(60px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 1200, delay: Number(element.dataset.homeDelay || 0), easing: 'ease-in-out', fill: 'backwards' });
    element.style.removeProperty('opacity');
    animations.add(animation);
    animation.finished.catch(() => {}).finally(() => animations.delete(animation));
  }), { threshold: 0.1 });
  document.querySelectorAll('.home-content .section-head,.home-content .news-card,.home-content .news-row,.home-content .metric,.home-content .why-visual,.home-content .why-card,.home-content .tech-section .section-title,.home-content .orbit-wrap,.home-content .home-milestones .home-container').forEach((element, index) => {
    element.dataset.homeReveal = 'once';
    element.dataset.homeDelay = String((index % 4) * 25);
    element.style.opacity = '0';
    pending.add(element);
    observer.observe(element);
  });
  function showAll() {
    observer.disconnect();
    pending.forEach(element => element.style.removeProperty('opacity'));
    pending.clear();
    animations.forEach(animation => animation.cancel());
    animations.clear();
  }
  preference.addEventListener('change', () => { if (preference.matches) showAll(); });
  addEventListener('pageshow', event => { if (event.persisted) showAll(); });
})();
