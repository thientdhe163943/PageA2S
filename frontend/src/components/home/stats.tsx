import { Icon } from '@/components/site/icons';
import { Reveal } from '@/components/site/reveal';
import { Section } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import { company } from '@/lib/site/company';
import { CountUp } from './count-up';

export async function Stats() {
  const { t } = await getI18n();
  return (
    <Section tone="ink" spacing="compact">
      <Reveal className="[--reveal-step:140ms] grid grid-cols-[2fr_3fr] lg:grid-cols-[2fr_3fr_2fr_2fr] gap-x-6 gap-y-10">
        {company.stats.map(({ icon, value, label }) => (
          <p key={label} data-reveal-item className="flex flex-col gap-2.5">
            <Icon name={icon} stroke={1.3} draw className="mb-2 size-11 text-gold" />
            <span className="text-[clamp(28px,9vw,44px)] lg:text-[clamp(44px,5vw,72px)] leading-[1.05] font-light tracking-[-0.03em] whitespace-nowrap">
              <CountUp value={t(value)} />
            </span>
            <span className="text-lg text-pale">{t(label)}</span>
          </p>
        ))}
      </Reveal>
    </Section>
  );
}
