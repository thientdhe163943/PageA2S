import { Transform } from 'class-transformer';
import { IsEmail, IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { UserRole } from '../../../domain/enums/user-role.enum.js';
import { IsStrongPassword } from '../validators/is-strong-password.js';

export class CreateUserRequestDto {
  @IsEmail({}, { message: 'Email không hợp lệ.' })
  @MaxLength(254)
  email: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Vui lòng nhập họ tên.' })
  @MaxLength(150)
  fullName: string;

  @IsEnum(UserRole, { message: 'Vai trò không hợp lệ.' })
  role: UserRole;

  /** Mật khẩu tạm. Người dùng phải đổi ở lần đăng nhập đầu. */
  @IsStrongPassword()
  password: string;
}
