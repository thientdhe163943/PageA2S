import { Injectable } from '@nestjs/common';
import { Consultation } from '../../../domain/entities/consultation.entity.js';
import type { AccountingService } from '../../../domain/enums/accounting-service.enum.js';
import type { ConsultationStatus } from '../../../domain/enums/consultation-status.enum.js';
import type {
  ConsultationListQuery,
  ConsultationListResult,
  ConsultationRepository,
  CreateConsultationData,
  UpdateConsultationData,
} from '../../../domain/repositories/consultation.repository.js';
import type { Consultation as ConsultationRecord, Prisma } from '../prisma/generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

const toEntity = (r: ConsultationRecord): Consultation =>
  new Consultation({
    ...r,
    service: r.service as AccountingService | null,
    status: r.status as ConsultationStatus,
  });

@Injectable()
export class PrismaConsultationRepository implements ConsultationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Consultation | null> {
    const record = await this.prisma.consultation.findUnique({ where: { id } });
    return record && toEntity(record);
  }

  async findMany(q: ConsultationListQuery): Promise<ConsultationListResult> {
    const contains = q.search && {
      contains: q.search,
      mode: 'insensitive' as const,
    };
    const where: Prisma.ConsultationWhereInput = {
      status: q.status,
      ...(contains && {
        OR: [
          { fullName: contains },
          { email: contains },
          ...(q.phone ? [{ phone: { contains: q.phone } }] : []),
        ],
      }),
    };
    const [records, total] = await this.prisma.$transaction([
      this.prisma.consultation.findMany({
        where,
        skip: q.skip,
        take: q.take,
        orderBy: [{ createdAt: q.sortOrder }, { id: 'asc' }],
      }),
      this.prisma.consultation.count({ where }),
    ]);
    return { data: records.map(toEntity), total };
  }

  async create(data: CreateConsultationData): Promise<Consultation> {
    return toEntity(await this.prisma.consultation.create({ data }));
  }

  async update(id: string, data: UpdateConsultationData): Promise<Consultation> {
    return toEntity(await this.prisma.consultation.update({ where: { id }, data }));
  }

  async delete(id: string): Promise<void> {
    await this.prisma.consultation.delete({ where: { id } });
  }
}
