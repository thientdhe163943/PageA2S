'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { DashboardShell } from '@/components/shared/dashboard-shell';
import { ErrorMessage, LoadingMessage } from '@/components/ui/status-message';
import { useVerifySession } from '@/hooks/use-auth';
import { setSessionExpiredHandler } from '@/lib/api/client';
import { canAccess, CHANGE_PASSWORD_PATH, homeOf, loginUrl } from '@/lib/auth/routes';
import { onLogoutElsewhere } from '@/lib/auth/session-events';
import { clearSession, useAuthStore } from '@/stores/auth.store';

/** Kiểm tra phiên và quyền trước khi hiện nội dung. Đây chỉ là UX, bảo mật thật nằm ở guard backend. */
export function SessionGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const session = useVerifySession();
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    const goToLogin = () => {
      clearSession();
      const { pathname: path, search } = window.location;
      window.location.assign(loginUrl(path + search));
    };
    setSessionExpiredHandler(goToLogin);
    const unsubscribe = onLogoutElsewhere(goToLogin);
    return () => {
      setSessionExpiredHandler(() => {});
      unsubscribe();
    };
  }, []);

  const redirectTo = !user
    ? null
    : user.mustChangePassword && pathname !== CHANGE_PASSWORD_PATH
      ? CHANGE_PASSWORD_PATH
      : !canAccess(user.role, pathname)
        ? homeOf(user.role)
        : null;
  useEffect(() => {
    if (redirectTo) router.replace(redirectTo);
  }, [redirectTo, router]);

  if (!user && session.error && 'status' in session.error && session.error.status !== 401) {
    return <ErrorMessage message={session.error.message} onRetry={() => void session.refetch()} />;
  }
  if (!user || redirectTo) return <LoadingMessage />;
  return <DashboardShell user={user}>{children}</DashboardShell>;
}
