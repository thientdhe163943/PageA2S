'use client';

import Image from 'next/image';
import { useI18n } from '@/lib/i18n/lang-provider';
import { goldButton } from '@/components/site/links';
import { SiteLink } from '@/components/site/site-link';
import { usePublishedArticles } from '@/hooks/use-articles';
import { categoryLabel, coverOf, FALLBACK_COVER } from '@/lib/site/articles';
import { articlePath } from '@/lib/site/navigation';
import { cn } from '@/lib/utils/cn';
import { formatDate } from '@/lib/utils/format';
import type { ArticleCategory, PublishedArticleSummary } from '@/types/articles';

const zoomClass = 'object-cover transition-transform duration-600 ease-site group-hover:scale-103';

/** Danh sách bài kiểu tạp chí: một bài lớn đầu trang, các bài còn lại xếp lưới, tải thêm khi bấm. */
export function NewsBrowser({ category }: { category?: ArticleCategory }) {
  const { lang, t } = useI18n();
  const articles = usePublishedArticles(lang, category);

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

  const [lead, ...rest] = articles.data.pages.flatMap((page) => page.data);
  if (!lead) {
    return (
      <p className="max-w-[560px] py-[clamp(48px,8vw,112px)] text-2xl leading-normal font-light text-ink">
        {category ? t('Chuyên mục này chưa có bài viết.') : t('Bài viết đầu tiên đang được biên tập.')}{' '}
        {t('Trong lúc chờ, bạn có thể gửi câu hỏi để chuyên viên trả lời trực tiếp.')}
      </p>
    );
  }

  return (
    <div className="pt-[clamp(32px,4vw,56px)] pb-[clamp(52px,8.4vw,120px)]">
      <LeadArticle article={lead} />
      {rest.length > 0 && (
        <div className="mt-[clamp(48px,5.4vw,80px)] grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-x-10 gap-y-14">
          {rest.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
      {articles.hasNextPage && (
        <div className="mt-16 flex flex-col items-center gap-3">
          <button
            type="button"
            disabled={articles.isFetchingNextPage}
            onClick={() => void articles.fetchNextPage()}
            className="min-h-[54px] border border-navy px-[30px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white disabled:opacity-60"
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

function Meta({ article }: { article: PublishedArticleSummary }) {
  const { lang, t } = useI18n();
  return (
    <p className="text-base text-soft">
      {article.publishedAt && (
        <>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, lang)}</time>
          {' · '}
        </>
      )}
      {t('{minutes} phút đọc', { minutes: article.readingMinutes })}
    </p>
  );
}

const Category = ({ article }: { article: PublishedArticleSummary }) => (
  <span className="font-semibold text-gold-deep">{useI18n().t(categoryLabel(article.category))}</span>
);

const LeadArticle = ({ article }: { article: PublishedArticleSummary }) => (
  <SiteLink
    href={articlePath(article.slug)}
    className="group grid items-center gap-7 text-ink desk:grid-cols-[1.45fr_1fr] desk:gap-18"
  >
    <div className="relative h-[260px] overflow-hidden bg-mist tilt-left pad:h-[520px]">
      <Image
        {...(coverOf(article.coverImage) ?? FALLBACK_COVER)}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1100px) 55vw, 100vw"
        className={zoomClass}
      />
    </div>
    <div className="flex flex-col gap-[18px]">
      <Category article={article} />
      <h2
        lang={article.lang}
        className="text-[clamp(29px,3.1vw,45px)] leading-[1.24] font-light tracking-[-0.02em] text-balance"
      >
        {article.title}
      </h2>
      <p lang={article.lang} className="text-[19px] text-soft">
        {article.summary}
      </p>
      <Meta article={article} />
    </div>
  </SiteLink>
);

function ArticleCard({ article }: { article: PublishedArticleSummary }) {
  const cover = coverOf(article.coverImage);
  return (
    <SiteLink
      href={articlePath(article.slug)}
      className="group flex flex-col gap-3.5 border-t border-ink pt-5 text-ink"
    >
      {cover && (
        <div className="relative mb-1.5 h-[230px] overflow-hidden">
          <Image
            {...cover}
            alt=""
            fill
            sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 100vw"
            className={zoomClass}
          />
        </div>
      )}
      <Category article={article} />
      {/* Bài không có ảnh dùng tiêu đề lớn hơn để lưới vẫn có nhịp. */}
      <h2
        lang={article.lang}
        className={cn(
          cover ? 'text-[23px]' : 'text-[31px]',
          'leading-[1.32] tracking-[-0.01em] text-balance',
        )}
      >
        {article.title}
      </h2>
      <p lang={article.lang} className="text-soft">
        {article.summary}
      </p>
      <Meta article={article} />
    </SiteLink>
  );
}
