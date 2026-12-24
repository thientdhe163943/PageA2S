import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { CheckHealthUseCase } from './application/use-cases/health/check-health.use-case.js';
import { ArticlesModule } from './modules/articles.module.js';
import { AuthModule } from './modules/auth.module.js';
import { ConsultationsModule } from './modules/consultations.module.js';
import { InfrastructureModule } from './modules/infrastructure.module.js';
import { MediaModule } from './modules/media.module.js';
import { UsersModule } from './modules/users.module.js';
import { HealthController } from './presentation/controllers/health.controller.js';
import { GlobalExceptionFilter } from './presentation/filters/global-exception.filter.js';
import { JwtAuthGuard } from './presentation/guards/jwt-auth.guard.js';
import { RolesGuard } from './presentation/guards/roles.guard.js';
import { ResponseTransformInterceptor } from './presentation/interceptors/response-transform.interceptor.js';

@Module({
  imports: [
    // Bộ đếm nằm trong bộ nhớ: chạy nhiều instance thì cần storage dùng chung (Redis).
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 300 }]),
    ScheduleModule.forRoot(),
    InfrastructureModule,
    AuthModule,
    UsersModule,
    ConsultationsModule,
    ArticlesModule,
    MediaModule,
  ],
  controllers: [HealthController],
  providers: [
    CheckHealthUseCase,
    // Thứ tự guard có ý nghĩa: giới hạn tần suất, xác thực, rồi phân quyền.
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_INTERCEPTOR, useClass: ResponseTransformInterceptor },
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
  ],
})
export class AppModule {}
