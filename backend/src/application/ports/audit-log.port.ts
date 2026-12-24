export const AUDIT_LOG_PORT = Symbol('AUDIT_LOG_PORT');

export interface AuditEntry {
  action: string;
  actorId?: string;
  targetId?: string;
  detail?: Record<string, string | number | boolean | null | undefined>;
}

export interface AuditLogPort {
  /** Không bao giờ ném lỗi: ghi audit hỏng không được làm hỏng nghiệp vụ. */
  record(entry: AuditEntry): Promise<void>;
}
