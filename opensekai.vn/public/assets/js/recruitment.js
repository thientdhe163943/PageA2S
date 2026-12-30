// Recruitment: direct links open the corresponding job, and email can be copied when supported.
(() => {
  function openFromHash() {
    const card = document.getElementById(location.hash.slice(1));
    if (!card?.matches('#vi-tri details.job-card')) return;
    card.open = true;
    card.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  addEventListener('hashchange', openFromHash);
  openFromHash();

  const copy = document.querySelector('.recruit-copy');
  if (!copy || !navigator.clipboard?.writeText) return;
  const address = document.querySelector('#recruit-address');
  const status = document.querySelector('.recruit-copy-status');
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent);
      status.textContent = 'Đã sao chép số Zalo.';
    } catch {
      status.textContent = 'Không sao chép được. Bạn có thể chọn và sao chép số ở trên.';
    }
  });
})();
