import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { configureApp } from './app.setup.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const { port } = configureApp(app);
  await app.listen(port);
  new Logger('Bootstrap').log(
    `API: http://localhost:${port}/api/v1 | Tài liệu: http://localhost:${port}/docs`,
  );
}

// Không `await` ở đây: Vercel chỉ cho mở cổng sau khi file này nạp xong, chờ thì hai bên đợi nhau mãi.
void bootstrap();
