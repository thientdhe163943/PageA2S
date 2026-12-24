/** Khớp với `presentation/response/api-response.ts` ở backend. */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  code: string;
  message: string;
  data: T;
  meta?: PaginationMeta;
  details?: unknown;
  traceId?: string;
  timestamp: string;
}

export interface Paginated<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface FieldError {
  field: string;
  messages: string[];
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
    readonly traceId?: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }

  /** Lỗi đầu tiên của từng trường, để hiển thị dưới ô nhập. */
  get fieldErrors(): Record<string, string> {
    if (this.code === 'ERR_CONFLICT') {
      const field = (this.details as { field?: string } | undefined)?.field;
      return field ? { [field]: this.message } : {};
    }
    if (!Array.isArray(this.details)) return {};
    return Object.fromEntries(
      (this.details as FieldError[]).map((d) => [d.field, d.messages[0]]),
    );
  }
}
