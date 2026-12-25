import { ConsultationSection } from '@/components/site/consultation-section';
import { MovingArrow } from '@/components/site/links';
import { Reveal } from '@/components/site/reveal';
import { PageIntro, Section, SectionTitle } from '@/components/site/section';
import { SiteLink } from '@/components/site/site-link';
import { getI18n } from '@/lib/i18n/server';
import { industries } from '@/lib/site/industries';
import { industryPath, PATHS } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({
    lang,
    title: t('Ngành nghề'),
    description: t(
      'Kế toán cho thương mại, sản xuất, xây dựng, công nghệ, dịch vụ, nhà hàng và khách sạn: việc cần theo dõi, chứng từ cần giữ, lỗi thường gặp.',
    ),
    path: PATHS.industries,
  });
}

const QUESTIONS = [
  [
    'Tiền về từ đâu?',
    'Bán lẻ, bán theo hợp đồng, qua sàn hay cho khách nước ngoài. Câu trả lời quyết định cách ghi doanh thu.',
  ],
  [
    'Chi phí lớn nhất là gì?',
    'Hàng hóa, nguyên liệu, nhân công hay thuê ngoài, và hiện đã có chứng từ đến đâu.',
  ],
  ['Ai đang giữ chứng từ?', 'Một người phụ trách, hay nằm rải rác ở cửa hàng, công trình, chi nhánh.'],
  ['Hạn nộp gần nhất là khi nào?', 'Chúng tôi làm trước phần gấp, rồi mới sắp xếp lại phần còn lại.'],
];

export default async function IndustriesPage() {
  const { t } = await getI18n();
  return (
    <>
      <section className="site-wrap pt-[clamp(48px,6vw,88px)] pb-[clamp(52px,8.4vw,120px)]">
        <PageIntro title={t('Mỗi ngành có một cách ghi sổ riêng')}>
          {t('Chọn ngành của bạn để xem việc cần theo dõi sát, chứng từ cần giữ và lỗi thường gặp.')}
        </PageIntro>
        <ul className="mt-[clamp(48px,5vw,72px)] border-b border-ink">
          {industries.map(({ slug, name, points }) => (
            <li key={slug} className="border-t border-line first:border-ink">
              <SiteLink
                href={industryPath(slug)}
                className="group grid items-start gap-x-8 gap-y-4 py-[34px] transition-colors hover:bg-mist desk:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_150px]"
              >
                <h2 className="text-[clamp(24px,2.2vw,31px)] leading-[1.28] font-light text-ink">
                  {t(name)}
                </h2>
                <ul className="flex flex-col gap-1 text-soft">
                  {points.map((point) => (
                    <li key={point}>{t(point)}</li>
                  ))}
                </ul>
                <span className="inline-flex min-h-8 items-center gap-2 font-semibold whitespace-nowrap text-navy">
                  {t('Xem chi tiết')} <MovingArrow className="size-4" />
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>

      <Section tone="mist">
        <Reveal className="flex flex-col gap-13">
          <SectionTitle className="text-ink">{t('Bốn điều chúng tôi hỏi trước khi nhận việc')}</SectionTitle>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-x-10 gap-y-9">
            {QUESTIONS.map(([question, reason]) => (
              <div key={question} className="flex flex-col gap-2.5 border-t border-ink pt-[22px]">
                <dt className="text-2xl leading-snug text-ink">{t(question!)}</dt>
                <dd className="text-soft">{t(reason!)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <ConsultationSection
        title={t('Không thấy ngành của bạn?')}
        description={t(
          'Để lại số điện thoại và mô tả ngắn việc kinh doanh. Chúng tôi sẽ nói rõ có phù hợp để nhận hay không.',
        )}
      />
    </>
  );
}
