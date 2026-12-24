import { Inject, Injectable } from '@nestjs/common';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import { type ArticleResponseDto, toArticleResponse } from '../../dtos/articles/article-response.dto.js';
import { ConflictError, ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';

const MAX_COPIES = 50;

/** Nhân bản một bài thành bản nháp mới có đường dẫn riêng. Bản sao không giữ ngày đăng và dấu nổi bật. */
@Injectable()
export class DuplicateArticleUseCase {
  constructor(
    @Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: { id: string; actorId: string }): Promise<ArticleResponseDto> {
    const source = await this.articles.findById(input.id);
    if (!source) throw new ResourceNotFoundError('Article');

    const baseSlug = `${source.slug.slice(0, 100).replace(/-$/, '')}-ban-sao`;
    for (let n = 1; n <= MAX_COPIES; n++) {
      const copy = await this.articles.create({
        slug: n === 1 ? baseSlug : `${baseSlug}-${n}`,
        title: `${source.title.slice(0, 190)} (bản sao)`,
        summary: source.summary,
        category: source.category,
        content: source.content,
        coverImage: source.coverImage,
        videoUrl: source.videoUrl,
        tags: source.tags,
        isFeatured: false,
        authorName: source.authorName,
        authorTitle: source.authorTitle,
        publishedAt: null,
        translations: source.translations,
      });
      if (!copy) continue; // đường dẫn đã có, thử số tiếp theo

      await this.auditLog.record({
        action: 'ARTICLE_DUPLICATE',
        actorId: input.actorId,
        targetId: copy.id,
        detail: { sourceId: source.id },
      });
      return toArticleResponse(copy);
    }
    throw new ConflictError('slug');
  }
}
