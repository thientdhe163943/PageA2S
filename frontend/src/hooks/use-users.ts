import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { usersApi } from '@/lib/api/endpoints/users';
import { useI18n } from '@/lib/i18n/lang-provider';
import type { UpdateUserRequest, UserListQuery } from '@/types/users';

export const useUsers = (query: UserListQuery) =>
  useQuery({
    queryKey: ['users', 'list', query],
    queryFn: () => usersApi.findMany(query),
    placeholderData: keepPreviousData,
  });

export const useUser = (id: string) =>
  useQuery({ queryKey: ['users', 'detail', id], queryFn: () => usersApi.findOne(id) });

/** Mutation của module users: làm mới mọi query `users` và báo thành công. Lỗi do form hiển thị. */
function useUsersMutation<TInput, TResult>(mutationFn: (input: TInput) => Promise<TResult>, message: string) {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: async () => {
      toast.success(t(message));
      await queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}

export const useCreateUser = () => useUsersMutation(usersApi.create, 'Tạo người dùng thành công.');

export const useUpdateUser = (id: string) =>
  useUsersMutation((body: UpdateUserRequest) => usersApi.update(id, body), 'Cập nhật người dùng thành công.');

export const useSetUserActive = (id: string) =>
  useUsersMutation(
    (isActive: boolean) => usersApi.setActive(id, isActive),
    'Đã cập nhật trạng thái tài khoản.',
  );

export const useResetUserPassword = (id: string) =>
  useUsersMutation((password: string) => usersApi.resetPassword(id, password), 'Đã đặt lại mật khẩu.');
