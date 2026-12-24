const isBlank = (el: Element) => !el.textContent?.replace(/\u00a0/g, ' ').trim();

const unwrap = (el: Element) => el.replaceWith(...el.childNodes);

function wrapChildren(el: HTMLElement, tag: string) {
  const wrapper = el.ownerDocument.createElement(tag);
  wrapper.append(...el.childNodes);
  el.append(wrapper);
}

/** Ảnh dán vào mà hệ thống tự đưa được vào thư viện: ảnh nhúng sẵn, hoặc ảnh trên máy chủ của Google Docs. */
export function canImportImage(src: string): boolean {
  if (/^data:image\/(jpeg|png|webp);/.test(src)) return true;
  return URL.canParse(src) && new URL(src).hostname.endsWith('.googleusercontent.com');
}

/**
 * Làm sạch HTML dán vào trình soạn thảo. Google Docs và Word đặt đậm, nghiêng trong thuộc tính style và bọc cả
 * đoạn bằng `<b style="font-weight:normal">`, nên phải đổi style thành thẻ trước rồi mới bỏ style.
 */
export function cleanPastedHtml(html: string): string {
  const { body } = new DOMParser().parseFromString(html, 'text/html');

  body.querySelectorAll('b[id^="docs-internal-guid"]').forEach(unwrap);
  body.querySelectorAll<HTMLElement>('b, strong').forEach((el) => {
    const weight = el.style.fontWeight;
    if (weight === 'normal' || (/^\d+$/.test(weight) && Number(weight) < 600)) unwrap(el);
  });
  body.querySelectorAll<HTMLElement>('span[style]').forEach((span) => {
    const { fontWeight, fontStyle, textDecoration, textDecorationLine } = span.style;
    const decoration = `${textDecoration} ${textDecorationLine}`;
    const isBold = fontWeight === 'bold' || Number(fontWeight) >= 600;
    if (isBold && !span.closest('h1, h2, h3, h4, h5, h6')) wrapChildren(span, 'strong');
    if (fontStyle === 'italic') wrapChildren(span, 'em');
    if (decoration.includes('underline') && !span.closest('a')) wrapChildren(span, 'u');
    if (decoration.includes('line-through')) wrapChildren(span, 's');
  });

  // Tiêu đề bài đã là h1 nên nội dung bắt đầu từ h2; trình soạn có ba cấp tiêu đề.
  for (const [from, to] of [['h1', 'h2'], ['h5', 'h4'], ['h6', 'h4']]) {
    body.querySelectorAll(from).forEach((el) => {
      const heading = el.ownerDocument.createElement(to);
      heading.append(...el.childNodes);
      el.replaceWith(heading);
    });
  }

  body.querySelectorAll('br').forEach((br) => {
    if (!br.closest('p, li, h2, h3, h4, td, th, blockquote, pre')) br.remove();
  });
  // Ảnh là khối riêng: để nguyên thẻ p bọc ngoài sẽ sinh thêm một dòng trống.
  body.querySelectorAll('p').forEach((p) => {
    const images = p.querySelectorAll('img');
    if (images.length > 0 && isBlank(p)) p.replaceWith(...images);
  });
  body.querySelectorAll('p, h2, h3, h4').forEach((el) => {
    if (isBlank(el) && !el.querySelector('img, iframe')) el.remove();
  });

  body.querySelectorAll('*').forEach((el) => {
    for (const name of el.getAttributeNames()) {
      if (/^(style|class|id|dir|role|aria-.*|on.*)$/i.test(name)) el.removeAttribute(name);
    }
  });
  return body.innerHTML;
}
