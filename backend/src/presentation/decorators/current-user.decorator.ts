import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import { UnauthorizedError } from '../../application/errors/application-error.js';
import type { AccessTokenClaims } from '../../application/ports/token-signer.port.js';
import type { AppRequest } from '../http.types.js';

export type CurrentUserClaims = AccessTokenClaims;

export const CurrentUser = createParamDecorator((_: unknown, ctx: ExecutionContext) => {
  const user = ctx.switchToHttp().getRequest<AppRequest>().user;
  if (!user) throw new UnauthorizedError();
  return user;
});
