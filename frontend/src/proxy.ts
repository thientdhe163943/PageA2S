import { type NextRequest, NextResponse } from 'next/server';
import { isProtected, LOGIN_PATH, loginUrl } from '@/lib/auth/routes';
import { DEFAULT_LANG, splitLang } from '@/lib/i18n/lang';

/** Không phải trang công khai: API của Next, ảnh trong thư viện, và file như `/robots.txt`. */
const NOT_A_PAGE = /^\/(api|media|_next)\/|\.\w+$/;

/**
 * Hai việc: chặn sớm người chưa đăng nhập, và chọn ngôn ngữ cho website công khai.
 *
 * Phần đăng nhập chỉ chặn người chắc chắn chưa đăng nhập (không có cookie nào). KHÔNG refresh ở đây: refresh token
 * dùng một lần, nên proxy và trình duyệt cùng refresh sẽ tranh nhau và làm mất phiên.
 * Dashboard layout kiểm tra phiên và role; quyền truy cập dữ liệu do backend quyết định.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (isProtected(pathname)) {
    const mayHaveSession = request.cookies.has('access_token') || request.cookies.has('refresh_token');
    return mayHaveSession
      ? NextResponse.next()
      : NextResponse.redirect(new URL(loginUrl(pathname + search), request.url));
  }
  if (pathname === LOGIN_PATH || NOT_A_PAGE.test(pathname)) return NextResponse.next();

  // Trang nằm ở `app/(public)/[lang]`, nhưng địa chỉ tiếng Việt không có tiền tố: `/lien-he` dựng từ `/vi/lien-he`.
  const { lang, path } = splitLang(pathname);
  if (lang !== DEFAULT_LANG) return NextResponse.next();
  const url = request.nextUrl.clone();
  if (path !== pathname) {
    url.pathname = path;
    return NextResponse.redirect(url, 308);
  }
  url.pathname = `/${DEFAULT_LANG}${path === '/' ? '' : path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
