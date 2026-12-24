import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import { toUserResponse, type UserResponseDto } from '../../dtos/users/user-response.dto.js';
import { ResourceNotFoundError } from '../../errors/application-error.js';

@Injectable()
export class GetUserUseCase {
  constructor(@Inject(USER_REPOSITORY) private readonly users: UserRepository) {}

  async execute(input: { id: string }): Promise<UserResponseDto> {
    const user = await this.users.findById(input.id);
    if (!user) throw new ResourceNotFoundError('User');
    return toUserResponse(user);
  }
}
