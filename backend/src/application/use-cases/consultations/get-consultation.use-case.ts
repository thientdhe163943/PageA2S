import { Inject, Injectable } from '@nestjs/common';
import {
  CONSULTATION_REPOSITORY,
  type ConsultationRepository,
} from '../../../domain/repositories/consultation.repository.js';
import {
  type ConsultationResponseDto,
  toConsultationResponse,
} from '../../dtos/consultations/consultation-response.dto.js';
import { ResourceNotFoundError } from '../../errors/application-error.js';

@Injectable()
export class GetConsultationUseCase {
  constructor(
    @Inject(CONSULTATION_REPOSITORY)
    private readonly consultations: ConsultationRepository,
  ) {}

  async execute(input: { id: string }): Promise<ConsultationResponseDto> {
    const consultation = await this.consultations.findById(input.id);
    if (!consultation) throw new ResourceNotFoundError('Consultation');
    return toConsultationResponse(consultation);
  }
}
