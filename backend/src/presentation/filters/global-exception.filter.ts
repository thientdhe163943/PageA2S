import { type ArgumentsHost, Catch, type ExceptionFilter, HttpException, Logger } from '@nestjs/common';
import type { Response } from 'express';
import { ApplicationError } from '../../application/errors/application-error.js';
import type { MessageCode } from '../../application/messages/message-catalog.js';
import type { AppRequest } from '../http.types.js';
import { ApiResponse } from '../response/api-response.js';

const CODE_BY_STATUS: Record<number, MessageCode> = {
  401: 'ERR_INVALID_SESSION',
  403: 'ERR_FORBIDDEN',
  404: 'ERR_ROUTE_NOT_FOUND',
  413: 'ERR_PAYLOAD_TOO_LARGE',
  429: 'ERR_TOO_MANY_REQUESTS',
};

/** Chuyển mọi lỗi thành envelope. Lỗi lạ chỉ ghi log, client nhận 500 không kèm chi tiết. */
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(error: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const res = http.getResponse<Response>();
    const { traceId } = http.getRequest<AppRequest>();
    if (res.headersSent) {
      this.logger.error(`Lỗi sau khi đã gửi response [${traceId}]`, error);
      res.end();
      return;
    }

    if (error instanceof ApplicationError) {
      res.status(error.statusCode).json(ApiResponse.error(error.code, error.params, traceId, error.details));
      return;
    }

    const status = statusOf(error);
    if (status >= 500) this.logger.error(`Lỗi không mong đợi [${traceId}]`, error);
    const code = CODE_BY_STATUS[status] ?? (status >= 500 ? 'ERR_INTERNAL' : 'ERR_BAD_REQUEST');
    res.status(status).json(ApiResponse.error(code, {}, traceId));
  }
}

/** Lỗi của body-parser (JSON hỏng, body quá lớn) không phải HttpException nhưng có `status` 4xx. */
function statusOf(error: unknown): number {
  if (error instanceof HttpException) return error.getStatus();
  const status = (error as { status?: unknown } | null)?.status;
  return typeof status === 'number' && status >= 400 && status < 500 ? status : 500;
}
