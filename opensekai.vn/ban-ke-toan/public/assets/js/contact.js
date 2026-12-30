// Soạn yêu cầu trên máy khách, sao chép rồi mở Zalo. Không gửi dữ liệu đi đâu.
(() => {
  const form = document.querySelector('#contact-request');
  if (!form) return;
  const { name, phone, company, interest, message } = form.elements;
  const status = document.querySelector('#contact-status'), draft = document.querySelector('#contact-draft');
  const topic = new URLSearchParams(location.search).get('interest');
  if ([...interest.options].some(o => o.value === topic)) interest.value = topic;
  form.addEventListener('input', e => e.target.setCustomValidity?.(''));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    phone.setCustomValidity(/^\d{8,15}$/.test(phone.value.replace(/\D/g, '')) ? '' : 'Nhập số điện thoại hợp lệ (8–15 chữ số).');
    message.setCustomValidity(message.value.trim().length >= 10 ? '' : 'Vui lòng mô tả nhu cầu bằng ít nhất 10 ký tự.');
    if (!form.reportValidity()) return;
    draft.value = [`Họ và tên: ${name.value.trim()}`, `Số điện thoại: ${phone.value.trim()}`, company.value.trim() && `Doanh nghiệp: ${company.value.trim()}`, `Dịch vụ: ${interest.selectedOptions[0].textContent}`, '', message.value.trim()].filter(v => v !== false && v !== undefined && v !== null).filter((v, i) => v || i > 2).join('\n');
    draft.hidden = false;
    let copied = true;
    try { await navigator.clipboard.writeText(draft.value); } catch { copied = false; draft.select(); }
    status.textContent = copied ? 'Đã sao chép. Dán nội dung vào khung chat Zalo rồi nhấn gửi.' : 'Chưa sao chép được tự động. Hãy sao chép nội dung bên dưới rồi dán vào Zalo.';
    window.open(form.dataset.zalo, '_blank', 'noopener');
  });
})();
