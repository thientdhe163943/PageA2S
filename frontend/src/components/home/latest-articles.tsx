import { ArticleTiles } from '@/components/news/article-tiles';
import pen from '@/assets/site/objects/pen.webp';
import { Drift } from '@/components/site/drift';
import { Letters } from '@/components/site/letters';
import { ArrowLink } from '@/components/site/links';
import { Reveal } from '@/components/site/reveal';
import { Section } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';
import type { PublishedArticleSummary } from '@/types/articles';

/** Ba bài mới nhất. Chưa có bài nào được đăng thì cả mục không hiện. */
export async function LatestArticles({ articles }: { articles: PublishedArticleSummary[] }) {
  if (articles.length === 0) return null;
  const { t } = await getI18n();

  return (
    <Section
      backdrop={
        <Drift
          image={pen}
          from="right"
          className="top-[110px] right-[5%] w-[300px] -rotate-[24deg] max-[1360px]:hidden [&:lang(ja)]:max-edge:hidden edge:top-[46%] edge:right-auto edge:-left-24 edge:[--drift-from:-1] edge:w-[calc(var(--edge-width)+30px)] edge:-rotate-[58deg]"
        />
      }
    >
      <Reveal className="flex flex-col gap-[clamp(32px,3.6vw,52px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="flex max-w-[860px] flex-col items-start gap-4">
            <p className="bg-gold/25 px-5 py-1.5 text-base font-semibold text-navy uppercase">
              {t('Blog và tin tức')}
            </p>
            <h2 className="text-[clamp(32px,3.9vw,56px)] leading-[1.24] font-bold text-balance text-ink">
              <Letters text={t('Tin tức mới nhất, cập nhật kịp thời')} />
            </h2>
          </div>
          <ArrowLink href={PATHS.news}>{t('Tất cả bài viết')}</ArrowLink>
        </div>
        <ArticleTiles articles={articles} />
      </Reveal>
    </Section>
  );
}
