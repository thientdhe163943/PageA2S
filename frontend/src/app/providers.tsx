'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { Toaster } from 'sonner';
import { ApiError } from '@/types/api';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            // Lỗi 4xx thử lại cũng không khác; chỉ thử lại khi mất mạng hoặc server lỗi.
            retry: (count, error) =>
              count < 2 && !(error instanceof ApiError && error.status >= 400 && error.status < 500),
          },
        },
      }),
  );
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* Đặt ở góc dưới để không che các nút lưu, đăng trên thanh công cụ của trang soạn bài. */}
      <Toaster position="bottom-right" theme="system" toastOptions={{ style: { borderRadius: 0 } }} />
    </QueryClientProvider>
  );
}
