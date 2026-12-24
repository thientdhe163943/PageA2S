import type { Article, ArticleTranslations } from '../entities/article.entity.js';
import type { ArticleCategory } from '../enums/article-category.enum.js';
import type { TranslationLang } from '../enums/article-lang.enum.js';
import type { ArticleStatus } from '../enums/article-status.enum.js';
import type { RichNode } from '../value-objects/rich-content.vo.js';

export const ARTICLE_REPOSITORY = Symbol('ARTICLE_REPOSITORY');

export interface CreateArticleData {
  slug: string;
  title: string;
  summary: string;
  category: ArticleCategory;
  content: RichNode;
  coverImage: string | null;
  videoUrl: string | null;
  tags: string[];
  isFeatured: boolean;
  authorName: string | null;
  authorTitle: string | null;
  publishedAt: Date | null;
  translations: ArticleTranslations;
}

/** Trường bỏ trống giữ nguyên. Có `translations` thì thay toàn bộ các bản dịch. */
export interface UpdateArticleData extends Partial<CreateArticleData> {
  status?: ArticleStatus;
  wasPublished?: boolean;
}

export const ARTICLE_SORT_FIELDS = ['updatedAt', 'publishedAt', 'title'] as const;
export type ArticleSortField = (typeof ARTICLE_SORT_FIELDS)[number];

export interface ArticleListQuery {
  /** Tìm trong tiêu đề, tóm tắt, thẻ và tiêu đề các bản dịch. */
  search?: string;
  category?: ArticleCategory;
  statuses: ArticleStatus[];
  /** Chỉ lấy bài đã có bản dịch sang ngôn ngữ này. */
  translatedTo?: TranslationLang;
  /** Chỉ lấy bài có ngày đăng tới thời điểm này. */
  publishedUntil?: Date;
  /** Đưa tin nổi bật lên trước. */
  featuredFirst?: boolean;
  skip: number;
  take: number;
  sortBy: ArticleSortField;
  sortOrder: 'asc' | 'desc';
}

export interface ArticleListResult {
  data: Article[];
  total: number;
}

export interface ArticleRepository {
  findById(id: string): Promise<Article | null>;
  findBySlug(slug: string): Promise<Article | null>;
  findMany(query: ArticleListQuery): Promise<ArticleListResult>;
  countByStatus(): Promise<Record<ArticleStatus, number>>;
  /** Ảnh có đang là ảnh đại diện hoặc nằm trong nội dung của bài nào không, kể cả bản dịch và bài trong thùng rác. */
  isMediaUsed(fileName: string): Promise<boolean>;
  /** Trả null nếu slug đã tồn tại (kể cả khi hai request tạo cùng lúc). */
  create(data: CreateArticleData): Promise<Article | null>;
  /** Trả null nếu slug mới trùng với bài khác. */
  update(id: string, data: UpdateArticleData): Promise<Article | null>;
  delete(id: string): Promise<void>;
  /** Cộng một lượt xem vào ngày của `at`. */
  addView(id: string, at: Date): Promise<void>;
  /** Tổng lượt xem của mọi bài từ ngày của `since` tới nay. */
  countViewsSince(since: Date): Promise<number>;
}
