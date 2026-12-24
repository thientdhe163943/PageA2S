import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations', seed: 'tsx prisma/seed.ts' },
  // Không dùng env() vì `prisma generate` phải chạy được khi chưa có .env.
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
