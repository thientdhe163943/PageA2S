import { ClosingCta } from '@/components/home/closing-cta';
import { Hero } from '@/components/home/hero';
import { IndustryExplorer } from '@/components/home/industry-explorer';
import { LatestArticles } from '@/components/home/latest-articles';
import { Partners } from '@/components/home/partners';
import { ProcessSteps } from '@/components/home/process-steps';
import { ServiceGrid } from '@/components/home/service-grid';
import { Stats } from '@/components/home/stats';
import { Testimonials } from '@/components/home/testimonials';
import { WhyUs } from '@/components/home/why-us';
import { articleQueries } from '@/hooks/article-queries';
import { getServerQueryClient } from '@/lib/api/server-query';
import { getI18n } from '@/lib/i18n/server';
import { company } from '@/lib/site/company';
import { PATHS } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';

/** Dựng sẵn rồi làm mới tối đa mỗi phút một lần, để bài vừa đăng sớm xuất hiện. */
export const revalidate = 60;

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  const title = t('{company}: dịch vụ kế toán, thuế và tư vấn tài chính', { company: company.name });
  return {
    ...pageMetadata({
      lang,
      title,
      description: t(
        'Kế toán trọn gói, kế toán thuế, báo cáo tài chính, quyết toán thuế và thành lập doanh nghiệp cho nhiều ngành nghề tại Việt Nam.',
      ),
      path: PATHS.home,
    }),
    title: { absolute: title },
  };
}

export default async function HomePage() {
  const { lang } = await getI18n();
  // API lỗi thì trang chủ vẫn mở được, chỉ thiếu mục bài viết.
  const latest = await getServerQueryClient()
    .fetchQuery(articleQueries.latest(lang, 3))
    .catch(() => null);

  return (
    <>
      <Hero />
      <IndustryExplorer />
      <ServiceGrid />
      <WhyUs />
      <Stats />
      <ProcessSteps />
      <Testimonials />
      <Partners />
      <LatestArticles articles={latest?.data ?? []} />
      <ClosingCta />
    </>
  );
}
