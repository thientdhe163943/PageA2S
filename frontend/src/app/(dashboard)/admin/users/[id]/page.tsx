'use client';

import { useParams } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { UserForm } from '@/components/shared/user-form';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TextField } from '@/components/ui/field';
import { ErrorMessage, LoadingMessage } from '@/components/ui/status-message';
import { useResetUserPassword, useSetUserActive, useUpdateUser, useUser } from '@/hooks/use-users';
import { useI18n } from '@/lib/i18n/lang-provider';
import { PASSWORD_HINT, passwordError } from '@/lib/utils/validate';
import { useAuthStore } from '@/stores/auth.store';
import type { User } from '@/types/users';

export default function UserDetailPage() {
  const { t } = useI18n();
  const { id } = useParams<{ id: string }>();
  const user = useUser(id);
  const selfId = useAuthStore((s) => s.user?.id);
  const update = useUpdateUser(id);

  if (user.isPending) return <LoadingMessage />;
  if (user.isError) {
    return <ErrorMessage message={user.error.message} onRetry={() => void user.refetch()} />;
  }
  const isSelf = user.data.id === selfId;
  return (
    <>
      <PageHeader title={user.data.fullName} />
      <div className="grid gap-6">
        <Card>
          <UserForm
            user={user.data}
            lockRole={isSelf}
            submitLabel={t('Lưu thay đổi')}
            pending={update.isPending}
            error={update.error}
            onSubmit={({ fullName, role }) => update.mutate({ fullName, role })}
          />
        </Card>
        {!isSelf && <AccountActions user={user.data} />}
      </div>
    </>
  );
}

function AccountActions({ user }: { user: User }) {
  const { t } = useI18n();
  const setActive = useSetUserActive(user.id);
  const resetPassword = useResetUserPassword(user.id);
  const [issue, setIssue] = useState<string>();

  function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = String(new FormData(form).get('password'));
    const found = passwordError(password);
    setIssue(found);
    if (!found) resetPassword.mutate(password, { onSuccess: () => form.reset() });
  }

  function toggleActive() {
    const question = t('Vô hiệu hóa {name}? Người này sẽ bị đăng xuất khỏi mọi thiết bị.', {
      name: user.fullName,
    });
    if (!user.isActive || window.confirm(question)) setActive.mutate(!user.isActive);
  }

  return (
    <>
      <Card>
        <h2 className="mb-4 text-lg font-semibold">{t('Đặt lại mật khẩu')}</h2>
        <form method="post" onSubmit={handleReset} className="grid max-w-md gap-4">
          <TextField
            label={t('Mật khẩu tạm mới')}
            name="password"
            type="password"
            autoComplete="new-password"
            required
            hint={t(PASSWORD_HINT)}
            error={issue ?? resetPassword.error?.message}
          />
          <Button
            type="submit"
            variant="secondary"
            loading={resetPassword.isPending}
            className="justify-self-start"
          >
            {t('Đặt lại mật khẩu')}
          </Button>
        </form>
      </Card>
      <Card className="grid gap-4">
        <h2 className="text-lg font-semibold">
          {t('Trạng thái: {status}', { status: user.isActive ? t('Hoạt động') : t('Vô hiệu hóa') })}
        </h2>
        {setActive.error && (
          <p role="alert" className="text-sm text-danger">
            {t(setActive.error.message)}
          </p>
        )}
        <Button
          variant={user.isActive ? 'danger' : 'secondary'}
          loading={setActive.isPending}
          onClick={toggleActive}
          className="justify-self-start"
        >
          {user.isActive ? t('Vô hiệu hóa tài khoản') : t('Kích hoạt tài khoản')}
        </Button>
      </Card>
    </>
  );
}
