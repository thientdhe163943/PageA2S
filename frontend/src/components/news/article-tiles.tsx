import Image from 'next/image';
import { Icon } from '@/components/site/icons';
import { SiteLink } from '@/components/site/site-link';
import { getI18n } from '@/lib/i18n/server';
import { categoryLabel, coverOf, FALLBACK_COVER } from '@/lib/site/articles';
import { articlePath } from '@/lib/site/navigation';
import { formatDate } from '@/lib/utils/format';
import type { PublishedArticleSummary } from '@/types/articles';

/** Ba bài xếp ngang: ô chữ trắng nằm đè lên góc dưới ảnh. Dùng ở trang chủ và cuối mỗi bài viết. */
export async function ArticleTiles({ articles }: { articles: PublishedArticleSummary[] }) {
  const { lang, t } = await getI18n();
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-x-[clamp(24px,2.9vw,42px)] gap-y-12">
      {articles.map((article) => (
        <article key={article.id} data-reveal-item className="group relative flex flex-col">
          <div className="relative aspect-3/2 overflow-hidden">
            <Image
              {...(coverOf(article.coverImage) ?? FALLBACK_COVER)}
              alt=""
              fill
              sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 100vw"
              className="object-cover transition-transform duration-600 ease-site group-hover:scale-105"
            />
          </div>
          {/* Nền của ô chữ lấy theo nền của mục chứa nó, để ô như khoét vào ảnh. */}
          <div className="relative -mt-16 ml-10 flex flex-1 flex-col items-start gap-3 bg-(--tile-bg,white) pt-6 pl-6">
            <p className="text-base text-soft">
              <span className="font-semibold text-gold-deep">{t(categoryLabel(article.category))}</span>
              {article.publishedAt && (
                <>
                  {' · '}
                  <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, lang)}</time>
                </>
              )}
            </p>
            <h3
              lang={article.lang}
              className="text-[clamp(21px,1.8vw,26px)] leading-[1.32] font-bold text-ink"
            >
              {/* Vùng bấm phủ cả thẻ */}
              <SiteLink
                href={articlePath(article.slug)}
                className="decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
              >
                {article.title}
              </SiteLink>
            </h3>
            <span
              aria-hidden
              className="mt-auto inline-flex items-center gap-3 pt-2 font-semibold text-soft uppercase"
            >
              {t('Xem thêm')}
              <span className="flex size-11 items-center justify-center rounded-full bg-navy text-white transition-[background-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:bg-gold group-hover:text-ink">
                <Icon name="upRight" stroke={2.2} />
              </span>
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
