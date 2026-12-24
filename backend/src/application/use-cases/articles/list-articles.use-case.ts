import { Inject, Injectable } from '@nestjs/common';
import { ArticleStatus } from '../../../domain/enums/article-status.enum.js';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import {
  type ArticleSummaryResponseDto,
  toArticleSummary,
} from '../../dtos/articles/article-response.dto.js';
import type { ListArticlesQueryDto } from '../../dtos/articles/list-articles-query.dto.js';
import { PaginatedResult, toSkipTake } from '../../dtos/pagination.dto.js';

/** Admin xem mọi bài, kể cả bản nháp. Bài trong thùng rác chỉ hiện khi được yêu cầu. */
@Injectable()
export class ListArticlesUseCase {
  constructor(@Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository) {}

  async execute(query: ListArticlesQueryDto): Promise<PaginatedResult<ArticleSummaryResponseDto>> {
    const statuses = query.status
      ? [query.status]
      : Object.values(ArticleStatus).filter((s) => query.includeArchived || s !== ArticleStatus.ARCHIVED);
    const { data, total } = await this.articles.findMany({
      search: query.search?.trim() || undefined,
      category: query.category,
      statuses,
      translatedTo: query.translatedTo,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,
      ...toSkipTake(query),
    });
    return new PaginatedResult(data.map(toArticleSummary), total, query);
  }
}
