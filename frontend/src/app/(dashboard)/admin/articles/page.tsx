'use client';

import { Plus, RotateCcw, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { ArticleTable } from '@/components/articles/article-table';
import { PageHeader } from '@/components/shared/page-header';
import { Pagination } from '@/components/shared/pagination';
import { Button, buttonClass } from '@/components/ui/button';
import { ErrorMessage, LoadingMessage } from '@/components/ui/status-message';
import { useArticles } from '@/hooks/use-articles';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { LANG_NAMES, TRANSLATION_LANGS } from '@/lib/i18n/lang';
import { useI18n } from '@/lib/i18n/lang-provider';
import { ARTICLE_CATEGORIES } from '@/lib/site/articles';
import type { ArticleListQuery } from '@/types/articles';

const SORTS: Record<string, Pick<ArticleListQuery, 'sortBy' | 'sortOrder'> & { label: string }> = {
  updated: { label: 'Cập nhật mới nhất', sortBy: 'updatedAt', sortOrder: 'desc' },
  newest: { label: 'Ngày đăng mới nhất', sortBy: 'publishedAt', sortOrder: 'desc' },
  oldest: { label: 'Ngày đăng cũ nhất', sortBy: 'publishedAt', sortOrder: 'asc' },
  title: { label: 'Tiêu đề A–Z', sortBy: 'title', sortOrder: 'asc' },
};

const NO_FILTERS = {
  search: '',
  status: '',
  category: '',
  translatedTo: '',
  sort: 'updated',
  includeArchived: false,
};
const controlClass = 'min-h-11 border border-border bg-surface px-3';

export default function ArticlesPage() {
  const { t } = useI18n();
  const [filters, setFilters] = useState(NO_FILTERS);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const search = useDebouncedValue(filters.search.trim());
  const { sortBy, sortOrder } = SORTS[filters.sort];
  const articles = useArticles({
    page,
    limit,
    sortBy,
    sortOrder,
    search: search || undefined,
    status: (filters.status as ArticleListQuery['status']) || undefined,
    category: (filters.category as ArticleListQuery['category']) || undefined,
    translatedTo: (filters.translatedTo as ArticleListQuery['translatedTo']) || undefined,
    includeArchived: filters.includeArchived || undefined,
  });
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(NO_FILTERS);

  function filter(patch: Partial<typeof NO_FILTERS>) {
    setFilters({ ...filters, ...patch });
    setPage(1);
  }

  // Xóa hết bài ở trang cuối thì lùi về trang còn bài.
  const lastPage = articles.data?.meta.totalPages ?? 1;
  if (!articles.isPlaceholderData && page > Math.max(1, lastPage)) setPage(Math.max(1, lastPage));

  return (
    <div data-wide>
      <PageHeader
        title={t('Bài viết tin tức')}
        action={
          <Link href="/admin/articles/new" className={buttonClass('primary', 'min-h-11 gap-2')}>
            <Plus size={18} aria-hidden />
            {t('Thêm bài viết')}
          </Link>
        }
      />

      <search className="mb-4 flex flex-wrap items-center gap-3">
        <label className="relative min-w-64 flex-1 xl:max-w-md">
          <span className="sr-only">{t('Tìm bài viết')}</span>
          <Search size={18} aria-hidden className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={filters.search}
            maxLength={200}
            placeholder={t('Tìm theo tiêu đề, tóm tắt, thẻ')}
            onChange={(event) => filter({ search: event.target.value })}
            className={`${controlClass} w-full pl-10`}
          />
        </label>
        <select
          aria-label={t('Trạng thái')}
          value={filters.status}
          onChange={(event) => filter({ status: event.target.value })}
          className={controlClass}
        >
          <option value="">{t('Tất cả trạng thái')}</option>
          <option value="PUBLISHED">{t('Đã đăng')}</option>
          <option value="DRAFT">{t('Bản nháp')}</option>
          <option value="ARCHIVED">{t('Trong thùng rác')}</option>
        </select>
        <select
          aria-label={t('Danh mục')}
          value={filters.category}
          onChange={(event) => filter({ category: event.target.value })}
          className={controlClass}
        >
          <option value="">{t('Tất cả danh mục')}</option>
          {ARTICLE_CATEGORIES.map(({ code, label }) => (
            <option key={code} value={code}>
              {t(label)}
            </option>
          ))}
        </select>
        <select
          aria-label={t('Ngôn ngữ')}
          value={filters.translatedTo}
          onChange={(event) => filter({ translatedTo: event.target.value })}
          className={controlClass}
        >
          <option value="">{t('Tất cả ngôn ngữ')}</option>
          {TRANSLATION_LANGS.map((lang) => (
            <option key={lang} value={lang}>
              {t('Đã có bản {language}', { language: LANG_NAMES[lang] })}
            </option>
          ))}
        </select>
        <select
          aria-label={t('Sắp xếp')}
          value={filters.sort}
          onChange={(event) => filter({ sort: event.target.value })}
          className={controlClass}
        >
          {Object.entries(SORTS).map(([value, { label }]) => (
            <option key={value} value={value}>
              {t(label)}
            </option>
          ))}
        </select>
        <label className="flex min-h-11 items-center gap-2.5">
          <input
            type="checkbox"
            checked={filters.includeArchived}
            disabled={!!filters.status}
            onChange={(event) => filter({ includeArchived: event.target.checked })}
            className="size-5 accent-primary"
          />
          {t('Hiện cả bài trong thùng rác')}
        </label>
        {isFiltered && (
          <Button variant="secondary" className="min-h-11 gap-2" onClick={() => filter(NO_FILTERS)}>
            <RotateCcw size={17} aria-hidden />
            {t('Đặt lại bộ lọc')}
          </Button>
        )}
      </search>

      {articles.isPending ? (
        <LoadingMessage />
      ) : articles.isError ? (
        <ErrorMessage message={articles.error.message} onRetry={() => void articles.refetch()} />
      ) : articles.data.data.length === 0 ? (
        <p className="border border-border bg-surface py-16 text-center text-muted">
          {isFiltered
            ? t('Không có bài viết nào khớp bộ lọc.')
            : t('Chưa có bài viết. Bấm "Thêm bài viết" để viết bài đầu tiên.')}
        </p>
      ) : (
        <>
          <ArticleTable articles={articles.data.data} />
          <Pagination
            meta={articles.data.meta}
            onPageChange={setPage}
            onLimitChange={(next) => {
              setLimit(next);
              setPage(1);
            }}
          />
        </>
      )}
    </div>
  );
}
