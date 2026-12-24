import { Inject, Injectable } from '@nestjs/common';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import { type ArticleResponseDto, toArticleResponse } from '../../dtos/articles/article-response.dto.js';
import { ResourceNotFoundError } from '../../errors/application-error.js';

@Injectable()
export class GetArticleUseCase {
  constructor(@Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository) {}

  async execute(input: { id: string }): Promise<ArticleResponseDto> {
    const article = await this.articles.findById(input.id);
    if (!article) throw new ResourceNotFoundError('Article');
    return toArticleResponse(article);
  }
}
