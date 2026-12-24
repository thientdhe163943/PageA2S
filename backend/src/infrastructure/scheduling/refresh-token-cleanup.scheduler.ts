import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { CleanupRefreshTokensUseCase } from '../../application/use-cases/auth/cleanup-refresh-tokens.use-case.js';

@Injectable()
export class RefreshTokenCleanupScheduler {
  private readonly logger = new Logger(RefreshTokenCleanupScheduler.name);

  constructor(private readonly cleanup: CleanupRefreshTokensUseCase) {}

  @Cron('0 3 * * *')
  async run(): Promise<void> {
    try {
      this.logger.log(`Đã xóa ${await this.cleanup.execute()} refresh token hết hạn`);
    } catch (error) {
      this.logger.error('Dọn refresh token thất bại', error);
    }
  }
}
