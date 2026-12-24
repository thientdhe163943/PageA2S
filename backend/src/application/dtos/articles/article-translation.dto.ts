import { Transform, Type } from 'class-transformer';
import { IsObject, IsOptional, IsString, Matches, MaxLength, ValidateNested } from 'class-validator';
import {
  TRANSLATION_SUMMARY_MAX_LENGTH,
  TRANSLATION_TITLE_MAX_LENGTH,
} from '../../../domain/entities/article.entity.js';
import { trim, trimToNull } from '../transforms.js';
import { COVER_IMAGE_PATTERN } from './cover-image.js';

/** Một bản dịch. Có tiêu đề thì mới hiện trên website; phần để trống lấy theo bản tiếng Việt. */
export class ArticleTranslationDto {
  @Transform(trim)
  @IsString()
  @MaxLength(TRANSLATION_TITLE_MAX_LENGTH, { message: 'Tiêu đề bản dịch quá dài.' })
  title: string;

  @Transform(trim)
  @IsString()
  @MaxLength(TRANSLATION_SUMMARY_MAX_LENGTH, { message: 'Tóm tắt bản dịch quá dài.' })
  summary: string;

  @IsObject({ message: 'Nội dung không hợp lệ.' })
  content: Record<string, unknown>;

  @IsOptional()
  @Transform(trimToNull)
  @Matches(COVER_IMAGE_PATTERN, { message: 'Ảnh đại diện không hợp lệ.' })
  coverImage?: string | null;
}

export class ArticleTranslationsDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => ArticleTranslationDto)
  en?: ArticleTranslationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => ArticleTranslationDto)
  ja?: ArticleTranslationDto;
}
