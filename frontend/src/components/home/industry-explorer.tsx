'use client';

import { useState, useSyncExternalStore } from 'react';
import papers from '@/assets/site/objects/papers.webp';
import { Drift } from '@/components/site/drift';
import { Icon } from '@/components/site/icons';
import { useI18n } from '@/lib/i18n/lang-provider';
import { ArrowLink } from '@/components/site/links';
import { Section, SectionTitle } from '@/components/site/section';
import { industries } from '@/lib/site/industries';
import { industryPath } from '@/lib/site/navigation';
import { cn } from '@/lib/utils/cn';

const DEFAULT_INDEX = 1;

const anchorOf = (slug: string) => `nganh-${slug}`;

function subscribeHash(onChange: () => void) {
  addEventListener('hashchange', onChange);
  return () => removeEventListener('hashchange', onChange);
}

/** Danh sách ngành; chọn một ngành để xem ba việc cần theo dõi sát và link tới trang riêng. `/#nganh-…` mở sẵn ngành đó. */
export function IndustryExplorer() {
  const { t } = useI18n();
  const hash = useSyncExternalStore(
    subscribeHash,
    () => location.hash.slice(1),
    () => '',
  );
  // Lựa chọn bằng tay chỉ có hiệu lực với hash lúc đó: bấm link ngành khác trên menu thì theo link mới.
  const [picked, setPicked] = useState<{ index: number; open: boolean; hash: string }>();
  const fromHash = industries.findIndex((item) => anchorOf(item.slug) === hash);
  const choice = picked?.hash === hash ? picked : undefined;
  // Khung bên trái luôn giữ ngành xem gần nhất; hàng trong danh sách chỉ mở khi đang được chọn.
  const active = choice?.index ?? (fromHash >= 0 ? fromHash : DEFAULT_INDEX);
  const open = choice?.open ?? fromHash >= 0;
  const current = industries[active]!;

  return (
    <Section
      id="nganh-nghe"
      backdrop={
        <Drift
          image={papers}
          from="left"
          className="top-[30%] -left-14 w-[calc(var(--edge-width)-60px)] max-edge:hidden"
        />
      }
      innerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-20 gap-y-12"
    >
      <div className="flex flex-col items-start gap-6">
        <SectionTitle className="text-ink">
          {t('Chúng tôi hiểu ngành của bạn trước khi mở sổ sách')}
        </SectionTitle>
        <p className="max-w-[460px] text-[19px] text-pretty text-soft">
          {t(
            'Mỗi ngành có loại chứng từ, cơ cấu chi phí và rủi ro thuế riêng. Công việc được sắp xếp theo đúng đặc thù đó.',
          )}
        </p>
        <div
          aria-live="polite"
          className="mt-auto w-full max-w-[460px] border-t border-ink pt-6 max-desk:hidden"
        >
          <p className="mb-3 font-semibold text-gold-deep">
            {t('{industry}: việc cần theo dõi sát', { industry: t(current.name) })}
          </p>
          <ul className="text-[21px] text-ink">
            {current.points.map((point) => (
              <li key={point}>{t(point)}</li>
            ))}
          </ul>
        </div>
      </div>
      <div
        className="flex flex-col"
        // Rời chuột khỏi danh sách thì đóng hàng đang mở. Chạm ngón tay không tính, nếu không hàng vừa mở sẽ đóng ngay.
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setPicked({ index: active, open: false, hash });
        }}
      >
        {industries.map(({ slug, name, points }, index) => {
          const on = open && index === active;
          const pick = () => setPicked({ index, open: true, hash });
          return (
            <div
              key={slug}
              id={anchorOf(slug)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && pick()}
              className={cn(
                'flex scroll-mt-32 border-b transition-[background-color,color,padding] duration-250 max-desk:flex-col',
                on ? 'border-ink bg-ink px-6 text-white' : 'border-line text-ink',
              )}
            >
              <button
                type="button"
                aria-expanded={on}
                onClick={pick}
                onFocus={pick}
                className="flex min-h-[78px] flex-1 flex-col justify-center gap-2.5 py-4 text-left"
              >
                <span className="flex w-full items-center justify-between gap-5 text-[clamp(23px,2.1vw,29px)] leading-snug font-light">
                  {t(name)}
                  {!on && <Icon name="arrow" className="size-[22px] text-soft" />}
                </span>
                {on && (
                  <span className="text-base leading-relaxed text-pale desk:hidden">
                    {points.map((point) => t(point)).join(' · ')}
                  </span>
                )}
              </button>
              {on && (
                <ArrowLink
                  href={industryPath(slug)}
                  aria-label={t('Xem chi tiết ngành {name}', { name: t(name) })}
                  className="whitespace-nowrap text-white max-desk:mb-4 max-desk:self-start"
                  arrowClassName="text-gold"
                >
                  {t('Xem chi tiết')}
                </ArrowLink>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
