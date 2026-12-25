import { getI18n } from '@/lib/i18n/server';
import { company, isFilled } from '@/lib/site/company';
import { cn } from '@/lib/utils/cn';
import type { AccountingService } from '@/types/consultations';
import { ConsultationForm } from './consultation-form';
import { Icon } from './icons';
import { Reveal } from './reveal';
import { Section, SectionTitle } from './section';

export const CONSULTATION_ANCHOR = 'dang-ky';

const NEXT_STEPS = [
  'Chuyên viên gọi lại, hỏi thêm về ngành nghề và quy mô.',
  'Bạn gửi hồ sơ hiện có, nếu đã có sổ sách.',
  'Bạn nhận đề xuất và báo giá bằng văn bản.',
];

/** Mục đăng ký tư vấn trên nền navy. `showNextSteps` thay phần liên hệ bằng ba bước tiếp theo. */
export async function ConsultationSection({
  title,
  description,
  service,
  showNextSteps,
}: {
  title: string;
  description: string;
  service?: AccountingService;
  showNextSteps?: boolean;
}) {
  const { t } = await getI18n();
  return (
    <Section
      id={CONSULTATION_ANCHOR}
      tone="navy"
      innerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] items-start gap-x-22 gap-y-12"
    >
      <Reveal className="flex flex-col gap-[22px]">
        <SectionTitle>{title}</SectionTitle>
        <p className="max-w-[460px] text-[19px] text-pretty text-pale">{description}</p>
        {showNextSteps ? (
          <ol className="mt-3">
            {NEXT_STEPS.map((step, i) => (
              <li key={step} className="flex items-baseline gap-5 border-t border-navy-line py-4">
                <span aria-hidden className="w-6 flex-none text-[27px] leading-none font-light text-gold">
                  {i + 1}
                </span>
                {t(step)}
              </li>
            ))}
          </ol>
        ) : (
          <dl className="mt-3">
            {(
              [
                { icon: 'phone', label: t('Điện thoại'), value: company.phone },
                { icon: 'mail', label: t('Email'), value: company.email },
                { icon: 'clock', label: t('Giờ làm việc'), value: t(company.workingHours) },
              ] as const
            )
              .filter(({ value }) => isFilled(value))
              .map(({ icon, label, value }) => (
                <div
                  key={label}
                  className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-navy-line py-4"
                >
                  <dt className="flex items-center gap-3 text-pale">
                    <Icon
                      name={icon}
                      className={cn('size-5 text-gold', icon === 'phone' && 'animate-ring')}
                    />
                    {label}
                  </dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
          </dl>
        )}
      </Reveal>
      <ConsultationForm service={service} />
    </Section>
  );
}
