export const IMAGE_PROCESSOR_PORT = Symbol('IMAGE_PROCESSOR_PORT');

export interface ProcessedImage {
  content: Uint8Array;
  width: number;
  height: number;
}

export interface ImageProcessorPort {
  /**
   * Đọc ảnh JPEG, PNG hoặc WebP, xoay đúng chiều, thu nhỏ và nén thành WebP. Thông tin ẩn trong ảnh
   * (vị trí chụp, máy ảnh) bị bỏ. Trả null nếu file không phải ảnh hợp lệ hoặc quá lớn.
   */
  toWebp(input: Uint8Array): Promise<ProcessedImage | null>;
}
