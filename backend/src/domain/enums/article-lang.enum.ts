/** Tiếng Việt là bản gốc của mọi bài; các ngôn ngữ còn lại là bản dịch nằm trong cùng bài. */
export const TRANSLATION_LANGS = ['en', 'ja'] as const;
export type TranslationLang = (typeof TRANSLATION_LANGS)[number];

export const ARTICLE_LANGS = ['vi', ...TRANSLATION_LANGS] as const;
export type ArticleLang = (typeof ARTICLE_LANGS)[number];
