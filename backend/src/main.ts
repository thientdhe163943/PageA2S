import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { configureApp } from './app.setup.js';

const app = await NestFactory.create<NestExpressApplication>(AppModule);
const { port } = configureApp(app);
await app.listen(port);
new Logger('Bootstrap').log(`API: http://localhost:${port}/api/v1 | Tài liệu: http://localhost:${port}/docs`);
