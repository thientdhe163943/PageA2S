import { Inject, Injectable } from '@nestjs/common';
import { RevokeReason } from '../../../domain/enums/revoke-reason.enum.js';
import {
  REFRESH_TOKEN_REPOSITORY,
  type RefreshTokenRepository,
} from '../../../domain/repositories/refresh-token.repository.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';

/** Đăng xuất khỏi mọi thiết bị, kể cả thiết bị hiện tại. */
@Injectable()
export class LogoutAllUseCase {
  constructor(
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: { actorId: string }): Promise<void> {
    await this.refreshTokens.revokeAllForUser(input.actorId, RevokeReason.LOGOUT_ALL);
    await this.auditLog.record({
      action: 'LOGOUT_ALL',
      actorId: input.actorId,
    });
  }
}
