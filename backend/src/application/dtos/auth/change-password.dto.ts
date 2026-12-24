import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { IsStrongPassword } from '../validators/is-strong-password.js';

export class ChangePasswordRequestDto {
  @IsString()
  @IsNotEmpty({ message: 'Vui lòng nhập mật khẩu hiện tại.' })
  @MaxLength(200)
  currentPassword: string;

  @IsStrongPassword()
  newPassword: string;
}
