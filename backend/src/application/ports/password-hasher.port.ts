export const PASSWORD_HASHER_PORT = Symbol('PASSWORD_HASHER_PORT');

export interface PasswordHasherPort {
  hash(plain: string): Promise<string>;
  /** hash = null: vẫn tốn thời gian như so sánh thật rồi trả false, để không lộ tài khoản có tồn tại. */
  compare(plain: string, hash: string | null): Promise<boolean>;
}
