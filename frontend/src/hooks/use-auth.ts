import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { authApi } from '@/lib/api/endpoints/auth';
import { announceLogout } from '@/lib/auth/session-events';
import { useI18n } from '@/lib/i18n/lang-provider';
import { clearSession, setSession, useAuthStore } from '@/stores/auth.store';

/** Hỏi server xem phiên còn sống không rồi đưa vào store. Gọi một lần ở dashboard layout. */
export function useVerifySession() {
  const query = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: authApi.me,
    staleTime: 60_000,
    retry: false,
  });
  useEffect(() => {
    if (query.data) setSession(query.data);
  }, [query.data]);
  return query;
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (user) => {
      queryClient.clear(); // không để dữ liệu của người dùng trước lộ sang người mới
      queryClient.setQueryData(['auth', 'me'], user);
      setSession(user);
    },
  });
}

/** Tải lại cả trang thay vì chuyển route, để xóa sạch cache và state trong bộ nhớ. */
const leave = () => {
  clearSession();
  announceLogout();
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- cố ý tải lại trang
  window.location.assign('/login');
};

export function useLogout() {
  const { t } = useI18n();
  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: leave,
    onError: (error) => toast.error(t(error.message)),
  });
}

export function useLogoutAll() {
  const { t } = useI18n();
  return useMutation({
    mutationFn: authApi.logoutAll,
    onSuccess: leave,
    onError: (error) => toast.error(t(error.message)),
  });
}

export function useChangePassword() {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => {
      const { user } = useAuthStore.getState();
      if (user) {
        const updated = { ...user, mustChangePassword: false };
        queryClient.setQueryData(['auth', 'me'], updated);
        setSession(updated);
      }
      toast.success(t('Đổi mật khẩu thành công.'));
    },
  });
}
