'use client';

import { usePathname } from 'next/navigation';
import { LangFlag } from '@/components/shared/lang-flag';
import { LANG_NAMES, LANGS, localePath, splitLang } from '@/lib/i18n/lang';
import { useI18n } from '@/lib/i18n/lang-provider';

/**
 * Mở trang đang xem ở ngôn ngữ khác. Dùng thẻ `a` thường để cả trang tải lại: thuộc tính `lang` của trang phải đổi
 * theo thì trình đọc màn hình mới đọc đúng.
 */
export function LanguageLinks({ className }: { className?: string }) {
  const { lang } = useI18n();
  const { path } = splitLang(usePathname());
  return LANGS.map((code) => (
    <a
      key={code}
      href={localePath(code, path)}
      lang={code}
      hrefLang={code}
      aria-current={code === lang ? 'true' : undefined}
      className={className}
    >
      <LangFlag lang={code} />
      {LANG_NAMES[code]}
    </a>
  ));
}
