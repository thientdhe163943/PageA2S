'use client';

import Image from 'next/image';
import { type CSSProperties, useState } from 'react';
import { useI18n } from '@/lib/i18n/lang-provider';
import { SectionTitle } from '@/components/site/section';
import { type Partner, partners } from '@/lib/site/partners';
import { cn } from '@/lib/utils/cn';

/** Mọi logo chiếm cùng một diện tích (px²) để logo dài và logo cao trông ngang nhau, trong giới hạn rộng và cao. */
const LOGO_AREA = 15_000;
const MAX_WIDTH = 250;
const MAX_HEIGHT = 125;
/** Lề trái cộng lề phải của mỗi logo. */
const GAP = 84;
/** Granteone chạy 110px/giây; ở đây chậm hơn gần một nửa. */
const PIXELS_PER_SECOND = 60;

const widthOf = ({ logo }: Partner) => {
  const ratio = logo.width / logo.height;
  return Math.round(Math.min(MAX_WIDTH, Math.sqrt(LOGO_AREA * ratio), MAX_HEIGHT * ratio));
};

const lapSeconds = Math.round(
  partners.reduce((total, partner) => total + widthOf(partner) + GAP, 0) / PIXELS_PER_SECOND,
);

/**
 * Băng logo chạy chậm từ phải sang trái. Chạy cả khi máy tắt hiệu ứng chuyển động nên nút Tạm dừng phải luôn hiện.
 */
export function Partners() {
  const { t } = useI18n();
  const [paused, setPaused] = useState(false);

  return (
    <section className="py-[clamp(52px,6vw,88px)]">
      <div className="site-wrap flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
        <SectionTitle className="text-ink">{t('Đối tác trong hệ sinh thái Asia Group')}</SectionTitle>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="min-h-11 min-w-28 border border-navy px-4 text-[15px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
        >
          {paused ? t('Chạy tiếp') : t('Tạm dừng')}
        </button>
      </div>
      <div
        className="group mx-auto mt-[clamp(28px,3.5vw,48px)] max-w-[2560px] overflow-hidden py-3"
        // Dùng phím Tab thì băng đứng yên và khung cuộn tới logo đang chọn; rời đi thì trả khung về đầu để chạy tiếp.
        onBlur={(e) => {
          e.currentTarget.scrollLeft = 0;
        }}
      >
        <div
          style={{ '--marquee-lap': `${lapSeconds}s` } as CSSProperties}
          className={cn(
            'flex w-max animate-marquee',
            'group-hover:[animation-play-state:paused]! group-has-focus-visible:animate-none!',
            paused && '[animation-play-state:paused]!',
          )}
        >
          <LogoRow />
          <LogoRow isCopy />
        </div>
      </div>
    </section>
  );
}

/** Bản sao chỉ để băng chạy liền mạch nên ẩn với trình đọc màn hình và phím Tab. */
const LogoRow = ({ isCopy = false }: { isCopy?: boolean }) => (
  <ul aria-hidden={isCopy || undefined} className="flex shrink-0 items-center">
    {partners.map((partner) => {
      const width = widthOf(partner);
      const image = (
        <Image
          src={partner.logo}
          alt={isCopy ? '' : partner.name}
          sizes={`${width}px`}
          // Logo ngoài khung nhìn sẽ trượt vào ngay, tải muộn thì hiện ra ô trống.
          loading="eager"
          fetchPriority="low"
          className="h-auto w-full"
        />
      );
      return (
        <li
          key={partner.name}
          style={{ '--logo-width': `${width}px` } as CSSProperties}
          className="mx-[42px] w-(--logo-width) shrink-0 max-pad:mx-6 max-pad:w-[calc(var(--logo-width)*0.68)]"
        >
          {partner.website ? (
            <a
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isCopy ? -1 : undefined}
              className="block text-navy"
            >
              {image}
            </a>
          ) : (
            image
          )}
        </li>
      );
    })}
  </ul>
);
