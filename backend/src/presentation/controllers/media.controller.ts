import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import { ImportImageRequestDto } from '../../application/dtos/media/import-image.dto.js';
import { PaginationQueryDto } from '../../application/dtos/pagination.dto.js';
import { BusinessRuleError } from '../../application/errors/application-error.js';
import { DeleteMediaUseCase } from '../../application/use-cases/media/delete-media.use-case.js';
import { ImportImageUseCase } from '../../application/use-cases/media/import-image.use-case.js';
import { ListMediaUseCase } from '../../application/use-cases/media/list-media.use-case.js';
import { UploadImageUseCase } from '../../application/use-cases/media/upload-image.use-case.js';
import { UserRole } from '../../domain/enums/user-role.enum.js';
import { CurrentUser, type CurrentUserClaims } from '../decorators/current-user.decorator.js';
import { MsgCode } from '../decorators/msg-code.decorator.js';
import { Roles } from '../decorators/roles.decorator.js';

/** Phần dùng tới của file mà multer đọc vào bộ nhớ. */
interface UploadedImage {
  buffer: Buffer;
  originalname: string;
}

/** Khớp `IMAGE_MAX_BYTES` ở frontend. */
const MAX_BYTES = 10 * 1024 * 1024;

/** Thư viện ảnh dùng cho bài viết. */
@Controller('admin/media')
@Roles(UserRole.ADMIN)
export class MediaController {
  constructor(
    private readonly listMedia: ListMediaUseCase,
    private readonly uploadImage: UploadImageUseCase,
    private readonly importImage: ImportImageUseCase,
    private readonly deleteMedia: DeleteMediaUseCase,
  ) {}

  @Get()
  findMany(@Query() query: PaginationQueryDto) {
    return this.listMedia.execute(query);
  }

  @Post()
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_BYTES, files: 1 } }))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  @MsgCode('MEDIA_UPLOADED')
  upload(@UploadedFile() file: UploadedImage | undefined) {
    if (!file) throw new BusinessRuleError('ERR_IMAGE_INVALID');
    // Multer đọc tên file theo latin1, trong khi trình duyệt gửi UTF-8.
    const originalName = Buffer.from(file.originalname, 'latin1').toString('utf8');
    return this.uploadImage.execute({ content: file.buffer, originalName });
  }

  @Post('import')
  @MsgCode('MEDIA_UPLOADED')
  import(@Body() dto: ImportImageRequestDto) {
    return this.importImage.execute(dto);
  }

  @Delete(':id')
  @MsgCode('MEDIA_DELETED')
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.deleteMedia.execute({ id, actorId: user.sub });
  }
}
