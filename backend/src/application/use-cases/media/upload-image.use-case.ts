import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import {
  MEDIA_ASSET_REPOSITORY,
  type MediaAssetRepository,
} from '../../../domain/repositories/media-asset.repository.js';
import { mediaStorageKey } from '../../../domain/value-objects/media-file.vo.js';
import { type MediaResponseDto, toMediaResponse } from '../../dtos/media/media-response.dto.js';
import { BusinessRuleError } from '../../errors/application-error.js';
import { FILE_STORAGE_PORT, type FileStoragePort } from '../../ports/file-storage.port.js';
import { IMAGE_PROCESSOR_PORT, type ImageProcessorPort } from '../../ports/image-processor.port.js';

export interface UploadImageInput {
  content: Uint8Array;
  originalName: string;
}

/**
 * Admin thêm ảnh vào thư viện. Ảnh luôn được dựng lại thành WebP nên file lưu ra chắc chắn là ảnh, và tên file
 * do hệ thống đặt; tên gốc chỉ để tìm kiếm.
 */
@Injectable()
export class UploadImageUseCase {
  constructor(
    @Inject(MEDIA_ASSET_REPOSITORY)
    private readonly media: MediaAssetRepository,
    @Inject(IMAGE_PROCESSOR_PORT) private readonly images: ImageProcessorPort,
    @Inject(FILE_STORAGE_PORT) private readonly storage: FileStoragePort,
  ) {}

  async execute(input: UploadImageInput): Promise<MediaResponseDto> {
    const image = await this.images.toWebp(input.content);
    if (!image) throw new BusinessRuleError('ERR_IMAGE_INVALID');

    const fileName = `${randomUUID()}.webp`;
    await this.storage.save(mediaStorageKey(fileName), image.content);
    const asset = await this.media.create({
      fileName,
      originalName: input.originalName.trim().slice(0, 255) || 'Ảnh',
      width: image.width,
      height: image.height,
      size: image.content.byteLength,
    });
    return toMediaResponse(asset);
  }
}
