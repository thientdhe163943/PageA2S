import type { RefreshToken } from '../entities/refresh-token.entity.js';
import type { RevokeReason } from '../enums/revoke-reason.enum.js';

export const REFRESH_TOKEN_REPOSITORY = Symbol('REFRESH_TOKEN_REPOSITORY');

export interface CreateRefreshTokenData {
  userId: string;
  familyId: string;
  tokenHash: string;
  expiresAt: Date;
  deviceInfo?: string;
  ipAddress?: string;
}

export interface RefreshTokenRepository {
  create(data: CreateRefreshTokenData): Promise<RefreshToken>;
  findByTokenHash(hash: string): Promise<RefreshToken | null>;
  /** Nguyên tử: trả true nếu CHÍNH lời gọi này đã thu hồi token. */
  revokeIfActive(id: string, reason: RevokeReason, replacedById?: string): Promise<boolean>;
  revokeFamily(familyId: string, reason: RevokeReason): Promise<void>;
  revokeAllForUser(userId: string, reason: RevokeReason, exceptFamilyId?: string): Promise<void>;
  /** Xóa token đã hết hạn trước mốc thời gian, trả về số dòng đã xóa. */
  deleteExpired(before: Date): Promise<number>;
  transaction<T>(fn: (repo: RefreshTokenRepository) => Promise<T>): Promise<T>;
}
