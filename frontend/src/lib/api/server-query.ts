import { QueryClient } from '@tanstack/react-query';
import { cache } from 'react';

/** QueryClient riêng cho mỗi lần dựng trang trên server: metadata và nội dung chỉ gọi API một lần. */
export const getServerQueryClient = cache(
  () => new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: false } } }),
);
