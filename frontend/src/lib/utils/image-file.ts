export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/** Khớp `MAX_BYTES` trong `media.controller.ts` ở backend. */
const IMAGE_MAX_BYTES = 10 * 1024 * 1024;

/** Lý do không nhận file, kiểm tra trước khi tải lên. Máy chủ vẫn kiểm tra lại nội dung thật. */
export function imageFileError(file: { type: string; size: number }): string | null {
  if (!IMAGE_TYPES.includes(file.type)) return 'chỉ nhận ảnh JPEG, PNG hoặc WebP.';
  if (file.size > IMAGE_MAX_BYTES) return 'ảnh lớn hơn 10 MB.';
  return null;
}
