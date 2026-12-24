import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import { normalizeEmail } from '../../../domain/value-objects/email.vo.js';
import type { CreateUserRequestDto } from '../../dtos/users/create-user.dto.js';
import { toUserResponse, type UserResponseDto } from '../../dtos/users/user-response.dto.js';
import { ConflictError } from '../../errors/application-error.js';
import { APP_SETTINGS, type AppSettings } from '../../ports/app-settings.port.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';
import { EMAIL_PORT, type EmailPort } from '../../ports/email.port.js';
import { PASSWORD_HASHER_PORT, type PasswordHasherPort } from '../../ports/password-hasher.port.js';

export interface CreateUserInput extends CreateUserRequestDto {
  actorId: string;
}

/**
 * Admin tạo tài khoản với mật khẩu tạm; người dùng phải đổi ở lần đăng nhập đầu.
 * Email thông báo cố ý KHÔNG chứa mật khẩu, admin tự chuyển qua kênh khác.
 */
@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_HASHER_PORT) private readonly hasher: PasswordHasherPort,
    @Inject(EMAIL_PORT) private readonly email: EmailPort,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
    @Inject(APP_SETTINGS) private readonly settings: AppSettings,
  ) {}

  async execute(input: CreateUserInput): Promise<UserResponseDto> {
    const user = await this.users.create({
      email: normalizeEmail(input.email),
      fullName: input.fullName,
      role: input.role,
      passwordHash: await this.hasher.hash(input.password),
      mustChangePassword: true,
    });
    if (!user) throw new ConflictError('email');

    await this.auditLog.record({
      action: 'USER_CREATE',
      actorId: input.actorId,
      targetId: user.id,
      detail: { role: user.role },
    });
    await this.email.send({
      to: user.email,
      subject: 'Tài khoản O2S của bạn đã được tạo',
      text: `Xin chào ${user.fullName},\n\nTài khoản của bạn đã sẵn sàng. Đăng nhập tại ${this.settings.webUrl}/login bằng mật khẩu tạm do quản trị viên cung cấp.`,
    });
    return toUserResponse(user);
  }
}
