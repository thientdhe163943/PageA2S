import { createHash } from 'node:crypto';

/** SHA-256 là đủ vì đầu vào là chuỗi ngẫu nhiên 32 byte; cần tra cứu chính xác nên không dùng bcrypt. */
export const hashToken = (raw: string): string => createHash('sha256').update(raw).digest('hex');
