import { Injectable, Logger } from '@nestjs/common';
import type { HealthCheckPort } from '../../../application/ports/health-check.port.js';
import { PrismaService } from './prisma.service.js';

@Injectable()
export class PrismaHealthCheckAdapter implements HealthCheckPort {
  private readonly logger = new Logger(PrismaHealthCheckAdapter.name);

  constructor(private readonly prisma: PrismaService) {}

  async isDatabaseUp(): Promise<boolean> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch (error) {
      this.logger.error('Không kết nối được cơ sở dữ liệu', error);
      return false;
    }
  }
}
