import { Inject, Injectable } from '@nestjs/common';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import { BusinessRuleError, ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';

/** Xóa hẳn một bài. Bài phải nằm trong thùng rác trước, để không xóa nhầm bài đang dùng. */
@Injectable()
export class DeleteArticleUseCase {
  constructor(
    @Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: { id: string; actorId: string }): Promise<void> {
    const article = await this.articles.findById(input.id);
    if (!article) throw new ResourceNotFoundError('Article');
    if (!article.isArchived) throw new BusinessRuleError('ERR_ARTICLE_NOT_ARCHIVED');
    await this.articles.delete(article.id);
    await this.auditLog.record({
      action: 'ARTICLE_DELETE',
      actorId: input.actorId,
      targetId: article.id,
      detail: { slug: article.slug },
    });
  }
}
