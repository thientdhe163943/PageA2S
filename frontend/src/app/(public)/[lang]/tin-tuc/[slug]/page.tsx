import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArticleTiles } from '@/components/news/article-tiles';
import { NewsBanner } from '@/components/news/news-banner';
import { NewsSidebar, SidebarBox } from '@/components/news/news-sidebar';
import { ViewCounter } from '@/components/news/view-counter';
import { ArticleBody, VideoFrame } from '@/components/shared/article-body';
import { Breadcrumb } from '@/components/site/breadcrumb';
import { JsonLd } from '@/components/site/json-ld';
import { ArrowLink } from '@/components/site/links';
import { Section, SectionTitle } from '@/components/site/section';
import { SlimCta } from '@/components/site/slim-cta';
import { articleQueries } from '@/hooks/article-queries';
import { getServerQueryClient } from '@/lib/api/server-query';
import { DEFAULT_LANG, localePath } from '@/lib/i18n/lang';
import { getI18n } from '@/lib/i18n/server';
import { ARTICLE_CATEGORIES, coverOf, coverPath } from '@/lib/site/articles';
import { company } from '@/lib/site/company';
import { articlePath, categoryPath, PATHS } from '@/lib/site/navigation';
import { pageMetadata, SITE_URL } from '@/lib/site/seo';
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
        <NewsBanner
          title={article.title}
          lang={article.lang}
          above={
            <div className="text-pale">
              <Breadcrumb
                parents={[
                  { label: 'Tin tức', href: PATHS.news },
                  { label: category.label, href: categoryPath(category.slug) },
                ]}
                current={article.title}
              />
            </div>
          }
        >
          <div className="flex flex-wrap gap-x-7 gap-y-1 text-pale">
            {author && <span>{author}</span>}
            {article.publishedAt && (
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, lang)}</time>
            )}
            <span>{t('{minutes} phút đọc', { minutes: article.readingMinutes })}</span>
          </div>
        </NewsBanner>
        <div className="site-wrap grid gap-x-10 gap-y-14 pt-[clamp(32px,5.6vw,80px)] pb-[clamp(48px,6vw,88px)] desk:grid-cols-[minmax(0,1fr)_minmax(320px,400px)]">
          <div className="min-w-0">
            {article.lang !== lang && (
              <p className="mb-8 border-l-3 border-gold bg-mist px-5 py-3">
                {t('Bài viết này chưa có bản dịch sang ngôn ngữ bạn chọn. Dưới đây là bản tiếng Việt.')}
              </p>
            )}
            {cover && (
              <div className="relative mb-9 aspect-16/9 overflow-hidden">
                <Image
                  {...cover}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(min-width: 1180px) 62vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            {article.videoUrl && (
              <div className="mb-10 overflow-hidden">
                <VideoFrame src={article.videoUrl} title={article.title} />
              </div>
            )}
            {/* Bo góc và chữ đậm chỉ có ở website, trình soạn thảo trong trang quản trị giữ khung vuông. */}
            <div lang={article.lang} className="border-t border-line pt-8 [&_h2]:font-bold">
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
          <NewsSidebar>
            {headings.length > 1 && (
              <SidebarBox title={t('Trong bài này')} className="sticky top-29 max-desk:hidden">
                <nav aria-label={t('Mục lục')} className="flex flex-col">
                  {headings.map(({ id, text }) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      lang={article.lang}
                      className="flex min-h-11 items-center border-t border-line py-2 leading-snug text-navy transition-colors hover:text-gold-deep"
                    >
                      {text}
                    </a>
                  ))}
                </nav>
              </SidebarBox>
            )}
          </NewsSidebar>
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
        <Section tone="mist" className="[--tile-bg:var(--color-mist)]" innerClassName="flex flex-col gap-11">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <SectionTitle className="font-bold text-ink">{t('Đọc tiếp')}</SectionTitle>
            <ArrowLink href={PATHS.news}>{t('Tất cả bài viết')}</ArrowLink>
          </div>
          <ArticleTiles articles={next} />
        </Section>
      )}

      <SlimCta
        title={t('Cần người theo dõi hạn nộp giúp bạn?')}
        description={t('Dịch vụ kế toán thuế lập lịch riêng cho doanh nghiệp và nhắc trước mỗi kỳ khai.')}
      />
    </>
  );
}
