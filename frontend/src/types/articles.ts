import type { Lang, TranslationLang } from './lang';

export type ArticleCategory =
  | 'TAX_NEWS'
  | 'ACCOUNTING_KNOWLEDGE'
  | 'FINANCIAL_REPORTS'
  | 'BUSINESS_POLICY'
  | 'EXPERT_ANALYSIS';

/** `ARCHIVED` là bài trong thùng rác. */
export type ArticleStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export interface RichMark {
  type: string;
  attrs?: Record<string, unknown>;
}

/** Nội dung bài: tài liệu của trình soạn thảo. Backend chỉ lưu các khối nó biết (`rich-content.vo.ts`). */
export interface RichNode {
  type: string;
  attrs?: Record<string, unknown>;
  text?: string;
  marks?: RichMark[];
  content?: RichNode[];
}

/** Danh sách không kèm nội dung bài. */
export interface ArticleSummary {
  id: string;
  slug: string;
  /** Bài từng đăng thì không đổi được đường dẫn. */
  isSlugLocked: boolean;
  title: string;
  summary: string;
  category: ArticleCategory;
  /** Khóa ảnh có sẵn ở `lib/site/articles.ts`, hoặc tên file trong thư viện ảnh. */
  coverImage: string | null;
  tags: string[];
  isFeatured: boolean;
  authorName: string | null;
  authorTitle: string | null;
  readingMinutes: number;
  /** Các ngôn ngữ đã có bản dịch. */
  translatedLangs: TranslationLang[];
  status: ArticleStatus;
  /** Ở tương lai là hẹn giờ đăng. */
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Một bản dịch. Có tiêu đề thì mới hiện trên website; phần để trống lấy theo bản tiếng Việt. */
export interface ArticleTranslation {
  title: string;
  summary: string;
  content: RichNode;
  coverImage: string | null;
}
export type ArticleTranslations = Partial<Record<TranslationLang, ArticleTranslation>>;

export interface Article extends ArticleSummary {
  videoUrl: string | null;
  content: RichNode;
  translations: ArticleTranslations;
}

/** Bài trên website, đã đổi sang ngôn ngữ người đọc. */
export interface PublishedArticleSummary extends ArticleSummary {
  /** Ngôn ngữ thật của nội dung: là `vi` nếu bài chưa có bản dịch được yêu cầu. */
  lang: Lang;
}

export interface PublishedArticle extends PublishedArticleSummary {
  videoUrl: string | null;
  content: RichNode;
}

export type ArticleSortField = 'updatedAt' | 'publishedAt' | 'title';

export interface PublishedArticleListQuery {
  page?: number;
  limit?: number;
  category?: ArticleCategory;
  lang?: Lang;
}

export interface ArticleListQuery extends Omit<PublishedArticleListQuery, 'lang'> {
  search?: string;
  /** Chỉ lấy bài đã có bản dịch sang ngôn ngữ này. */
  translatedTo?: TranslationLang;
  status?: ArticleStatus;
  includeArchived?: boolean;
  sortBy?: ArticleSortField;
  sortOrder?: 'asc' | 'desc';
}

export interface ArticleRequest {
  title: string;
  slug: string | null;
  summary: string;
  category: ArticleCategory;
  content: RichNode;
  coverImage: string | null;
  videoUrl: string | null;
  tags: string[];
  isFeatured: boolean;
  publishedAt: string | null;
  authorName: string | null;
  authorTitle: string | null;
  translations: ArticleTranslations;
}

/** Bản tiếng Việt gửi đi dịch tự động. */
export interface TranslateArticleRequest extends Pick<ArticleTranslation, 'title' | 'summary' | 'content'> {
  lang: TranslationLang;
}

export interface ArticleOverview {
  total: number;
  published: number;
  drafts: number;
  viewsLast30Days: number;
  mediaCount: number;
}
