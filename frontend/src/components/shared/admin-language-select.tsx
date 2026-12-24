'use client';

import { Check, ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { saveAdminLang } from '@/lib/i18n/admin-lang';
import { LANG_NAMES, LANGS } from '@/lib/i18n/lang';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import type { Lang } from '@/types/lang';
import { LangFlag } from './lang-flag';

/**
 * Đổi ngôn ngữ trang quản trị. Trang chỉ nhận chữ mới từ máy chủ, không tải lại, nên bài đang soạn vẫn còn nguyên.
 * Không dùng thẻ `select` vì danh sách của nó không chèn được hình cờ.
 */
export function AdminLanguageSelect() {
  const router = useRouter();
  const { lang, t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event: Event) => {
      if (!box.current?.contains(event.target as Node)) setIsOpen(false);
    };
    // `focusin` để danh sách cũng đóng khi bấm Tab ra ngoài.
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [isOpen]);

  function close() {
    setIsOpen(false);
    button.current?.focus();
  }

  function choose(next: Lang) {
    close();
    if (next === lang) return;
    saveAdminLang(next);
    startTransition(() => router.refresh());
  }

  return (
    <div
      ref={box}
      className="relative"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !isOpen) return;
        event.stopPropagation();
        close();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={isOpen}
        aria-busy={isPending}
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex h-10 items-center gap-2 border border-border bg-surface px-3 text-sm font-medium hover:border-primary aria-busy:opacity-60"
      >
        <LangFlag lang={lang} />
        <span className="sr-only">{t('Ngôn ngữ hiển thị')}: </span>
        <span>{LANG_NAMES[lang]}</span>
        <ChevronDown size={15} aria-hidden className={cn('text-muted', isOpen && 'rotate-180')} />
      </button>
      {isOpen && (
        <ul
          aria-label={t('Ngôn ngữ hiển thị')}
          className="absolute top-full right-0 z-50 mt-1.5 min-w-full border border-border bg-surface p-1 shadow-lg"
        >
          {LANGS.map((code) => (
            <li key={code}>
              <button
                type="button"
                lang={code}
                aria-current={code === lang ? 'true' : undefined}
                onClick={() => choose(code)}
                className={cn(
                  'flex min-h-10 w-full items-center gap-2.5 px-2.5 text-left text-sm whitespace-nowrap hover:bg-primary/10',
                  code === lang && 'font-semibold',
                )}
              >
                <LangFlag lang={code} />
                <span className="flex-1">{LANG_NAMES[code]}</span>
                {code === lang && <Check size={15} aria-hidden className="text-primary" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
