import type { CookieOptions, Request, Response } from 'express';
import type { AppConfig } from '../config/app.config.js';

export const ACCESS_COOKIE = 'access_token';
export const REFRESH_COOKIE = 'refresh_token';

export function readCookie(req: Request, name: string): string | undefined {
  const value: unknown = (req.cookies as Record<string, unknown> | undefined)?.[name];
  return typeof value === 'string' && value ? value : undefined;
}

/**
 * - `secure` lấy theo kết nối thật (req.secure + trust proxy), không theo NODE_ENV: đặt Secure khi
 *   site chạy HTTP thì trình duyệt âm thầm bỏ cookie.
 * - Refresh cookie để Path=/ thay vì /api/v1/auth, vì `proxy.ts` của Next cần biết có phiên hay không.
 */
const baseOptions = (req: Request, config: AppConfig): CookieOptions => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: req.secure,
  path: '/',
  domain: config.cookieDomain,
});

export function setAuthCookies(
  req: Request,
  res: Response,
  config: AppConfig,
  tokens: { accessToken: string; refreshToken: string },
): void {
  const base = baseOptions(req, config);
  const { accessTokenMinutes, refreshTokenDays } = config.settings;
  res.cookie(ACCESS_COOKIE, tokens.accessToken, {
    ...base,
    maxAge: accessTokenMinutes * 60_000,
  });
  res.cookie(REFRESH_COOKIE, tokens.refreshToken, {
    ...base,
    maxAge: refreshTokenDays * 86_400_000,
  });
}

export function clearAuthCookies(req: Request, res: Response, config: AppConfig): void {
  const base = baseOptions(req, config);
  res.clearCookie(ACCESS_COOKIE, base);
  res.clearCookie(REFRESH_COOKIE, base);
}
