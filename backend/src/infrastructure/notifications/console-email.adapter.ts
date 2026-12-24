import { Injectable, Logger } from '@nestjs/common';
import type { EmailMessage, EmailPort } from '../../application/ports/email.port.js';

/** Dùng khi chưa cấu hình SMTP: in email ra log thay vì gửi. */
@Injectable()
export class ConsoleEmailAdapter implements EmailPort {
  private readonly logger = new Logger(ConsoleEmailAdapter.name);

  async send({ to, subject, text }: EmailMessage): Promise<void> {
    this.logger.log(`[email giả lập] tới ${to} | ${subject}\n${text}`);
  }
}
