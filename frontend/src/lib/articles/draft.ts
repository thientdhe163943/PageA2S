import { ARTICLE_CATEGORIES } from '@/lib/site/articles';
import { TRANSLATION_LANGS } from '@/lib/i18n/lang';
import { EMPTY_DOC, isDocEmpty } from '@/lib/utils/rich-content';
import type {
  Article,
  ArticleCategory,
  ArticleRequest,
  ArticleTranslation,
  ArticleTranslations,
  RichNode,
} from '@/types/articles';
import type { Lang, TranslationLang } from '@/types/lang';

export interface TranslationDraft {
  title: string;
  summary: string;
  content: RichNode;
  coverImage: string;
}

/** Giá trị các ô trong trình soạn, đúng dạng mà ô nhập cần. */
export interface ArticleDraft {
  title: string;
  slug: string;
  summary: string;
  category: ArticleCategory;
  content: RichNode;
  coverImage: string;
  videoUrl: string;
  /** Các thẻ cách nhau bằng dấu phẩy. */
  tags: string;
  isFeatured: boolean;
  /** Dạng của ô `datetime-local`, theo giờ của máy đang dùng. */
  publishedAt: string;
  authorName: string;
  authorTitle: string;
  translations: Record<TranslationLang, TranslationDraft>;
}

export function toLocalInput(iso: string | null): string {
  if (!iso) return '';
  const date = new Date(iso);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

const toContent = (content?: RichNode) => (content?.content?.length ? content : EMPTY_DOC);

const toTranslationDraft = (translation?: ArticleTranslation): TranslationDraft => ({
  title: translation?.title ?? '',
  summary: translation?.summary ?? '',
  content: toContent(translation?.content),
  coverImage: translation?.coverImage ?? '',
});

export const isTranslationBlank = (t: TranslationDraft) =>
  !t.title.trim() && !t.summary.trim() && !t.coverImage && isDocEmpty(t.content);

export const toDraft = (article?: Article): ArticleDraft => ({
  title: article?.title ?? '',
  slug: article?.slug ?? '',
  summary: article?.summary ?? '',
  category: article?.category ?? ARTICLE_CATEGORIES[0].code,
  content: toContent(article?.content),
  coverImage: article?.coverImage ?? '',
  videoUrl: article?.videoUrl ?? '',
  tags: article?.tags.join(', ') ?? '',
  isFeatured: article?.isFeatured ?? false,
  publishedAt: toLocalInput(article?.publishedAt ?? null),
  authorName: article?.authorName ?? '',
  authorTitle: article?.authorTitle ?? '',
  translations: {
    en: toTranslationDraft(article?.translations.en),
    ja: toTranslationDraft(article?.translations.ja),
  },
});

export const tagsOf = (tags: string) =>
  tags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

function toTranslations(drafts: ArticleDraft['translations']): ArticleTranslations {
  const translations: ArticleTranslations = {};
  for (const lang of TRANSLATION_LANGS) {
    const draft = drafts[lang];
    if (isTranslationBlank(draft)) continue;
    translations[lang] = {
      title: draft.title.trim(),
      summary: draft.summary.trim(),
      content: draft.content,
      coverImage: draft.coverImage || null,
    };
  }
  return translations;
}

export const toRequest = (draft: ArticleDraft): ArticleRequest => ({
  title: draft.title.trim(),
  slug: draft.slug.trim() || null,
  summary: draft.summary.trim(),
  category: draft.category,
  content: draft.content,
  coverImage: draft.coverImage || null,
  videoUrl: draft.videoUrl.trim() || null,
  tags: tagsOf(draft.tags),
  isFeatured: draft.isFeatured,
  publishedAt: draft.publishedAt ? new Date(draft.publishedAt).toISOString() : null,
  authorName: draft.authorName.trim() || null,
  authorTitle: draft.authorTitle.trim() || null,
  translations: toTranslations(draft.translations),
});

/** Bài như khách sẽ thấy ở một ngôn ngữ: phần chưa dịch dùng bản tiếng Việt, cùng quy tắc với backend. */
export function localizeRequest(article: ArticleRequest, lang: Lang): ArticleRequest {
  const translation = lang === 'vi' ? undefined : article.translations[lang];
  if (!translation?.title) return article;
  return {
    ...article,
    title: translation.title,
    summary: translation.summary || article.summary,
    content: isDocEmpty(translation.content) ? article.content : translation.content,
    coverImage: translation.coverImage ?? article.coverImage,
  };
}

/** Bản tự lưu trên trình duyệt, phòng khi đóng nhầm tab hoặc mất mạng. */
export interface Autosave {
  savedAt: number;
  draft: ArticleDraft;
}

const autosaveKey = (articleId?: string) => `o2s-article:${articleId ?? 'new'}`;

/** Bản tự lưu mới hơn bản trên máy chủ, hoặc null. */
export function readAutosave(article?: Article): Autosave | null {
  try {
    const saved = JSON.parse(localStorage.getItem(autosaveKey(article?.id)) ?? 'null') as Autosave | null;
    if (!saved?.draft?.content) return null;
    if (article && saved.savedAt <= Date.parse(article.updatedAt)) return null;
    // Bản tự lưu từ trước khi có thêm ô mới thì ô đó lấy theo bài hiện tại.
    return { ...saved, draft: { ...toDraft(article), ...saved.draft } };
  } catch {
    return null;
  }
}

export function writeAutosave(articleId: string | undefined, draft: ArticleDraft): number | null {
  const savedAt = Date.now();
  try {
    localStorage.setItem(autosaveKey(articleId), JSON.stringify({ savedAt, draft } satisfies Autosave));
    return savedAt;
  } catch {
    return null; // bộ nhớ đầy hoặc bị chặn
  }
}

export function clearAutosave(articleId?: string) {
  try {
    localStorage.removeItem(autosaveKey(articleId));
  } catch {
    // không có gì để xóa
  }
}
