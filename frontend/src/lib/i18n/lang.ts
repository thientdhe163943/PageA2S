import type { Lang, TranslationLang } from '@/types/lang';

export const DEFAULT_LANG = 'vi';
export const TRANSLATION_LANGS: TranslationLang[] = ['en', 'ja'];
export const LANGS: Lang[] = [DEFAULT_LANG, ...TRANSLATION_LANGS];

/** Tên viết bằng chính ngôn ngữ đó, để ai cũng nhận ra ngôn ngữ của mình. */
export const LANG_NAMES: Record<Lang, string> = { vi: 'Tiếng Việt', en: 'English', ja: '日本語' };

/** Mã vùng dùng cho ngày tháng, số và thẻ chia sẻ mạng xã hội. */
export const LOCALES: Record<Lang, string> = { vi: 'vi-VN', en: 'en-US', ja: 'ja-JP' };

export const isLang = (value: unknown): value is Lang => LANGS.includes(value as Lang);

/** Tách ngôn ngữ khỏi đường dẫn: `/en/lien-he` thành `en` và `/lien-he`. Không có tiền tố là tiếng Việt. */
export function splitLang(pathname: string): { lang: Lang; path: string } {
  const [, first] = pathname.split('/');
  if (!isLang(first)) return { lang: DEFAULT_LANG, path: pathname };
  return { lang: first, path: pathname.slice(first.length + 1) || '/' };
}

/**
 * Thêm ngôn ngữ vào đường dẫn trong website: `/lien-he` thành `/en/lien-he`. Tiếng Việt không có tiền tố, và đường dẫn
 * đã ghi rõ ngôn ngữ thì giữ nguyên.
 */
export function localePath(lang: Lang, path: string): string {
  if (lang === DEFAULT_LANG || !path.startsWith('/') || splitLang(path).path !== path) return path;
  return `/${lang}${path.replace(/^\/(?=#|\?|$)/, '')}`;
}
