import type { Article, ArticleTranslations } from '../../../domain/entities/article.entity.js';
import { ArticleCategory } from '../../../domain/enums/article-category.enum.js';
import type { ArticleLang, TranslationLang } from '../../../domain/enums/article-lang.enum.js';
import { ArticleStatus } from '../../../domain/enums/article-status.enum.js';
import type { RichNode } from '../../../domain/value-objects/rich-content.vo.js';

/** Dùng cho danh sách, không kèm nội dung bài. */
export class ArticleSummaryResponseDto {
  id: string;
  slug: string;
  isSlugLocked: boolean;
  title: string;
  summary: string;
  category: ArticleCategory;
  coverImage: string | null;
  tags: string[];
  isFeatured: boolean;
  authorName: string | null;
  authorTitle: string | null;
  readingMinutes: number;
  /** Các ngôn ngữ đã có bản dịch. */
  translatedLangs: TranslationLang[];
  status: ArticleStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export class ArticleResponseDto extends ArticleSummaryResponseDto {
  videoUrl: string | null;
  content: RichNode;
  translations: ArticleTranslations;
}

/** Bài trên website, theo ngôn ngữ người đọc. */
export class PublishedArticleSummaryResponseDto extends ArticleSummaryResponseDto {
  /** Ngôn ngữ của nội dung trả về: là `vi` nếu bài chưa có bản dịch được yêu cầu. */
  lang: ArticleLang;
}

export class PublishedArticleResponseDto extends PublishedArticleSummaryResponseDto {
  videoUrl: string | null;
  content: RichNode;
}

/** Số liệu cho trang tổng quan. Tổng bài không tính bài trong thùng rác. */
export class ArticleOverviewResponseDto {
  total: number;
  published: number;
  drafts: number;
  viewsLast30Days: number;
  mediaCount: number;
}

export const toArticleSummary = (a: Article): ArticleSummaryResponseDto => ({
  id: a.id,
  slug: a.slug,
  isSlugLocked: a.isSlugLocked,
  title: a.title,
  summary: a.summary,
  category: a.category,
  coverImage: a.coverImage,
  tags: a.tags,
  isFeatured: a.isFeatured,
  authorName: a.authorName,
  authorTitle: a.authorTitle,
  readingMinutes: a.readingMinutes,
  translatedLangs: a.translatedLangs,
  status: a.status,
  publishedAt: a.publishedAt?.toISOString() ?? null,
  createdAt: a.createdAt.toISOString(),
  updatedAt: a.updatedAt.toISOString(),
});

export const toArticleResponse = (a: Article): ArticleResponseDto => ({
  ...toArticleSummary(a),
  videoUrl: a.videoUrl,
  content: a.content,
  translations: a.translations,
});

export function toPublishedArticleSummary(
  original: Article,
  wanted: ArticleLang,
): PublishedArticleSummaryResponseDto {
  const { article, lang } = original.localizedTo(wanted);
  return { ...toArticleSummary(article), lang };
}

export function toPublishedArticleResponse(
  original: Article,
  wanted: ArticleLang,
): PublishedArticleResponseDto {
  const { article, lang } = original.localizedTo(wanted);
  return { ...toArticleSummary(article), lang, videoUrl: article.videoUrl, content: article.content };
}
