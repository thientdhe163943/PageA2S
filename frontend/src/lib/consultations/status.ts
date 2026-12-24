import type { ConsultationStatus } from '@/types/consultations';

export const CONSULTATION_STATUS_LABEL: Record<ConsultationStatus, string> = {
  NEW: 'Mới',
  CONTACTED: 'Đã liên hệ',
  CLOSED: 'Đã đóng',
};

/** Các bước chuyển hợp lệ, giữ trùng với `consultation.entity.ts` ở backend. */
export const NEXT_STATUSES: Record<ConsultationStatus, { status: ConsultationStatus; action: string }[]> = {
  NEW: [
    { status: 'CONTACTED', action: 'Đánh dấu đã liên hệ' },
    { status: 'CLOSED', action: 'Đóng yêu cầu' },
  ],
  CONTACTED: [{ status: 'CLOSED', action: 'Đóng yêu cầu' }],
  CLOSED: [{ status: 'CONTACTED', action: 'Mở lại' }],
};
