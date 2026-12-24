import type { Request } from 'express';
import type { AccessTokenClaims } from '../application/ports/token-signer.port.js';

export interface AppRequest extends Request {
  traceId?: string;
  user?: AccessTokenClaims;
}
