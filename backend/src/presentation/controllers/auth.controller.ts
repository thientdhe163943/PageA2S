import { Body, Controller, Get, HttpCode, Inject, Post, Put, Req, Res } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Request, Response } from 'express';
import { ChangePasswordRequestDto } from '../../application/dtos/auth/change-password.dto.js';
import { LoginRequestDto } from '../../application/dtos/auth/login.dto.js';
import { ChangePasswordUseCase } from '../../application/use-cases/auth/change-password.use-case.js';
import { GetCurrentUserUseCase } from '../../application/use-cases/auth/get-current-user.use-case.js';
import { LoginUseCase } from '../../application/use-cases/auth/login.use-case.js';
import { LogoutAllUseCase } from '../../application/use-cases/auth/logout-all.use-case.js';
import { LogoutUseCase } from '../../application/use-cases/auth/logout.use-case.js';
import { RefreshSessionUseCase } from '../../application/use-cases/auth/refresh-session.use-case.js';
import { APP_CONFIG, type AppConfig } from '../../config/app.config.js';
import { clearAuthCookies, readCookie, REFRESH_COOKIE, setAuthCookies } from '../auth-cookies.js';
import { CurrentUser, type CurrentUserClaims } from '../decorators/current-user.decorator.js';
import { MsgCode } from '../decorators/msg-code.decorator.js';
import { Public } from '../decorators/public.decorator.js';

const clientOf = (req: Request) => ({
  ip: req.ip,
  userAgent: req.headers['user-agent'],
});

/** Nơi duy nhất làm việc với cookie. Token không bao giờ nằm trong body. */
@Controller('auth')
export class AuthController {
  constructor(
    @Inject(APP_CONFIG) private readonly config: AppConfig,
    private readonly loginUseCase: LoginUseCase,
    private readonly refreshUseCase: RefreshSessionUseCase,
    private readonly logoutUseCase: LogoutUseCase,
    private readonly logoutAllUseCase: LogoutAllUseCase,
    private readonly currentUserUseCase: GetCurrentUserUseCase,
    private readonly changePasswordUseCase: ChangePasswordUseCase,
  ) {}

  @Public()
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @Post('login')
  @HttpCode(200)
  @MsgCode('AUTH_LOGGED_IN')
  async login(@Body() dto: LoginRequestDto, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const session = await this.loginUseCase.execute({
      ...dto,
      ...clientOf(req),
    });
    setAuthCookies(req, res, this.config, session);
    return session.user;
  }

  @Public()
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @Post('refresh')
  @HttpCode(200)
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const session = await this.refreshUseCase.execute({
      refreshToken: readCookie(req, REFRESH_COOKIE),
      ...clientOf(req),
    });
    setAuthCookies(req, res, this.config, session);
    return session.user;
  }

  @Public()
  @Post('logout')
  @HttpCode(200)
  @MsgCode('AUTH_LOGGED_OUT')
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    clearAuthCookies(req, res, this.config);
    await this.logoutUseCase.execute({
      refreshToken: readCookie(req, REFRESH_COOKIE),
    });
  }

  @Post('logout-all')
  @HttpCode(200)
  @MsgCode('AUTH_LOGGED_OUT_ALL')
  async logoutAll(
    @CurrentUser() user: CurrentUserClaims,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    await this.logoutAllUseCase.execute({ actorId: user.sub });
    clearAuthCookies(req, res, this.config);
  }

  @Get('me')
  me(@CurrentUser() user: CurrentUserClaims) {
    return this.currentUserUseCase.execute({ actorId: user.sub });
  }

  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @Put('change-password')
  @MsgCode('AUTH_PASSWORD_CHANGED')
  changePassword(@Body() dto: ChangePasswordRequestDto, @CurrentUser() user: CurrentUserClaims) {
    return this.changePasswordUseCase.execute({
      ...dto,
      actorId: user.sub,
      sessionId: user.sid,
    });
  }
}
