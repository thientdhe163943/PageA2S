'use client';

import { type HTMLAttributes, useEffect, useRef } from 'react';
import { onceVisible } from '@/lib/utils/once-visible';

/**
 * Hiện dần khi cuộn tới, một lần. Phần tử con có `data-reveal-item` thì hiện lần lượt, `data-reveal-line` thì kéo dài ra
 * từ trái; nhịp giữa hai phần tử là `--reveal-step`. Chỉ ẩn những khối còn nằm dưới màn hình lúc trang sẵn sàng, nên
 * không có JavaScript thì mọi thứ vẫn hiện. Kiểu chuyển động nằm ở `app/globals.css`.
 */
export function Reveal(props: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const stop = onceVisible(el, () => {
      el.dataset.reveal = 'shown';
      // Gỡ khi hiện xong, để hiệu ứng rê chuột của từng thẻ không phải theo nhịp chờ ở trên.
      const running = el.getAnimations({ subtree: true }).filter((item) => item instanceof CSSTransition);
      void Promise.allSettled(running.map(({ finished }) => finished)).then(() => delete el.dataset.reveal);
    });
    if (!stop) return;

    el.querySelectorAll<HTMLElement>('[data-reveal-item]').forEach((item, index) => {
      item.style.setProperty('--reveal-index', String(index));
    });
    el.dataset.reveal = 'wait';
    return () => {
      stop();
      delete el.dataset.reveal;
    };
  }, []);

  return <div ref={ref} {...props} />;
}
