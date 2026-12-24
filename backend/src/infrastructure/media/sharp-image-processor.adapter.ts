import { Injectable } from '@nestjs/common';
import sharp from 'sharp';
import type { ImageProcessorPort, ProcessedImage } from '../../application/ports/image-processor.port.js';

const FORMATS = ['jpeg', 'png', 'webp'];
const MAX_PIXELS = 50_000_000;
const MAX_WIDTH = 2000;
const MAX_HEIGHT = 4000;

@Injectable()
export class SharpImageProcessorAdapter implements ImageProcessorPort {
  async toWebp(input: Uint8Array): Promise<ProcessedImage | null> {
    try {
      const image = sharp(input, { limitInputPixels: MAX_PIXELS });
      const { format } = await image.metadata();
      if (!format || !FORMATS.includes(format)) return null;
      const { data, info } = await image
        .rotate() // theo hướng ghi trong ảnh, vì thông tin đó sẽ bị bỏ
        .resize({
          width: MAX_WIDTH,
          height: MAX_HEIGHT,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality: 82 })
        .toBuffer({ resolveWithObject: true });
      return { content: data, width: info.width, height: info.height };
    } catch {
      return null; // sharp ném lỗi khi file hỏng, không phải ảnh, hoặc quá nhiều điểm ảnh
    }
  }
}
