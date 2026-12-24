/** Tên file ảnh trong thư viện: hệ thống tự đặt, không dùng tên file của người tải lên. */
export const MEDIA_FILE_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.webp$/;

/** Vị trí của ảnh trong kho lưu file. */
export const mediaStorageKey = (fileName: string) => `media/${fileName}`;
