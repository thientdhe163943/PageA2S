import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { ApiError, type ApiResponse, type Paginated } from '@/types/api';

const PUBLIC_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

/**
 * Trên Vercel, website và API chung một tên miền nên `NEXT_PUBLIC_API_URL` là đường dẫn `/api/v1`. Phần dựng trang ở
 * máy chủ không có tên miền để ghép vào, nên:
 * - lúc chạy thì gọi thẳng API qua địa chỉ nội bộ do Vercel cấp (xem `vercel.json`);
 * - lúc build chưa có địa chỉ nội bộ thì gọi API của bản đang chạy, để trang dựng sẵn có ngay bài viết.
 */
function resolveApiUrl(): string {
  if (typeof window !== 'undefined' || !PUBLIC_URL.startsWith('/')) return PUBLIC_URL;
  const origin = process.env.API_INTERNAL_URL ?? process.env.NEXT_PUBLIC_SITE_URL;
  return origin ? new URL(PUBLIC_URL, origin).href : PUBLIC_URL;
}

/** HTTP client duy nhất. Token nằm trong cookie httpOnly nên code ở đây không bao giờ thấy token. */
export const client = axios.create({
  baseURL: resolveApiUrl(),
  withCredentials: true,
  timeout: 30_000,
});

/** 401 từ các endpoint này là kết quả nghiệp vụ, không phải hết hạn access token. */
const NO_REFRESH = ['/auth/login', '/auth/refresh', '/auth/logout'];

type RefreshResult = 'ok' | 'expired' | 'unavailable';
let refreshing: Promise<RefreshResult> | null = null;
let onSessionExpired: () => void = () => {};

/** Lớp giao diện đăng ký việc cần làm khi phiên hết hạn, để client không phụ thuộc store hay router. */
export const setSessionExpiredHandler = (handler: () => void) => {
  onSessionExpired = handler;
};

async function callRefresh(): Promise<RefreshResult> {
  try {
    await client.post('/auth/refresh');
    return 'ok';
  } catch (error) {
    // Mất mạng hoặc API lỗi không có nghĩa là hết phiên: không đăng xuất người dùng.
    return error instanceof ApiError && error.status === 401 ? 'expired' : 'unavailable';
  }
}

/**
 * Refresh token chỉ dùng được một lần nên phải tránh gọi trùng: trong một tab dùng chung một promise,
 * giữa các tab dùng Web Locks (tab sau chờ rồi refresh bằng cookie mới).
 */
function refreshOnce(): Promise<RefreshResult> {
  if (refreshing) return refreshing;
  const run = async () =>
    navigator.locks ? await navigator.locks.request('o2s-auth-refresh', callRefresh) : callRefresh();
  refreshing = run().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

function toApiError(error: AxiosError<ApiResponse<null>>): ApiError {
  const body = error.response?.data;
  if (error.response && body?.code) {
    return new ApiError(error.response.status, body.code, body.message, body.details, body.traceId);
  }
  return new ApiError(
    error.response?.status ?? 0,
    'ERR_NETWORK',
    'Không kết nối được máy chủ. Vui lòng thử lại.',
  );
}

client.interceptors.response.use(undefined, async (error: AxiosError<ApiResponse<null>>) => {
  const config = error.config as (InternalAxiosRequestConfig & { retried?: boolean }) | undefined;
  const canRefresh = error.response?.status === 401 && config && !NO_REFRESH.includes(config.url ?? '');

  if (canRefresh) {
    const result = config.retried ? 'expired' : await refreshOnce();
    if (result === 'ok') {
      config.retried = true;
      return client(config);
    }
    if (result === 'expired') onSessionExpired();
  }
  throw toApiError(error);
});

export const unwrap = <T>(res: { data: ApiResponse<T> }): T => res.data.data;

export const unwrapPage = <T>(res: { data: ApiResponse<T[]> }): Paginated<T> => ({
  data: res.data.data,
  meta: res.data.meta!,
});
