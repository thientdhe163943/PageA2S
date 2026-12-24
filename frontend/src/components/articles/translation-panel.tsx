import { Languages } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TextAreaField, TextField } from '@/components/ui/field';
import { useTranslateArticle } from '@/hooks/use-articles';
import { type ArticleDraft, isTranslationBlank, type TranslationDraft } from '@/lib/articles/draft';
import { LANG_NAMES } from '@/lib/i18n/lang';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import { hasPendingImage } from '@/lib/utils/rich-content';
import type { TranslationLang } from '@/types/lang';
import { CoverField } from './cover-field';
import { RichEditor } from './rich-editor';

/** Soạn một bản dịch: tự nhập, hoặc dịch máy từ bản tiếng Việt đang soạn rồi sửa lại. */
export function TranslationPanel({
  lang,
  draft,
  errors,
  editorKey,
  translator,
  onChange,
  onTranslated,
}: {
  lang: TranslationLang;
  draft: ArticleDraft;
  /** Lỗi theo tên ô của bản dịch này. */
  errors: Partial<Record<keyof TranslationDraft, string>>;
  editorKey: number;
  translator: ReturnType<typeof useTranslateArticle>;
  onChange: (patch: Partial<TranslationDraft>) => void;
  onTranslated: (patch: Partial<TranslationDraft>) => void;
}) {
  const { t } = useI18n();
  const translation = draft.translations[lang];
  const name = LANG_NAMES[lang];

  function translate() {
    if (hasPendingImage(draft.content)) {
      toast.error(t('Bản tiếng Việt còn ảnh đang tải lên. Chờ vài giây rồi dịch lại.'));
      return;
    }
    const hasText = !isTranslationBlank({ ...translation, coverImage: '' });
    if (
      hasText &&
      !window.confirm(
        t('Bản {language} đã có nội dung. Dịch lại sẽ thay toàn bộ chữ hiện có. Tiếp tục?', {
          language: name,
        }),
      )
    ) {
      return;
    }
    translator.mutate(
      { lang, title: draft.title, summary: draft.summary, content: draft.content },
      { onSuccess: onTranslated },
    );
  }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
      <Card className="grid min-w-0 gap-5">
        <div className="grid gap-2 border border-border bg-background p-4">
          <Button className="gap-2 justify-self-start" loading={translator.isPending} onClick={translate}>
            <Languages size={17} aria-hidden />
            {translator.isPending ? t('Đang dịch…') : t('Dịch tự động từ Tiếng Việt')}
          </Button>
          <p role="status" className="text-sm text-muted">
            {translator.isPending
              ? t('Bài dài có thể mất khoảng một phút.')
              : t(
                  'Chữ của bài được gửi tới dịch vụ dịch miễn phí MyMemory, có giới hạn số ký tự mỗi ngày. Bản dịch máy cần được đọc lại trước khi đăng.',
                )}
          </p>
          {translator.error && (
            <p role="alert" className="text-sm text-danger">
              {t(translator.error.message)}
            </p>
          )}
        </div>
        {/* Đang dịch thì khóa các ô, vì kết quả sẽ thay chữ trong đó. */}
        <div
          inert={translator.isPending}
          className={cn('grid min-w-0 gap-5', translator.isPending && 'opacity-60')}
        >
          <TextField
            label={`${t('Tiêu đề')} (${name})`}
            lang={lang}
            maxLength={300}
            placeholder={draft.title}
            hint={t('Có tiêu đề thì bản dịch mới hiện trên website.')}
            className="min-h-13 text-xl font-semibold"
            value={translation.title}
            error={errors.title}
            onChange={(event) => onChange({ title: event.target.value })}
          />
          <TextAreaField
            label={`${t('Tóm tắt')} (${name})`}
            lang={lang}
            rows={3}
            maxLength={600}
            hint={t('Để trống thì dùng tóm tắt tiếng Việt.')}
            value={translation.summary}
            error={errors.summary}
            onChange={(event) => onChange({ summary: event.target.value })}
          />
          <RichEditor
            key={`${lang}-${editorKey}`}
            initialContent={translation.content}
            onChange={(content) => onChange({ content })}
            error={errors.content}
          />
        </div>
      </Card>
      <Card className="grid content-start gap-4">
        <CoverField
          label={`${t('Ảnh đại diện')} (${name})`}
          hint={t('Để trống thì dùng ảnh của bản tiếng Việt. Ảnh trong nội dung đổi được ngay ở khung soạn.')}
          value={translation.coverImage}
          error={errors.coverImage}
          onChange={(coverImage) => onChange({ coverImage })}
        />
        <p className="border-t border-border pt-4 text-sm text-muted">
          {t('Danh mục, video, ngày đăng, tác giả, đường dẫn và thẻ dùng chung với bản tiếng Việt.')}
        </p>
      </Card>
    </div>
  );
}
