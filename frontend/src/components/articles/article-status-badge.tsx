import { ARTICLE_STATUS_LABEL, type ArticleDisplayStatus, displayStatusOf } from '@/lib/articles/status';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import type { ArticleSummary } from '@/types/articles';

const TONE: Record<ArticleDisplayStatus, string> = {
  DRAFT: 'border-warning/35 bg-warning/10 text-warning',
  SCHEDULED: 'border-primary/35 bg-primary/10 text-primary',
  PUBLISHED: 'border-success/35 bg-success/10 text-success',
  ARCHIVED: 'border-danger/35 bg-danger/10 text-danger',
};

export function ArticleStatusBadge({ article }: { article: Pick<ArticleSummary, 'status' | 'publishedAt'> }) {
  const { t } = useI18n();
  const status = displayStatusOf(article);
  return (
    <span
      className={cn('inline-flex border px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap', TONE[status])}
    >
      {t(ARTICLE_STATUS_LABEL[status])}
    </span>
  );
}
