'use client';

import { useEffect, useRef } from 'react';
import { countUp } from '@/lib/utils/count-up';
import { onceVisible } from '@/lib/utils/once-visible';

const DURATION = 1800;

/** Số đếm lên khi cuộn tới. HTML luôn có sẵn số thật; giá trị không có số (chỗ còn trống) thì đứng yên. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const textAt = countUp(value);
    if (!textAt) return;

    let frame = 0;
    const stop = onceVisible(el, () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, Math.max(0, now - start) / DURATION);
        el.textContent = textAt(1 - (1 - progress) ** 4); // nhanh lúc đầu, chậm dần khi gần tới số thật
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    if (!stop) return;
    el.textContent = textAt(0);
    return () => {
      stop();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
