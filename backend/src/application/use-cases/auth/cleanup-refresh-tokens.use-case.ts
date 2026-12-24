import { Inject, Injectable } from '@nestjs/common';
import {
  REFRESH_TOKEN_REPOSITORY,
  type RefreshTokenRepository,
} from '../../../domain/repositories/refresh-token.repository.js';

const KEEP_EXPIRED_DAYS = 30;

/** Cron gọi hằng ngày. Giữ token hết hạn thêm 30 ngày để còn dấu vết khi điều tra. */
@Injectable()
export class CleanupRefreshTokensUseCase {
  constructor(
    @Inject(REFRESH_TOKEN_REPOSITORY)
    private readonly refreshTokens: RefreshTokenRepository,
  ) {}

  execute(): Promise<number> {
    return this.refreshTokens.deleteExpired(new Date(Date.now() - KEEP_EXPIRED_DAYS * 86_400_000));
  }
}
