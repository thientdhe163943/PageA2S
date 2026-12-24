import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { APP_CONFIG, type AppConfig } from './config/app.config.js';
import { requestIdMiddleware } from './presentation/middleware/request-id.middleware.js';
import { createValidationPipe } from './presentation/pipes/app-validation.pipe.js';

/** Dùng chung cho main.ts và e2e test, để test chạy đúng cấu hình thật. */
export function configureApp(app: NestExpressApplication): AppConfig {
  const config = app.get<AppConfig>(APP_CONFIG);

  app.set('trust proxy', config.trustProxyHops);
  app.use(requestIdMiddleware);
  app.use(helmet());
  app.use(cookieParser());
  // Một bài gồm ba ngôn ngữ, mỗi bản là JSON của trình soạn thảo, nên vượt xa mức 100 KB mặc định.
  app.useBodyParser('json', { limit: '2mb' });
  app.enableCors({
    origin: config.corsOrigins,
    credentials: true,
    exposedHeaders: ['x-request-id'],
  });
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(createValidationPipe());
  app.enableShutdownHooks();

  if (!config.isProduction) {
    const options = new DocumentBuilder()
      .setTitle('O2S API')
      .setVersion('1.0')
      .addCookieAuth('access_token')
      .addBearerAuth()
      .build();
    SwaggerModule.setup('docs', app, () => SwaggerModule.createDocument(app, options));
  }
  return config;
}
