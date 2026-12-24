import { Inject, Injectable } from '@nestjs/common';
import { RevokeReason } from '../../../domain/enums/revoke-reason.enum.js';
import {
  REFRESH_TOKEN_REPOSITORY,
  type RefreshTokenRepository,
} from '../../../domain/repositories/refresh-token.repository.js';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import type { ChangePasswordRequestDto } from '../../dtos/auth/change-password.dto.js';
import { BusinessRuleError, UnauthorizedError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';
import { PASSWORD_HASHER_PORT, type PasswordHasherPort } from '../../ports/password-hasher.port.js';

export interface ChangePasswordInput extends ChangePasswordRequestDto {
  actorId: string;
  sessionId: string;
}

/** Người dùng tự đổi mật khẩu. Giữ phiên hiện tại, thu hồi mọi phiên khác. */
@Injectable()
export class ChangePasswordUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
    @Inject(PASSWORD_HASHER_PORT) private readonly hasher: PasswordHasherPort,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: ChangePasswordInput): Promise<void> {
    const user = await this.users.findById(input.actorId);
    if (!user?.isActive) throw new UnauthorizedError();
    // 422 chứ không phải 401, để client không hiểu nhầm là hết phiên.
    if (!(await this.hasher.compare(input.currentPassword, user.passwordHash))) {
      throw new BusinessRuleError('ERR_WRONG_CURRENT_PASSWORD');
    }
    if (input.currentPassword === input.newPassword) {
      throw new BusinessRuleError('ERR_PASSWORD_UNCHANGED');
    }

    await this.users.update(user.id, {
      passwordHash: await this.hasher.hash(input.newPassword),
      mustChangePassword: false,
    });
    await this.refreshTokens.revokeAllForUser(user.id, RevokeReason.PASSWORD_CHANGED, input.sessionId);
    await this.auditLog.record({
      action: 'PASSWORD_CHANGED',
      actorId: user.id,
    });
  }
}
