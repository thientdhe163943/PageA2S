import { Inject, Injectable } from '@nestjs/common';
import { ArticleStatus } from '../../../domain/enums/article-status.enum.js';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import {
  type PublishedArticleSummaryResponseDto,
  toPublishedArticleSummary,
} from '../../dtos/articles/article-response.dto.js';
import type { ListPublishedArticlesQueryDto } from '../../dtos/articles/list-articles-query.dto.js';
import { PaginatedResult, toSkipTake } from '../../dtos/pagination.dto.js';

/** Khách đọc danh sách bài trên website: chỉ bài đã đăng và đã tới giờ, tin nổi bật rồi tới bài mới nhất. */
@Injectable()
export class ListPublishedArticlesUseCase {
  constructor(@Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository) {}

  async execute(
    query: ListPublishedArticlesQueryDto,
  ): Promise<PaginatedResult<PublishedArticleSummaryResponseDto>> {
    const { data, total } = await this.articles.findMany({
      search: query.search?.trim() || undefined,
      category: query.category,
      statuses: [ArticleStatus.PUBLISHED],
      publishedUntil: new Date(),
      featuredFirst: true,
      sortBy: 'publishedAt',
      sortOrder: query.sortOrder,
      ...toSkipTake(query),
    });
    return new PaginatedResult(
      data.map((article) => toPublishedArticleSummary(article, query.lang)),
      total,
      query,
    );
  }
}
