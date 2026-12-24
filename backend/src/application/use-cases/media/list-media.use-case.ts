import { Inject, Injectable } from '@nestjs/common';
import {
  MEDIA_ASSET_REPOSITORY,
  type MediaAssetRepository,
} from '../../../domain/repositories/media-asset.repository.js';
import { type MediaResponseDto, toMediaResponse } from '../../dtos/media/media-response.dto.js';
import { PaginatedResult, type PaginationQueryDto, toSkipTake } from '../../dtos/pagination.dto.js';

/** Thư viện ảnh của admin, ảnh mới nhất trước. */
@Injectable()
export class ListMediaUseCase {
  constructor(
    @Inject(MEDIA_ASSET_REPOSITORY)
    private readonly media: MediaAssetRepository,
  ) {}

  async execute(query: PaginationQueryDto): Promise<PaginatedResult<MediaResponseDto>> {
    const { data, total } = await this.media.findMany({
      search: query.search?.trim() || undefined,
      ...toSkipTake(query),
    });
    return new PaginatedResult(data.map(toMediaResponse), total, query);
  }
}
