import { create } from 'zustand';
import type { SessionUser } from '@/types/auth';

type AuthState =
  | { status: 'unknown'; user: null }
  | { status: 'anonymous'; user: null }
  | { status: 'authenticated'; user: SessionUser };

/** Chỉ giữ thông tin hiển thị của phiên. Không lưu token và không ghi ra localStorage. */
export const useAuthStore = create<AuthState>()(() => ({ status: 'unknown', user: null }));

export const setSession = (user: SessionUser) =>
  useAuthStore.setState({ status: 'authenticated', user });
export const clearSession = () => useAuthStore.setState({ status: 'anonymous', user: null });
