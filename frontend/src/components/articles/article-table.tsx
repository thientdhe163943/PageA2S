'use client';

import {
  Copy,
  ExternalLink,
  ImageIcon,
  type LucideIcon,
  Pencil,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { type ArticleAction, useArticleAction } from '@/hooks/use-articles';
import { DEFAULT_LANG, LANG_NAMES } from '@/lib/i18n/lang';
import { displayStatusOf } from '@/lib/articles/status';
import { useI18n } from '@/lib/i18n/lang-provider';
import { categoryLabel, coverOf } from '@/lib/site/articles';
import { articlePath } from '@/lib/site/navigation';
import { cn } from '@/lib/utils/cn';
import { formatDateTime, formatShortDate } from '@/lib/utils/format';
import type { ArticleSummary } from '@/types/articles';
import { ArticleStatusBadge } from './article-status-badge';

/** Câu hỏi trước các thao tác khó quay lại. */
const CONFIRM: Partial<Record<ArticleAction, (article: ArticleSummary) => string>> = {
  archive: ({ status }) =>
    status === 'PUBLISHED'
      ? 'Chuyển "{title}" vào thùng rác? Bài sẽ biến mất khỏi website.'
      : 'Chuyển "{title}" vào thùng rác?',
  remove: () => 'Xóa vĩnh viễn "{title}"? Nội dung sẽ mất hẳn, không khôi phục được.',
};

const thClass = 'h-12 px-4 font-semibold whitespace-nowrap';
// Khung hẹp dưới 760px: mỗi bài thành một thẻ, nên ô bảng chuyển thành khối.
const tdClass = 'px-4 py-3 @max-[759px]:block @max-[759px]:p-0';

/** Bảng bài viết kèm thao tác từng dòng, dùng ở danh sách và trang tổng quan. Co theo bề rộng của khung. */
export function ArticleTable({ articles }: { articles: ArticleSummary[] }) {
  const { lang, t } = useI18n();
  const action = useArticleAction();

  function run(article: ArticleSummary, name: ArticleAction) {
    const question = CONFIRM[name]?.(article);
    if (!question || window.confirm(t(question, { title: article.title })))
      action.mutate({ id: article.id, action: name });
  }

  return (
    <div className="@container">
      {action.error && (
        <p role="alert" className="mb-3 text-sm text-danger">
          {t(action.error.message)}
        </p>
      )}
      <div className="overflow-hidden border border-border bg-surface">
        <table className="w-full table-fixed text-left @max-[759px]:block">
          <thead className="border-b border-border bg-background text-sm text-muted @max-[759px]:hidden">
            <tr>
              <th scope="col" className={thClass}>
                {t('Bài viết')}
              </th>
              <th scope="col" className={cn(thClass, 'w-32')}>
                {t('Trạng thái')}
              </th>
              <th scope="col" className={cn(thClass, 'w-48')}>
                {t('Danh mục')}
              </th>
              <th scope="col" className={cn(thClass, 'w-40 @max-[1080px]:hidden')}>
                {t('Cập nhật lúc')}
              </th>
              <th scope="col" className={cn(thClass, 'w-32')}>
                {t('Ngày đăng')}
              </th>
              <th scope="col" className={cn(thClass, 'w-48 text-right')}>
                {t('Thao tác')}
              </th>
            </tr>
          </thead>
          <tbody className="@max-[759px]:block">
            {articles.map((article) => (
              <tr
                key={article.id}
                className="border-b border-border last:border-0 hover:bg-background/60 @max-[759px]:flex @max-[759px]:flex-wrap @max-[759px]:items-center @max-[759px]:gap-x-3 @max-[759px]:gap-y-2 @max-[759px]:p-4"
              >
                <td className={cn(tdClass, '@max-[759px]:w-full')}>
                  <TitleCell article={article} />
                </td>
                <td className={tdClass}>
                  <ArticleStatusBadge article={article} />
                </td>
                <td className={cn(tdClass, 'text-sm')}>{t(categoryLabel(article.category))}</td>
                <td className={cn(tdClass, 'text-sm text-muted tabular-nums @max-[1080px]:hidden')}>
                  {formatDateTime(article.updatedAt, lang)}
                </td>
                <td className={cn(tdClass, 'text-sm text-muted tabular-nums')}>
                  {article.publishedAt ? (
                    <time dateTime={article.publishedAt}>{formatShortDate(article.publishedAt, lang)}</time>
                  ) : (
                    <span className="@max-[759px]:hidden">{t('Chưa đăng')}</span>
                  )}
                </td>
                <td className={cn(tdClass, '@max-[759px]:ml-auto')}>
                  <div className="flex justify-end">
                    {article.status === 'ARCHIVED' ? (
                      <>
                        <button
                          type="button"
                          disabled={action.isPending}
                          onClick={() => run(article, 'restore')}
                          className="inline-flex h-10 items-center gap-2 px-3 text-sm font-medium text-primary hover:bg-primary/10"
                        >
                          <RotateCcw size={17} aria-hidden />
                          {t('Khôi phục')}
                        </button>
                        <RowButton
                          label={t('Xóa vĩnh viễn')}
                          icon={Trash2}
                          danger
                          disabled={action.isPending}
                          onClick={() => run(article, 'remove')}
                        />
                      </>
                    ) : (
                      <>
                        {displayStatusOf(article) === 'PUBLISHED' && (
                          <Link
                            href={articlePath(article.slug)}
                            target="_blank"
                            title={t('Xem trên website')}
                            aria-label={t('Xem "{title}" trên website', { title: article.title })}
                            className={rowActionClass()}
                          >
                            <ExternalLink size={18} aria-hidden />
                          </Link>
                        )}
                        <Link
                          href={`/admin/articles/${article.id}`}
                          title={t('Chỉnh sửa')}
                          aria-label={t('Chỉnh sửa "{title}"', { title: article.title })}
                          className={rowActionClass()}
                        >
                          <Pencil size={18} aria-hidden />
                        </Link>
                        <RowButton
                          label={t('Nhân bản')}
                          icon={Copy}
                          disabled={action.isPending}
                          onClick={() => run(article, 'duplicate')}
                        />
                        <RowButton
                          label={t('Chuyển vào thùng rác')}
                          icon={Trash2}
                          danger
                          disabled={action.isPending}
                          onClick={() => run(article, 'archive')}
                        />
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TitleCell({ article }: { article: ArticleSummary }) {
  const { t } = useI18n();
  const cover = coverOf(article.coverImage);
  const titleClass = 'line-clamp-2 leading-snug font-semibold';
  return (
    <div className="flex items-center gap-3.5">
      <div className="relative grid h-14 w-18 flex-none place-items-center overflow-hidden bg-background text-muted">
        {cover ? (
          <Image {...cover} alt="" fill sizes="72px" className="object-cover" />
        ) : (
          <ImageIcon size={20} aria-hidden />
        )}
      </div>
      <div className="min-w-0">
        {article.status === 'ARCHIVED' ? (
          <span className={cn(titleClass, 'text-muted')}>{article.title}</span>
        ) : (
          <Link
            href={`/admin/articles/${article.id}`}
            className={cn(titleClass, 'hover:text-primary hover:underline')}
          >
            {article.title}
          </Link>
        )}
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <ul aria-label={t('Ngôn ngữ đã có')} className="flex gap-1">
            {([DEFAULT_LANG, ...article.translatedLangs] as const).map((lang) => (
              <li
                key={lang}
                title={LANG_NAMES[lang]}
                className="border border-border px-1.5 text-xs leading-5 font-semibold text-muted uppercase"
              >
                {lang}
              </li>
            ))}
          </ul>
          {article.isFeatured && (
            <span className="inline-flex items-center gap-1 text-sm text-warning">
              <Star size={14} aria-hidden className="fill-current" />
              {t('Tin nổi bật')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

const rowActionClass = (danger?: boolean) =>
  cn(
    'grid size-10 place-items-center text-muted transition-colors hover:bg-primary/10 hover:text-primary disabled:opacity-50',
    danger && 'text-danger hover:bg-danger/10 hover:text-danger-hover',
  );

const RowButton = ({
  label,
  icon: Icon,
  danger,
  disabled,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  danger?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
    className={rowActionClass(danger)}
  >
    <Icon size={18} aria-hidden />
  </button>
);
