import { z } from 'zod';

const SAMPLE_JWT_SECRET = 'replace-me-with-a-random-secret-of-32-bytes-or-more';

const emptyToUndefined = (v: unknown) => (v === '' ? undefined : v);
const optionalText = z.preprocess(emptyToUndefined, z.string().optional());
const int = (min: number, max: number, fallback: number) =>
  z.preprocess(emptyToUndefined, z.coerce.number().int().min(min).max(max).default(fallback));

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: int(1, 65535, 4000),
  CORS_ORIGINS: z
    .string()
    .default('http://localhost:3000')
    .transform((v) =>
      v
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    )
    .pipe(
      z
        .array(
          z
            .string()
            .refine(
              (v) => URL.canParse(v) && new URL(v).origin === v,
              'phải là origin dạng https://app.example.com, không dùng *',
            ),
        )
        .min(1),
    ),
  TRUST_PROXY_HOPS: int(0, 10, 0),
  WEB_URL: z.url().default('http://localhost:3000'),
  DATABASE_URL: z.string().regex(/^postgres(ql)?:\/\//, 'phải bắt đầu bằng postgresql://'),
  /** Địa chỉ qua bộ gộp kết nối, dùng khi API chạy nhiều bản cùng lúc (Vercel). Migration vẫn dùng DATABASE_URL. */
  DATABASE_URL_POOLED: optionalText,
  JWT_SECRET: z
    .string()
    .min(32, 'cần ít nhất 32 ký tự')
    .refine((v) => v !== SAMPLE_JWT_SECRET, 'đang dùng giá trị mẫu, hãy tạo chuỗi ngẫu nhiên'),
  JWT_EXPIRES_MINUTES: int(1, 60, 15),
  JWT_ISSUER: z.string().min(1).default('o2s-api'),
  JWT_AUDIENCE: z.string().min(1).default('o2s-web'),
  REFRESH_TOKEN_EXPIRES_DAYS: int(1, 90, 7),
  REFRESH_TOKEN_REUSE_GRACE_MS: int(0, 60_000, 10_000),
  AUTH_COOKIE_DOMAIN: optionalText,
  LOGIN_MAX_FAILED: int(1, 100, 5),
  LOGIN_LOCK_MINUTES: int(1, 1440, 15),
  SMTP_HOST: optionalText,
  SMTP_PORT: int(1, 65535, 587),
  SMTP_USER: optionalText,
  SMTP_PASSWORD: optionalText,
  MAIL_FROM: z.string().default('O2S <no-reply@example.com>'),
  CONSULTATION_NOTIFY_EMAIL: z.preprocess(emptyToUndefined, z.email().optional()),
  MYMEMORY_EMAIL: z.preprocess(emptyToUndefined, z.email().optional()),
  UPLOAD_DIR: z.string().min(1).default('uploads'),
  BLOB_READ_WRITE_TOKEN: optionalText,
});

export type Env = z.infer<typeof envSchema>;

/** Ném lỗi liệt kê mọi biến sai, để app dừng ngay khi khởi động. Không in giá trị vì có thể là secret. */
export function validateEnv(source: Record<string, string | undefined>): Env {
  const result = envSchema.safeParse(source);
  if (result.success) return result.data;
  const lines = result.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`);
  throw new Error(`Biến môi trường không hợp lệ (xem .env.example):\n${lines.join('\n')}`);
}
