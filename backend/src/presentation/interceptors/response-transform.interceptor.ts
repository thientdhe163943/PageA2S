import { type CallHandler, type ExecutionContext, Injectable, type NestInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { map, type Observable } from 'rxjs';
import { PaginatedResult } from '../../application/dtos/pagination.dto.js';
import type { MessageCode } from '../../application/messages/message-catalog.js';
import { MSG_CODE_KEY } from '../decorators/msg-code.decorator.js';
import type { AppRequest } from '../http.types.js';
import { ApiResponse } from '../response/api-response.js';

@Injectable()
export class ResponseTransformInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}

  intercept(ctx: ExecutionContext, next: CallHandler): Observable<ApiResponse<unknown>> {
    const code = this.reflector.get<MessageCode | undefined>(MSG_CODE_KEY, ctx.getHandler()) ?? 'OK';
    const { traceId } = ctx.switchToHttp().getRequest<AppRequest>();
    return next
      .handle()
      .pipe(
        map((result: unknown) =>
          result instanceof PaginatedResult
            ? ApiResponse.ok(result.data as unknown[], code, traceId, result.meta)
            : ApiResponse.ok(result, code, traceId),
        ),
      );
  }
}
