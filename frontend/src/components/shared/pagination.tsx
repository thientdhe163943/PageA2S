import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import { pageNumbers } from '@/lib/utils/page-numbers';
import type { PaginationMeta } from '@/types/api';

const LIMITS = [10, 20, 50, 100];
const pageClass =
  'grid size-10 place-items-center border border-border bg-surface text-sm font-medium tabular-nums hover:border-primary disabled:cursor-not-allowed disabled:opacity-45';

/** Chuyển trang dưới bảng. Có `onLimitChange` thì hiện thêm ô chọn số dòng mỗi trang. */
export function Pagination({
  meta,
  onPageChange,
  onLimitChange,
}: {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  onLimitChange?: (limit: number) => void;
}) {
  const { t } = useI18n();
  const { page, limit, total, totalPages } = meta;
  if (totalPages <= 1 && !onLimitChange) return null;
  return (
    <nav
      aria-label={t('Phân trang')}
      className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm"
    >
      <div className="flex flex-wrap items-center gap-3 text-muted">
        {onLimitChange && (
          <label className="flex items-center gap-2">
            {t('Số dòng')}
            <select
              value={limit}
              onChange={(event) => onLimitChange(Number(event.target.value))}
              className="h-10 border border-border bg-surface px-2 text-foreground"
            >
              {LIMITS.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
        )}
        <span>
          {total === 0 ? 0 : (page - 1) * limit + 1}–{Math.min(page * limit, total)} / {total}
        </span>
      </div>
      {totalPages > 1 && (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={t('Trang trước')}
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className={pageClass}
          >
            <ChevronLeft size={18} aria-hidden />
          </button>
          {pageNumbers(page, totalPages).map((item, index) =>
            item === null ? (
              <span key={`gap-${index}`} aria-hidden className="px-1 text-muted">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                aria-label={t('Trang {page}', { page: item })}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => onPageChange(item)}
                className={cn(pageClass, item === page && 'border-primary bg-primary text-on-primary')}
              >
                {item}
              </button>
            ),
          )}
          <button
            type="button"
            aria-label={t('Trang sau')}
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className={pageClass}
          >
            <ChevronRight size={18} aria-hidden />
          </button>
        </div>
      )}
    </nav>
  );
}
