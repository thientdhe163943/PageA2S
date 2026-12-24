import type { User } from '../../../domain/entities/user.entity.js';
import { UserRole } from '../../../domain/enums/user-role.enum.js';

export class SessionUserDto {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  mustChangePassword: boolean;
}

export const toSessionUser = (u: User): SessionUserDto => ({
  id: u.id,
  email: u.email,
  fullName: u.fullName,
  role: u.role,
  mustChangePassword: u.mustChangePassword,
});
