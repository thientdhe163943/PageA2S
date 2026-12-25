import { notFound } from 'next/navigation';
import { ServiceCards } from '@/components/services/service-cards';
import {
  CheckList,
  ContentBlocks,
  FaqList,
  NumberedList,
  ProblemTable,
} from '@/components/site/content-blocks';
import { CONSULTATION_ANCHOR, ConsultationSection } from '@/components/site/consultation-section';
import { DetailHero } from '@/components/site/detail-hero';
import { ArrowLink, GoldLink } from '@/components/site/links';
import { getI18n } from '@/lib/i18n/server';
import { industries } from '@/lib/site/industries';
import { industryBySlug } from '@/lib/site/industry-details';
import { industryPath, PATHS } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';

type Props = { params: Promise<{ slug: string }> };

const DOCUMENTS_ANCHOR = 'chung-tu';

export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

/** Chỉ có đúng bảy ngành; đường dẫn khác hiện trang 404 của website. */
async function getIndustry({ params }: Props) {
  const industry = industryBySlug((await params).slug, (await getI18n()).t);
  if (!industry) notFound();
  return industry;
}

export async function generateMetadata(props: Props) {
  const [industry, { lang }] = await Promise.all([getIndustry(props), getI18n()]);
  return pageMetadata({
    lang,
    title: industry.title,
    description: industry.intro,
    path: industryPath(industry.slug),
    image: industry.image.src,
  });
}

export default async function IndustryDetailPage(props: Props) {
  const [industry, { t }] = await Promise.all([getIndustry(props), getI18n()]);
  return (
    <>
      <DetailHero
        parents={[
          { label: 'Trang chủ', href: PATHS.home },
          { label: 'Ngành nghề', href: PATHS.industries },
        ]}
        current={industry.name}
        title={industry.title}
        intro={industry.intro}
        image={industry.image}
        imageAlt={industry.imageAlt}
      >
        <GoldLink href={`#${CONSULTATION_ANCHOR}`}>{t('Đăng ký tư vấn')}</GoldLink>
        <ArrowLink href={`#${DOCUMENTS_ANCHOR}`} className="text-white" arrowClassName="text-gold">
          {t('Xem chứng từ cần giữ')}
        </ArrowLink>
      </DetailHero>

      <div className="site-wrap py-[clamp(52px,8.4vw,120px)]">
        <ContentBlocks
          blocks={[
            {
              id: 'theo-doi',
              title: t('Việc cần theo dõi sát'),
              body: <NumberedList items={industry.focus} />,
            },
            {
              id: DOCUMENTS_ANCHOR,
              title: t('Chứng từ cần giữ'),
              body: (
                <CheckList
                  items={industry.documents}
                  className="grid gap-x-16 gap-y-4 border-t border-ink pt-6 pad:grid-cols-2"
                />
              ),
            },
            {
              id: 'van-de',
              nav: t('Vấn đề và giải pháp'),
              title: t('Vấn đề thường gặp và cách chúng tôi xử lý'),
              body: <ProblemTable problems={industry.problems} />,
            },
            { id: 'hoi-dap', title: t('Câu hỏi thường gặp'), body: <FaqList faqs={industry.faqs} /> },
          ]}
        />
      </div>

      <ConsultationSection
        title={t('Kể cho chúng tôi việc đang vướng')}
        description={t(
          'Chỉ cần tên và số điện thoại. Chuyên viên sẽ gọi lại và gợi ý dịch vụ phù hợp, kể cả khi bạn chưa cần đến chúng tôi.',
        )}
      />

      <ServiceCards title={t('Dịch vụ thường dùng trong ngành này')} slugs={industry.services} />
    </>
  );
}
