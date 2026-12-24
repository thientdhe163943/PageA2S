import { Inject, Injectable } from '@nestjs/common';
import type { MediaResponseDto } from '../../dtos/media/media-response.dto.js';
import { BusinessRuleError } from '../../errors/application-error.js';
import { IMAGE_DOWNLOADER_PORT, type ImageDownloaderPort } from '../../ports/image-downloader.port.js';
import { UploadImageUseCase } from './upload-image.use-case.js';

const MAX_BYTES = 10 * 1024 * 1024;

/**
 * Lấy ảnh dán từ Google Docs về thư viện. Chỉ nhận máy chủ ảnh của Google qua HTTPS, để không ai mượn máy chủ
 * này gọi tới địa chỉ khác.
 */
@Injectable()
export class ImportImageUseCase {
  constructor(
    @Inject(IMAGE_DOWNLOADER_PORT)
    private readonly downloader: ImageDownloaderPort,
    private readonly uploadImage: UploadImageUseCase,
  ) {}

  async execute(input: { url: string }): Promise<MediaResponseDto> {
    const content = isGoogleImage(input.url) ? await this.downloader.download(input.url, MAX_BYTES) : null;
    if (!content) throw new BusinessRuleError('ERR_IMAGE_IMPORT_FAILED');
    return this.uploadImage.execute({
      content,
      originalName: 'Ảnh từ Google Docs',
    });
  }
}

function isGoogleImage(value: string): boolean {
  if (!URL.canParse(value)) return false;
  const { protocol, hostname, port, username, password } = new URL(value);
  return (
    protocol === 'https:' && hostname.endsWith('.googleusercontent.com') && !port && !username && !password
  );
}
