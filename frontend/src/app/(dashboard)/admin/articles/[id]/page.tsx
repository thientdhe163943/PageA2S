'use client';

import { useParams } from 'next/navigation';
import { ArticleEditor } from '@/components/articles/article-editor';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorMessage, LoadingMessage } from '@/components/ui/status-message';
import { useArticle, useArticleAction } from '@/hooks/use-articles';
import { useI18n } from '@/lib/i18n/lang-provider';
import type { Article } from '@/types/articles';

export default function ArticleDetailPage() {
  const { t } = useI18n();
  const { id } = useParams<{ id: string }>();
  const article = useArticle(id);

  if (article.isError) {
    return <ErrorMessage message={article.error.message} onRetry={() => void article.refetch()} />;
  }
  // Chờ bản mới nhất từ máy chủ: trình soạn chỉ đọc dữ liệu một lần lúc mở.
  if (!article.isFetchedAfterMount || !article.data) return <LoadingMessage />;
  if (article.data.status === 'ARCHIVED') return <ArchivedNotice article={article.data} />;
  return (
    <>
      <h1 className="sr-only">{t('Sửa bài viết')}</h1>
      <ArticleEditor key={id} article={article.data} />
    </>
  );
}

function ArchivedNotice({ article }: { article: Article }) {
  const { t } = useI18n();
  const action = useArticleAction();
  return (
    <>
      <PageHeader title={article.title} />
      <Card className="grid gap-4">
        <p>{t('Bài viết đang ở trong thùng rác. Khôi phục thành bản nháp để sửa tiếp.')}</p>
        {action.error && (
          <p role="alert" className="text-sm text-danger">
            {t(action.error.message)}
          </p>
        )}
        <Button
          loading={action.isPending}
          onClick={() => action.mutate({ id: article.id, action: 'restore' })}
          className="justify-self-start"
        >
          {t('Khôi phục bài viết')}
        </Button>
      </Card>
    </>
  );
}
