import { Inject, Injectable } from '@nestjs/common';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';
import {
  MEDIA_ASSET_REPOSITORY,
  type MediaAssetRepository,
} from '../../../domain/repositories/media-asset.repository.js';
import { mediaStorageKey } from '../../../domain/value-objects/media-file.vo.js';
import { BusinessRuleError, ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';
import { FILE_STORAGE_PORT, type FileStoragePort } from '../../ports/file-storage.port.js';

/** Xóa ảnh khỏi thư viện. Ảnh còn dùng trong bài nào, kể cả bài trong thùng rác, thì không xóa được. */
@Injectable()
export class DeleteMediaUseCase {
  constructor(
    @Inject(MEDIA_ASSET_REPOSITORY)
    private readonly media: MediaAssetRepository,
    @Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository,
    @Inject(FILE_STORAGE_PORT) private readonly storage: FileStoragePort,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: { id: string; actorId: string }): Promise<void> {
    const asset = await this.media.findById(input.id);
    if (!asset) throw new ResourceNotFoundError('Media');
    if (await this.articles.isMediaUsed(asset.fileName)) throw new BusinessRuleError('ERR_MEDIA_IN_USE');

    await this.media.delete(asset.id);
    await this.storage.delete(mediaStorageKey(asset.fileName));
    await this.auditLog.record({
      action: 'MEDIA_DELETE',
      actorId: input.actorId,
      targetId: asset.id,
      detail: { originalName: asset.originalName },
    });
  }
}
