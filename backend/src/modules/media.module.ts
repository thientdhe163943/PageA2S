import { Module } from '@nestjs/common';
import { DeleteMediaUseCase } from '../application/use-cases/media/delete-media.use-case.js';
import { ImportImageUseCase } from '../application/use-cases/media/import-image.use-case.js';
import { ListMediaUseCase } from '../application/use-cases/media/list-media.use-case.js';
import { ReadMediaUseCase } from '../application/use-cases/media/read-media.use-case.js';
import { UploadImageUseCase } from '../application/use-cases/media/upload-image.use-case.js';
import { MediaController } from '../presentation/controllers/media.controller.js';
import { PublicMediaController } from '../presentation/controllers/public-media.controller.js';

@Module({
  controllers: [PublicMediaController, MediaController],
  providers: [ReadMediaUseCase, ListMediaUseCase, UploadImageUseCase, ImportImageUseCase, DeleteMediaUseCase],
})
export class MediaModule {}
