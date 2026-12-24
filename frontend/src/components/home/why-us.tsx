import Image from 'next/image';
import room from '@/assets/site/room.jpg';
import { Reveal } from '@/components/site/reveal';
import { Section, SectionTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';

const REASONS = [
  ['Đội ngũ chuyên môn', 'Kế toán viên có chuyên môn trực tiếp phụ trách hồ sơ của bạn.'],
  ['Quy trình minh bạch', 'Biết trước từng bước, từng hạn nộp và người chịu trách nhiệm.'],
  ['Bảo mật thông tin', 'Cam kết bảo mật bằng văn bản trước khi nhận hồ sơ.'],
  ['Chi phí hợp lý', 'Báo giá theo khối lượng công việc, thống nhất trước khi ký.'],
  ['Đồng hành lâu dài', 'Theo sát doanh nghiệp từ lúc thành lập đến khi mở rộng.'],
];

export async function WhyUs() {
  const { t } = await getI18n();
  return (
    <Section innerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-x-22 gap-y-12">
      <Reveal>
        <div className="relative h-[260px] tilt-left pad:h-[600px]">
          <Image
            src={room}
            alt={t('Phòng họp nhìn ra khung cửa kính lớn')}
            fill
            placeholder="blur"
            sizes="(min-width: 1100px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </Reveal>
      <Reveal className="flex flex-col gap-8">
        <SectionTitle className="text-ink">{t('Vì sao doanh nghiệp chọn chúng tôi')}</SectionTitle>
        <dl>
          {REASONS.map(([title, text]) => (
            <div key={title} data-reveal-item className="border-t border-line py-[18px]">
              <dt className="mb-1 text-[22px] leading-snug font-medium text-ink">{t(title)}</dt>
              <dd className="text-soft">{t(text)}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
