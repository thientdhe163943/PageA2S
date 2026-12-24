import { Inject, Injectable } from '@nestjs/common';
import { RevokeReason } from '../../../domain/enums/revoke-reason.enum.js';
import {
  REFRESH_TOKEN_REPOSITORY,
  type RefreshTokenRepository,
} from '../../../domain/repositories/refresh-token.repository.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';
import { hashToken } from '../../services/token-hash.util.js';

/**
 * Đăng xuất thiết bị hiện tại. Xác định phiên qua refresh token nên vẫn chạy được khi access token
 * đã hết hạn. Gọi nhiều lần không gây lỗi.
 */
@Injectable()
export class LogoutUseCase {
  constructor(
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: { refreshToken?: string }): Promise<void> {
    if (!input.refreshToken) return;
    const row = await this.refreshTokens.findByTokenHash(hashToken(input.refreshToken));
    if (!row) return;
    await this.refreshTokens.revokeFamily(row.familyId, RevokeReason.LOGOUT);
    await this.auditLog.record({ action: 'LOGOUT', actorId: row.userId });
  }
}
