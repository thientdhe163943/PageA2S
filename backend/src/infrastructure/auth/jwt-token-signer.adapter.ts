import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { AccessTokenClaims, TokenSignerPort } from '../../application/ports/token-signer.port.js';
import { APP_CONFIG, type AppConfig } from '../../config/app.config.js';

/**
 * Access token không tra DB, nên sau khi thu hồi phiên nó còn dùng được tới lúc hết hạn
 * (mặc định 15 phút). Đây là đánh đổi có chủ đích; cần chặn ngay thì thêm `token_version`.
 */
@Injectable()
export class JwtTokenSignerAdapter implements TokenSignerPort {
  private readonly jwt: JwtService;

  constructor(@Inject(APP_CONFIG) config: AppConfig) {
    const { secret, issuer, audience } = config.jwt;
    this.jwt = new JwtService({
      secret,
      signOptions: {
        algorithm: 'HS256',
        issuer,
        audience,
        expiresIn: config.settings.accessTokenMinutes * 60,
      },
      // Chốt thuật toán để chống "alg confusion".
      verifyOptions: { algorithms: ['HS256'], issuer, audience },
    });
  }

  sign(claims: AccessTokenClaims): string {
    return this.jwt.sign({ ...claims });
  }

  verify(token: string): AccessTokenClaims | null {
    try {
      const { sub, role, sid } = this.jwt.verify<AccessTokenClaims>(token);
      return { sub, role, sid };
    } catch {
      return null;
    }
  }
}
