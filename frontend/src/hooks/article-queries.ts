import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import { articlesApi } from '@/lib/api/endpoints/articles';
import type { ArticleCategory } from '@/types/articles';
import type { Lang } from '@/types/lang';

export interface PublishedArticleFilter {
  category?: ArticleCategory;
  /** Từ khóa tìm trong tiêu đề, tóm tắt và thẻ. */
  search?: string;
}

/**
 * Truy vấn bài đã đăng, dùng chung cho trang dựng trên server và hook trên trình duyệt.
 * File này không gọi hook React nên Server Component import được.
 */
export const articleQueries = {
  published: (lang: Lang, { category, search }: PublishedArticleFilter = {}) =>
    infiniteQueryOptions({
      queryKey: ['articles', 'published', lang, { category, search }],
      queryFn: ({ pageParam }) =>
        articlesApi.findPublished({ lang, category, search, page: pageParam, limit: 10 }),
      initialPageParam: 1,
      getNextPageParam: ({ meta }) => (meta.page < meta.totalPages ? meta.page + 1 : undefined),
    }),
  latest: (lang: Lang, limit: number) =>
    queryOptions({
      queryKey: ['articles', 'latest', lang, limit],
      queryFn: () => articlesApi.findPublished({ lang, limit }),
    }),
  bySlug: (slug: string, lang: Lang) =>
    queryOptions({
      queryKey: ['articles', 'slug', slug, lang],
      queryFn: () => articlesApi.findBySlug(slug, lang),
    }),
};
