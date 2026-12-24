import { Inject, Injectable } from '@nestjs/common';
import {
  CONSULTATION_REPOSITORY,
  type ConsultationRepository,
} from '../../../domain/repositories/consultation.repository.js';
import { normalizePhone } from '../../../domain/value-objects/phone.vo.js';
import {
  type ConsultationResponseDto,
  toConsultationResponse,
} from '../../dtos/consultations/consultation-response.dto.js';
import type { ListConsultationsQueryDto } from '../../dtos/consultations/list-consultations-query.dto.js';
import { PaginatedResult, toSkipTake } from '../../dtos/pagination.dto.js';

/** Admin xem yêu cầu tư vấn, tìm theo họ tên, email hoặc số điện thoại (viết kiểu nào cũng được). */
@Injectable()
export class ListConsultationsUseCase {
  constructor(
    @Inject(CONSULTATION_REPOSITORY)
    private readonly consultations: ConsultationRepository,
  ) {}

  async execute(query: ListConsultationsQueryDto): Promise<PaginatedResult<ConsultationResponseDto>> {
    const search = query.search?.trim() || undefined;
    const digits = search && normalizePhone(search);
    const { data, total } = await this.consultations.findMany({
      search,
      phone: digits && /^\+?\d{3,}$/.test(digits) ? digits : undefined,
      status: query.status,
      sortOrder: query.sortOrder,
      ...toSkipTake(query),
    });
    return new PaginatedResult(data.map(toConsultationResponse), total, query);
  }
}
