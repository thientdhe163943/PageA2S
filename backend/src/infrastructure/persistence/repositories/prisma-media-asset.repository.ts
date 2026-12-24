import { Injectable } from '@nestjs/common';
import { MediaAsset } from '../../../domain/entities/media-asset.entity.js';
import type {
  CreateMediaAssetData,
  MediaAssetListQuery,
  MediaAssetRepository,
} from '../../../domain/repositories/media-asset.repository.js';
import type { Prisma } from '../prisma/generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PrismaMediaAssetRepository implements MediaAssetRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<MediaAsset | null> {
    const record = await this.prisma.mediaAsset.findUnique({ where: { id } });
    return record && new MediaAsset(record);
  }

  async findMany(q: MediaAssetListQuery) {
    const where: Prisma.MediaAssetWhereInput = q.search
      ? { originalName: { contains: q.search, mode: 'insensitive' } }
      : {};
    const [records, total] = await this.prisma.$transaction([
      this.prisma.mediaAsset.findMany({
        where,
        skip: q.skip,
        take: q.take,
        orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      }),
      this.prisma.mediaAsset.count({ where }),
    ]);
    return { data: records.map((r) => new MediaAsset(r)), total };
  }

  count(): Promise<number> {
    return this.prisma.mediaAsset.count();
  }

  async create(data: CreateMediaAssetData): Promise<MediaAsset> {
    return new MediaAsset(await this.prisma.mediaAsset.create({ data }));
  }

  async delete(id: string): Promise<void> {
    await this.prisma.mediaAsset.delete({ where: { id } });
  }
}
