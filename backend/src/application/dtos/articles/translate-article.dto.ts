import { Transform } from 'class-transformer';
import { IsIn, IsObject, IsString, MaxLength } from 'class-validator';
import { TRANSLATION_LANGS, type TranslationLang } from '../../../domain/enums/article-lang.enum.js';
import type { RichNode } from '../../../domain/value-objects/rich-content.vo.js';
import { trim } from '../transforms.js';

/** Bản tiếng Việt đang soạn, kể cả phần chưa lưu. */
export class TranslateArticleRequestDto {
  @IsIn(TRANSLATION_LANGS, { message: 'Ngôn ngữ không hợp lệ.' })
  lang: TranslationLang;

  @Transform(trim)
  @IsString()
  @MaxLength(200)
  title: string;

  @Transform(trim)
  @IsString()
  @MaxLength(400)
  summary: string;

  @IsObject({ message: 'Nội dung không hợp lệ.' })
  content: Record<string, unknown>;
}

export class TranslateArticleResponseDto {
  title: string;
  summary: string;
  content: RichNode;
}
