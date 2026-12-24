import { ArticleEditor } from '@/components/articles/article-editor';
import { getAdminI18n } from '@/lib/i18n/admin-server';

export default async function NewArticlePage() {
  const { t } = await getAdminI18n();
  return (
    <>
      <h1 className="sr-only">{t('Viết bài mới')}</h1>
      <ArticleEditor />
    </>
  );
}
