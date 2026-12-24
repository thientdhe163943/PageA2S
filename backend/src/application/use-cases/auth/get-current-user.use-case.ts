import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import { type SessionUserDto, toSessionUser } from '../../dtos/auth/session-user.dto.js';
import { UnauthorizedError } from '../../errors/application-error.js';

/** Thông tin người đang đăng nhập. Frontend gọi khi khởi động để biết phiên còn sống hay không. */
@Injectable()
export class GetCurrentUserUseCase {
  constructor(@Inject(USER_REPOSITORY) private readonly users: UserRepository) {}

  async execute(input: { actorId: string }): Promise<SessionUserDto> {
    const user = await this.users.findById(input.actorId);
    if (!user?.isActive) throw new UnauthorizedError();
    return toSessionUser(user);
  }
}
