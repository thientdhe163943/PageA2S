// Homepage AI models: one shared player for the Speech/Audio sample buttons.
(() => {
  const buttons = [...document.querySelectorAll('.home-ai-play[data-audio]')];
  if (!buttons.length) return;
  const audio = new Audio();
  audio.preload = 'none';
  let current = null;

  function setPlaying(btn, on) {
    btn.classList.toggle('is-playing', on);
    btn.closest('.home-ai-media').classList.toggle('is-playing', on);
    btn.setAttribute('aria-pressed', on);
  }

  buttons.forEach((btn) => {
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      if (current === btn && !audio.paused) { audio.pause(); return; }
      if (current) setPlaying(current, false);
      current = btn;
      audio.src = btn.dataset.audio;
      audio.play().then(() => setPlaying(btn, true)).catch(() => setPlaying(btn, false));
    });
  });
  audio.addEventListener('pause', () => current && setPlaying(current, false));
  audio.addEventListener('ended', () => current && setPlaying(current, false));
})();
