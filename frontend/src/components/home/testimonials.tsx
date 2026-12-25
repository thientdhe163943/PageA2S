'use client';

import { useState } from 'react';
import { Icon } from '@/components/site/icons';
import { useI18n } from '@/lib/i18n/lang-provider';
import { Section, SectionTitle } from '@/components/site/section';
import { company, filledOnly } from '@/lib/site/company';

const testimonials = filledOnly(company.testimonials);

const buttonClass =
  'grid size-12 place-items-center border border-navy text-navy transition-colors hover:bg-navy hover:text-white';

/** Tự ẩn khi chưa có phản hồi thật nào. */
export function Testimonials() {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const go = (by: number) => setIndex((i) => (i + by + testimonials.length) % testimonials.length);
  const current = testimonials[index];
  if (!current) return null;
  const { quote, author, role } = current;

  return (
    <Section tone="mist">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-22 gap-y-10">
        <div className="flex flex-col gap-5">
          <SectionTitle className="text-ink">{t('Khách hàng nói về chúng tôi')}</SectionTitle>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              aria-label={t('Đánh giá trước')}
              onClick={() => go(-1)}
              className={buttonClass}
            >
              <Icon name="back" />
            </button>
            <button
              type="button"
              aria-label={t('Đánh giá sau')}
              onClick={() => go(1)}
              className={buttonClass}
            >
              <Icon name="arrow" />
            </button>
            <span className="ml-2 text-soft">
              {t('{index} trên {total}', { index: index + 1, total: testimonials.length })}
            </span>
          </div>
        </div>
        <figure aria-live="polite" className="flex flex-col gap-7">
          <blockquote
            key={index}
            className="text-[clamp(24px,2.4vw,34px)] leading-[1.42] font-light tracking-[-0.01em] text-ink animate-drop"
          >
            {t(quote)}
          </blockquote>
          <figcaption>
            <p className="font-semibold text-ink">{author}</p>
            <p className="text-soft">{t(role)}</p>
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
