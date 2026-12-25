'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/site/icons';
import { useI18n } from '@/lib/i18n/lang-provider';
import { mountReel, type Reel } from './reel-engine';
import { REEL_TILES } from './reel-tiles';

const buttonClass =
  'inline-flex h-11 items-center justify-center border border-[#4a5b73] text-[15px] font-medium transition-colors hover:border-white';

/** Băng ảnh cong về công việc kế toán: tự trôi, kéo được, có nút dừng và nút chuyển thẻ. */
export function ReelCarousel() {
  const { t } = useI18n();
  const box = useRef<HTMLDivElement>(null);
  const reel = useRef<Reel>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const instance = mountReel(box.current!);
    reel.current = instance;
    return () => instance.destroy();
  }, []);
  useEffect(() => {
    reel.current?.setPaused(paused);
  }, [paused]);

  return (
    <div className="mt-3 [--reel-h:clamp(320px,24.4vw,620px)] animate-rise-late">
      <div
        ref={box}
        tabIndex={0}
        role="group"
        aria-roledescription={t('băng ảnh')}
        aria-label={t('Công việc kế toán: {names}. Kéo hoặc dùng phím mũi tên trái, phải để xem.', {
          names: REEL_TILES.map(({ label }) => t(label).toLowerCase()).join(', '),
        })}
        className="relative h-(--reel-h) cursor-grab touch-pan-y overflow-hidden select-none focus-visible:-outline-offset-2 data-dragging:cursor-grabbing"
      >
        {REEL_TILES.map(({ label, image }) => (
          <div key={label} className="invisible absolute top-0 left-0 h-full w-56 overflow-hidden">
            <Image
              src={image}
              alt=""
              fill
              loading="eager"
              draggable={false}
              sizes="(min-width: 1440px) 13vw, 220px"
              className="pointer-events-none object-cover"
            />
            <div className="absolute inset-x-0 top-2/5 bottom-0 bg-linear-to-t from-ink/92 from-12% to-ink/0" />
            <span
              data-label
              className="absolute top-0 left-3.5 text-base will-change-transform leading-tight font-medium text-balance text-white"
            >
              {t(label)}
            </span>
          </div>
        ))}
      </div>
      <div className="relative mt-[calc(var(--reel-h)*-0.12)] flex justify-center gap-2 pb-7">
        <button
          type="button"
          aria-label={t('Xem thẻ trước')}
          onClick={() => reel.current?.step(1)}
          className={`${buttonClass} w-11`}
        >
          <Icon name="back" />
        </button>
        <button type="button" onClick={() => setPaused(!paused)} className={`${buttonClass} min-w-28 px-4`}>
          {paused ? t('Chạy tiếp') : t('Tạm dừng')}
        </button>
        <button
          type="button"
          aria-label={t('Xem thẻ sau')}
          onClick={() => reel.current?.step(-1)}
          className={`${buttonClass} w-11`}
        >
          <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
