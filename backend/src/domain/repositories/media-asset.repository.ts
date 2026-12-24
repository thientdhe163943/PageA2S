import type { MediaAsset } from '../entities/media-asset.entity.js';

export const MEDIA_ASSET_REPOSITORY = Symbol('MEDIA_ASSET_REPOSITORY');

export interface CreateMediaAssetData {
  fileName: string;
  originalName: string;
  width: number;
  height: number;
  size: number;
}

export interface MediaAssetListQuery {
  search?: string;
  skip: number;
  take: number;
}

export interface MediaAssetRepository {
  findById(id: string): Promise<MediaAsset | null>;
  /** Ảnh mới tải lên đứng trước. */
  findMany(query: MediaAssetListQuery): Promise<{ data: MediaAsset[]; total: number }>;
  count(): Promise<number>;
  create(data: CreateMediaAssetData): Promise<MediaAsset>;
  delete(id: string): Promise<void>;
}
