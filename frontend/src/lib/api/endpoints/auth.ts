import { client, unwrap } from '@/lib/api/client';
import type { ApiResponse } from '@/types/api';
import type { ChangePasswordRequest, LoginRequest, SessionUser } from '@/types/auth';

export const authApi = {
  login: (body: LoginRequest) =>
    client.post<ApiResponse<SessionUser>>('/auth/login', body).then(unwrap),
  me: () => client.get<ApiResponse<SessionUser>>('/auth/me').then(unwrap),
  logout: () => client.post<ApiResponse<null>>('/auth/logout').then(unwrap),
  logoutAll: () => client.post<ApiResponse<null>>('/auth/logout-all').then(unwrap),
  changePassword: (body: ChangePasswordRequest) =>
    client.put<ApiResponse<null>>('/auth/change-password', body).then(unwrap),
};
