'use client';

import { ArrowLeft, ExternalLink, Eye, PencilLine } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode, useEffect, useState } from 'react';
import { Button, buttonClass } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SelectField, TextAreaField, TextField } from '@/components/ui/field';
import { useArticleAction, useSaveArticle, useTranslateArticle } from '@/hooks/use-articles';
import {
  type ArticleDraft,
  type Autosave,
  clearAutosave,
  localizeRequest,
  readAutosave,
  toDraft,
  toRequest,
  type TranslationDraft,
  writeAutosave,
} from '@/lib/articles/draft';
import { displayStatusOf } from '@/lib/articles/status';
import { DEFAULT_LANG, LANGS, localePath, TRANSLATION_LANGS } from '@/lib/i18n/lang';
import { useI18n } from '@/lib/i18n/lang-provider';
import { ARTICLE_CATEGORIES } from '@/lib/site/articles';
import { articlePath } from '@/lib/site/navigation';
import { formatDateTime } from '@/lib/utils/format';
import { hasPendingImage, isDocEmpty } from '@/lib/utils/rich-content';
import { slugify } from '@/lib/utils/slug';
import { toVideoEmbed } from '@/lib/utils/video';
import { ApiError } from '@/types/api';
import type { Article, ArticleCategory } from '@/types/articles';
import type { Lang, TranslationLang } from '@/types/lang';
import { ArticlePreview } from './article-preview';
import { ArticleStatusBadge } from './article-status-badge';
import { CoverField } from './cover-field';
import { LanguageTabs } from './language-tabs';
import { RichEditor } from './rich-editor';
import { TranslationPanel } from './translation-panel';

const AUTOSAVE_DELAY = 600;

/** Theo tên ô; ô của bản dịch có tên như máy chủ trả về, ví dụ `translations.en.title`. */
type Errors = Record<string, string>;

const PENDING_IMAGE = 'Còn ảnh đang tải lên. Chờ vài giây rồi lưu lại.';

const prefixOf = (lang: TranslationLang) => `translations.${lang}.`;
const langOfField = (field: string): Lang =>
  TRANSLATION_LANGS.find((lang) => field.startsWith(prefixOf(lang))) ?? DEFAULT_LANG;
const translationErrors = (errors: Errors, lang: TranslationLang) =>
  Object.fromEntries(
    Object.entries(errors)
      .filter(([field]) => langOfField(field) === lang)
      .map(([field, message]) => [field.slice(prefixOf(lang).length), message]),
  );

/** Lỗi kiểm tra được ngay trên trình duyệt. Máy chủ vẫn kiểm tra lại mọi thứ. */
function problemsOf(draft: ArticleDraft, willBePublic: boolean): Errors {
  const errors: Errors = {};
  if (!draft.title.trim()) errors.title = 'Vui lòng nhập tiêu đề.';
  if (!draft.summary.trim()) errors.summary = 'Vui lòng nhập tóm tắt.';
  if (draft.videoUrl.trim() && !toVideoEmbed(draft.videoUrl.trim())) {
    errors.videoUrl = 'Link video phải là link YouTube hoặc Vimeo.';
  }
  if (hasPendingImage(draft.content)) errors.content = PENDING_IMAGE;
  else if (willBePublic && isDocEmpty(draft.content) && !draft.videoUrl.trim()) {
    errors.content = 'Bài viết cần có nội dung thì mới đăng được.';
  }
  for (const lang of TRANSLATION_LANGS) {
    if (hasPendingImage(draft.translations[lang].content)) errors[`${prefixOf(lang)}content`] = PENDING_IMAGE;
  }
  return errors;
}

/** Trình soạn bài viết, dùng cho cả bài mới và bài đã có. */
export function ArticleEditor({ article }: { article?: Article }) {
  const { lang: uiLang, t } = useI18n();
  const [saved, setSaved] = useState(article);
  const [draft, setDraft] = useState(() => toDraft(article));
  const [errors, setErrors] = useState<Errors>({});
  const [dirty, setDirty] = useState(false);
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [previewing, setPreviewing] = useState(false);
  const [autosavedAt, setAutosavedAt] = useState<number | null>(null);
  // Trang này chỉ dựng trên trình duyệt (sau khi kiểm tra phiên) nên đọc localStorage ngay lần đầu được.
  const [recovered, setRecovered] = useState<Autosave | null>(() => readAutosave(article));
  const [editorKey, setEditorKey] = useState(0);
  const save = useSaveArticle();
  const action = useArticleAction();
  const translator = useTranslateArticle();

  const isPublic = saved?.status === 'PUBLISHED';
  const isScheduling = !!draft.publishedAt && new Date(draft.publishedAt).getTime() > new Date().getTime();
  const isBusy = save.isPending || action.isPending || translator.isPending;

  useEffect(() => {
    if (!dirty) return;
    const timer = setTimeout(() => setAutosavedAt(writeAutosave(saved?.id, draft)), AUTOSAVE_DELAY);
    return () => clearTimeout(timer);
  }, [dirty, draft, saved?.id]);

  function clearErrors(fields: string[]) {
    setErrors((current) =>
      Object.fromEntries(Object.entries(current).filter(([field]) => !fields.includes(field))),
    );
  }

  function change(patch: Partial<ArticleDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setDirty(true);
    clearErrors(Object.keys(patch));
  }

  function changeTranslation(target: TranslationLang, patch: Partial<TranslationDraft>) {
    setDraft((current) => ({
      ...current,
      translations: { ...current.translations, [target]: { ...current.translations[target], ...patch } },
    }));
    setDirty(true);
    clearErrors(Object.keys(patch).map((field) => prefixOf(target) + field));
  }

  /** Hiện lỗi và mở ngôn ngữ có lỗi, nếu ngôn ngữ đang mở không có lỗi nào. */
  function showErrors(next: Errors) {
    setErrors(next);
    const langs = Object.keys(next).map(langOfField);
    if (langs.length === 0) return;
    if (!langs.includes(lang)) setLang(langs[0]);
    setPreviewing(false);
  }

  function switchLang(next: Lang) {
    setLang(next);
    translator.reset();
  }

  function restore(autosave: Autosave) {
    change(autosave.draft);
    setEditorKey((key) => key + 1); // trình soạn thảo chỉ nhận nội dung lúc mở
    setRecovered(null);
  }

  function handleSaved(result: Article) {
    clearAutosave(saved?.id);
    // Từ đây trang này là trang sửa của bài vừa tạo: tải lại vẫn mở đúng bài.
    if (!saved) window.history.replaceState(null, '', `/admin/articles/${result.id}`);
    setSaved(result);
    setDraft((current) => ({ ...current, slug: result.slug, publishedAt: toDraft(result).publishedAt }));
    setDirty(false);
    setAutosavedAt(null);
    setRecovered(null);
  }

  function handleSave(publish: boolean) {
    const problems = problemsOf(draft, publish || isPublic);
    showErrors(problems);
    if (Object.keys(problems).length > 0) return;
    save.mutate(
      { id: saved?.id, body: toRequest(draft), publish, onSaved: handleSaved },
      {
        onSuccess: handleSaved,
        onError: (error) => showErrors(error instanceof ApiError ? error.fieldErrors : {}),
      },
    );
  }

  function handleUnpublish() {
    if (!saved || !window.confirm(t('Gỡ bài khỏi website? Người mở link cũ sẽ thấy trang không tồn tại.')))
      return;
    action.mutate(
      { id: saved.id, action: 'unpublish' },
      { onSuccess: (result) => result && setSaved(result) },
    );
  }

  const timeOf = (time: number | string) => formatDateTime(new Date(time).toISOString(), uiLang);
  const hasErrors = Object.keys(errors).length > 0;
  const publicLang = lang !== DEFAULT_LANG && saved?.translatedLangs.includes(lang) ? lang : DEFAULT_LANG;
  const serverError = save.error ?? action.error;
  const bindText = (
    name: 'title' | 'slug' | 'summary' | 'videoUrl' | 'tags' | 'publishedAt' | 'authorName' | 'authorTitle',
  ) => ({
    value: draft[name],
    error: errors[name],
    onChange: (event: { target: { value: string } }) => change({ [name]: event.target.value }),
  });

  return (
    <div data-wide className="grid gap-5">
      <div className="relative z-30 md:sticky md:top-(--header-height) -mx-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border bg-background px-4 py-3 md:-mx-8 md:px-8">
        <Link
          href="/admin/articles"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted hover:text-foreground"
        >
          <ArrowLeft size={18} aria-hidden />
          {t('Danh sách')}
        </Link>
        <ArticleStatusBadge article={saved ?? { status: 'DRAFT', publishedAt: null }} />
        <p role="status" className="text-sm text-muted">
          {dirty
            ? autosavedAt
              ? t('Chưa lưu. Đã giữ tạm trên trình duyệt lúc {time}.', { time: timeOf(autosavedAt) })
              : t('Có thay đổi chưa lưu.')
            : saved
              ? t('Đã lưu lúc {time}.', { time: timeOf(saved.updatedAt) })
              : ''}
        </p>
        <div className="ml-auto flex flex-wrap gap-2">
          <Button variant="secondary" className="gap-2" onClick={() => setPreviewing(!previewing)}>
            {previewing ? <PencilLine size={17} aria-hidden /> : <Eye size={17} aria-hidden />}
            {previewing ? t('Soạn tiếp') : t('Xem trước')}
          </Button>
          {saved && displayStatusOf(saved) === 'PUBLISHED' && (
            <Link
              href={localePath(publicLang, articlePath(saved.slug))}
              target="_blank"
              className={buttonClass('secondary', 'gap-2')}
            >
              <ExternalLink size={17} aria-hidden />
              {t('Xem trên website')}
            </Link>
          )}
          {isPublic ? (
            <>
              <Button variant="danger" disabled={isBusy} onClick={handleUnpublish}>
                {t('Gỡ bài')}
              </Button>
              <Button loading={isBusy} onClick={() => handleSave(false)}>
                {t('Cập nhật')}
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" disabled={isBusy} onClick={() => handleSave(false)}>
                {t('Lưu nháp')}
              </Button>
              <Button loading={isBusy} onClick={() => handleSave(true)}>
                {isScheduling ? t('Hẹn giờ đăng') : t('Đăng bài')}
              </Button>
            </>
          )}
        </div>
      </div>

      {recovered && (
        <Banner>
          <p className="flex-1">
            {t('Có bản tự lưu lúc {time} chưa được lưu lên máy chủ.', { time: timeOf(recovered.savedAt) })}
          </p>
          <Button onClick={() => restore(recovered)}>{t('Khôi phục')}</Button>
          <Button
            variant="secondary"
            onClick={() => {
              clearAutosave(saved?.id);
              setRecovered(null);
            }}
          >
            {t('Bỏ bản này')}
          </Button>
        </Banner>
      )}
      {(hasErrors || serverError) && (
        <p role="alert" className="border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {hasErrors
            ? t('Chưa lưu được. Xem lại các ô được đánh dấu bên dưới.')
            : serverError && t(serverError.message)}
        </p>
      )}

      <LanguageTabs
        value={lang}
        onChange={switchLang}
        draft={draft}
        langsWithErrors={LANGS.filter((code) =>
          Object.keys(errors).some((field) => langOfField(field) === code),
        )}
      />

      {previewing ? (
        <ArticlePreview article={localizeRequest(toRequest(draft), lang)} lang={lang} />
      ) : lang !== DEFAULT_LANG ? (
        <TranslationPanel
          lang={lang}
          draft={draft}
          errors={translationErrors(errors, lang)}
          editorKey={editorKey}
          translator={translator}
          onChange={(patch) => changeTranslation(lang, patch)}
          onTranslated={(patch) => {
            changeTranslation(lang, patch);
            setEditorKey((key) => key + 1);
          }}
        />
      ) : (
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
          <Card className="grid min-w-0 gap-5">
            <TextField
              label={t('Tiêu đề')}
              required
              maxLength={200}
              placeholder={t('Nhập tiêu đề bài viết')}
              className="min-h-13 text-xl font-semibold"
              {...bindText('title')}
            />
            <TextAreaField
              label={t('Tóm tắt')}
              required
              rows={3}
              maxLength={400}
              hint={t('Hiện ở danh sách bài và kết quả tìm kiếm, tối đa 400 ký tự.')}
              {...bindText('summary')}
            />
            <SelectField
              label={t('Danh mục')}
              value={draft.category}
              error={errors.category}
              onChange={(event) => change({ category: event.target.value as ArticleCategory })}
            >
              {ARTICLE_CATEGORIES.map(({ code, label }) => (
                <option key={code} value={code}>
                  {t(label)}
                </option>
              ))}
            </SelectField>
            <RichEditor
              key={editorKey}
              initialContent={draft.content}
              onChange={(content) => change({ content })}
              error={errors.content}
            />
          </Card>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-1">
            <SideCard title={t('Hình và video')}>
              <CoverField
                value={draft.coverImage}
                error={errors.coverImage}
                onChange={(coverImage) => change({ coverImage })}
              />
              <TextField
                label={t('Video đầu bài')}
                type="url"
                placeholder={t('Link YouTube hoặc Vimeo')}
                hint={t('Không bắt buộc. Video hiện phía trên nội dung.')}
                {...bindText('videoUrl')}
              />
            </SideCard>
            <SideCard title={t('Đăng bài')}>
              <TextField
                label={t('Ngày đăng')}
                type="datetime-local"
                hint={
                  isScheduling
                    ? t('Bài sẽ tự hiện trên website khi tới giờ này.')
                    : t('Để trống thì lấy lúc bấm đăng. Chọn giờ ở tương lai để hẹn đăng.')
                }
                {...bindText('publishedAt')}
              />
              <TextField label={t('Tác giả')} maxLength={150} {...bindText('authorName')} />
              <TextField label={t('Chức danh tác giả')} maxLength={150} {...bindText('authorTitle')} />
              <label className="flex min-h-10 items-center gap-3 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={draft.isFeatured}
                  onChange={(event) => change({ isFeatured: event.target.checked })}
                  className="size-5 accent-primary"
                />
                {t('Tin nổi bật, đứng đầu trang tin tức')}
              </label>
            </SideCard>
            <SideCard title={t('Tìm kiếm và chia sẻ')}>
              <TextField
                label={t('Đường dẫn')}
                maxLength={120}
                placeholder={slugify(draft.title) || 'tu-tao-tu-tieu-de'}
                disabled={saved?.isSlugLocked}
                hint={
                  saved?.isSlugLocked
                    ? t('Bài đã từng đăng nên giữ nguyên, để link đã chia sẻ không hỏng.')
                    : t('Để trống thì tạo từ tiêu đề.')
                }
                {...bindText('slug')}
              />
              <TextField
                label={t('Thẻ')}
                placeholder={t('thuế, hóa đơn, quyết toán')}
                hint={t('Tối đa 12 thẻ, cách nhau bằng dấu phẩy.')}
                {...bindText('tags')}
              />
            </SideCard>
          </div>
        </div>
      )}
    </div>
  );
}

const SideCard = ({ title, children }: { title: string; children: ReactNode }) => (
  <Card className="grid content-start gap-4">
    <h2 className="font-semibold">{title}</h2>
    {children}
  </Card>
);

const Banner = ({ children }: { children: ReactNode }) => (
  <div
    role="status"
    className="flex flex-wrap items-center gap-2 border border-warning/40 bg-warning/10 px-4 py-3 text-sm"
  >
    {children}
  </div>
);
