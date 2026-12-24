import { IsEnum, IsOptional } from 'class-validator';
import { ConsultationStatus } from '../../../domain/enums/consultation-status.enum.js';
import { PaginationQueryDto } from '../pagination.dto.js';

export class ListConsultationsQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(ConsultationStatus)
  status?: ConsultationStatus;
}
