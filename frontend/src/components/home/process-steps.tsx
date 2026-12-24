import { Reveal } from '@/components/site/reveal';
import { Section, SectionTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';

const STEPS = [
  ['Tiếp nhận thông tin', 'Bạn mô tả nhu cầu qua form hoặc điện thoại.'],
  ['Phân tích nhu cầu', 'Xem hồ sơ, sổ sách hiện có và rủi ro thuế.'],
  ['Đề xuất giải pháp', 'Nhận phạm vi công việc và báo giá bằng văn bản.'],
  ['Ký kết hợp đồng', 'Ký hợp đồng cùng cam kết bảo mật.'],
  ['Triển khai dịch vụ', 'Gửi chứng từ theo lịch, chúng tôi ghi sổ và kê khai.'],
  ['Báo cáo và hỗ trợ định kỳ', 'Nhận báo cáo, được giải thích số liệu và nhắc hạn.'],
];

export async function ProcessSteps() {
  const { t } = await getI18n();
  return (
    <Section>
      <Reveal className="flex flex-col gap-14 [--reveal-step:180ms]">
        <SectionTitle className="text-ink">{t('Sáu bước, bạn luôn biết mình đang ở đâu')}</SectionTitle>
        <ol className="grid gap-x-6 pad:grid-cols-3 pad:gap-y-10 desk:grid-cols-6">
          {STEPS.map(([title, text], i) => (
            <li
              key={title}
              data-reveal-item
              className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-x-2 gap-y-0.5 border-t border-line py-4 pad:flex pad:flex-col pad:gap-3 pad:pt-5 pad:pb-6"
            >
              <span
                aria-hidden
                data-reveal-line
                className="absolute inset-x-0 -top-px h-0.5 origin-left bg-gold"
              />
              <span
                aria-hidden
                className="text-4xl leading-[1.1] font-light text-gold-deep max-pad:row-span-2 pad:text-[44px]"
              >
                {i + 1}
              </span>
              <h3 className="text-xl leading-snug font-medium text-balance text-ink">{t(title)}</h3>
              <p className="text-base leading-relaxed text-soft">{t(text)}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
