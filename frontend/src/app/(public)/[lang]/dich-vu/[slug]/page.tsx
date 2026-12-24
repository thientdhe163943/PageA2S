import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ServiceContent } from '@/components/services/service-content';
import { Breadcrumb } from '@/components/site/breadcrumb';
import { CONSULTATION_ANCHOR, ConsultationSection } from '@/components/site/consultation-section';
import { ArrowLink, GoldLink, MovingArrow } from '@/components/site/links';
import { Reveal } from '@/components/site/reveal';
import { PageTitle, Section, SectionTitle } from '@/components/site/section';
import { SiteLink } from '@/components/site/site-link';
import { getI18n } from '@/lib/i18n/server';
import { PATHS, servicePath } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';
import { serviceList } from '@/lib/site/service-list';
import { localizeService, serviceBySlug } from '@/lib/site/services';

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => serviceList.map(({ slug }) => ({ slug }));

/** Chỉ có đúng tám dịch vụ; đường dẫn khác hiện trang 404 của website. */
async function getService({ params }: Props) {
  const service = serviceBySlug((await params).slug);
  if (!service) notFound();
  return localizeService(service, (await getI18n()).t);
}

export async function generateMetadata(props: Props) {
  const [service, { lang }] = await Promise.all([getService(props), getI18n()]);
  return pageMetadata({
    lang,
    title: service.name,
    description: service.intro,
    path: servicePath(service.slug),
    image: service.image.src,
  });
}

export default async function ServiceDetailPage(props: Props) {
  const [service, { t }] = await Promise.all([getService(props), getI18n()]);
  const lowerName = service.name.charAt(0).toLowerCase() + service.name.slice(1);

  return (
    <>
      <section className="bg-ink text-white">
        <div className="site-wrap pt-[clamp(32px,3.4vw,48px)] pb-[clamp(56px,6vw,88px)]">
          <div className="text-pale">
            <Breadcrumb
              parents={[
                { label: 'Trang chủ', href: PATHS.home },
                { label: 'Dịch vụ', href: PATHS.services },
              ]}
              current={service.name}
            />
          </div>
          <div className="mt-[clamp(24px,3vw,40px)] grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-x-20 gap-y-11">
            <div className="flex flex-col items-start gap-6 animate-unblur">
              <PageTitle>{service.name}</PageTitle>
              <p className="text-xl text-pretty text-pale">{service.intro}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-2">
                <GoldLink href={`#${CONSULTATION_ANCHOR}`}>{t('Nhận báo giá')}</GoldLink>
                <ArrowLink href="#quy-trinh" className="text-white" arrowClassName="text-gold">
                  {t('Xem quy trình')}
                </ArrowLink>
              </div>
            </div>
            <div className="relative h-[260px] tilt-right animate-rise-late pad:h-[460px]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                loading="eager"
                fetchPriority="high"
                placeholder="blur"
                sizes="(min-width: 1100px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="site-wrap py-[clamp(52px,8.4vw,120px)]">
        <ServiceContent service={service} />
      </div>

      <ConsultationSection
        title={t('Nhận báo giá {service}', { service: lowerName })}
        description={t(
          'Để lại thông tin, chúng tôi gọi lại để hỏi thêm về tình hình của doanh nghiệp rồi gửi báo giá bằng văn bản.',
        )}
        service={service.code}
      />

      <Section tone="mist">
        <Reveal className="flex flex-col gap-10">
          <SectionTitle className="text-ink">{t('Thường đi cùng dịch vụ này')}</SectionTitle>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-8">
            {service.related.map((related) => {
              const item = serviceList.find((s) => s.slug === related)!;
              return (
                <SiteLink
                  key={related}
                  href={servicePath(related)}
                  className="group flex flex-col gap-2.5 border-t border-ink pt-[22px]"
                >
                  <h3 className="flex items-center justify-between gap-3 text-2xl text-ink">
                    {t(item.name)}
                    <MovingArrow className="text-navy" />
                  </h3>
                  <p className="text-soft">{t(item.short)}</p>
                </SiteLink>
              );
            })}
          </div>
        </Reveal>
      </Section>
    </>
  );
}
