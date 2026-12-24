import { ValidationPipe } from '@nestjs/common';
import type { ValidationError as FieldError } from 'class-validator';
import { ValidationError } from '../../application/errors/application-error.js';

const flatten = (errors: FieldError[], prefix = ''): { field: string; messages: string[] }[] =>
  errors.flatMap((e) => [
    ...(e.constraints ? [{ field: prefix + e.property, messages: Object.values(e.constraints) }] : []),
    ...flatten(e.children ?? [], `${prefix}${e.property}.`),
  ]);

/** Trường không khai báo trong DTO bị từ chối, để client không gửi lén `isActive`, `role`… */
export const createValidationPipe = () =>
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: (errors) => new ValidationError(flatten(errors)),
  });
