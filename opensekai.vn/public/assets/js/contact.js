// Soạn lời nhắn trên máy khách rồi mở Zalo. Trang không tự gửi dữ liệu đi đâu.
(() => {
  const form = document.querySelector('#contact-request');
  if (!form) return;

  const { name, email, phone, company, interest, message } = form.elements;
  const draft = document.querySelector('#contact-draft');
  const heading = document.querySelector('#contact-draft-title');
  const summary = document.querySelector('#contact-draft-body');
  const openZalo = document.querySelector('#contact-open-zalo');
  const copy = document.querySelector('#contact-copy');
  const status = document.querySelector('#contact-copy-status');
  const topic = new URLSearchParams(location.search).get('interest');
  if (Array.from(interest.options).some(option => option.value === topic)) interest.value = topic;

  form.addEventListener('input', event => {
    event.target.setCustomValidity('');
    draft.hidden = true;
    status.textContent = '';
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const details = message.value.trim();
    name.setCustomValidity(name.value.trim() ? '' : 'Vui lòng nhập họ và tên.');
    phone.setCustomValidity(/^\d{8,15}$/.test(phone.value.replace(/\D/g, '')) ? '' : 'Nhập số điện thoại hợp lệ (8–15 chữ số).');
    message.setCustomValidity(details.length >= message.minLength ? '' : 'Vui lòng mô tả nhu cầu bằng ít nhất 10 ký tự.');
    if (!form.reportValidity()) return;
    summary.value = [
      `Họ và tên: ${name.value.trim()}`,
      `Số điện thoại: ${phone.value.trim()}`,
      ...(email.value.trim() ? [`Email: ${email.value.trim()}`] : []),
      ...(company.value.trim() ? [`Doanh nghiệp: ${company.value.trim()}`] : []),
      `Chủ đề: ${interest.selectedOptions[0].textContent}`,
      '',
      details,
    ].join('\n');
    status.textContent = '';
    draft.hidden = false;
    heading.focus();
  });

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(summary.value);
      status.textContent = 'Đã sao chép. Dán lời nhắn vào khung chat Zalo rồi nhấn gửi.';
    } catch {
      summary.focus();
      summary.select();
      status.textContent = 'Nội dung đã được chọn. Bạn hãy sao chép thủ công.';
    }
  }
  copy.addEventListener('click', copyDraft);
  openZalo.addEventListener('click', copyDraft);

  form.hidden = false;
})();
