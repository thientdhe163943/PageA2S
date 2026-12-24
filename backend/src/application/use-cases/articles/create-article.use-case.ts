import { Inject, Injectable } from '@nestjs/common';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import { slugify } from '../../../domain/value-objects/slug.vo.js';
import { type ArticleResponseDto, toArticleResponse } from '../../dtos/articles/article-response.dto.js';
import type { CreateArticleRequestDto } from '../../dtos/articles/create-article.dto.js';
import { BusinessRuleError, ConflictError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';
import { toArticleFields } from './article-fields.js';

export interface CreateArticleInput extends CreateArticleRequestDto {
  actorId: string;
}

/** Admin tạo bài. Bài mới luôn là bản nháp; đường dẫn để trống thì tạo từ tiêu đề. */
@Injectable()
export class CreateArticleUseCase {
  constructor(
    @Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: CreateArticleInput): Promise<ArticleResponseDto> {
    const slug = input.slug || slugify(input.title);
    if (!slug) throw new BusinessRuleError('ERR_ARTICLE_SLUG_REQUIRED');

    const article = await this.articles.create({
      slug,
      translations: {},
      ...toArticleFields(input),
    });
    if (!article) throw new ConflictError('slug');

    await this.auditLog.record({
      action: 'ARTICLE_CREATE',
      actorId: input.actorId,
      targetId: article.id,
    });
    return toArticleResponse(article);
  }
}
