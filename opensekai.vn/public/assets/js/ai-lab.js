// AI Lab: enhance in-page model links with keyboard-operable tabs.
(() => {
  const lab = document.querySelector('main.ai-lab');
  const tablist = lab?.querySelector('.ai-lab-tabs');
  if (!tablist) return;

  const showcase = lab.querySelector('.ai-lab-section');
  const models = Array.from(tablist.querySelectorAll('a'), (tab) => ({
    tab,
    panel: document.getElementById(tab.hash.slice(1)),
  }));
  const modelFor = (hash) => models.find(({ tab }) => tab.hash === hash);
  let active;

  function select(model) {
    if (model === active) return;
    if (active) active.panel.querySelectorAll('audio, video').forEach((media) => media.pause());
    for (const { tab, panel } of models) {
      const selected = tab === model.tab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panel.hidden = !selected;
    }
    active = model;
  }

  function showStart() {
    showcase.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function navigate(model, jump = false) {
    const showPanel = jump || model !== active;
    select(model);
    model.tab.focus({ preventScroll: true });
    if (location.hash !== model.tab.hash) history.replaceState(null, '', model.tab.hash);
    if (showPanel) showStart();
  }

  tablist.setAttribute('role', 'tablist');
  models.forEach(({ tab, panel }, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('keydown', (event) => {
      const destination = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: models.length - 1, ' ': index }[event.key];
      if (destination === undefined) return;
      event.preventDefault();
      navigate(models[(destination + models.length) % models.length]);
    });
  });

  lab.addEventListener('click', (event) => {
    const link = event.target.closest('.ai-lab-tabs a, .ai-lab-jump a, .ai-lab-next a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const model = modelFor(link.hash);
    if (!model) return;
    event.preventDefault();
    navigate(model, link !== model.tab);
  });

  for (const button of lab.querySelectorAll('.ai-lab-pair-play')) {
    const clips = button.closest('.ai-lab-compare-row').querySelectorAll('video');
    button.hidden = false;
    button.addEventListener('click', () => {
      for (const clip of clips) {
        clip.currentTime = 0;
        clip.play().catch(() => {});
      }
    });
  }

  function selectFromHash() {
    const model = modelFor(location.hash);
    select(model || models[0]);
    if (model) showStart();
  }
  addEventListener('hashchange', selectFromHash);
  selectFromHash();
})();
