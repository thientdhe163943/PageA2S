import { cookies } from 'next/headers';
import { cache } from 'react';
import { ADMIN_LANG_COOKIE } from './admin-lang';
import { admin } from './dictionaries/admin';
import { common } from './dictionaries/common';
import { DEFAULT_LANG, isLang } from './lang';
import { messagesOf } from './messages';
import { createTranslator } from './translator';

/** Ngôn ngữ và chữ của trang quản trị. Chỉ dùng trong Server Component của `(auth)` và `(dashboard)`. */
export const getAdminI18n = cache(async () => {
  const saved = (await cookies()).get(ADMIN_LANG_COOKIE)?.value;
  const lang = isLang(saved) ? saved : DEFAULT_LANG;
  const messages = messagesOf({ ...common, ...admin }, lang);
  return { lang, messages, t: createTranslator(messages) };
});
