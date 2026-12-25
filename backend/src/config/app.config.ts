import 'dotenv/config';
import type { AppSettings } from '../application/ports/app-settings.port.js';
import { validateEnv } from './env.validation.js';

export const APP_CONFIG = Symbol('APP_CONFIG');

export function loadAppConfig(source: Record<string, string | undefined> = process.env) {
  const env = validateEnv(source);
  return {
    isProduction: env.NODE_ENV === 'production',
    port: env.PORT,
    corsOrigins: env.CORS_ORIGINS,
    trustProxyHops: env.TRUST_PROXY_HOPS,
    databaseUrl: env.DATABASE_URL_POOLED ?? env.DATABASE_URL,
    uploadDir: env.UPLOAD_DIR,
    blobToken: env.BLOB_READ_WRITE_TOKEN,
    translatorEmail: env.MYMEMORY_EMAIL,
    jwt: {
      secret: env.JWT_SECRET,
      issuer: env.JWT_ISSUER,
      audience: env.JWT_AUDIENCE,
    },
    cookieDomain: env.AUTH_COOKIE_DOMAIN,
    smtp: env.SMTP_HOST
      ? {
          host: env.SMTP_HOST,
          port: env.SMTP_PORT,
          user: env.SMTP_USER,
          password: env.SMTP_PASSWORD,
        }
      : null,
    mailFrom: env.MAIL_FROM,
    settings: {
      webUrl: env.WEB_URL.replace(/\/$/, ''),
      consultationNotifyEmail: env.CONSULTATION_NOTIFY_EMAIL ?? null,
      accessTokenMinutes: env.JWT_EXPIRES_MINUTES,
      refreshTokenDays: env.REFRESH_TOKEN_EXPIRES_DAYS,
      refreshReuseGraceMs: env.REFRESH_TOKEN_REUSE_GRACE_MS,
      loginMaxFailed: env.LOGIN_MAX_FAILED,
      loginLockMinutes: env.LOGIN_LOCK_MINUTES,
    } satisfies AppSettings,
  };
}

export type AppConfig = ReturnType<typeof loadAppConfig>;
