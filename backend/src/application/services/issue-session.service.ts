import { randomBytes, randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import type { User } from '../../domain/entities/user.entity.js';
import {
  REFRESH_TOKEN_REPOSITORY,
  type RefreshTokenRepository,
} from '../../domain/repositories/refresh-token.repository.js';
import { type SessionUserDto, toSessionUser } from '../dtos/auth/session-user.dto.js';
import { APP_SETTINGS, type AppSettings } from '../ports/app-settings.port.js';
import { TOKEN_SIGNER_PORT, type TokenSignerPort } from '../ports/token-signer.port.js';
import { hashToken } from './token-hash.util.js';

export interface ClientContext {
  ip?: string;
  userAgent?: string;
}

export interface IssuedSession {
  accessToken: string;
  refreshToken: string;
  refreshTokenId: string;
  user: SessionUserDto;
}

/** Phát hành cặp access + refresh token. Dùng chung cho login và refresh. */
@Injectable()
export class IssueSessionService {
  constructor(
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
    @Inject(TOKEN_SIGNER_PORT) private readonly signer: TokenSignerPort,
    @Inject(APP_SETTINGS) private readonly settings: AppSettings,
  ) {}

  async issue(
    user: User,
    ctx: ClientContext & { familyId?: string },
    repo: RefreshTokenRepository = this.refreshTokens,
  ): Promise<IssuedSession> {
    const familyId = ctx.familyId ?? randomUUID();
    const refreshToken = randomBytes(32).toString('base64url');
    const row = await repo.create({
      userId: user.id,
      familyId,
      tokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + this.settings.refreshTokenDays * 86_400_000),
      deviceInfo: ctx.userAgent?.slice(0, 500),
      ipAddress: ctx.ip,
    });
    return {
      accessToken: this.signer.sign({
        sub: user.id,
        role: user.role,
        sid: familyId,
      }),
      refreshToken,
      refreshTokenId: row.id,
      user: toSessionUser(user),
    };
  }
}
