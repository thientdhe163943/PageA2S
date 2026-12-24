import type { Consultation } from '../../../domain/entities/consultation.entity.js';
import { AccountingService } from '../../../domain/enums/accounting-service.enum.js';
import { ConsultationStatus } from '../../../domain/enums/consultation-status.enum.js';

export class ConsultationResponseDto {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  service: AccountingService | null;
  message: string | null;
  status: ConsultationStatus;
  staffNote: string | null;
  createdAt: string;
  updatedAt: string;
}

export const toConsultationResponse = (c: Consultation): ConsultationResponseDto => ({
  id: c.id,
  fullName: c.fullName,
  phone: c.phone,
  email: c.email,
  service: c.service,
  message: c.message,
  status: c.status,
  staffNote: c.staffNote,
  createdAt: c.createdAt.toISOString(),
  updatedAt: c.updatedAt.toISOString(),
});
