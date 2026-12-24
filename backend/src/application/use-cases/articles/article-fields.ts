import type { ArticleTranslations } from '../../../domain/entities/article.entity.js';
import { TRANSLATION_LANGS } from '../../../domain/enums/article-lang.enum.js';
import type { CreateArticleData } from '../../../domain/repositories/article.repository.js';
import { isRichContentEmpty, parseRichContent } from '../../../domain/value-objects/rich-content.vo.js';
import { toVideoEmbed } from '../../../domain/value-objects/video-embed.vo.js';
import type { ArticleTranslationsDto } from '../../dtos/articles/article-translation.dto.js';
import type { CreateArticleRequestDto } from '../../dtos/articles/create-article.dto.js';
import { BusinessRuleError } from '../../errors/application-error.js';

function toTranslations(input: ArticleTranslationsDto): ArticleTranslations {
  const translations: ArticleTranslations = {};
  for (const lang of TRANSLATION_LANGS) {
    const item = input[lang];
    if (!item) continue;
    const content = parseRichContent(item.content);
    if (!content) throw new BusinessRuleError('ERR_ARTICLE_CONTENT_INVALID');
    const { title, summary, coverImage = null } = item;
    // Bản dịch chưa điền gì thì không lưu.
    if (title || summary || coverImage || !isRichContentEmpty(content)) {
      translations[lang] = { title, summary, content, coverImage };
    }
  }
  return translations;
}

/** Đổi dữ liệu form thành dữ liệu lưu, dùng chung cho tạo và sửa. Đường dẫn do từng use-case quyết định. */
export function toArticleFields(
  input: CreateArticleRequestDto,
): Omit<CreateArticleData, 'slug' | 'translations'> & Partial<Pick<CreateArticleData, 'translations'>> {
  const content = parseRichContent(input.content);
  if (!content) throw new BusinessRuleError('ERR_ARTICLE_CONTENT_INVALID');

  const videoUrl = input.videoUrl ? toVideoEmbed(input.videoUrl) : null;
  if (input.videoUrl && !videoUrl) throw new BusinessRuleError('ERR_VIDEO_URL_INVALID');

  return {
    title: input.title,
    summary: input.summary,
    category: input.category,
    content,
    coverImage: input.coverImage ?? null,
    videoUrl,
    tags: input.tags ?? [],
    isFeatured: input.isFeatured ?? false,
    authorName: input.authorName ?? null,
    authorTitle: input.authorTitle ?? null,
    publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
    ...(input.translations && { translations: toTranslations(input.translations) }),
  };
}
