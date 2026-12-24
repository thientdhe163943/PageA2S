import { Module } from '@nestjs/common';
import { IssueSessionService } from '../application/services/issue-session.service.js';
import { ChangePasswordUseCase } from '../application/use-cases/auth/change-password.use-case.js';
import { CleanupRefreshTokensUseCase } from '../application/use-cases/auth/cleanup-refresh-tokens.use-case.js';
import { GetCurrentUserUseCase } from '../application/use-cases/auth/get-current-user.use-case.js';
import { LoginUseCase } from '../application/use-cases/auth/login.use-case.js';
import { LogoutAllUseCase } from '../application/use-cases/auth/logout-all.use-case.js';
import { LogoutUseCase } from '../application/use-cases/auth/logout.use-case.js';
import { RefreshSessionUseCase } from '../application/use-cases/auth/refresh-session.use-case.js';
import { RefreshTokenCleanupScheduler } from '../infrastructure/scheduling/refresh-token-cleanup.scheduler.js';
import { AuthController } from '../presentation/controllers/auth.controller.js';

@Module({
  controllers: [AuthController],
  providers: [
    IssueSessionService,
    LoginUseCase,
    RefreshSessionUseCase,
    LogoutUseCase,
    LogoutAllUseCase,
    GetCurrentUserUseCase,
    ChangePasswordUseCase,
    CleanupRefreshTokensUseCase,
    RefreshTokenCleanupScheduler,
  ],
})
export class AuthModule {}
