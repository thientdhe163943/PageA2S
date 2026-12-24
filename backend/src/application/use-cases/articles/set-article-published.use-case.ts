import { Inject, Injectable } from '@nestjs/common';
import { ArticleStatus } from '../../../domain/enums/article-status.enum.js';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import { type ArticleResponseDto, toArticleResponse } from '../../dtos/articles/article-response.dto.js';
import { BusinessRuleError, ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';

export interface SetArticlePublishedInput {
  id: string;
  isPublished: boolean;
  actorId: string;
}

/**
 * Admin đăng hoặc gỡ bài. Bài chưa có nội dung hoặc đang trong thùng rác thì không đăng được. Ngày đăng admin
 * đã chọn được giữ nguyên (ngày ở tương lai là hẹn giờ), chưa chọn thì lấy lúc này.
 */
@Injectable()
export class SetArticlePublishedUseCase {
  constructor(
    @Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: SetArticlePublishedInput): Promise<ArticleResponseDto> {
    const article = await this.articles.findById(input.id);
    if (!article) throw new ResourceNotFoundError('Article');
    if (article.isArchived) throw new BusinessRuleError('ERR_ARTICLE_ARCHIVED');
    if (input.isPublished && !article.hasContent) throw new BusinessRuleError('ERR_ARTICLE_EMPTY');

    const updated = await this.articles.update(
      article.id,
      input.isPublished
        ? {
            status: ArticleStatus.PUBLISHED,
            publishedAt: article.publishedAt ?? new Date(),
            wasPublished: true,
          }
        : { status: ArticleStatus.DRAFT },
    );
    if (!updated) throw new ResourceNotFoundError('Article');

    await this.auditLog.record({
      action: input.isPublished ? 'ARTICLE_PUBLISH' : 'ARTICLE_UNPUBLISH',
      actorId: input.actorId,
      targetId: article.id,
    });
    return toArticleResponse(updated);
  }
}
