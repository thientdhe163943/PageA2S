import { Transform } from 'class-transformer';
import { IsBoolean, IsEnum, IsIn, IsOptional } from 'class-validator';
import { UserRole } from '../../../domain/enums/user-role.enum.js';
import type { UserSortField } from '../../../domain/repositories/user.repository.js';
import { PaginationQueryDto } from '../pagination.dto.js';

export class ListUsersQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @IsOptional()
  @Transform(({ value }) => (value === 'true' ? true : value === 'false' ? false : value))
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsIn(['createdAt', 'fullName', 'email'])
  sortBy: UserSortField = 'createdAt';
}
