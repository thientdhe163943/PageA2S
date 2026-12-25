'use client';

import Image from 'next/image';
import { Icon } from '@/components/site/icons';
import { goldButton } from '@/components/site/links';
import { SiteLink } from '@/components/site/site-link';
import type { PublishedArticleFilter } from '@/hooks/article-queries';
import { usePublishedArticles } from '@/hooks/use-articles';
import { useI18n } from '@/lib/i18n/lang-provider';
import { categoryLabel, coverOf, FALLBACK_COVER } from '@/lib/site/articles';
import { articlePath } from '@/lib/site/navigation';
import { formatDate } from '@/lib/utils/format';
import type { PublishedArticleSummary } from '@/types/articles';

/** Danh sách bài: mỗi bài một thẻ lớn xếp dọc, tải thêm khi bấm. */
export function NewsBrowser({ category, search }: PublishedArticleFilter) {
  const { lang, t } = useI18n();
  const articles = usePublishedArticles(lang, { category, search });

  if (articles.isPending) {
    return (
      <p role="status" className="py-24 text-center text-soft">
        {t('Đang tải bài viết…')}
      </p>
    );
  }
  if (articles.isError && !articles.data) {
    return (
      <div role="alert" className="flex flex-col items-center gap-5 py-24 text-center">
        <p>
          {t('Chưa tải được bài viết.')} {t(articles.error.message)}
        </p>
        <button type="button" onClick={() => void articles.refetch()} className={goldButton}>
          {t('Thử lại')}
        </button>
      </div>
    );
  }

  const items = articles.data.pages.flatMap((page) => page.data);
  if (items.length === 0) {
    return (
      <p className="max-w-[620px] py-[clamp(24px,4vw,56px)] text-2xl leading-normal text-ink">
        {search
          ? t('Chưa có bài viết nào khớp. Hãy thử từ khóa ngắn hơn.')
          : category
            ? t('Chuyên mục này chưa có bài viết.')
            : t('Bài viết đầu tiên đang được biên tập.')}{' '}
        {t('Trong lúc chờ, bạn có thể gửi câu hỏi để chuyên viên trả lời trực tiếp.')}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-[clamp(24px,2.2vw,32px)]">
      {items.map((article, index) => (
        <ArticleCard key={article.id} article={article} isFirst={index === 0} />
      ))}
      {articles.hasNextPage && (
        <div className="mt-6 flex flex-col items-center gap-3">
          <button
            type="button"
            disabled={articles.isFetchingNextPage}
            onClick={() => void articles.fetchNextPage()}
            className="min-h-[58px] border-2 border-navy px-[30px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white disabled:opacity-60"
          >
            {articles.isFetchingNextPage ? t('Đang tải…') : t('Xem thêm bài viết')}
          </button>
          {articles.isFetchNextPageError && (
            <p role="alert" className="text-alert">
              {t(articles.error?.message ?? '')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function ArticleCard({ article, isFirst }: { article: PublishedArticleSummary; isFirst: boolean }) {
  const { lang, t } = useI18n();
  return (
    <article className="group relative overflow-hidden bg-white shadow-[0_6px_36px_rgb(6_22_43/0.1)]">
      <div className="relative aspect-16/9 overflow-hidden bg-mist">
        <Image
          {...(coverOf(article.coverImage) ?? FALLBACK_COVER)}
          alt=""
          fill
          {...(isFirst && { loading: 'eager', fetchPriority: 'high' })}
          sizes="(min-width: 1180px) 62vw, 100vw"
          className="object-cover transition-transform duration-600 ease-site group-hover:scale-103"
        />
      </div>
      <div className="flex flex-col items-start p-[clamp(20px,2.8vw,40px)]">
        <p className="w-full border-b border-line pb-4 text-base text-soft">
          <span className="font-semibold text-gold-deep">{t(categoryLabel(article.category))}</span>
          {article.publishedAt && (
            <>
              {' · '}
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, lang)}</time>
            </>
          )}
          {' · '}
          <span className="whitespace-nowrap">
            {t('{minutes} phút đọc', { minutes: article.readingMinutes })}
          </span>
        </p>
        <h2
          lang={article.lang}
          className="mt-5 text-[clamp(24px,2.3vw,32px)] leading-[1.3] font-bold text-ink"
        >
          {/* Vùng bấm phủ cả thẻ */}
          <SiteLink
            href={articlePath(article.slug)}
            className="transition-colors after:absolute after:inset-0 group-hover:text-gold-deep"
          >
            {article.title}
          </SiteLink>
        </h2>
        <p lang={article.lang} className="mt-3 text-[clamp(17px,1.4vw,19px)] text-soft">
          {article.summary}
        </p>
        <MoreLabel>{t('Xem thêm')}</MoreLabel>
      </div>
    </article>
  );
}

/** Hình nút hai phần: chữ và ô mũi tên. Cả thẻ đã là một link nên phần này chỉ để nhìn. */
const MoreLabel = ({ children }: { children: React.ReactNode }) => (
  <span aria-hidden className="mt-7 inline-flex h-14 items-stretch">
    <span className="flex items-center bg-navy px-7 font-semibold text-white">{children}</span>
    <span className="flex w-14 items-center justify-center border-4 border-navy text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
      <Icon name="next" stroke={2.4} className="size-5" />
    </span>
  </span>
);
