import { Section } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import { company } from '@/lib/site/company';
import { CountUp } from './count-up';

export async function Stats() {
  const { t } = await getI18n();
  return (
    <Section
      tone="ink"
      spacing="compact"
      innerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-x-6 gap-y-10"
    >
      {company.stats.map(({ value, label }) => (
        <p key={label} className="flex flex-col gap-2.5">
          <span className="text-[clamp(44px,5vw,72px)] leading-[1.05] font-light tracking-[-0.03em] whitespace-nowrap">
            <CountUp value={t(value)} />
          </span>
          <span className="text-lg text-pale">{t(label)}</span>
        </p>
      ))}
    </Section>
  );
}
