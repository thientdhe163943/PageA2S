import { ConsultationSection } from '@/components/site/consultation-section';
import { Icon } from '@/components/site/icons';
import { ArrowLink, MovingArrow } from '@/components/site/links';
import { Reveal } from '@/components/site/reveal';
import { PageIntro, Section, SectionTitle } from '@/components/site/section';
import { SiteLink } from '@/components/site/site-link';
import { getI18n } from '@/lib/i18n/server';
import { PATHS, servicePath } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';
import { serviceList } from '@/lib/site/service-list';

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({
    lang,
    title: t('Dịch vụ'),
    description: t(
      'Tám dịch vụ kế toán, thuế và tư vấn tài chính: từ ngày thành lập doanh nghiệp đến kỳ quyết toán thuế.',
    ),
    path: PATHS.services,
  });
}

const SITUATIONS = [
  { title: 'Tôi sắp mở công ty', slugs: ['thanh-lap-doanh-nghiep', 'ke-toan-tron-goi'] },
  { title: 'Tôi đã có kế toán nội bộ', slugs: ['ra-soat-so-sach', 'quyet-toan-thue'] },
  {
    title: 'Tôi sắp làm việc với đoàn kiểm tra thuế',
    slugs: ['ra-soat-so-sach', 'tu-van-phap-ly-thue'],
  },
  { title: 'Tôi cần vay vốn hoặc gọi vốn', slugs: ['bao-cao-tai-chinh', 'tu-van-tai-chinh'] },
];

export default async function ServicesPage() {
  const { t } = await getI18n();
  return (
    <>
      <section className="site-wrap pt-[clamp(48px,6vw,88px)] pb-[clamp(52px,8.4vw,120px)]">
        <PageIntro title={t('Tám dịch vụ, từ ngày thành lập đến kỳ quyết toán')}>
          {t('Chọn một việc cần làm ngay, hoặc giao trọn phần kế toán và thuế cho chúng tôi.')}
        </PageIntro>
        <ul className="mt-[clamp(48px,5vw,72px)] border-b border-ink">
          {serviceList.map(({ slug, icon, name, short, fit }) => (
            <li key={slug} className="border-t border-line first:border-ink">
              <SiteLink
                href={servicePath(slug)}
                className="group grid items-start gap-x-8 gap-y-4 py-[34px] transition-colors hover:bg-mist pad:grid-cols-[48px_minmax(0,1fr)] desk:grid-cols-[72px_minmax(0,1fr)_minmax(0,1.35fr)_150px]"
              >
                <Icon name={icon} stroke={1.5} className="size-10 text-navy" />
                <h2 className="text-[clamp(24px,2.2vw,31px)] leading-[1.28] font-light text-ink">
                  {t(name)}
                </h2>
                <div className="flex flex-col gap-2.5 pad:max-desk:col-start-2">
                  <p>{t(short)}</p>
                  <p className="text-soft">
                    <span className="font-semibold text-gold-deep">{t('Phù hợp khi')}</span> {t(fit)}
                  </p>
                </div>
                <span className="inline-flex min-h-8 items-center gap-2 font-semibold whitespace-nowrap text-navy pad:max-desk:col-start-2">
                  {t('Xem chi tiết')} <MovingArrow className="size-4" />
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>

      <Section tone="mist">
        <Reveal className="flex flex-col gap-13">
          <SectionTitle className="text-ink">{t('Chưa chắc mình cần dịch vụ nào?')}</SectionTitle>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-x-10 gap-y-11">
            {SITUATIONS.map(({ title, slugs }) => (
              <div key={title} className="flex flex-col gap-[18px] border-t border-ink pt-[22px]">
                <h3 className="text-[25px] leading-[1.34] font-light text-ink pad:min-h-[68px]">
                  {t(title)}
                </h3>
                <div className="flex flex-col">
                  {serviceList
                    .filter((s) => slugs.includes(s.slug))
                    .sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug))
                    .map(({ slug, name }) => (
                      <ArrowLink
                        key={slug}
                        href={servicePath(slug)}
                        className="flex min-h-12 justify-between"
                      >
                        {t(name)}
                      </ArrowLink>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      <ConsultationSection
        title={t('Kể cho chúng tôi việc đang vướng')}
        description={t(
          'Chỉ cần tên và số điện thoại. Chuyên viên sẽ gọi lại và gợi ý dịch vụ phù hợp, kể cả khi bạn chưa cần đến chúng tôi.',
        )}
      />
    </>
  );
}
