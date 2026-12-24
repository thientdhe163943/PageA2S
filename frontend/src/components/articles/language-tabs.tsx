import type { ArticleDraft } from '@/lib/articles/draft';
import { DEFAULT_LANG, LANG_NAMES, LANGS } from '@/lib/i18n/lang';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import type { Lang } from '@/types/lang';

/** Chọn bản ngôn ngữ đang soạn. Bản dịch có tiêu đề thì mới hiện trên website. */
export function LanguageTabs({
  value,
  onChange,
  draft,
  langsWithErrors,
}: {
  value: Lang;
  onChange: (lang: Lang) => void;
  draft: ArticleDraft;
  langsWithErrors: Lang[];
}) {
  const { t } = useI18n();
  const statusOf = (lang: Lang) => {
    if (langsWithErrors.includes(lang)) return 'Có lỗi';
    if (lang === DEFAULT_LANG) return 'Bản gốc';
    return draft.translations[lang].title.trim() ? 'Đã dịch' : 'Chưa dịch';
  };
  return (
    <div role="group" aria-label={t('Ngôn ngữ của bài viết')} className="flex flex-wrap gap-2">
      {LANGS.map((lang) => {
        const status = statusOf(lang);
        return (
          <button
            key={lang}
            type="button"
            aria-pressed={lang === value}
            onClick={() => onChange(lang)}
            className={cn(
              'grid min-h-12 min-w-28 flex-1 content-center border border-border bg-surface px-4 py-1.5 text-left text-sm hover:border-primary sm:flex-none',
              lang === value && 'border-primary bg-primary/10',
            )}
          >
            <span lang={lang} className="font-semibold">
              {LANG_NAMES[lang]}
            </span>
            <span className={status === 'Có lỗi' ? 'text-danger' : 'text-muted'}>{t(status)}</span>
          </button>
        );
      })}
    </div>
  );
}
