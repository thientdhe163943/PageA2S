import { Inject, Injectable } from '@nestjs/common';
import {
  CONSULTATION_REPOSITORY,
  type ConsultationRepository,
} from '../../../domain/repositories/consultation.repository.js';
import type { SubmitConsultationRequestDto } from '../../dtos/consultations/submit-consultation.dto.js';
import { APP_SETTINGS, type AppSettings } from '../../ports/app-settings.port.js';
import { EMAIL_PORT, type EmailPort } from '../../ports/email.port.js';

/**
 * Khách gửi yêu cầu tư vấn từ website, không cần đăng nhập. Không trả lại dữ liệu đã lưu.
 * Nếu đã cấu hình email nhận thông báo thì báo cho nhân viên, nhưng email chỉ dẫn link tới trang quản trị:
 * thông tin cá nhân của khách không đi qua hộp thư.
 */
@Injectable()
export class SubmitConsultationUseCase {
  constructor(
    @Inject(CONSULTATION_REPOSITORY)
    private readonly consultations: ConsultationRepository,
    @Inject(EMAIL_PORT) private readonly email: EmailPort,
    @Inject(APP_SETTINGS) private readonly settings: AppSettings,
  ) {}

  async execute(input: SubmitConsultationRequestDto): Promise<void> {
    const consultation = await this.consultations.create({
      fullName: input.fullName,
      phone: input.phone,
      email: input.email ?? null,
      service: input.service ?? null,
      message: input.message ?? null,
    });

    if (this.settings.consultationNotifyEmail) {
      // Không chờ gửi xong: khách không phải đợi máy chủ email, và port cam kết không ném lỗi.
      void this.email.send({
        to: this.settings.consultationNotifyEmail,
        subject: 'Có yêu cầu tư vấn mới từ website',
        text: `Một khách hàng vừa gửi yêu cầu tư vấn.\n\nXem và xử lý tại ${this.settings.webUrl}/admin/consultations/${consultation.id}`,
      });
    }
  }
}
