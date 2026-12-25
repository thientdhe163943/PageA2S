import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { mediaApi } from '@/lib/api/endpoints/media';
import { useI18n } from '@/lib/i18n/lang-provider';
import { imageFileError, shrinkForUpload } from '@/lib/utils/image-file';
import type { MediaAsset } from '@/types/media';

/** Thư viện ảnh, ảnh mới nhất trước, tải thêm từng trang. */
export const useMediaLibrary = (search: string) =>
  useInfiniteQuery({
    queryKey: ['media', 'list', search],
    queryFn: ({ pageParam }) =>
      mediaApi.findMany({ page: pageParam, limit: 24, search: search || undefined }),
    initialPageParam: 1,
    getNextPageParam: ({ meta }) => (meta.page < meta.totalPages ? meta.page + 1 : undefined),
  });

/**
 * Tải lần lượt nhiều ảnh. Một ảnh lỗi không làm hỏng các ảnh còn lại: kết quả gồm ảnh đã lưu và
 * lý do của từng ảnh không lưu được.
 */
export function useUploadMedia() {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (files: File[]) => {
      const saved: MediaAsset[] = [];
      const errors: string[] = [];
      for (const file of files) {
        try {
          const problem = imageFileError(file);
          if (problem) throw new Error(problem);
          saved.push(await mediaApi.upload(await shrinkForUpload(file)));
        } catch (error) {
          errors.push(`${file.name}: ${t((error as Error).message)}`);
        }
      }
      return { saved, errors };
    },
    onSuccess: ({ saved }) => {
      if (saved.length > 0) void queryClient.invalidateQueries({ queryKey: ['media'] });
    },
  });
}

/** Đưa ảnh dán vào trình soạn (ảnh nhúng trong HTML hoặc ảnh của Google Docs) vào thư viện. */
export function useImportPastedImage() {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (src: string) => {
      if (!src.startsWith('data:')) return mediaApi.importFromUrl(src);
      const blob = await (await fetch(src)).blob();
      const file = new File([blob], t('Ảnh dán vào bài'), { type: blob.type });
      return mediaApi.upload(await shrinkForUpload(file));
    },
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['media'] }),
  });
}

export function useDeleteMedia() {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: mediaApi.remove,
    onSuccess: async () => {
      toast.success(t('Đã xóa ảnh.'));
      await queryClient.invalidateQueries({ queryKey: ['media'] });
    },
  });
}
