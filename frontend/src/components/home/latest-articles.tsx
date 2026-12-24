import Image from 'next/image';
import { ArrowLink } from '@/components/site/links';
import { Reveal } from '@/components/site/reveal';
import { Section, SectionTitle } from '@/components/site/section';
import { SiteLink } from '@/components/site/site-link';
import { getI18n } from '@/lib/i18n/server';
import { ARTICLE_CATEGORIES, categoryLabel, coverOf, FALLBACK_COVER } from '@/lib/site/articles';
import { articlePath, categoryPath, PATHS } from '@/lib/site/navigation';
import { formatDate } from '@/lib/utils/format';
import type { PublishedArticleSummary } from '@/types/articles';

/** Ba bài mới nhất. Chưa có bài nào được đăng thì cả mục không hiện. */
export async function LatestArticles({ articles }: { articles: PublishedArticleSummary[] }) {
  const [lead, ...rest] = articles;
  if (!lead) return null;
  const { lang, t } = await getI18n();

  return (
    <Section>
      <Reveal className="flex flex-col gap-14">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <SectionTitle className="text-ink">{t('Góc nhìn chuyên môn')}</SectionTitle>
          <ArrowLink href={PATHS.news}>{t('Tất cả bài viết')}</ArrowLink>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-x-16 gap-y-12 text-ink">
          <SiteLink href={articlePath(lead.slug)} className="group flex flex-col gap-5">
            <div className="relative h-[clamp(240px,27vw,380px)] overflow-hidden tilt-left">
              <Image
                {...(coverOf(lead.coverImage) ?? FALLBACK_COVER)}
                alt=""
                fill
                sizes="(min-width: 1100px) 45vw, 100vw"
                className="object-cover transition-transform duration-600 ease-site group-hover:scale-103"
              />
            </div>
            <span className="font-semibold text-gold-deep">{t(categoryLabel(lead.category))}</span>
            <h3 lang={lead.lang} className="text-[clamp(26px,2.4vw,34px)] leading-[1.28] tracking-[-0.01em]">
              {lead.title}
            </h3>
            {lead.publishedAt && (
              <time dateTime={lead.publishedAt} className="text-soft">
                {formatDate(lead.publishedAt, lang)}
              </time>
            )}
          </SiteLink>
          <div className="flex flex-col">
            {rest.map((article) => (
              <SiteLink
                key={article.id}
                href={articlePath(article.slug)}
                className="group flex flex-col gap-3 border-t border-ink py-8"
              >
                <span className="font-semibold text-gold-deep">{t(categoryLabel(article.category))}</span>
                <h3
                  lang={article.lang}
                  className="text-[clamp(22px,1.9vw,27px)] leading-[1.33] decoration-1 underline-offset-4 group-hover:underline"
                >
                  {article.title}
                </h3>
                {article.publishedAt && (
                  <time dateTime={article.publishedAt} className="text-soft">
                    {formatDate(article.publishedAt, lang)}
                  </time>
                )}
              </SiteLink>
            ))}
            <nav aria-label={t('Xem theo chủ đề')} className="mt-auto border-t border-ink pt-7">
              <p className="mb-2 font-semibold">{t('Xem theo chủ đề')}</p>
              <div className="flex flex-wrap gap-x-7">
                {ARTICLE_CATEGORIES.map(({ code, slug, label }) => (
                  <SiteLink
                    key={code}
                    href={categoryPath(slug)}
                    className="inline-flex min-h-11 items-center text-navy hover:text-gold-deep"
                  >
                    {t(label)}
                  </SiteLink>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
