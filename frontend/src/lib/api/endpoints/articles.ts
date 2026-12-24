import { client, unwrap, unwrapPage } from '@/lib/api/client';
import type { ApiResponse } from '@/types/api';
import type { Lang } from '@/types/lang';
import type {
  Article,
  ArticleListQuery,
  ArticleOverview,
  ArticleRequest,
  ArticleSummary,
  PublishedArticle,
  PublishedArticleListQuery,
  PublishedArticleSummary,
  TranslateArticleRequest,
} from '@/types/articles';

const ADMIN = '/admin/articles';

const act = (id: string, action: string) =>
  client.post<ApiResponse<Article>>(`${ADMIN}/${id}/${action}`).then(unwrap);

export const articlesApi = {
  findPublished: (query: PublishedArticleListQuery) =>
    client.get<ApiResponse<PublishedArticleSummary[]>>('/articles', { params: query }).then(unwrapPage),
  findBySlug: (slug: string, lang: Lang) =>
    client
      .get<ApiResponse<PublishedArticle>>(`/articles/${encodeURIComponent(slug)}`, { params: { lang } })
      .then(unwrap),
  recordView: (slug: string) =>
    client.post<ApiResponse<null>>(`/articles/${encodeURIComponent(slug)}/view`).then(unwrap),

  overview: () => client.get<ApiResponse<ArticleOverview>>(`${ADMIN}/overview`).then(unwrap),
  findMany: (query: ArticleListQuery) =>
    client.get<ApiResponse<ArticleSummary[]>>(ADMIN, { params: query }).then(unwrapPage),
  findOne: (id: string) => client.get<ApiResponse<Article>>(`${ADMIN}/${id}`).then(unwrap),
  create: (body: ArticleRequest) => client.post<ApiResponse<Article>>(ADMIN, body).then(unwrap),
  update: (id: string, body: ArticleRequest) =>
    client.put<ApiResponse<Article>>(`${ADMIN}/${id}`, body).then(unwrap),
  /** Bài dài phải dịch nhiều lượt nên được chờ lâu hơn các yêu cầu khác. */
  translate: (body: TranslateArticleRequest) =>
    client
      .post<ApiResponse<Omit<TranslateArticleRequest, 'lang'>>>(`${ADMIN}/translate`, body, { timeout: 180_000 })
      .then(unwrap),
  setPublished: (id: string, isPublished: boolean) => act(id, isPublished ? 'publish' : 'unpublish'),
  duplicate: (id: string) => act(id, 'duplicate'),
  archive: (id: string) => act(id, 'archive'),
  restore: (id: string) => act(id, 'restore'),
  remove: (id: string) => client.delete<ApiResponse<null>>(`${ADMIN}/${id}`).then(unwrap),

  /** Trang công khai do Next giữ đệm, nên báo thẳng cho Next chứ không qua backend. */
  refreshPublicPages: () => client.post('/api/refresh-news', null, { baseURL: '/' }),
};
