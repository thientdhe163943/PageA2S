import { Transform } from 'class-transformer';
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from 'class-validator';
import { AccountingService } from '../../../domain/enums/accounting-service.enum.js';
import { normalizePhone, PHONE_PATTERN } from '../../../domain/value-objects/phone.vo.js';
import { trim, trimToNull } from '../transforms.js';

export class SubmitConsultationRequestDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Nhập họ và tên để chúng tôi tiện xưng hô.' })
  @MaxLength(150)
  fullName: string;

  @Transform(({ value }) => (typeof value === 'string' ? normalizePhone(value) : value))
  @Matches(PHONE_PATTERN, {
    message: 'Số điện thoại chưa đúng, ví dụ 0901 234 567 hoặc +81 90 1234 5678.',
  })
  phone: string;

  @IsOptional()
  @Transform(trimToNull)
  @IsEmail({}, { message: 'Email cần có dạng ten@congty.vn.' })
  @MaxLength(254)
  email?: string | null;

  /** Bỏ trống khi khách chưa rõ mình cần dịch vụ nào. */
  @IsOptional()
  @IsEnum(AccountingService, { message: 'Dịch vụ không hợp lệ.' })
  service?: AccountingService | null;

  @IsOptional()
  @Transform(trimToNull)
  @IsString()
  @MaxLength(2000, { message: 'Nội dung tối đa 2000 ký tự.' })
  message?: string | null;
}
