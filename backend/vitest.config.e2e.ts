import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    setupFiles: ['test/support/e2e-env.ts'],
    fileParallelism: false, // các file dùng chung một DB
    hookTimeout: 30_000,
  },
});
