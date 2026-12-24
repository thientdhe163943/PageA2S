import { Transform } from 'class-transformer';
import { IsBoolean, IsEnum, IsIn, IsOptional } from 'class-validator';
import { ArticleCategory } from '../../../domain/enums/article-category.enum.js';
import {
  ARTICLE_LANGS,
  type ArticleLang,
  TRANSLATION_LANGS,
  type TranslationLang,
} from '../../../domain/enums/article-lang.enum.js';
import { ArticleStatus } from '../../../domain/enums/article-status.enum.js';
import {
  ARTICLE_SORT_FIELDS,
  type ArticleSortField,
} from '../../../domain/repositories/article.repository.js';
import { PaginationQueryDto } from '../pagination.dto.js';

class ArticlesQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(ArticleCategory)
  category?: ArticleCategory;
}

/** Ngôn ngữ người đọc đang xem website. */
export class ArticleLangQueryDto {
  @IsOptional()
  @IsIn(ARTICLE_LANGS)
  lang: ArticleLang = 'vi';
}

export class ListPublishedArticlesQueryDto extends ArticlesQueryDto {
  @IsOptional()
  @IsIn(ARTICLE_LANGS)
  lang: ArticleLang = 'vi';
}

export class ListArticlesQueryDto extends ArticlesQueryDto {
  /** Chỉ hiện bài đã có bản dịch sang ngôn ngữ này. */
  @IsOptional()
  @IsIn(TRANSLATION_LANGS)
  translatedTo?: TranslationLang;

  @IsOptional()
  @IsEnum(ArticleStatus)
  status?: ArticleStatus;

  /** Khi không lọc theo trạng thái: hiện cả bài trong thùng rác. */
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => (value === 'true' ? true : value === 'false' ? false : value))
  @IsBoolean()
  includeArchived?: boolean;

  @IsOptional()
  @IsIn(ARTICLE_SORT_FIELDS)
  sortBy: ArticleSortField = 'updatedAt';
}
