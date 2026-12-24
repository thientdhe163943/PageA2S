import type { UserRole } from './auth';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  isActive: boolean;
  mustChangePassword: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserListQuery {
  page?: number;
  limit?: number;
  search?: string;
  role?: UserRole;
  isActive?: boolean;
  sortBy?: 'createdAt' | 'fullName' | 'email';
  sortOrder?: 'asc' | 'desc';
}

export interface CreateUserRequest {
  email: string;
  fullName: string;
  role: UserRole;
  password: string;
}

export interface UpdateUserRequest {
  fullName?: string;
  role?: UserRole;
}
