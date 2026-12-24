import { randomUUID } from 'node:crypto';
import { Logger } from '@nestjs/common';
import type { NextFunction, Response } from 'express';
import type { AppRequest } from '../http.types.js';

const logger = new Logger('HTTP');

/**
 * Gán traceId và ghi log mỗi request. Dùng middleware thay cho interceptor để cả request bị guard
 * chặn cũng có traceId và log. Chỉ log đường dẫn, bỏ query vì có thể chứa dữ liệu cá nhân.
 */
export function requestIdMiddleware(req: AppRequest, res: Response, next: NextFunction): void {
  const incoming = req.headers['x-request-id'];
  const traceId = typeof incoming === 'string' && /^[\w-]{1,64}$/.test(incoming) ? incoming : randomUUID();
  req.traceId = traceId;
  res.setHeader('x-request-id', traceId);

  const startedAt = performance.now();
  const path = req.originalUrl.split('?')[0];
  res.on('finish', () => {
    const ms = Math.round(performance.now() - startedAt);
    logger.log(`${req.method} ${path} ${res.statusCode} ${ms}ms [${traceId}]`);
  });
  next();
}
