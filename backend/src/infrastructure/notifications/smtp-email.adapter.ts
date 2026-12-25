import { Logger } from '@nestjs/common';
import { waitUntil } from '@vercel/functions';
import { createTransport, type Transporter } from 'nodemailer';
import type { EmailMessage, EmailPort } from '../../application/ports/email.port.js';
import type { AppConfig } from '../../config/app.config.js';

export class SmtpEmailAdapter implements EmailPort {
  private readonly logger = new Logger(SmtpEmailAdapter.name);
  private readonly transport: Transporter;

  constructor(
    smtp: NonNullable<AppConfig['smtp']>,
    private readonly from: string,
  ) {
    this.transport = createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.port === 465,
      auth: smtp.user ? { user: smtp.user, pass: smtp.password } : undefined,
      connectionTimeout: 10_000,
    });
  }

  send(message: EmailMessage): Promise<void> {
    const sending = this.deliver(message);
    // Vercel tạm dừng API ngay khi trả lời xong; báo để nó chờ gửi hết email. Ở nơi khác hàm này không làm gì.
    waitUntil(sending);
    return sending;
  }

  private async deliver(message: EmailMessage): Promise<void> {
    try {
      await this.transport.sendMail({ from: this.from, ...message });
    } catch (error) {
      this.logger.error(`Gửi email thất bại: ${message.subject}`, error);
    }
  }
}
