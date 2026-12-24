import { validateEnv } from './env.validation.js';

const valid = {
  DATABASE_URL: 'postgresql://u:p@localhost:5432/db',
  JWT_SECRET: 'x'.repeat(40),
};

describe('validateEnv', () => {
  it('điền giá trị mặc định', () => {
    expect(validateEnv(valid)).toMatchObject({
      PORT: 4000,
      CORS_ORIGINS: ['http://localhost:3000'],
    });
  });

  it('coi chuỗi rỗng là chưa đặt', () => {
    expect(validateEnv({ ...valid, SMTP_HOST: '', PORT: '' })).toMatchObject({
      SMTP_HOST: undefined,
      PORT: 4000,
    });
  });

  it.each([
    ['thiếu DATABASE_URL', { DATABASE_URL: undefined }, 'DATABASE_URL'],
    ['secret ngắn', { JWT_SECRET: 'short' }, 'JWT_SECRET'],
    ['secret mẫu', { JWT_SECRET: 'replace-me-with-a-random-secret-of-32-bytes-or-more' }, 'JWT_SECRET'],
    ['CORS dùng *', { CORS_ORIGINS: '*' }, 'CORS_ORIGINS'],
  ])('từ chối khi %s', (_, override, name) => {
    expect(() => validateEnv({ ...valid, ...override })).toThrow(name);
  });
});
