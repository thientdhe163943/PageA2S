import type { Metadata } from 'next';
import city from '@/assets/site/city.jpg';
import { DEFAULT_LANG, LANGS, LOCALES, localePath } from '@/lib/i18n/lang';
import type { Lang } from '@/types/lang';
import { company } from './company';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');

/** Địa chỉ của cùng một trang ở từng ngôn ngữ, để máy tìm kiếm đưa người đọc tới đúng bản. */
export const languageUrls = (path: string, langs: Lang[] = LANGS, origin = '') => ({
  ...Object.fromEntries(langs.map((lang) => [lang, origin + localePath(lang, path)])),
  'x-default': origin + path,
});

/** Metadata đầy đủ của một trang: link chuẩn và thẻ chia sẻ đi cùng tiêu đề, mô tả. */
export function pageMetadata({
  lang,
  title,
  description,
  path,
  image = city.src,
  article,
  langs = LANGS,
}: {
  lang: Lang;
  title: string;
  description: string;
  /** Đường dẫn chưa có tiền tố ngôn ngữ. */
  path: string;
  image?: string;
  article?: { publishedTime?: string; modifiedTime?: string; tags?: string[] };
  /** Các ngôn ngữ đã có nội dung. Trang chưa dịch thì link chuẩn trỏ về bản tiếng Việt. */
  langs?: Lang[];
}): Metadata {
  const contentLang = langs.includes(lang) ? lang : DEFAULT_LANG;
  const url = localePath(contentLang, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageUrls(path, langs) },
    openGraph: {
      title,
      description,
      url,
      siteName: company.name,
      locale: LOCALES[contentLang].replace('-', '_'),
      images: [image],
      ...(article ? { type: 'article', ...article } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image' },
  };
}
