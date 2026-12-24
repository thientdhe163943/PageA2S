import type { MessageCode } from '../messages/message-catalog.js';

/** Lỗi nghiệp vụ gốc. Use-case chỉ ném các lớp con của lớp này. */
export abstract class ApplicationError extends Error {
  constructor(
    readonly code: MessageCode,
    readonly statusCode: number,
    readonly params: Record<string, string> = {},
    readonly details?: unknown,
  ) {
    super(code);
    this.name = new.target.name;
  }
}

export class ValidationError extends ApplicationError {
  constructor(details?: unknown, code: MessageCode = 'ERR_VALIDATION') {
    super(code, 400, {}, details);
  }
}

export class UnauthorizedError extends ApplicationError {
  constructor(code: MessageCode = 'ERR_INVALID_SESSION', details?: unknown) {
    super(code, 401, {}, details);
  }
}

export class ForbiddenError extends ApplicationError {
  constructor(code: MessageCode = 'ERR_FORBIDDEN') {
    super(code, 403);
  }
}

export class ResourceNotFoundError extends ApplicationError {
  constructor(resource: string) {
    super('ERR_NOT_FOUND', 404, { resource });
  }
}

export class ConflictError extends ApplicationError {
  constructor(field: string) {
    super('ERR_CONFLICT', 409, { field }, { field });
  }
}

export class BusinessRuleError extends ApplicationError {
  constructor(code: MessageCode) {
    super(code, 422);
  }
}

export class ServiceUnavailableError extends ApplicationError {
  constructor(details?: unknown, code: MessageCode = 'ERR_SERVICE_UNAVAILABLE') {
    super(code, 503, {}, details);
  }
}
