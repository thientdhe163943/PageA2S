import type { Consultation } from '../entities/consultation.entity.js';
import type { AccountingService } from '../enums/accounting-service.enum.js';
import type { ConsultationStatus } from '../enums/consultation-status.enum.js';

export const CONSULTATION_REPOSITORY = Symbol('CONSULTATION_REPOSITORY');

export interface CreateConsultationData {
  fullName: string;
  phone: string;
  email: string | null;
  service: AccountingService | null;
  message: string | null;
}

export interface UpdateConsultationData {
  status?: ConsultationStatus;
  staffNote?: string | null;
}

export interface ConsultationListQuery {
  /** Tìm theo họ tên hoặc email. */
  search?: string;
  /** Các chữ số để tìm theo số điện thoại. */
  phone?: string;
  status?: ConsultationStatus;
  skip: number;
  take: number;
  sortOrder: 'asc' | 'desc';
}

export interface ConsultationListResult {
  data: Consultation[];
  total: number;
}

export interface ConsultationRepository {
  findById(id: string): Promise<Consultation | null>;
  findMany(query: ConsultationListQuery): Promise<ConsultationListResult>;
  create(data: CreateConsultationData): Promise<Consultation>;
  update(id: string, data: UpdateConsultationData): Promise<Consultation>;
  delete(id: string): Promise<void>;
}
