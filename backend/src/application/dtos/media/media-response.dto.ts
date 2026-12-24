import type { MediaAsset } from '../../../domain/entities/media-asset.entity.js';

export class MediaResponseDto {
  id: string;
  fileName: string;
  originalName: string;
  width: number;
  height: number;
  size: number;
  createdAt: string;
}

export const toMediaResponse = (m: MediaAsset): MediaResponseDto => ({
  id: m.id,
  fileName: m.fileName,
  originalName: m.originalName,
  width: m.width,
  height: m.height,
  size: m.size,
  createdAt: m.createdAt.toISOString(),
});
