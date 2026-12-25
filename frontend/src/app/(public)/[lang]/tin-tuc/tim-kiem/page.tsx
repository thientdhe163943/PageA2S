import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { NewsPage } from '@/components/news/news-page';
import { localePath } from '@/lib/i18n/lang';
import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  // Kết quả tìm kiếm không phải nội dung riêng nên không đưa lên máy tìm kiếm.
  return { title: t('Kết quả tìm kiếm'), robots: { index: false } };
}

/** Kết quả tìm bài viết. Chưa gõ gì thì về trang tin tức. */
export default async function NewsSearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const search = (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 100);
  if (!search) redirect(localePath((await getI18n()).lang, PATHS.news));
  return <NewsPage search={search} />;
}
