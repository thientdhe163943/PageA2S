export const IMAGE_DOWNLOADER_PORT = Symbol('IMAGE_DOWNLOADER_PORT');

export interface ImageDownloaderPort {
  /** Tải nội dung file, không đi theo chuyển hướng. Trả null nếu không tải được hoặc vượt quá `maxBytes`. */
  download(url: string, maxBytes: number): Promise<Uint8Array | null>;
}
