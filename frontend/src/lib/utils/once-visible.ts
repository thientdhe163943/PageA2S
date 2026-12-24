/**
 * Gọi `onVisible` một lần khi phần tử cuộn vào màn hình; trả về hàm hủy. Phần tử đang nằm trong hoặc phía trên màn hình
 * lúc trang sẵn sàng thì không theo dõi và trả về `undefined`, để nội dung đang thấy không bao giờ chớp.
 */
export function onceVisible(el: Element, onVisible: () => void): (() => void) | undefined {
  if (el.getBoundingClientRect().top < innerHeight) return;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      onVisible();
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  observer.observe(el);
  return () => observer.disconnect();
}
