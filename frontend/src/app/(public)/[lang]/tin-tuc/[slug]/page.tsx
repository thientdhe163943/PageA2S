import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ViewCounter } from '@/components/news/view-counter';
import { ArticleBody, VideoFrame } from '@/components/shared/article-body';
import { Breadcrumb } from '@/components/site/breadcrumb';
import { JsonLd } from '@/components/site/json-ld';
import { ArrowLink } from '@/components/site/links';
import { PageTitle, Section, SectionTitle } from '@/components/site/section';
import { SiteLink } from '@/components/site/site-link';
import { SlimCta } from '@/components/site/slim-cta';
import { articleQueries } from '@/hooks/article-queries';
import { getServerQueryClient } from '@/lib/api/server-query';
import { DEFAULT_LANG, localePath } from '@/lib/i18n/lang';
import { getI18n } from '@/lib/i18n/server';
import { ARTICLE_CATEGORIES, categoryLabel, coverOf, coverPath } from '@/lib/site/articles';
import { company } from '@/lib/site/company';
import { articlePath, categoryPath, PATHS } from '@/lib/site/navigation';
import { pageMetadata, SITE_URL } from '@/lib/site/seo';
import { cn } from '@/lib/utils/cn';
import { formatDate } from '@/lib/utils/format';
import { articleHeadings } from '@/lib/utils/rich-content';
import { ApiError } from '@/types/api';
import type { PublishedArticle } from '@/types/articles';

type Props = { params: Promise<{ slug: string }> };

/** Dựng ở lần xem đầu tiên rồi giữ lại, làm mới tối đa mỗi phút một lần. */
export const revalidate = 60;
export const generateStaticParams = () => [];

async function getArticle({ params }: Props) {
  const { slug } = await params;
  const { lang } = await getI18n();
  try {
    return await getServerQueryClient().fetchQuery(articleQueries.bySlug(slug, lang));
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error; // lỗi khác thì giữ nguyên bản đã dựng trước đó, không biến thành trang 404
  }
}

/** Thẻ chỉ nhập bằng tiếng Việt nên không hiện ở bản dịch. */
const tagsOf = ({ lang, tags }: PublishedArticle) => (lang === DEFAULT_LANG ? tags : []);

export async function generateMetadata(props: Props) {
  const article = await getArticle(props);
  const { lang } = await getI18n();
  const cover = coverOf(article.coverImage);
  return pageMetadata({
    lang,
    langs: [DEFAULT_LANG, ...article.translatedLangs],
    title: article.title,
    description: article.summary,
    path: articlePath(article.slug),
    image: cover && coverPath(cover),
    article: {
      publishedTime: article.publishedAt ?? undefined,
      modifiedTime: article.updatedAt,
      tags: tagsOf(article),
    },
  });
}

export default async function ArticlePage(props: Props) {
  const article = await getArticle(props);
  const { lang, t } = await getI18n();
  const latest = await getServerQueryClient()
    .fetchQuery(articleQueries.latest(lang, 4))
    .catch(() => null);
  const next = latest?.data.filter((a) => a.id !== article.id).slice(0, 3) ?? [];
  const tags = tagsOf(article);
  const headings = articleHeadings(article.content);
  const cover = coverOf(article.coverImage);
  const category = ARTICLE_CATEGORIES.find((c) => c.code === article.category)!;
  const author = [article.authorName, article.authorTitle].filter(Boolean).join(', ');

  return (
    <>
      <ViewCounter slug={article.slug} />
      <article>
        <header>
          <div className="site-wrap pt-[clamp(28px,3vw,44px)] pb-[clamp(32px,4vw,56px)]">
            <div className="text-soft">
              <Breadcrumb
                parents={[
                  { label: 'Tin tức', href: PATHS.news },
                  { label: category.label, href: categoryPath(category.slug) },
                ]}
                current={article.title}
              />
            </div>
            {article.lang !== lang && (
              <p className="mt-6 border-l-3 border-gold bg-mist px-5 py-3">
                {t('Bài viết này chưa có bản dịch sang ngôn ngữ bạn chọn. Dưới đây là bản tiếng Việt.')}
              </p>
            )}
            <PageTitle className="mt-6 max-w-[1040px] text-[clamp(34px,4.4vw,64px)] leading-[1.18] text-ink animate-unblur">
              <span lang={article.lang}>{article.title}</span>
            </PageTitle>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 text-soft animate-rise">
              {author && <span>{author}</span>}
              {article.publishedAt && (
                <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, lang)}</time>
              )}
              <span>{t('{minutes} phút đọc', { minutes: article.readingMinutes })}</span>
            </div>
          </div>
          {cover && (
            <div className="relative h-[clamp(240px,36vw,540px)] tilt-wide animate-rise-late">
              <Image
                {...cover}
                alt=""
                fill
                loading="eager"
                fetchPriority="high"
                sizes="100vw"
                className="object-cover object-[50%_45%]"
              />
            </div>
          )}
        </header>
        <div
          className={cn(
            'site-wrap grid items-start py-[clamp(48px,6vw,88px)] desk:gap-22',
            headings.length > 1 && 'desk:grid-cols-[248px_minmax(0,1fr)]',
          )}
        >
          {headings.length > 1 && (
            <nav aria-label={t('Mục lục')} className="sticky top-29 flex flex-col gap-3 max-desk:hidden">
              <p className="font-semibold text-ink">{t('Trong bài này')}</p>
              <div className="flex flex-col border-t border-ink">
                {headings.map(({ id, text }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="flex min-h-12 items-center border-b border-line py-2 leading-snug text-navy transition-colors hover:bg-mist"
                  >
                    {text}
                  </a>
                ))}
              </div>
            </nav>
          )}
          <div className="max-w-[740px] min-w-0">
            {article.videoUrl && (
              <div className="mb-10">
                <VideoFrame src={article.videoUrl} title={article.title} />
              </div>
            )}
            <div lang={article.lang}>
              <ArticleBody content={article.content} lang={lang} />
            </div>
            {tags.length > 0 && (
              <p className="mt-9 text-base text-soft">
                <span className="font-semibold text-ink">{t('Chủ đề:')}</span> {tags.join(', ')}
              </p>
            )}
            <p className="mt-9 border-t border-line pt-5 text-base text-soft">
              {t('Bài viết cung cấp thông tin chung, không thay cho ý kiến tư vấn trong trường hợp cụ thể.')}
            </p>
          </div>
        </div>
        <JsonLd
          data={{
            '@type': 'Article',
            inLanguage: article.lang,
            headline: article.title,
            description: article.summary,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            mainEntityOfPage: SITE_URL + localePath(article.lang, articlePath(article.slug)),
            ...(cover && { image: SITE_URL + coverPath(cover) }),
            ...(article.authorName && { author: { '@type': 'Person', name: article.authorName } }),
            ...(tags.length > 0 && { keywords: tags.join(', ') }),
            publisher: { '@type': 'Organization', name: company.name },
          }}
        />
      </article>

      {next.length > 0 && (
        <Section tone="mist" innerClassName="flex flex-col gap-11">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <SectionTitle className="text-ink">{t('Đọc tiếp')}</SectionTitle>
            <ArrowLink href={PATHS.news}>{t('Tất cả bài viết')}</ArrowLink>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-10">
            {next.map((item) => (
              <SiteLink
                key={item.id}
                href={articlePath(item.slug)}
                className="group flex flex-col gap-3 border-t border-ink pt-[22px] text-ink"
              >
                <span className="font-semibold text-gold-deep">{t(categoryLabel(item.category))}</span>
                <h3
                  lang={item.lang}
                  className="text-[25px] leading-[1.34] text-balance decoration-1 underline-offset-4 group-hover:underline"
                >
                  {item.title}
                </h3>
                {item.publishedAt && (
                  <time dateTime={item.publishedAt} className="text-base text-soft">
                    {formatDate(item.publishedAt, lang)}
                  </time>
                )}
              </SiteLink>
            ))}
          </div>
        </Section>
      )}

      <SlimCta
        title={t('Cần người theo dõi hạn nộp giúp bạn?')}
        description={t('Dịch vụ kế toán thuế lập lịch riêng cho doanh nghiệp và nhắc trước mỗi kỳ khai.')}
      />
    </>
  );
}
