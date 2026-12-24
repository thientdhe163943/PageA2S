import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { PageTitle } from '@/components/site/section';
import { SiteLink } from '@/components/site/site-link';
import { SlimCta } from '@/components/site/slim-cta';
import { articleQueries } from '@/hooks/article-queries';
import { getServerQueryClient } from '@/lib/api/server-query';
import { getI18n } from '@/lib/i18n/server';
import { ARTICLE_CATEGORIES } from '@/lib/site/articles';
import { categoryPath, PATHS } from '@/lib/site/navigation';
import { cn } from '@/lib/utils/cn';
import type { ArticleCategory } from '@/types/articles';
import { NewsBrowser } from './news-browser';

const TABS: { label: string; href: string; code?: ArticleCategory }[] = [
  { label: 'Tất cả', href: PATHS.news },
  ...ARTICLE_CATEGORIES.map(({ code, slug, label }) => ({ label, href: categoryPath(slug), code })),
];

/** Trang tin tức, dùng cho "Tất cả" và từng chuyên mục. Mỗi chuyên mục là một địa chỉ riêng để chia sẻ được. */
export async function NewsPage({ category }: { category?: ArticleCategory }) {
  const { lang, t } = await getI18n();
  const queryClient = getServerQueryClient();
  // prefetch không ném lỗi: API chưa sẵn sàng thì trình duyệt tự tải lại và báo lỗi nếu cần.
  await queryClient.prefetchInfiniteQuery(articleQueries.published(lang, category));
  const current = TABS.find((tab) => tab.code === category)!;

  return (
    <>
      <div className="site-wrap pt-[clamp(40px,4.6vw,68px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <PageTitle className="text-ink animate-unblur">
            {t(category ? current.label : 'Tin tức và kiến thức')}
          </PageTitle>
          <p className="flex-[0_1_400px] text-[19px] text-soft animate-rise">
            {t('Quy định mới và kinh nghiệm thực tế, viết để chủ doanh nghiệp đọc là hiểu.')}
          </p>
        </div>
        <nav
          aria-label={t('Chuyên mục')}
          className="mt-[clamp(28px,3.4vw,48px)] flex gap-8 overflow-x-auto border-b border-ink [scrollbar-width:none]"
        >
          {TABS.map((tab) => {
            const active = tab === current;
            return (
              <SiteLink
                key={tab.href}
                href={tab.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-[54px] flex-none items-center border-b-3 whitespace-nowrap transition-colors focus-visible:-outline-offset-2',
                  active
                    ? 'border-gold-deep font-semibold text-ink'
                    : 'border-transparent font-medium text-soft hover:text-ink',
                )}
              >
                {t(tab.label)}
              </SiteLink>
            );
          })}
        </nav>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <NewsBrowser category={category} />
        </HydrationBoundary>
      </div>
      <SlimCta
        title={t('Bài viết chưa trả lời đúng trường hợp của bạn?')}
        description={t('Gửi câu hỏi, chuyên viên sẽ xem tình huống cụ thể và gọi lại.')}
        action={t('Hỏi chuyên viên')}
      />
    </>
  );
}
