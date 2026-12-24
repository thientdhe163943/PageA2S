import type { Lang } from '@/types/lang';

/** Trang quản trị không có ngôn ngữ trong địa chỉ như website, nên ghi nhớ lựa chọn bằng cookie để máy chủ đọc được. */
export const ADMIN_LANG_COOKIE = 'admin_lang';

const ONE_YEAR = 60 * 60 * 24 * 365;

export function saveAdminLang(lang: Lang) {
  document.cookie = `${ADMIN_LANG_COOKIE}=${lang}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}
