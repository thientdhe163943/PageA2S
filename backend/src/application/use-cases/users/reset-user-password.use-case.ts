import { Inject, Injectable } from '@nestjs/common';
import { RevokeReason } from '../../../domain/enums/revoke-reason.enum.js';
import {
  REFRESH_TOKEN_REPOSITORY,
  type RefreshTokenRepository,
} from '../../../domain/repositories/refresh-token.repository.js';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import type { ResetUserPasswordRequestDto } from '../../dtos/users/reset-user-password.dto.js';
import { BusinessRuleError, ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';
import { PASSWORD_HASHER_PORT, type PasswordHasherPort } from '../../ports/password-hasher.port.js';

export interface ResetUserPasswordInput extends ResetUserPasswordRequestDto {
  id: string;
  actorId: string;
}

/**
 * Admin đặt mật khẩu tạm cho người quên mật khẩu: gỡ khóa tạm, thu hồi mọi phiên, buộc đổi khi đăng nhập.
 * Admin đổi mật khẩu của mình ở trang đổi mật khẩu, nơi phải nhập mật khẩu hiện tại.
 */
@Injectable()
export class ResetUserPasswordUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
    @Inject(PASSWORD_HASHER_PORT) private readonly hasher: PasswordHasherPort,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: ResetUserPasswordInput): Promise<void> {
    if (input.id === input.actorId) throw new BusinessRuleError('ERR_SELF_MODIFICATION');
    const user = await this.users.findById(input.id);
    if (!user) throw new ResourceNotFoundError('User');

    await this.users.update(user.id, {
      passwordHash: await this.hasher.hash(input.password),
      mustChangePassword: true,
      failedLoginCount: 0,
      lockedUntil: null,
    });
    await this.refreshTokens.revokeAllForUser(user.id, RevokeReason.PASSWORD_CHANGED);
    await this.auditLog.record({
      action: 'USER_PASSWORD_RESET',
      actorId: input.actorId,
      targetId: user.id,
    });
  }
}
