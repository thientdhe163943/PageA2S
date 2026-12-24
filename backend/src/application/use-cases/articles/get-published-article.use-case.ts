import { Inject, Injectable } from '@nestjs/common';
import type { ArticleLang } from '../../../domain/enums/article-lang.enum.js';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import {
  type PublishedArticleResponseDto,
  toPublishedArticleResponse,
} from '../../dtos/articles/article-response.dto.js';
import { ResourceNotFoundError } from '../../errors/application-error.js';

/** Khách đọc một bài theo đường dẫn. Bài nháp và bài chưa tới giờ đăng trả 404 như bài không tồn tại, để không lộ là có. */
@Injectable()
export class GetPublishedArticleUseCase {
  constructor(@Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository) {}

  async execute(input: { slug: string; lang: ArticleLang }): Promise<PublishedArticleResponseDto> {
    const article = await this.articles.findBySlug(input.slug);
    if (!article?.isVisibleAt(new Date())) throw new ResourceNotFoundError('Article');
    return toPublishedArticleResponse(article, input.lang);
  }
}
