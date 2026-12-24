'use client';

import { useRecordArticleView } from '@/hooks/use-articles';

/** Báo cho máy chủ là bài vừa được mở. Không hiện gì. */
export function ViewCounter({ slug }: { slug: string }) {
  useRecordArticleView(slug);
  return null;
}
