import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';
import { GoldLink } from './links';
import { Reveal } from './reveal';
import { Section, SectionTitle } from './section';

/** Nhận chữ đã dịch; bỏ trống `action` thì dùng nhãn chung. */
export async function SlimCta({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: string;
}) {
  const { t } = await getI18n();
  return (
    <Section tone="navy" spacing="compact">
      <Reveal className="flex flex-wrap items-center justify-between gap-x-16 gap-y-7">
        <div className="flex flex-[1_1_min(460px,100%)] flex-col gap-3.5">
          <SectionTitle>{title}</SectionTitle>
          <p className="max-w-[560px] text-lg text-pale">{description}</p>
        </div>
        <GoldLink href={PATHS.contact}>{action ?? t('Đăng ký tư vấn')}</GoldLink>
      </Reveal>
    </Section>
  );
}
