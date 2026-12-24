import { Controller, Get, Param, Res } from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import type { Response } from 'express';
import { ReadMediaUseCase } from '../../application/use-cases/media/read-media.use-case.js';
import { Public } from '../decorators/public.decorator.js';

/**
 * File ảnh cho website. Không giới hạn tần suất vì mọi ảnh đi qua máy chủ Next nên cùng một IP; tên file không
 * bao giờ dùng lại nên trình duyệt và CDN giữ được lâu dài.
 */
@Controller('media')
@Public()
@SkipThrottle()
export class PublicMediaController {
  constructor(private readonly readMedia: ReadMediaUseCase) {}

  @Get(':fileName')
  async read(@Param('fileName') fileName: string, @Res() res: Response): Promise<void> {
    const content = await this.readMedia.execute({ fileName });
    res
      .set({
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=31536000, immutable',
      })
      .send(Buffer.from(content));
  }
}
