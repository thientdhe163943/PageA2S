import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { company } from '@/lib/site/company';
import { cn } from '@/lib/utils/cn';
import { LogoMark, LogoOutline } from './brand-logo';

/** Vẽ viền rồi tô màu logo xong thì mở màn. */
const DRAW_MS = 1750;
const ROWS = [0, 1, 2, 3, 4, 5];

/**
 * Màn mở trang chủ: nền trắng phủ kín, logo được vẽ viền rồi tô màu, sau đó sáu dải nền trượt xen kẽ sang hai bên để
 * lộ trang.
 *
 * - `onLoad`: vừa tải trang chủ. Màn có sẵn trong HTML và chạy hết bằng CSS, nên JavaScript chậm hay bị tắt thì vẫn mở.
 * - Còn lại là vừa bấm link về trang chủ. Trang chủ mở ở phía sau trong lúc vẽ logo; `isReady` cho biết đã tới nơi,
 *   mạng chậm thì màn chờ thêm.
 */
export function LogoIntro({
  onLoad,
  isReady,
  onDone,
}: {
  onLoad: boolean;
  isReady: boolean;
  onDone: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [isDrawn, setIsDrawn] = useState(false);
  const isOpening = onLoad || (isDrawn && isReady);

  useLayoutEffect(() => {
    // Vừa tải trang thì để trình duyệt tự đưa về chỗ đang đọc hoặc tới mục trong địa chỉ.
    if (onLoad) return;
    // Đang ở sẵn trang chủ thì không có lượt chuyển trang nào đưa về đầu trang. Màn đã che nên không thấy trang nhảy.
    scrollTo({ top: 0, behavior: 'instant' });
    const timer = setTimeout(() => setIsDrawn(true), DRAW_MS);
    return () => clearTimeout(timer);
  }, [onLoad]);

  useEffect(() => {
    if (!isOpening) return;
    let isCurrent = true;
    const animations = box.current!.getAnimations({ subtree: true });
    void Promise.allSettled(animations.map(({ finished }) => finished)).then(() => {
      if (isCurrent) onDone();
    });
    return () => {
      isCurrent = false;
    };
  }, [isOpening, onDone]);

  return (
    <div
      ref={box}
      aria-hidden
      data-logo-intro={isOpening ? 'open' : 'draw'}
      style={{ '--curtain-delay': onLoad ? `${DRAW_MS}ms` : '0ms' } as CSSProperties}
      className={cn(
        // Nền chung che các khe hở dưới 1px giữa những dải, tới lúc mở màn thì bỏ.
        'fixed inset-0 z-50 grid place-items-center overflow-hidden bg-white print:hidden',
        isOpening && 'animate-curtain',
      )}
    >
      <div className="absolute inset-0 flex flex-col">
        {ROWS.map((row) => (
          <span
            key={row}
            className={cn(
              'flex-1 bg-white',
              isOpening && (row % 2 ? 'animate-curtain-right' : 'animate-curtain-left'),
            )}
          />
        ))}
      </div>
      <div className={cn('@container relative w-[min(340px,68vw)]', isOpening && 'animate-logo-leave')}>
        <div className="animate-logo-fill">
          <LogoMark className="w-full" />
          <p className="mt-[5cqw] text-center text-[7.6cqw] leading-tight font-bold whitespace-nowrap text-[#575757] uppercase">
            {company.name}
          </p>
        </div>
        <LogoOutline className="absolute inset-x-0 top-0 w-full animate-logo-outline-out overflow-visible" />
      </div>
    </div>
  );
}
