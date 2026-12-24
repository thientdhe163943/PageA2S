export const EMAIL_PORT = Symbol('EMAIL_PORT');

export interface EmailMessage {
  to: string;
  subject: string;
  text: string;
}

export interface EmailPort {
  /** Không ném lỗi: adapter tự ghi log khi gửi thất bại. */
  send(message: EmailMessage): Promise<void>;
}
