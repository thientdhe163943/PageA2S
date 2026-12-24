import { type MessageCode, resolveMessage } from '../../application/messages/message-catalog.js';
import type { PaginationMeta } from '../../application/dtos/pagination.dto.js';

/** Envelope của MỌI response. Frontend khai báo cùng cấu trúc ở `types/api.ts`. */
export class ApiResponse<T> {
  readonly timestamp = new Date().toISOString();

  private constructor(
    readonly success: boolean,
    readonly code: MessageCode,
    readonly message: string,
    readonly data: T | null,
    readonly traceId: string | undefined,
    readonly meta?: PaginationMeta,
    readonly details?: unknown,
  ) {}

  static ok<T>(data: T, code: MessageCode, traceId?: string, meta?: PaginationMeta) {
    return new ApiResponse(true, code, resolveMessage(code), data ?? null, traceId, meta);
  }

  static error(code: MessageCode, params: Record<string, string>, traceId?: string, details?: unknown) {
    return new ApiResponse(false, code, resolveMessage(code, params), null, traceId, undefined, details);
  }
}
