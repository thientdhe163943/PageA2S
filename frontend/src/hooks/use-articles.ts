import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { articlesApi } from '@/lib/api/endpoints/articles';
import { useI18n } from '@/lib/i18n/lang-provider';
import type { Article, ArticleListQuery, ArticleRequest } from '@/types/articles';
import type { Lang } from '@/types/lang';
import { articleQueries, type PublishedArticleFilter } from './article-queries';

/** Bài đã đăng trên website, tải thêm từng trang. */
export const usePublishedArticles = (lang: Lang, filter: PublishedArticleFilter) =>
  useInfiniteQuery(articleQueries.published(lang, filter));

/** Đếm một lượt xem cho mỗi bài trong mỗi phiên trình duyệt. Hỏng thì bỏ qua, người đọc không cần biết. */
export function useRecordArticleView(slug: string) {
  useEffect(() => {
    const key = `viewed:${slug}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      return; // trình duyệt chặn lưu trữ: không đếm, tránh đếm lặp
    }
    articlesApi.recordView(slug).catch(() => {});
  }, [slug]);
}

export const useArticleOverview = () =>
  useQuery({ queryKey: ['articles', 'overview'], queryFn: articlesApi.overview });

export const useArticles = (query: ArticleListQuery) =>
  useQuery({
    queryKey: ['articles', 'list', query],
    queryFn: () => articlesApi.findMany(query),
    placeholderData: keepPreviousData,
  });

/** Luôn hỏi lại máy chủ khi mở trang: trình soạn không được bắt đầu từ bản cũ trong bộ nhớ. */
export const useArticle = (id: string) =>
  useQuery({
    queryKey: ['articles', 'detail', id],
    queryFn: () => articlesApi.findOne(id),
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
  });

/** Mutation của module articles: làm mới mọi query `articles` và báo thành công. Lỗi do trang hiển thị. */
function useArticlesMutation<TInput, TResult>(
  mutationFn: (input: TInput) => Promise<TResult>,
  messageOf: (input: TInput) => string,
) {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: (_, input) => {
      toast.success(t(messageOf(input)));
    },
    // Cả khi lỗi: lưu được mà đăng không được thì danh sách vẫn đã đổi.
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['articles'] });
      // Hỏng thì website vẫn tự làm mới sau một phút, không cần báo lỗi.
      articlesApi.refreshPublicPages().catch(() => {});
    },
  });
}

/** Lưu bài, và đăng luôn nếu `publish`. Bài chưa có `id` thì được tạo mới. */
export const useSaveArticle = () =>
  useArticlesMutation(
    async ({
      id,
      body,
      publish,
      onSaved,
    }: {
      id?: string;
      body: ArticleRequest;
      publish: boolean;
      /** Gọi ngay khi bài đã lưu, trước bước đăng: đăng lỗi thì lần bấm sau vẫn sửa đúng bài này. */
      onSaved: (article: Article) => void;
    }) => {
      const saved = id ? await articlesApi.update(id, body) : await articlesApi.create(body);
      onSaved(saved);
      if (!publish || saved.status === 'PUBLISHED') return saved;
      return articlesApi.setPublished(saved.id, true);
    },
    ({ publish }) => (publish ? 'Đã đăng bài viết.' : 'Đã lưu bài viết.'),
  );

/** Dịch bản đang soạn. Không lưu gì, admin đọc lại rồi mới lưu bài. */
export function useTranslateArticle() {
  const { t } = useI18n();
  return useMutation({
    mutationFn: articlesApi.translate,
    onSuccess: () => {
      toast.success(t('Đã dịch xong, hãy đọc lại trước khi đăng.'));
    },
  });
}

export type ArticleAction = 'unpublish' | 'duplicate' | 'archive' | 'restore' | 'remove';

const ACTIONS: Record<ArticleAction, { run: (id: string) => Promise<Article | null>; message: string }> = {
  unpublish: { run: (id) => articlesApi.setPublished(id, false), message: 'Đã gỡ bài khỏi website.' },
  duplicate: { run: articlesApi.duplicate, message: 'Đã nhân bản thành bản nháp mới.' },
  archive: { run: articlesApi.archive, message: 'Đã chuyển vào thùng rác.' },
  restore: { run: articlesApi.restore, message: 'Đã khôi phục thành bản nháp.' },
  remove: { run: articlesApi.remove, message: 'Đã xóa vĩnh viễn.' },
};

/** Các thao tác một chạm trên một bài, dùng ở danh sách và trong trình soạn. */
export const useArticleAction = () =>
  useArticlesMutation(
    ({ id, action }: { id: string; action: ArticleAction }) => ACTIONS[action].run(id),
    ({ action }) => ACTIONS[action].message,
  );
