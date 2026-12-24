import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { consultationsApi } from '@/lib/api/endpoints/consultations';
import { useI18n } from '@/lib/i18n/lang-provider';
import type { ConsultationListQuery, UpdateConsultationRequest } from '@/types/consultations';

/** Khách gửi form trên website. Kết quả hiện ngay trong form nên không dùng toast. */
export const useSubmitConsultation = () => useMutation({ mutationFn: consultationsApi.submit });

export const useConsultations = (query: ConsultationListQuery) =>
  useQuery({
    queryKey: ['consultations', 'list', query],
    queryFn: () => consultationsApi.findMany(query),
    placeholderData: keepPreviousData,
  });

export const useConsultation = (id: string) =>
  useQuery({
    queryKey: ['consultations', 'detail', id],
    queryFn: () => consultationsApi.findOne(id),
  });

export function useUpdateConsultation(id: string) {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: UpdateConsultationRequest) => consultationsApi.update(id, body),
    onSuccess: async () => {
      toast.success(t('Đã cập nhật yêu cầu tư vấn.'));
      await queryClient.invalidateQueries({ queryKey: ['consultations'] });
    },
  });
}

export function useDeleteConsultation(id: string) {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => consultationsApi.remove(id),
    onSuccess: async () => {
      toast.success(t('Đã xóa yêu cầu tư vấn.'));
      // Bỏ hẳn bản chi tiết vừa xóa, để trang đang rời đi không tải lại và gặp lỗi 404.
      queryClient.removeQueries({ queryKey: ['consultations', 'detail', id] });
      await queryClient.invalidateQueries({ queryKey: ['consultations', 'list'] });
    },
  });
}
