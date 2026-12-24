import { type CanActivate, type ExecutionContext, Inject, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UnauthorizedError } from '../../application/errors/application-error.js';
import { TOKEN_SIGNER_PORT, type TokenSignerPort } from '../../application/ports/token-signer.port.js';
import { ACCESS_COOKIE, readCookie } from '../auth-cookies.js';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';
import type { AppRequest } from '../http.types.js';

/** Đọc token từ cookie trước, sau đó tới header Bearer (cho Swagger, Postman, mobile). */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    @Inject(TOKEN_SIGNER_PORT) private readonly signer: TokenSignerPort,
  ) {}

  canActivate(ctx: ExecutionContext): boolean {
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [ctx.getHandler(), ctx.getClass()])) {
      return true;
    }
    const req = ctx.switchToHttp().getRequest<AppRequest>();
    const token =
      readCookie(req, ACCESS_COOKIE) ?? /^Bearer (\S+)$/i.exec(req.headers.authorization ?? '')?.[1];
    const claims = token ? this.signer.verify(token) : null;
    if (!claims) throw new UnauthorizedError();
    req.user = claims;
    return true;
  }
}
