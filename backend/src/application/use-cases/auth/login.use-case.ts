import { Inject, Injectable } from '@nestjs/common';
import type { User } from '../../../domain/entities/user.entity.js';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import { normalizeEmail } from '../../../domain/value-objects/email.vo.js';
import type { LoginRequestDto } from '../../dtos/auth/login.dto.js';
import { UnauthorizedError } from '../../errors/application-error.js';
import { APP_SETTINGS, type AppSettings } from '../../ports/app-settings.port.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';
import { PASSWORD_HASHER_PORT, type PasswordHasherPort } from '../../ports/password-hasher.port.js';
import {
  type ClientContext,
  type IssuedSession,
  IssueSessionService,
} from '../../services/issue-session.service.js';

export interface LoginInput extends LoginRequestDto, ClientContext {}

/**
 * Đăng nhập bằng email và mật khẩu.
 * - Email không tồn tại vẫn chạy so sánh hash, để thời gian phản hồi không làm lộ tài khoản.
 * - Sai quá số lần cho phép thì khóa CÓ THỜI HẠN; khóa vĩnh viễn sẽ cho phép kẻ xấu khóa tài khoản người khác.
 * - Chỉ báo "bị vô hiệu hóa" khi mật khẩu đã đúng.
 */
@Injectable()
export class LoginUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_HASHER_PORT) private readonly hasher: PasswordHasherPort,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
    @Inject(APP_SETTINGS) private readonly settings: AppSettings,
    private readonly issuer: IssueSessionService,
  ) {}

  async execute(input: LoginInput): Promise<IssuedSession> {
    const user = await this.users.findByEmail(normalizeEmail(input.email));
    const passwordOk = await this.hasher.compare(input.password, user?.passwordHash ?? null);

    if (!user) throw new UnauthorizedError('ERR_INVALID_CREDENTIALS');
    if (user.isLocked(new Date())) throw new UnauthorizedError('ERR_ACCOUNT_LOCKED');
    if (!passwordOk) return this.rejectWrongPassword(user, input);
    if (!user.isActive) throw new UnauthorizedError('ERR_ACCOUNT_INACTIVE');

    const updated = await this.users.update(user.id, {
      failedLoginCount: 0,
      lockedUntil: null,
      lastLoginAt: new Date(),
    });
    await this.auditLog.record({
      action: 'LOGIN',
      actorId: user.id,
      detail: { ip: input.ip },
    });
    return this.issuer.issue(updated, {
      ip: input.ip,
      userAgent: input.userAgent,
    });
  }

  private async rejectWrongPassword(user: User, input: LoginInput): Promise<never> {
    const failed = await this.users.incrementFailedLogin(user.id);
    const locked = failed >= this.settings.loginMaxFailed;
    if (locked) {
      await this.users.update(user.id, {
        failedLoginCount: 0,
        lockedUntil: new Date(Date.now() + this.settings.loginLockMinutes * 60_000),
      });
    }
    await this.auditLog.record({
      action: locked ? 'LOGIN_LOCKED' : 'LOGIN_FAILED',
      targetId: user.id,
      detail: { ip: input.ip },
    });
    throw new UnauthorizedError(locked ? 'ERR_ACCOUNT_LOCKED' : 'ERR_INVALID_CREDENTIALS');
  }
}
