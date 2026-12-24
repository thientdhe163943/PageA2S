import type { ArticleStatus, ArticleSummary } from '@/types/articles';

export type ArticleDisplayStatus = ArticleStatus | 'SCHEDULED';

export const ARTICLE_STATUS_LABEL: Record<ArticleDisplayStatus, string> = {
  DRAFT: 'Bản nháp',
  SCHEDULED: 'Hẹn giờ',
  PUBLISHED: 'Đã đăng',
  ARCHIVED: 'Thùng rác',
};

/** Bài đã đăng nhưng ngày đăng còn ở tương lai thì khách chưa thấy, nên hiện là "Hẹn giờ". */
export function displayStatusOf(
  { status, publishedAt }: Pick<ArticleSummary, 'status' | 'publishedAt'>,
  now = Date.now(),
): ArticleDisplayStatus {
  return status === 'PUBLISHED' && publishedAt && Date.parse(publishedAt) > now ? 'SCHEDULED' : status;
}
