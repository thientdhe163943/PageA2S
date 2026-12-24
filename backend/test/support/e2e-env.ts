import 'dotenv/config';

/** E2e test XÓA SẠCH dữ liệu, nên bắt buộc có DB riêng và tên phải chứa "test". */
const url = process.env.TEST_DATABASE_URL;
if (!url || !new URL(url).pathname.includes('test')) {
  throw new Error('Đặt TEST_DATABASE_URL trỏ tới DB riêng có tên chứa "test" (xem README).');
}
Object.assign(process.env, {
  NODE_ENV: 'test',
  DATABASE_URL: url,
  JWT_SECRET: 'e2e-only-secret-'.repeat(3),
  CORS_ORIGINS: 'http://localhost:3000',
  AUTH_COOKIE_DOMAIN: '',
  SMTP_HOST: '',
  TRUST_PROXY_HOPS: '1', // để mỗi test giả lập một IP riêng, không dùng chung hạn mức đăng nhập
});
