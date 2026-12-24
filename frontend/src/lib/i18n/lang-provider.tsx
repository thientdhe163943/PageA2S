'use client';

import { createContext, useContext, useMemo } from 'react';
import { createTranslator, type Messages, type Translate } from '@/lib/i18n/translator';
import type { Lang } from '@/types/lang';

const LangContext = createContext<{ lang: Lang; t: Translate }>({ lang: 'vi', t: createTranslator({}) });

/** Ngôn ngữ của trang cho các component chạy trên trình duyệt. Chỉ nhận chữ của đúng ngôn ngữ đang xem. */
export function LangProvider({
  lang,
  messages,
  children,
}: {
  lang: Lang;
  messages: Messages;
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({ lang, t: createTranslator(messages) }), [lang, messages]);
  return <LangContext value={value}>{children}</LangContext>;
}

export const useI18n = () => useContext(LangContext);
