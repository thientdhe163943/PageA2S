import calculator from '@/assets/site/objects/calculator.webp';
import { Drift } from '@/components/site/drift';
import { Icon } from '@/components/site/icons';
import { ArrowLink, MovingArrow } from '@/components/site/links';
import { Reveal } from '@/components/site/reveal';
import { Section, SectionTitle } from '@/components/site/section';
import { SiteLink } from '@/components/site/site-link';
import { SpotlightGroup } from '@/components/site/spotlight';
import { getI18n } from '@/lib/i18n/server';
import { PATHS, servicePath } from '@/lib/site/navigation';
import { serviceList } from '@/lib/site/service-list';

export async function ServiceGrid() {
  const { t } = await getI18n();
  return (
    <Section
      tone="mist"
      backdrop={
        <Drift
          image={calculator}
          from="right"
          className="top-9 left-[36%] w-[250px] max-desk:hidden edge:top-[34%] edge:-right-14 edge:left-auto edge:w-(--edge-width)"
        />
      }
    >
      <Reveal className="flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <SectionTitle className="text-ink">{t('Dịch vụ')}</SectionTitle>
          <ArrowLink href={PATHS.services}>{t('So sánh các dịch vụ')}</ArrowLink>
        </div>
        <SpotlightGroup className="grid gap-px pad:grid-cols-2 desk:grid-cols-4">
          {serviceList.map(({ slug, icon, name, short }) => (
            <SiteLink
              key={slug}
              href={servicePath(slug)}
              data-reveal-item
              className="group spotlight grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 gap-y-1 bg-mist px-4 py-[18px] outline outline-line hover:bg-white focus-visible:z-10 pad:flex pad:min-h-[280px] pad:flex-col pad:gap-3.5 pad:p-[30px]"
            >
              <Icon
                name={icon}
                stroke={1.5}
                draw
                className="size-[26px] text-navy max-pad:row-span-2 pad:size-8"
              />
              <h3 className="text-[19px] leading-snug font-medium text-ink pad:mt-5 pad:text-[22px]">
                {t(name)}
              </h3>
              <p className="text-soft">{t(short)}</p>
              <span className="mt-auto inline-flex items-center gap-2 font-semibold text-navy max-pad:hidden">
                {t('Xem chi tiết')} <MovingArrow className="size-4" />
              </span>
            </SiteLink>
          ))}
        </SpotlightGroup>
      </Reveal>
    </Section>
  );
}
