import { Inject, Injectable } from '@nestjs/common';
import { RevokeReason } from '../../../domain/enums/revoke-reason.enum.js';
import {
  REFRESH_TOKEN_REPOSITORY,
  type RefreshTokenRepository,
} from '../../../domain/repositories/refresh-token.repository.js';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import type { UpdateUserRequestDto } from '../../dtos/users/update-user.dto.js';
import { toUserResponse, type UserResponseDto } from '../../dtos/users/user-response.dto.js';
import { BusinessRuleError, ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';

export interface UpdateUserInput extends UpdateUserRequestDto {
  id: string;
  actorId: string;
}

/**
 * Admin sửa họ tên, vai trò. Đổi vai trò thì thu hồi phiên của người đó để buộc đăng nhập lại.
 * Admin không tự đổi vai trò của mình, nhờ vậy hệ thống luôn còn ít nhất một admin.
 */
@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: UpdateUserInput): Promise<UserResponseDto> {
    const user = await this.users.findById(input.id);
    if (!user) throw new ResourceNotFoundError('User');

    const roleChanged = input.role !== undefined && input.role !== user.role;
    if (roleChanged && user.id === input.actorId) {
      throw new BusinessRuleError('ERR_SELF_MODIFICATION');
    }

    const updated = await this.users.update(user.id, {
      fullName: input.fullName,
      role: input.role,
    });
    if (roleChanged) await this.refreshTokens.revokeAllForUser(user.id, RevokeReason.ADMIN);
    await this.auditLog.record({
      action: 'USER_UPDATE',
      actorId: input.actorId,
      targetId: user.id,
      detail: roleChanged ? { fromRole: user.role, toRole: updated.role } : undefined,
    });
    return toUserResponse(updated);
  }
}
