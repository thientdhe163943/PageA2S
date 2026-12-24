'use client';

import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TextField } from '@/components/ui/field';
import { useChangePassword } from '@/hooks/use-auth';
import { homeOf } from '@/lib/auth/routes';
import { useI18n } from '@/lib/i18n/lang-provider';
import { PASSWORD_HINT, passwordError } from '@/lib/utils/validate';
import { useAuthStore } from '@/stores/auth.store';

export default function ChangePasswordPage() {
  const { t } = useI18n();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const changePassword = useChangePassword();
  const [errors, setErrors] = useState<{ next?: string; confirm?: string }>({});
  if (!user) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const newPassword = String(form.get('newPassword'));
    const found = {
      next: passwordError(newPassword),
      confirm: newPassword === form.get('confirm') ? undefined : 'Mật khẩu nhập lại không khớp.',
    };
    setErrors(found);
    if (found.next || found.confirm) return;
    changePassword.mutate(
      { currentPassword: String(form.get('currentPassword')), newPassword },
      { onSuccess: () => router.replace(homeOf(user!.role)) },
    );
  }

  return (
    <>
      <PageHeader title={t('Đổi mật khẩu')} />
      <Card className="max-w-lg">
        {user.mustChangePassword && (
          <p className="mb-4 text-sm">{t('Bạn đang dùng mật khẩu tạm. Hãy đặt mật khẩu mới để tiếp tục.')}</p>
        )}
        <form method="post" onSubmit={handleSubmit} className="grid gap-4">
          <TextField
            label={t('Mật khẩu hiện tại')}
            name="currentPassword"
            type="password"
            autoComplete="current-password"
            required
          />
          <TextField
            label={t('Mật khẩu mới')}
            name="newPassword"
            type="password"
            autoComplete="new-password"
            required
            hint={t(PASSWORD_HINT)}
            error={errors.next}
          />
          <TextField
            label={t('Nhập lại mật khẩu mới')}
            name="confirm"
            type="password"
            autoComplete="new-password"
            required
            error={errors.confirm}
          />
          {changePassword.error && (
            <p role="alert" className="text-sm text-danger">
              {t(changePassword.error.message)}
            </p>
          )}
          <Button type="submit" loading={changePassword.isPending} className="justify-self-start">
            {t('Đổi mật khẩu')}
          </Button>
        </form>
      </Card>
    </>
  );
}
