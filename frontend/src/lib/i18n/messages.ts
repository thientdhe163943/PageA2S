import type { Lang } from '@/types/lang';
import { common } from './dictionaries/common';
import type { Dictionary, Messages } from './translator';

export const messagesOf = (dictionary: Dictionary, lang: Lang): Messages =>
  lang === 'vi'
    ? {}
    : Object.fromEntries(
        Object.entries(dictionary).map(([text, [en, ja]]) => [text, lang === 'en' ? en : ja]),
      );

/** Phần chữ mà component chạy trên trình duyệt cần tới. */
export const clientMessages = (lang: Lang) => messagesOf(common, lang);
