import type { User } from '../entities/user.entity.js';
import type { UserRole } from '../enums/user-role.enum.js';

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

export interface CreateUserData {
  email: string;
  fullName: string;
  passwordHash: string;
  role: UserRole;
  mustChangePassword: boolean;
}

export interface UpdateUserData {
  fullName?: string;
  role?: UserRole;
  isActive?: boolean;
  passwordHash?: string;
  mustChangePassword?: boolean;
  failedLoginCount?: number;
  lockedUntil?: Date | null;
  lastLoginAt?: Date;
}

export type UserSortField = 'createdAt' | 'fullName' | 'email';

export interface UserListQuery {
  search?: string;
  role?: UserRole;
  isActive?: boolean;
  skip: number;
  take: number;
  sortBy: UserSortField;
  sortOrder: 'asc' | 'desc';
}

export interface UserListResult {
  data: User[];
  total: number;
}

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findMany(query: UserListQuery): Promise<UserListResult>;
  /** Trả null nếu email đã tồn tại (kể cả khi hai request tạo cùng lúc). */
  create(data: CreateUserData): Promise<User | null>;
  update(id: string, data: UpdateUserData): Promise<User>;
  /** Tăng bộ đếm một cách nguyên tử và trả về giá trị mới. */
  incrementFailedLogin(id: string): Promise<number>;
}
