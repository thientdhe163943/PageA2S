import type { AccountingService } from '../enums/accounting-service.enum.js';
import { ConsultationStatus } from '../enums/consultation-status.enum.js';

export interface ConsultationProps {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  service: AccountingService | null;
  message: string | null;
  status: ConsultationStatus;
  staffNote: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/** Không cho quay lại NEW: yêu cầu đã có người xử lý thì không còn là yêu cầu mới. */
const NEXT_STATUSES: Record<ConsultationStatus, ConsultationStatus[]> = {
  [ConsultationStatus.NEW]: [ConsultationStatus.CONTACTED, ConsultationStatus.CLOSED],
  [ConsultationStatus.CONTACTED]: [ConsultationStatus.CLOSED],
  [ConsultationStatus.CLOSED]: [ConsultationStatus.CONTACTED],
};

/** Yêu cầu tư vấn khách gửi từ website. */
export class Consultation {
  readonly id: string;
  readonly fullName: string;
  readonly phone: string;
  readonly email: string | null;
  readonly service: AccountingService | null;
  readonly message: string | null;
  readonly status: ConsultationStatus;
  readonly staffNote: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(props: ConsultationProps) {
    this.id = props.id;
    this.fullName = props.fullName;
    this.phone = props.phone;
    this.email = props.email;
    this.service = props.service;
    this.message = props.message;
    this.status = props.status;
    this.staffNote = props.staffNote;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  canTransitionTo(next: ConsultationStatus): boolean {
    return next === this.status || NEXT_STATUSES[this.status].includes(next);
  }
}
