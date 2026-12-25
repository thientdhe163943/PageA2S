import { Global, Module } from '@nestjs/common';
import { APP_SETTINGS } from '../application/ports/app-settings.port.js';
import { AUDIT_LOG_PORT } from '../application/ports/audit-log.port.js';
import { EMAIL_PORT } from '../application/ports/email.port.js';
import { FILE_STORAGE_PORT } from '../application/ports/file-storage.port.js';
import { HEALTH_CHECK_PORT } from '../application/ports/health-check.port.js';
import { IMAGE_DOWNLOADER_PORT } from '../application/ports/image-downloader.port.js';
import { IMAGE_PROCESSOR_PORT } from '../application/ports/image-processor.port.js';
import { PASSWORD_HASHER_PORT } from '../application/ports/password-hasher.port.js';
import { TOKEN_SIGNER_PORT } from '../application/ports/token-signer.port.js';
import { TRANSLATOR_PORT } from '../application/ports/translator.port.js';
import { APP_CONFIG, type AppConfig, loadAppConfig } from '../config/app.config.js';
import { ARTICLE_REPOSITORY } from '../domain/repositories/article.repository.js';
import { CONSULTATION_REPOSITORY } from '../domain/repositories/consultation.repository.js';
import { MEDIA_ASSET_REPOSITORY } from '../domain/repositories/media-asset.repository.js';
import { REFRESH_TOKEN_REPOSITORY } from '../domain/repositories/refresh-token.repository.js';
import { USER_REPOSITORY } from '../domain/repositories/user.repository.js';
import { PrismaAuditLogAdapter } from '../infrastructure/audit/prisma-audit-log.adapter.js';
import { BcryptPasswordHasherAdapter } from '../infrastructure/auth/bcrypt-password-hasher.adapter.js';
import { JwtTokenSignerAdapter } from '../infrastructure/auth/jwt-token-signer.adapter.js';
import { HttpImageDownloaderAdapter } from '../infrastructure/media/http-image-downloader.adapter.js';
import { SharpImageProcessorAdapter } from '../infrastructure/media/sharp-image-processor.adapter.js';
import { ConsoleEmailAdapter } from '../infrastructure/notifications/console-email.adapter.js';
import { SmtpEmailAdapter } from '../infrastructure/notifications/smtp-email.adapter.js';
import { PrismaHealthCheckAdapter } from '../infrastructure/persistence/prisma/prisma-health-check.adapter.js';
import { PrismaService } from '../infrastructure/persistence/prisma/prisma.service.js';
import { PrismaArticleRepository } from '../infrastructure/persistence/repositories/prisma-article.repository.js';
import { PrismaConsultationRepository } from '../infrastructure/persistence/repositories/prisma-consultation.repository.js';
import { PrismaMediaAssetRepository } from '../infrastructure/persistence/repositories/prisma-media-asset.repository.js';
import { PrismaRefreshTokenRepository } from '../infrastructure/persistence/repositories/prisma-refresh-token.repository.js';
import { PrismaUserRepository } from '../infrastructure/persistence/repositories/prisma-user.repository.js';
import { LocalDiskStorageAdapter } from '../infrastructure/storage/local-disk-storage.adapter.js';
import { VercelBlobStorageAdapter } from '../infrastructure/storage/vercel-blob-storage.adapter.js';
import { MyMemoryTranslatorAdapter } from '../infrastructure/translation/my-memory-translator.adapter.js';

/** Nơi nối interface với implementation. Thêm repository hoặc port mới thì đăng ký ở đây. */
@Global()
@Module({
  providers: [
    PrismaService,
    { provide: APP_CONFIG, useFactory: () => loadAppConfig() },
    {
      provide: APP_SETTINGS,
      inject: [APP_CONFIG],
      useFactory: (c: AppConfig) => c.settings,
    },

    { provide: USER_REPOSITORY, useClass: PrismaUserRepository },
    {
      provide: REFRESH_TOKEN_REPOSITORY,
      useClass: PrismaRefreshTokenRepository,
    },
    {
      provide: CONSULTATION_REPOSITORY,
      useClass: PrismaConsultationRepository,
    },
    { provide: ARTICLE_REPOSITORY, useClass: PrismaArticleRepository },
    { provide: MEDIA_ASSET_REPOSITORY, useClass: PrismaMediaAssetRepository },

    { provide: AUDIT_LOG_PORT, useClass: PrismaAuditLogAdapter },
    { provide: HEALTH_CHECK_PORT, useClass: PrismaHealthCheckAdapter },
    { provide: IMAGE_PROCESSOR_PORT, useClass: SharpImageProcessorAdapter },
    { provide: IMAGE_DOWNLOADER_PORT, useClass: HttpImageDownloaderAdapter },
    { provide: PASSWORD_HASHER_PORT, useClass: BcryptPasswordHasherAdapter },
    { provide: TOKEN_SIGNER_PORT, useClass: JwtTokenSignerAdapter },
    {
      provide: EMAIL_PORT,
      inject: [APP_CONFIG],
      useFactory: (c: AppConfig) =>
        c.smtp ? new SmtpEmailAdapter(c.smtp, c.mailFrom) : new ConsoleEmailAdapter(),
    },
    {
      provide: FILE_STORAGE_PORT,
      inject: [APP_CONFIG],
      useFactory: (c: AppConfig) =>
        c.blobToken
          ? new VercelBlobStorageAdapter(c.blobToken)
          : new LocalDiskStorageAdapter(c.uploadDir),
    },
    {
      provide: TRANSLATOR_PORT,
      inject: [APP_CONFIG],
      useFactory: (c: AppConfig) => new MyMemoryTranslatorAdapter(c.translatorEmail),
    },
  ],
  exports: [
    APP_CONFIG,
    APP_SETTINGS,
    USER_REPOSITORY,
    REFRESH_TOKEN_REPOSITORY,
    CONSULTATION_REPOSITORY,
    ARTICLE_REPOSITORY,
    MEDIA_ASSET_REPOSITORY,
    AUDIT_LOG_PORT,
    HEALTH_CHECK_PORT,
    IMAGE_PROCESSOR_PORT,
    IMAGE_DOWNLOADER_PORT,
    PASSWORD_HASHER_PORT,
    TOKEN_SIGNER_PORT,
    EMAIL_PORT,
    FILE_STORAGE_PORT,
    TRANSLATOR_PORT,
  ],
})
export class InfrastructureModule {}
