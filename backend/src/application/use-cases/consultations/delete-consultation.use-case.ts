import { Inject, Injectable } from '@nestjs/common';
import {
  CONSULTATION_REPOSITORY,
  type ConsultationRepository,
} from '../../../domain/repositories/consultation.repository.js';
import { ResourceNotFoundError } from '../../errors/application-error.js';
import { AUDIT_LOG_PORT, type AuditLogPort } from '../../ports/audit-log.port.js';

/**
 * Xóa hẳn yêu cầu tư vấn: tin rác, hoặc khách yêu cầu xóa thông tin cá nhân. Vì vậy không xóa mềm,
 * và audit chỉ ghi id chứ không ghi tên hay số điện thoại.
 */
@Injectable()
export class DeleteConsultationUseCase {
  constructor(
    @Inject(CONSULTATION_REPOSITORY)
    private readonly consultations: ConsultationRepository,
    @Inject(AUDIT_LOG_PORT) private readonly auditLog: AuditLogPort,
  ) {}

  async execute(input: { id: string; actorId: string }): Promise<void> {
    const consultation = await this.consultations.findById(input.id);
    if (!consultation) throw new ResourceNotFoundError('Consultation');
    await this.consultations.delete(consultation.id);
    await this.auditLog.record({
      action: 'CONSULTATION_DELETE',
      actorId: input.actorId,
      targetId: consultation.id,
    });
  }
}
