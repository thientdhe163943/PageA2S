export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/** Khớp `MAX_BYTES` trong `media.controller.ts` ở backend. */
const IMAGE_MAX_BYTES = 10 * 1024 * 1024;

/** Lý do không nhận file, kiểm tra trước khi tải lên. Máy chủ vẫn kiểm tra lại nội dung thật. */
export function imageFileError(file: { type: string; size: number }): string | null {
  if (!IMAGE_TYPES.includes(file.type)) return 'chỉ nhận ảnh JPEG, PNG hoặc WebP.';
  if (file.size > IMAGE_MAX_BYTES) return 'ảnh lớn hơn 10 MB.';
  return null;
}

/** Vercel từ chối yêu cầu trên 4,5 MB, nên ảnh gần mức đó được thu nhỏ ngay trên trình duyệt. */
const UPLOAD_LIMIT = 4 * 1024 * 1024;
/** Khớp `sharp-image-processor.adapter.ts`: máy chủ cũng thu về cỡ này nên ảnh lưu lại không kém đi. */
const MAX_WIDTH = 2000;
const MAX_HEIGHT = 4000;

/** Cỡ ảnh vừa trong khung tối đa, giữ tỉ lệ và không phóng to. */
export function fitImage(width: number, height: number) {
  const scale = Math.min(1, MAX_WIDTH / width, MAX_HEIGHT / height);
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

/** Trả về chính file đó nếu đã đủ nhỏ, hoặc nếu trình duyệt không đọc được (máy chủ sẽ báo ảnh hỏng). */
export async function shrinkForUpload(file: File): Promise<File> {
  if (file.size <= UPLOAD_LIMIT) return file;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const canvas = document.createElement('canvas');
  Object.assign(canvas, fitImage(bitmap.width, bitmap.height));
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const encode = (type: string) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.92));
  let blob = await encode('image/webp');
  // Safari không ghi được WebP và trả về PNG, thường vẫn quá nặng.
  if (blob?.type !== 'image/webp') blob = await encode('image/jpeg');
  return blob ? new File([blob], file.name, { type: blob.type }) : file;
}
