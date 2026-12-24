import { Inject, Injectable } from '@nestjs/common';
import { RevokeReason } from '../../../domain/enums/revoke-reason.enum.js';
import {
  REFRESH_TOKEN_REPOSITORY,
  type RefreshTokenRepository,
} from '../../../domain/repositories/refresh-token.repository.js';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import { toUserResponse, type UserResponseDto } from '../../dtos/users/user-response.dto.js';
import { BusinessRuleError, ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';

export interface SetUserActiveInput {
  id: string;
  isActive: boolean;
  actorId: string;
}

/**
 * Admin kích hoạt hoặc vô hiệu hóa tài khoản. Đây là "xóa mềm": không xóa bản ghi người dùng.
 * Vô hiệu hóa thì thu hồi mọi phiên; kích hoạt lại thì gỡ luôn khóa tạm.
 */
@Injectable()
export class SetUserActiveUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: SetUserActiveInput): Promise<UserResponseDto> {
    if (input.id === input.actorId) throw new BusinessRuleError('ERR_SELF_MODIFICATION');
    const user = await this.users.findById(input.id);
    if (!user) throw new ResourceNotFoundError('User');

    const updated = await this.users.update(
      user.id,
      input.isActive ? { isActive: true, failedLoginCount: 0, lockedUntil: null } : { isActive: false },
    );
    if (!input.isActive) await this.refreshTokens.revokeAllForUser(user.id, RevokeReason.ADMIN);
    await this.auditLog.record({
      action: input.isActive ? 'USER_ACTIVATE' : 'USER_DEACTIVATE',
      actorId: input.actorId,
      targetId: user.id,
    });
    return toUserResponse(updated);
  }
}
