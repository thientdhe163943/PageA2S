import { Inject, Injectable } from '@nestjs/common';
import { ArticleStatus } from '../../../domain/enums/article-status.enum.js';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import { type ArticleResponseDto, toArticleResponse } from '../../dtos/articles/article-response.dto.js';
import { ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';

export interface SetArticleArchivedInput {
  id: string;
  isArchived: boolean;
  actorId: string;
}

/**
 * Chuyển bài vào thùng rác hoặc khôi phục. Bài đang đăng vào thùng rác thì biến mất khỏi website ngay; khôi phục
 * luôn thành bản nháp để admin xem lại trước khi đăng.
 */
@Injectable()
export class SetArticleArchivedUseCase {
  constructor(
    @Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: SetArticleArchivedInput): Promise<ArticleResponseDto> {
    const article = await this.articles.findById(input.id);
    if (!article) throw new ResourceNotFoundError('Article');
    if (article.isArchived === input.isArchived) return toArticleResponse(article);

    const updated = await this.articles.update(article.id, {
      status: input.isArchived ? ArticleStatus.ARCHIVED : ArticleStatus.DRAFT,
    });
    if (!updated) throw new ResourceNotFoundError('Article');

    await this.auditLog.record({
      action: input.isArchived ? 'ARTICLE_ARCHIVE' : 'ARTICLE_RESTORE',
      actorId: input.actorId,
      targetId: article.id,
    });
    return toArticleResponse(updated);
  }
}
