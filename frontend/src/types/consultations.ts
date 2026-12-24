export type AccountingService =
  | 'FULL_ACCOUNTING'
  | 'TAX_ACCOUNTING'
  | 'FINANCIAL_REPORTING'
  | 'TAX_FINALIZATION'
  | 'COMPANY_FORMATION'
  | 'FINANCIAL_ADVISORY'
  | 'BOOKKEEPING_REVIEW'
  | 'TAX_LEGAL_ADVISORY';

export type ConsultationStatus = 'NEW' | 'CONTACTED' | 'CLOSED';

export interface SubmitConsultationRequest {
  fullName: string;
  phone: string;
  email?: string | null;
  /** null: khách chưa rõ mình cần dịch vụ nào. */
  service?: AccountingService | null;
  message?: string | null;
}

export interface Consultation {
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

export interface ConsultationListQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: ConsultationStatus;
}

export interface UpdateConsultationRequest {
  status?: ConsultationStatus;
  staffNote?: string | null;
}
