import { lang as langParam } from 'next/root-params';
import { cache } from 'react';
import { common } from './dictionaries/common';
import { industries } from './dictionaries/industries';
import { pages } from './dictionaries/pages';
import { services } from './dictionaries/services';
import { DEFAULT_LANG, isLang } from './lang';
import { messagesOf } from './messages';
import { createTranslator } from './translator';

/** Ngôn ngữ và hàm dịch của trang đang dựng. Chỉ dùng trong Server Component của website công khai. */
export const getI18n = cache(async () => {
  const param = await langParam();
  const lang = isLang(param) ? param : DEFAULT_LANG;
  return { lang, t: createTranslator(messagesOf({ ...services, ...industries, ...pages, ...common }, lang)) };
});
