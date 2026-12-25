import { notFound } from 'next/navigation';
import { ServiceCards } from '@/components/services/service-cards';
import { ServiceContent } from '@/components/services/service-content';
import { CONSULTATION_ANCHOR, ConsultationSection } from '@/components/site/consultation-section';
import { DetailHero } from '@/components/site/detail-hero';
import { ArrowLink, GoldLink } from '@/components/site/links';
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
      <DetailHero
        parents={[
          { label: 'Trang chủ', href: PATHS.home },
          { label: 'Dịch vụ', href: PATHS.services },
        ]}
        current={service.name}
        title={service.name}
        intro={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
      >
        <GoldLink href={`#${CONSULTATION_ANCHOR}`}>{t('Nhận báo giá')}</GoldLink>
        <ArrowLink href="#quy-trinh" className="text-white" arrowClassName="text-gold">
          {t('Xem quy trình')}
        </ArrowLink>
      </DetailHero>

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

      <ServiceCards title={t('Thường đi cùng dịch vụ này')} slugs={service.related} />
    </>
  );
}
