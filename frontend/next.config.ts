import type { NextConfig } from 'next';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

const nextConfig: NextConfig = {
  // Ảnh trong thư viện do API lưu, nhưng website phục vụ dưới tên miền của mình để tối ưu được bằng next/image.
  // API cùng tên miền (Vercel) thì `vercel.json` đã chuyển /media sang API.
  rewrites: async () =>
    API_URL.startsWith('/') ? [] : [{ source: '/media/:file', destination: `${API_URL}/media/:file` }],
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
};

export default nextConfig;
