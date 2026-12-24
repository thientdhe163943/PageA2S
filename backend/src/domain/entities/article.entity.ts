import type { ArticleCategory } from '../enums/article-category.enum.js';
import { type ArticleLang, TRANSLATION_LANGS, type TranslationLang } from '../enums/article-lang.enum.js';
import { ArticleStatus } from '../enums/article-status.enum.js';
import { isRichContentEmpty, type RichNode, richContentText } from '../value-objects/rich-content.vo.js';

const WORDS_PER_MINUTE = 220;
/** Tiếng Nhật không tách từ bằng dấu cách nên tính theo chữ. */
const JAPANESE_CHARS_PER_MINUTE = 500;
const JAPANESE_CHAR = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu;

/** Bản dịch thường dài hơn bản gốc nên được nới rộng. */
export const TRANSLATION_TITLE_MAX_LENGTH = 300;
export const TRANSLATION_SUMMARY_MAX_LENGTH = 600;

export interface ArticleTranslation {
  title: string;
  summary: string;
  content: RichNode;
  coverImage: string | null;
}
export type ArticleTranslations = Partial<Record<TranslationLang, ArticleTranslation>>;

export interface ArticleProps {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ArticleCategory;
  content: RichNode;
  coverImage: string | null;
  videoUrl: string | null;
  tags: string[];
  isFeatured: boolean;
  authorName: string | null;
  authorTitle: string | null;
  status: ArticleStatus;
  publishedAt: Date | null;
  wasPublished: boolean;
  translations: ArticleTranslations;
  createdAt: Date;
  updatedAt: Date;
}

export class Article {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly category: ArticleCategory;
  readonly content: RichNode;
  /** Khóa ảnh có sẵn của website hoặc tên file trong thư viện ảnh. */
  readonly coverImage: string | null;
  readonly videoUrl: string | null;
  readonly tags: string[];
  readonly isFeatured: boolean;
  readonly authorName: string | null;
  readonly authorTitle: string | null;
  readonly status: ArticleStatus;
  /** Ngày đăng hiện trên website, giữ nguyên khi gỡ bài. Ở tương lai là hẹn giờ. */
  readonly publishedAt: Date | null;
  readonly wasPublished: boolean;
  readonly translations: ArticleTranslations;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(props: ArticleProps) {
    this.id = props.id;
    this.slug = props.slug;
    this.title = props.title;
    this.summary = props.summary;
    this.category = props.category;
    this.content = props.content;
    this.coverImage = props.coverImage;
    this.videoUrl = props.videoUrl;
    this.tags = props.tags;
    this.isFeatured = props.isFeatured;
    this.authorName = props.authorName;
    this.authorTitle = props.authorTitle;
    this.status = props.status;
    this.publishedAt = props.publishedAt;
    this.wasPublished = props.wasPublished;
    this.translations = props.translations;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  get isPublished(): boolean {
    return this.status === ArticleStatus.PUBLISHED;
  }

  get isArchived(): boolean {
    return this.status === ArticleStatus.ARCHIVED;
  }

  /** Khách đọc được: đã đăng và đã tới giờ hẹn. */
  isVisibleAt(now: Date): boolean {
    return this.isPublished && this.publishedAt !== null && this.publishedAt <= now;
  }

  /** Bài từng đăng thì đường dẫn đã có thể được chia sẻ, nên không đổi nữa. */
  get isSlugLocked(): boolean {
    return this.wasPublished;
  }

  get hasContent(): boolean {
    return this.videoUrl !== null || !isRichContentEmpty(this.content);
  }

  get readingMinutes(): number {
    const text = richContentText(this.content);
    const japanese = text.match(JAPANESE_CHAR)?.length ?? 0;
    const words = text.replace(JAPANESE_CHAR, ' ').split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / WORDS_PER_MINUTE + japanese / JAPANESE_CHARS_PER_MINUTE));
  }

  /** Các ngôn ngữ đã dịch xong, tức là đã có tiêu đề. */
  get translatedLangs(): TranslationLang[] {
    return TRANSLATION_LANGS.filter((lang) => this.translations[lang]?.title);
  }

  /** Bài theo ngôn ngữ người đọc. Phần chưa dịch, hoặc cả bài chưa dịch, thì dùng bản tiếng Việt. */
  localizedTo(lang: ArticleLang): { article: Article; lang: ArticleLang } {
    const translation = lang === 'vi' ? undefined : this.translations[lang];
    if (!translation?.title) return { article: this, lang: 'vi' };
    const { title, summary, content, coverImage } = translation;
    return {
      lang,
      article: new Article({
        ...this,
        title,
        summary: summary || this.summary,
        content: isRichContentEmpty(content) ? this.content : content,
        coverImage: coverImage ?? this.coverImage,
      }),
    };
  }
}
