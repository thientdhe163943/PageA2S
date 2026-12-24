import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY, type UserRepository } from '../../../domain/repositories/user.repository.js';
import { PaginatedResult, toSkipTake } from '../../dtos/pagination.dto.js';
import type { ListUsersQueryDto } from '../../dtos/users/list-users-query.dto.js';
import { toUserResponse, type UserResponseDto } from '../../dtos/users/user-response.dto.js';

/** Admin xem danh sách người dùng, tìm theo họ tên hoặc email. */
@Injectable()
export class ListUsersUseCase {
  constructor(@Inject(USER_REPOSITORY) private readonly users: UserRepository) {}

  async execute(query: ListUsersQueryDto): Promise<PaginatedResult<UserResponseDto>> {
    const { data, total } = await this.users.findMany({
      search: query.search?.trim() || undefined,
      role: query.role,
      isActive: query.isActive,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,
      ...toSkipTake(query),
    });
    return new PaginatedResult(data.map(toUserResponse), total, query);
  }
}
