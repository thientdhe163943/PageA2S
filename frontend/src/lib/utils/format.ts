import { LOCALES } from '@/lib/i18n/lang';
import type { Lang } from '@/types/lang';

const DATE_TIME: Intl.DateTimeFormatOptions = { dateStyle: 'short', timeStyle: 'short' };
const SHORT_DATE: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit', year: 'numeric' };

/** Múi giờ cố định để bản dựng trên server và trên trình duyệt giống nhau. */
const LONG_DATE: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Ho_Chi_Minh',
};

export const formatDate = (iso: string, lang: Lang = 'vi') =>
  new Date(iso).toLocaleDateString(LOCALES[lang], LONG_DATE);

export const formatDateTime = (iso: string | null, lang: Lang) =>
  iso ? new Date(iso).toLocaleString(LOCALES[lang], DATE_TIME) : '—';

export const formatShortDate = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(LOCALES[lang], SHORT_DATE);
