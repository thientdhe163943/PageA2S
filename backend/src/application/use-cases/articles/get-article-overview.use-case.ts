import { Inject, Injectable } from '@nestjs/common';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import {
  MEDIA_ASSET_REPOSITORY,
  type MediaAssetRepository,
} from '../../../domain/repositories/media-asset.repository.js';
import type { ArticleOverviewResponseDto } from '../../dtos/articles/article-response.dto.js';

const DAY_MS = 86_400_000;

/** Số liệu thật cho trang tổng quan của admin. */
@Injectable()
export class GetArticleOverviewUseCase {
  constructor(
    @Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository,
    @Inject(MEDIA_ASSET_REPOSITORY)
    private readonly media: MediaAssetRepository,
  ) {}

  async execute(): Promise<ArticleOverviewResponseDto> {
    const [counts, viewsLast30Days, mediaCount] = await Promise.all([
      this.articles.countByStatus(),
      this.articles.countViewsSince(new Date(Date.now() - 29 * DAY_MS)), // hôm nay và 29 ngày trước
      this.media.count(),
    ]);
    return {
      total: counts.DRAFT + counts.PUBLISHED,
      published: counts.PUBLISHED,
      drafts: counts.DRAFT,
      viewsLast30Days,
      mediaCount,
    };
  }
}
