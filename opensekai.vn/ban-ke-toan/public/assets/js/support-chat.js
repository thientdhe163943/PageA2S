(() => {
  const widget = document.createElement('div');
  widget.className = 'os-support';
  widget.innerHTML = `
    <button type="button" class="os-support-launch" aria-expanded="false" aria-controls="os-support-panel">
      <span>Hỗ trợ</span>
      <img src="/brand/mascot/support-avatar.svg" width="56" height="56" alt="">
    </button>
    <section id="os-support-panel" class="os-support-panel" role="dialog" aria-labelledby="os-support-title" hidden>
      <div class="os-support-head">
        <svg class="os-support-head-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>
        <div><h2 id="os-support-title">Hỗ trợ tư vấn</h2><a href="tel:0587496666">058 749 6666</a></div>
        <button type="button" class="os-support-close" aria-label="Thu gọn khung hỗ trợ">−</button>
      </div>
      <form class="os-support-form">
        <fieldset>
          <legend>Bạn cần hỗ trợ gì?</legend>
          <label>Họ và tên<input name="name" autocomplete="name" maxlength="100" placeholder="Nhập họ và tên" required></label>
          <label>Số điện thoại<input name="phone" autocomplete="tel" type="tel" inputmode="tel" maxlength="28" placeholder="Ví dụ: 0900 000 000" required></label>
          <label>Nhu cầu hỗ trợ<textarea name="need" maxlength="1000" rows="3" placeholder="Bạn cần hỗ trợ về vấn đề gì?" required></textarea></label>
        </fieldset>
        <div class="os-support-privacy">
          <input id="os-support-consent" type="checkbox" required>
          <p><label for="os-support-consent">Tôi đồng ý để Asia Accounting Service liên hệ về yêu cầu này.</label> <a href="/privacy" target="_blank" rel="noopener">Chính sách bảo mật</a></p>
        </div>
        <button class="os-support-primary" type="submit">Sao chép và mở Zalo</button>
        <p class="os-support-hint" role="status">Dán nội dung vào khung chat Zalo rồi nhấn gửi.</p>
      </form>
    </section>`;
  document.body.append(widget);

  const launcher = widget.querySelector('.os-support-launch');
  const panel = widget.querySelector('.os-support-panel');
  const close = widget.querySelector('.os-support-close');
  const form = widget.querySelector('form');
  const { name, phone, need } = form.elements;
  function toggle(open) {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    (open ? close : launcher).focus();
  }
  launcher.addEventListener('click', () => toggle(panel.hidden));
  close.addEventListener('click', () => toggle(false));
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.stopPropagation(); toggle(false); }
  });
  form.addEventListener('input', event => event.target.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    name.setCustomValidity(name.value.trim() ? '' : 'Vui lòng nhập họ và tên.');
    phone.setCustomValidity(/^\+?[\d ().-]+$/.test(phone.value.trim()) && /^\d{8,15}$/.test(phone.value.replace(/\D/g, '')) ? '' : 'Nhập số điện thoại hợp lệ (8–15 chữ số).');
    need.setCustomValidity(need.value.trim() ? '' : 'Vui lòng mô tả nhu cầu hỗ trợ.');
    if (!form.reportValidity()) return;
    const body = [
      `${'Họ và tên'}: ${name.value.trim()}`,
      `${'Số điện thoại'}: ${phone.value.trim()}`,
      '', need.value.trim().replace(/\r?\n/g, '\r\n'),
    ].join('\r\n');
    const hint = widget.querySelector('.os-support-hint');
    navigator.clipboard.writeText(body).then(
      () => { hint.textContent = 'Đã sao chép. Dán nội dung vào khung chat Zalo rồi nhấn gửi.'; },
      () => { hint.textContent = 'Chưa sao chép được tự động. Vui lòng nhập lại nội dung trong Zalo.'; });
    window.open('https://zalo.me/0587496666', '_blank', 'noopener');
  });
})();
