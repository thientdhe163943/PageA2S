import { MovingArrow } from '@/components/site/links';
import { Reveal } from '@/components/site/reveal';
import { Section, SectionTitle } from '@/components/site/section';
import { SiteLink } from '@/components/site/site-link';
import { getI18n } from '@/lib/i18n/server';
import { servicePath } from '@/lib/site/navigation';
import { serviceList } from '@/lib/site/service-list';

/** Mục gợi ý vài dịch vụ ở cuối trang. `title` là chữ đã dịch. */
export async function ServiceCards({ title, slugs }: { title: string; slugs: string[] }) {
  const { t } = await getI18n();
  return (
    <Section tone="mist">
      <Reveal className="flex flex-col gap-10">
        <SectionTitle className="text-ink">{title}</SectionTitle>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-8">
          {slugs.map((slug) => {
            const { name, short } = serviceList.find((s) => s.slug === slug)!;
            return (
              <SiteLink
                key={slug}
                href={servicePath(slug)}
                className="group flex flex-col gap-2.5 border-t border-ink pt-[22px]"
              >
                <h3 className="flex items-center justify-between gap-3 text-2xl text-ink">
                  {t(name)}
                  <MovingArrow className="text-navy" />
                </h3>
                <p className="text-soft">{t(short)}</p>
              </SiteLink>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
