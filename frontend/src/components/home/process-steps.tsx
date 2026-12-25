import coins from '@/assets/site/objects/coins.webp';
import { Drift } from '@/components/site/drift';
import { Icon } from '@/components/site/icons';
import { Reveal } from '@/components/site/reveal';
import { Section, SectionTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import { cn } from '@/lib/utils/cn';

const STEPS = [
  ['chat', 'Tiếp nhận thông tin', 'Bạn mô tả nhu cầu qua form hoặc điện thoại.'],
  ['search', 'Phân tích nhu cầu', 'Xem hồ sơ, sổ sách hiện có và rủi ro thuế.'],
  ['bulb', 'Đề xuất giải pháp', 'Nhận phạm vi công việc và báo giá bằng văn bản.'],
  ['contract', 'Ký kết hợp đồng', 'Ký hợp đồng cùng cam kết bảo mật.'],
  ['calculator', 'Triển khai dịch vụ', 'Gửi chứng từ theo lịch, chúng tôi ghi sổ và kê khai.'],
  ['chart', 'Báo cáo và hỗ trợ định kỳ', 'Nhận báo cáo, được giải thích số liệu và nhắc hạn.'],
] as const;

export async function ProcessSteps() {
  const { t } = await getI18n();
  return (
    <Section
      backdrop={
        <Drift
          image={coins}
          from="right"
          className="top-6 right-[3%] w-[140px] max-[1360px]:hidden [&:lang(ja)]:max-edge:hidden edge:top-[20%] edge:-right-14 edge:w-[calc(var(--edge-width)-50px)]"
        />
      }
    >
      <Reveal className="flex flex-col gap-14 [--reveal-step:180ms]">
        <SectionTitle className="text-ink">{t('Sáu bước, bạn luôn biết mình đang ở đâu')}</SectionTitle>
        <ol className="grid gap-x-6 pad:grid-cols-3 pad:gap-y-10 desk:grid-cols-6">
          {STEPS.map(([icon, title, text], i) => (
            <li
              key={title}
              data-reveal-item
              className="relative grid grid-cols-[60px_minmax(0,1fr)] gap-x-5 gap-y-1 py-4 max-pad:border-t max-pad:border-line pad:flex pad:flex-col pad:gap-3"
            >
              <span
                aria-hidden
                className="relative flex size-[60px] items-center justify-center border border-navy/30 bg-white text-navy max-pad:row-span-2 pad:mb-3 pad:size-[84px]"
              >
                <Icon name={icon} stroke={1.3} draw className="size-8 pad:size-11" />
                <span className="absolute -top-3 -right-3 flex size-7 items-center justify-center bg-gold text-[15px] font-semibold text-ink">
                  {i + 1}
                </span>
              </span>
              {/* Mũi tên sang bước sau, ẩn ở cuối mỗi hàng. */}
              {i < STEPS.length - 1 && (
                <svg
                  viewBox="0 0 96 28"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  data-reveal-wipe
                  className={cn(
                    'absolute top-11 left-[calc((100%+108px)/2+4px)] w-[88px] -translate-x-1/2 text-gold-deep max-pad:hidden',
                    i % 3 === 2 && 'max-desk:hidden',
                    i % 2 === 1 && '-scale-y-100',
                  )}
                >
                  <path d="M2 20C26 2 62 2 90 17" strokeWidth={1.6} strokeDasharray="5 5" />
                  <path d="m82 18 9 0-3-8" strokeWidth={1.6} />
                </svg>
              )}
              <h3 className="text-xl leading-snug font-medium text-balance text-ink">{t(title)}</h3>
              <p className="text-base leading-relaxed text-soft">{t(text)}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
