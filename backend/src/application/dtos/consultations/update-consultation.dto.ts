import { Transform } from 'class-transformer';
import { IsEnum, IsOptional, IsString, MaxLength, ValidateIf } from 'class-validator';
import { ConsultationStatus } from '../../../domain/enums/consultation-status.enum.js';
import { trimToNull } from '../transforms.js';

export class UpdateConsultationRequestDto {
  // Dùng ValidateIf thay cho IsOptional vì IsOptional cho lọt giá trị null.
  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(ConsultationStatus, { message: 'Trạng thái không hợp lệ.' })
  status?: ConsultationStatus;

  /** null hoặc chuỗi rỗng là xóa ghi chú. */
  @IsOptional()
  @Transform(trimToNull)
  @IsString()
  @MaxLength(2000, { message: 'Ghi chú tối đa 2000 ký tự.' })
  staffNote?: string | null;
}
