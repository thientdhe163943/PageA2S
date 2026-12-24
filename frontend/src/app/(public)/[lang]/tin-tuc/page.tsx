import { NewsPage } from '@/components/news/news-page';
import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';

export const revalidate = 60;

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({
    lang,
    title: t('Tin tức và kiến thức'),
    description: t('Quy định thuế mới, kiến thức kế toán và kinh nghiệm thực tế dành cho chủ doanh nghiệp.'),
    path: PATHS.news,
  });
}

export default function AllNewsPage() {
  return <NewsPage />;
}
