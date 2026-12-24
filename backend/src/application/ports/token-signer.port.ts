import type { UserRole } from '../../domain/enums/user-role.enum.js';

export const TOKEN_SIGNER_PORT = Symbol('TOKEN_SIGNER_PORT');

export interface AccessTokenClaims {
  /** id người dùng */
  sub: string;
  role: UserRole;
  /** id phiên, chính là family_id của refresh token */
  sid: string;
}

export interface TokenSignerPort {
  sign(claims: AccessTokenClaims): string;
  /** Trả null nếu token sai chữ ký, sai iss/aud hoặc hết hạn. */
  verify(token: string): AccessTokenClaims | null;
}
