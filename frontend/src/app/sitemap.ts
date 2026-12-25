import type { MetadataRoute } from 'next';
import { articleQueries } from '@/hooks/article-queries';
import { getServerQueryClient } from '@/lib/api/server-query';
import { DEFAULT_LANG, LANGS, localePath } from '@/lib/i18n/lang';
import { ARTICLE_CATEGORIES } from '@/lib/site/articles';
import { industries } from '@/lib/site/industries';
import { articlePath, categoryPath, industryPath, PATHS, servicePath } from '@/lib/site/navigation';
import { languageUrls, SITE_URL } from '@/lib/site/seo';
import { serviceList } from '@/lib/site/service-list';
import type { Lang } from '@/types/lang';

export const revalidate = 3600;

const MAX_PAGES = 100;

/** Mỗi ngôn ngữ một dòng, dòng nào cũng kèm địa chỉ của các ngôn ngữ còn lại. */
const entriesOf = (path: string, langs: Lang[] = LANGS, lastModified?: string) =>
  langs.map((lang) => ({
    url: SITE_URL + localePath(lang, path),
    lastModified,
    alternates: { languages: languageUrls(path, langs, SITE_URL) },
  }));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    PATHS.home,
    PATHS.about,
    PATHS.services,
    ...serviceList.map((s) => servicePath(s.slug)),
    PATHS.industries,
    ...industries.map((i) => industryPath(i.slug)),
    PATHS.news,
    ...ARTICLE_CATEGORIES.map((c) => categoryPath(c.slug)),
    PATHS.contact,
    PATHS.faq,
    PATHS.privacy,
    PATHS.terms,
  ];
  // API lỗi thì vẫn có sitemap của các trang cố định.
  const articles = await getServerQueryClient()
    .fetchInfiniteQuery({ ...articleQueries.published(DEFAULT_LANG), pages: MAX_PAGES })
    .catch(() => null);

  return [
    ...paths.flatMap((path) => entriesOf(path)),
    ...(articles?.pages ?? [])
      .flatMap((page) => page.data)
      .flatMap((a) => entriesOf(articlePath(a.slug), [DEFAULT_LANG, ...a.translatedLangs], a.updatedAt)),
  ];
}
