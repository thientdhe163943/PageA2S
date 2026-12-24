import { Injectable, Logger } from '@nestjs/common';
import type { ImageDownloaderPort } from '../../application/ports/image-downloader.port.js';

const TIMEOUT_MS = 15_000;

@Injectable()
export class HttpImageDownloaderAdapter implements ImageDownloaderPort {
  private readonly logger = new Logger(HttpImageDownloaderAdapter.name);

  async download(url: string, maxBytes: number): Promise<Uint8Array | null> {
    try {
      const response = await fetch(url, {
        redirect: 'error',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!response.ok || !response.body) return null;
      const chunks: Uint8Array[] = [];
      let size = 0;
      // Đếm khi đang tải: không tin Content-Length của máy chủ ngoài.
      for await (const chunk of response.body as AsyncIterable<Uint8Array>) {
        size += chunk.byteLength;
        if (size > maxBytes) return null;
        chunks.push(chunk);
      }
      return Buffer.concat(chunks);
    } catch (error) {
      this.logger.warn(`Không tải được ảnh: ${(error as Error).message}`);
      return null;
    }
  }
}
