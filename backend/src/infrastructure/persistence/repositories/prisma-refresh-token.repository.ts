import { Inject, Injectable } from '@nestjs/common';
import { RefreshToken } from '../../../domain/entities/refresh-token.entity.js';
import type { RevokeReason } from '../../../domain/enums/revoke-reason.enum.js';
import type {
  CreateRefreshTokenData,
  RefreshTokenRepository,
} from '../../../domain/repositories/refresh-token.repository.js';
import type { Prisma, RefreshToken as RefreshTokenRecord } from '../prisma/generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

const toEntity = (r: RefreshTokenRecord): RefreshToken =>
  new RefreshToken({
    id: r.id,
    userId: r.userId,
    familyId: r.familyId,
    expiresAt: r.expiresAt,
    revokedAt: r.revokedAt,
    revokedReason: r.revokedReason as RevokeReason | null,
  });

@Injectable()
export class PrismaRefreshTokenRepository implements RefreshTokenRepository {
  constructor(
    @Inject(PrismaService)
    private readonly db: PrismaService | Prisma.TransactionClient,
  ) {}

  async create(data: CreateRefreshTokenData): Promise<RefreshToken> {
    return toEntity(await this.db.refreshToken.create({ data }));
  }

  async findByTokenHash(tokenHash: string): Promise<RefreshToken | null> {
    const record = await this.db.refreshToken.findUnique({
      where: { tokenHash },
    });
    return record && toEntity(record);
  }

  async revokeIfActive(id: string, reason: RevokeReason, replacedById?: string): Promise<boolean> {
    const { count } = await this.db.refreshToken.updateMany({
      where: { id, revokedAt: null },
      data: {
        revokedAt: new Date(),
        revokedReason: reason,
        replacedByTokenId: replacedById,
      },
    });
    return count === 1;
  }

  async revokeFamily(familyId: string, reason: RevokeReason): Promise<void> {
    await this.db.refreshToken.updateMany({
      where: { familyId, revokedAt: null },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
  }

  async revokeAllForUser(userId: string, reason: RevokeReason, exceptFamilyId?: string): Promise<void> {
    await this.db.refreshToken.updateMany({
      where: {
        userId,
        revokedAt: null,
        ...(exceptFamilyId && { familyId: { not: exceptFamilyId } }),
      },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
  }

  async deleteExpired(before: Date): Promise<number> {
    const { count } = await this.db.refreshToken.deleteMany({
      where: { expiresAt: { lt: before } },
    });
    return count;
  }

  transaction<T>(fn: (repo: RefreshTokenRepository) => Promise<T>): Promise<T> {
    if (!('$transaction' in this.db)) return fn(this); // đã ở trong transaction
    return (this.db as PrismaService).$transaction((tx) => fn(new PrismaRefreshTokenRepository(tx)));
  }
}
