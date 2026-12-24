'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/field';
import { useLogin } from '@/hooks/use-auth';
import { CHANGE_PASSWORD_PATH, destinationAfterLogin } from '@/lib/auth/routes';
import { useI18n } from '@/lib/i18n/lang-provider';

export function LoginForm() {
  const { t } = useI18n();
  const router = useRouter();
  const next = useSearchParams().get('next');
  const login = useLogin();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    login.mutate(
      { email: String(form.get('email')), password: String(form.get('password')) },
      {
        onSuccess: (user) =>
          router.replace(
            user.mustChangePassword ? CHANGE_PASSWORD_PATH : destinationAfterLogin(user.role, next),
          ),
      },
    );
  }

  // method="post" để mật khẩu không lọt vào URL nếu form được gửi trước khi JavaScript tải xong.
  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-4">
      <TextField label={t('Email')} name="email" type="email" autoComplete="username" required />
      <TextField
        label={t('Mật khẩu')}
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      {login.error && (
        <p role="alert" className="text-sm text-danger">
          {t(login.error.message)}
        </p>
      )}
      <Button type="submit" loading={login.isPending || login.isSuccess}>
        {t('Đăng nhập')}
      </Button>
      <p className="text-sm text-muted">{t('Quên mật khẩu? Liên hệ quản trị viên để được đặt lại.')}</p>
    </form>
  );
}
