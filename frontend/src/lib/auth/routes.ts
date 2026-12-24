import type { UserRole } from '@/types/auth';

/** Nguồn DUY NHẤT về quyền xem trang: proxy, dashboard layout và sidebar đều đọc ở đây. */
export const LABEL_BY_ROLE: Record<UserRole, string> = {
  ADMIN: 'Quản trị viên',
  USER: 'Người dùng thường',
};

const HOME_BY_ROLE: Record<UserRole, string> = {
  ADMIN: '/admin',
  USER: '/profile',
};
export const homeOf = (role: UserRole) => HOME_BY_ROLE[role];

export const LOGIN_PATH = '/login';
export const CHANGE_PASSWORD_PATH = '/change-password';

const ALL: UserRole[] = ['ADMIN', 'USER'];

/** Trang cần đăng nhập. Thêm nhóm route mới trong (dashboard) thì khai báo ở đây. */
const PROTECTED: { prefix: string; roles: UserRole[] }[] = [
  { prefix: '/admin', roles: ['ADMIN'] },
  { prefix: '/profile', roles: ALL },
  { prefix: CHANGE_PASSWORD_PATH, roles: ALL },
];

const ruleOf = (path: string) =>
  PROTECTED.find(({ prefix }) => path === prefix || path.startsWith(`${prefix}/`));

export const isProtected = (path: string) => ruleOf(path) !== undefined;
export const canAccess = (role: UserRole, path: string) => ruleOf(path)?.roles.includes(role) ?? true;

/** `icon` là tên, component vẽ nằm ở `DashboardShell` để file này dùng được trong proxy. */
export const NAV_ITEMS = [
  { href: '/admin', label: 'Tổng quan', icon: 'home' },
  { href: '/admin/articles', label: 'Bài viết tin tức', icon: 'news' },
  { href: '/admin/media', label: 'Thư viện ảnh', icon: 'images' },
  { href: '/admin/consultations', label: 'Yêu cầu tư vấn', icon: 'inbox' },
  { href: '/admin/users', label: 'Người dùng', icon: 'users' },
  { href: '/profile', label: 'Hồ sơ của tôi', icon: 'profile' },
  { href: CHANGE_PASSWORD_PATH, label: 'Đổi mật khẩu', icon: 'key' },
] as const;

/** Mục sidebar của trang đang mở. Mục dài nhất thắng, nên `/admin` không sáng khi đang ở trang con. */
export const activeNavHref = (pathname: string): string | undefined =>
  NAV_ITEMS.map((item) => item.href)
    .filter((href) => pathname === href || (href !== '/admin' && pathname.startsWith(`${href}/`)))
    .at(0);

export const loginUrl = (from: string) => `${LOGIN_PATH}?next=${encodeURIComponent(from)}`;

/** Trang đến sau đăng nhập. `next` lấy từ URL nên chỉ nhận đường dẫn nội bộ mà role được phép xem. */
export function destinationAfterLogin(role: UserRole, next: string | null): string {
  const base = 'http://internal.invalid';
  if (next?.startsWith('/') && URL.canParse(next, base)) {
    const url = new URL(next, base);
    if (url.origin === base && isProtected(url.pathname) && canAccess(role, url.pathname)) {
      return url.pathname + url.search;
    }
  }
  return homeOf(role);
}
