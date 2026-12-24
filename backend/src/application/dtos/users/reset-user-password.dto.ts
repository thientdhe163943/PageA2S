import { IsStrongPassword } from '../validators/is-strong-password.js';

export class ResetUserPasswordRequestDto {
  @IsStrongPassword()
  password: string;
}
