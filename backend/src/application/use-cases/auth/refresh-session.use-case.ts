import { Inject, Injectable } from '@nestjs/common';
import { RevokeReason } from '../../../domain/enums/revoke-reason.enum.js';
import {
  REFRESH_TOKEN_REPOSITORY,
  type RefreshTokenRepository,
} from '../../../domain/repositories/refresh-token.repository.js';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import { UnauthorizedError } from '../../errors/application-error.js';
import { APP_SETTINGS, type AppSettings } from '../../ports/app-settings.port.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';
import {
  type ClientContext,
  type IssuedSession,
  IssueSessionService,
} from '../../services/issue-session.service.js';
import { hashToken } from '../../services/token-hash.util.js';

export interface RefreshSessionInput extends ClientContext {
  refreshToken?: string;
}

/**
 * Đổi refresh token lấy cặp token mới. Mỗi refresh token chỉ dùng được một lần.
 * - Token đã xoay mà vẫn được gửi lên (ngoài khoảng ân hạn) là dấu hiệu bị đánh cắp: thu hồi cả họ token.
 * - Khoảng ân hạn dành cho các tab refresh cùng lúc: vẫn trả 401 nhưng không thu hồi phiên.
 * - Role được đọc lại từ DB nên thay đổi quyền có hiệu lực từ lần refresh kế tiếp.
 */
@Injectable()
export class RefreshSessionUseCase {
  constructor(
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
    @Inject(APP_SETTINGS) private readonly settings: AppSettings,
    private readonly issuer: IssueSessionService,
  ) {}

  async execute(input: RefreshSessionInput): Promise<IssuedSession> {
    if (!input.refreshToken) throw new UnauthorizedError();
    const row = await this.refreshTokens.findByTokenHash(hashToken(input.refreshToken));
    if (!row) throw new UnauthorizedError();

    const now = new Date();
    if (row.revokedAt) {
      if (!row.isWithinRotationGrace(now, this.settings.refreshReuseGraceMs)) {
        await this.refreshTokens.revokeFamily(row.familyId, RevokeReason.REUSE_DETECTED);
        await this.auditLog.record({
          action: 'REFRESH_TOKEN_REUSE',
          targetId: row.userId,
          detail: { ip: input.ip, familyId: row.familyId },
        });
      }
      throw new UnauthorizedError();
    }
    if (row.isExpired(now)) throw new UnauthorizedError();

    const user = await this.users.findById(row.userId);
    if (!user?.isActive) {
      await this.refreshTokens.revokeFamily(row.familyId, RevokeReason.ADMIN);
      throw new UnauthorizedError();
    }
    // Khóa tạm do sai mật khẩu KHÔNG cắt phiên đang mở, nếu không người lạ có thể đăng xuất nạn nhân.

    return this.refreshTokens.transaction(async (tx) => {
      const session = await this.issuer.issue(
        user,
        { familyId: row.familyId, ip: input.ip, userAgent: input.userAgent },
        tx,
      );
      const won = await tx.revokeIfActive(row.id, RevokeReason.ROTATED, session.refreshTokenId);
      if (!won) throw new UnauthorizedError(); // rollback, token vừa tạo cũng bị hủy
      return session;
    });
  }
}
