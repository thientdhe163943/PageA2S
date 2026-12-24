import { client, unwrap, unwrapPage } from '@/lib/api/client';
import type { ApiResponse } from '@/types/api';
import type { CreateUserRequest, UpdateUserRequest, User, UserListQuery } from '@/types/users';

export const usersApi = {
  findMany: (query: UserListQuery) =>
    client.get<ApiResponse<User[]>>('/users', { params: query }).then(unwrapPage),
  findOne: (id: string) => client.get<ApiResponse<User>>(`/users/${id}`).then(unwrap),
  create: (body: CreateUserRequest) => client.post<ApiResponse<User>>('/users', body).then(unwrap),
  update: (id: string, body: UpdateUserRequest) =>
    client.patch<ApiResponse<User>>(`/users/${id}`, body).then(unwrap),
  setActive: (id: string, isActive: boolean) =>
    client
      .post<ApiResponse<User>>(`/users/${id}/${isActive ? 'activate' : 'deactivate'}`)
      .then(unwrap),
  resetPassword: (id: string, password: string) =>
    client.post<ApiResponse<null>>(`/users/${id}/reset-password`, { password }).then(unwrap),
};
