import { Inject, Injectable } from '@nestjs/common';
import { MEDIA_FILE_PATTERN, mediaStorageKey } from '../../../domain/value-objects/media-file.vo.js';
import { ResourceNotFoundError } from '../../errors/application-error.js';
import { FILE_STORAGE_PORT, type FileStoragePort } from '../../ports/file-storage.port.js';

/** Đọc file ảnh cho website. Ai có tên file cũng xem được, kể cả ảnh của bài chưa đăng. */
@Injectable()
export class ReadMediaUseCase {
  constructor(@Inject(FILE_STORAGE_PORT) private readonly storage: FileStoragePort) {}

  async execute(input: { fileName: string }): Promise<Uint8Array> {
    const content = MEDIA_FILE_PATTERN.test(input.fileName)
      ? await this.storage.read(mediaStorageKey(input.fileName))
      : null;
    if (!content) throw new ResourceNotFoundError('Media');
    return content;
  }
}
