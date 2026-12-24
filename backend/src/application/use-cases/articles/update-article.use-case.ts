import { Inject, Injectable } from '@nestjs/common';
import { Article } from '../../../domain/entities/article.entity.js';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import { type ArticleResponseDto, toArticleResponse } from '../../dtos/articles/article-response.dto.js';
import type { UpdateArticleRequestDto } from '../../dtos/articles/update-article.dto.js';
import { BusinessRuleError, ConflictError, ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';
import { toArticleFields } from './article-fields.js';

export interface UpdateArticleInput extends UpdateArticleRequestDto {
  id: string;
  actorId: string;
}

/**
 * Admin sửa bài; bài đang đăng thì thay đổi có hiệu lực ngay. Đường dẫn bị khóa sau lần đăng đầu tiên để
 * link đã chia sẻ không hỏng, và bài đang đăng không được để trống nội dung hay ngày đăng. Bài trong thùng rác
 * phải khôi phục rồi mới sửa.
 */
@Injectable()
export class UpdateArticleUseCase {
  constructor(
    @Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: UpdateArticleInput): Promise<ArticleResponseDto> {
    const article = await this.articles.findById(input.id);
    if (!article) throw new ResourceNotFoundError('Article');
    if (article.isArchived) throw new BusinessRuleError('ERR_ARTICLE_ARCHIVED');

    const slug = input.slug || article.slug;
    if (slug !== article.slug && article.isSlugLocked) {
      throw new BusinessRuleError('ERR_ARTICLE_SLUG_LOCKED');
    }
    const fields = toArticleFields(input);
    if (article.isPublished) {
      if (!new Article({ ...article, ...fields }).hasContent)
        throw new BusinessRuleError('ERR_ARTICLE_EMPTY');
      fields.publishedAt ??= article.publishedAt;
    }

    const updated = await this.articles.update(article.id, { slug, ...fields });
    if (!updated) throw new ConflictError('slug');

    await this.auditLog.record({
      action: 'ARTICLE_UPDATE',
      actorId: input.actorId,
      targetId: article.id,
    });
    return toArticleResponse(updated);
  }
}
