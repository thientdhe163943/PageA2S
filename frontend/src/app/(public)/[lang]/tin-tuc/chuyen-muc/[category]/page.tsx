import { notFound } from 'next/navigation';
import { NewsPage } from '@/components/news/news-page';
import { getI18n } from '@/lib/i18n/server';
import { ARTICLE_CATEGORIES } from '@/lib/site/articles';
import { categoryPath } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';

type Props = { params: Promise<{ category: string }> };

export const revalidate = 60;
export const generateStaticParams = () => ARTICLE_CATEGORIES.map(({ slug }) => ({ category: slug }));

async function categoryOf({ params }: Props) {
  const { category } = await params;
  return ARTICLE_CATEGORIES.find((c) => c.slug === category) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const { slug, label } = await categoryOf(props);
  const { lang, t } = await getI18n();
  return pageMetadata({
    lang,
    title: t(label),
    description: t('Các bài viết thuộc chuyên mục {category}, dành cho chủ doanh nghiệp và kế toán.', {
      category: t(label),
    }),
    path: categoryPath(slug),
  });
}

export default async function CategoryPage(props: Props) {
  const { code } = await categoryOf(props);
  return <NewsPage category={code} />;
}
