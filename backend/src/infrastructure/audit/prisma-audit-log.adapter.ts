import { Injectable, Logger } from '@nestjs/common';
import type { AuditEntry, AuditLogPort } from '../../application/ports/audit-log.port.js';
import { PrismaService } from '../persistence/prisma/prisma.service.js';

@Injectable()
export class PrismaAuditLogAdapter implements AuditLogPort {
  private readonly logger = new Logger(PrismaAuditLogAdapter.name);

  constructor(private readonly prisma: PrismaService) {}

  async record(entry: AuditEntry): Promise<void> {
    try {
      await this.prisma.auditLog.create({ data: entry });
    } catch (error) {
      this.logger.error(`Không ghi được audit log ${entry.action}`, error);
    }
  }
}
