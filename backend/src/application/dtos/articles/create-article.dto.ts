import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsISO8601,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { ArticleCategory } from '../../../domain/enums/article-category.enum.js';
import { SLUG_MAX_LENGTH, SLUG_PATTERN } from '../../../domain/value-objects/slug.vo.js';
import { trim, trimToNull, uniqueTexts } from '../transforms.js';
import { ArticleTranslationsDto } from './article-translation.dto.js';
import { COVER_IMAGE_PATTERN } from './cover-image.js';

const SLUG_MESSAGE = 'Đường dẫn chỉ gồm chữ thường không dấu, số và dấu gạch ngang.';
const TAG_MESSAGE = 'Mỗi thẻ tối đa 40 ký tự.';

export class CreateArticleRequestDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Vui lòng nhập tiêu đề.' })
  @MaxLength(200, { message: 'Tiêu đề tối đa 200 ký tự.' })
  title: string;

  /** Bỏ trống thì tạo từ tiêu đề. */
  @IsOptional()
  @Transform(trimToNull)
  @Matches(SLUG_PATTERN, { message: SLUG_MESSAGE })
  @MaxLength(SLUG_MAX_LENGTH, {
    message: `Đường dẫn tối đa ${SLUG_MAX_LENGTH} ký tự.`,
  })
  slug?: string | null;

  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'Vui lòng nhập tóm tắt.' })
  @MaxLength(400, { message: 'Tóm tắt tối đa 400 ký tự.' })
  summary: string;

  @IsEnum(ArticleCategory, { message: 'Danh mục không hợp lệ.' })
  category: ArticleCategory;

  /** Tài liệu của trình soạn thảo. Use-case kiểm tra cấu trúc bằng `parseRichContent`. */
  @IsObject({ message: 'Nội dung không hợp lệ.' })
  content: Record<string, unknown>;

  @IsOptional()
  @Transform(trimToNull)
  @Matches(COVER_IMAGE_PATTERN, { message: 'Ảnh đại diện không hợp lệ.' })
  coverImage?: string | null;

  /** Link YouTube hoặc Vimeo. */
  @IsOptional()
  @Transform(trimToNull)
  @IsString()
  @MaxLength(500, { message: 'Link video tối đa 500 ký tự.' })
  videoUrl?: string | null;

  @IsOptional()
  @Transform(uniqueTexts)
  @IsArray()
  @ArrayMaxSize(12, { message: 'Tối đa 12 thẻ.' })
  @IsString({ each: true, message: TAG_MESSAGE })
  @MaxLength(40, { each: true, message: TAG_MESSAGE })
  tags?: string[];

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  /** Bỏ trống thì lấy lúc bấm đăng. Ngày ở tương lai là hẹn giờ đăng. */
  @IsOptional()
  @Transform(trimToNull)
  @IsISO8601({ strict: true }, { message: 'Ngày đăng không hợp lệ.' })
  publishedAt?: string | null;

  @IsOptional()
  @Transform(trimToNull)
  @IsString()
  @MaxLength(150, { message: 'Tên tác giả tối đa 150 ký tự.' })
  authorName?: string | null;

  @IsOptional()
  @Transform(trimToNull)
  @IsString()
  @MaxLength(150, { message: 'Chức danh tác giả tối đa 150 ký tự.' })
  authorTitle?: string | null;

  /** Các bản dịch. Khi sửa bài: bỏ trống thì giữ bản dịch cũ, có thì thay toàn bộ. */
  @IsOptional()
  @ValidateNested()
  @Type(() => ArticleTranslationsDto)
  translations?: ArticleTranslationsDto;
}
