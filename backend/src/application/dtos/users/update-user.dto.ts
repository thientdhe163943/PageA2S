import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsString, MaxLength, ValidateIf } from 'class-validator';
import { UserRole } from '../../../domain/enums/user-role.enum.js';

export class UpdateUserRequestDto {
  // Dùng ValidateIf thay cho IsOptional vì IsOptional cho lọt giá trị null.
  @ValidateIf((_, value) => value !== undefined)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Vui lòng nhập họ tên.' })
  @MaxLength(150)
  fullName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(UserRole, { message: 'Vai trò không hợp lệ.' })
  role?: UserRole;
}
