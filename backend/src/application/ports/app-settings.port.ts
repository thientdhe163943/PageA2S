export const APP_SETTINGS = Symbol('APP_SETTINGS');

/** Phần cấu hình mà use-case cần. Use-case không tự đọc biến môi trường. */
export interface AppSettings {
  webUrl: string;
  /** Nơi nhận thông báo khi có yêu cầu tư vấn mới, null là không gửi. */
  consultationNotifyEmail: string | null;
  accessTokenMinutes: number;
  refreshTokenDays: number;
  refreshReuseGraceMs: number;
  loginMaxFailed: number;
  loginLockMinutes: number;
}
