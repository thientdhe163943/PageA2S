import { Inject, Injectable } from '@nestjs/common';
import {
  CONSULTATION_REPOSITORY,
  type ConsultationRepository,
} from '../../../domain/repositories/consultation.repository.js';
import {
  type ConsultationResponseDto,
  toConsultationResponse,
} from '../../dtos/consultations/consultation-response.dto.js';
import type { UpdateConsultationRequestDto } from '../../dtos/consultations/update-consultation.dto.js';
import { BusinessRuleError, ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';

export interface UpdateConsultationInput extends UpdateConsultationRequestDto {
  id: string;
  actorId: string;
}

/**
 * Nhân viên đổi trạng thái và ghi chú nội bộ. Trạng thái đi NEW → CONTACTED → CLOSED, có thể đóng thẳng
 * từ NEW và mở lại từ CLOSED về CONTACTED. Thông tin khách đã gửi thì không sửa.
 */
@Injectable()
export class UpdateConsultationUseCase {
  constructor(
    @Inject(CONSULTATION_REPOSITORY)
    private readonly consultations: ConsultationRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: UpdateConsultationInput): Promise<ConsultationResponseDto> {
    const consultation = await this.consultations.findById(input.id);
    if (!consultation) throw new ResourceNotFoundError('Consultation');
    if (input.status && !consultation.canTransitionTo(input.status)) {
      throw new BusinessRuleError('ERR_CONSULTATION_STATUS');
    }

    const updated = await this.consultations.update(consultation.id, {
      status: input.status,
      staffNote: input.staffNote,
    });
    const statusChanged = updated.status !== consultation.status;
    await this.auditLog.record({
      action: 'CONSULTATION_UPDATE',
      actorId: input.actorId,
      targetId: consultation.id,
      detail: statusChanged ? { fromStatus: consultation.status, toStatus: updated.status } : undefined,
    });
    return toConsultationResponse(updated);
  }
}
