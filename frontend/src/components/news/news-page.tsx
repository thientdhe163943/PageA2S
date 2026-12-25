import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { SiteLink } from '@/components/site/site-link';
import { SlimCta } from '@/components/site/slim-cta';
import { articleQueries, type PublishedArticleFilter } from '@/hooks/article-queries';
import { getServerQueryClient } from '@/lib/api/server-query';
import { getI18n } from '@/lib/i18n/server';
import { ARTICLE_CATEGORIES } from '@/lib/site/articles';
import { categoryPath, PATHS } from '@/lib/site/navigation';
import { cn } from '@/lib/utils/cn';
import type { ArticleCategory } from '@/types/articles';
import { NewsBanner } from './news-banner';
import { NewsBrowser } from './news-browser';
import { NewsSidebar } from './news-sidebar';

const TABS: { label: string; href: string; code?: ArticleCategory }[] = [
  { label: 'Tất cả', href: PATHS.news },
  ...ARTICLE_CATEGORIES.map(({ code, slug, label }) => ({ label, href: categoryPath(slug), code })),
];

/**
 * Trang tin tức, dùng cho "Tất cả", từng chuyên mục và kết quả tìm kiếm. Mỗi chuyên mục là một địa chỉ riêng để chia
 * sẻ được.
 */
export async function NewsPage({ category, search }: PublishedArticleFilter) {
  const { lang, t } = await getI18n();
  const queryClient = getServerQueryClient();
  // prefetch không ném lỗi: API chưa sẵn sàng thì trình duyệt tự tải lại và báo lỗi nếu cần.
  await queryClient.prefetchInfiniteQuery(articleQueries.published(lang, { category, search }));
  const current = search ? undefined : TABS.find((tab) => tab.code === category);

  return (
    <>
      <NewsBanner
        centered
        title={t(search ? 'Kết quả tìm kiếm' : category ? (current?.label ?? 'Tin tức') : 'Tin tức')}
      />
      <div className="site-wrap pt-[clamp(32px,4.6vw,64px)] pb-[clamp(52px,8.4vw,120px)]">
        <nav aria-label={t('Chuyên mục')} className="flex flex-wrap gap-2.5">
          {TABS.map((tab) => (
            <SiteLink
              key={tab.href}
              href={tab.href}
              aria-current={tab === current ? 'page' : undefined}
              className={cn(
                'inline-flex min-h-11 items-center px-5 font-medium transition-colors',
                tab === current ? 'bg-navy text-white' : 'bg-mist text-navy hover:bg-gold hover:text-ink',
              )}
            >
              {t(tab.label)}
            </SiteLink>
          ))}
        </nav>
        <div className="mt-[clamp(24px,2.8vw,40px)] grid gap-x-7 gap-y-14 desk:grid-cols-[minmax(0,1fr)_minmax(320px,400px)]">
          <div className="min-w-0">
            {search && (
              <p className="mb-7 text-xl text-ink">{t('Bài viết có “{query}”', { query: search })}</p>
            )}
            <HydrationBoundary state={dehydrate(queryClient)}>
              <NewsBrowser category={category} search={search} />
            </HydrationBoundary>
          </div>
          <NewsSidebar search={search} />
        </div>
      </div>
      <SlimCta
        title={t('Bài viết chưa trả lời đúng trường hợp của bạn?')}
        description={t('Gửi câu hỏi, chuyên viên sẽ xem tình huống cụ thể và gọi lại.')}
        action={t('Hỏi chuyên viên')}
      />
    </>
  );
}
