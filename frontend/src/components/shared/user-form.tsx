'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { SelectField, TextField } from '@/components/ui/field';
import { LABEL_BY_ROLE } from '@/lib/auth/routes';
import { useI18n } from '@/lib/i18n/lang-provider';
import { PASSWORD_HINT, passwordError } from '@/lib/utils/validate';
import { ApiError } from '@/types/api';
import type { UserRole } from '@/types/auth';
import type { CreateUserRequest, User } from '@/types/users';

/** Form dùng cho cả tạo và sửa. Khi sửa thì email và mật khẩu không đổi ở đây. */
export function UserForm({
  user,
  lockRole,
  submitLabel,
  pending,
  error,
  onSubmit,
}: {
  user?: User;
  lockRole?: boolean;
  submitLabel: string;
  pending: boolean;
  error: Error | null;
  onSubmit: (values: CreateUserRequest) => void;
}) {
  const { t } = useI18n();
  const [passwordIssue, setPasswordIssue] = useState<string>();
  const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (name: string) => String(form.get(name) ?? '');
    const issue = user ? undefined : passwordError(text('password'));
    setPasswordIssue(issue);
    if (issue) return;
    onSubmit({
      email: text('email'),
      fullName: text('fullName'),
      role: (text('role') || user?.role) as UserRole,
      password: text('password'),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid max-w-md gap-4">
      <TextField
        label={t('Email')}
        name="email"
        type="email"
        required
        defaultValue={user?.email}
        disabled={!!user}
        error={fieldErrors.email}
      />
      <TextField
        label={t('Họ tên')}
        name="fullName"
        required
        maxLength={150}
        defaultValue={user?.fullName}
        error={fieldErrors.fullName}
      />
      <SelectField
        label={t('Vai trò')}
        name="role"
        defaultValue={user?.role ?? 'USER'}
        disabled={lockRole}
        hint={lockRole ? t('Bạn không thể tự đổi vai trò của mình.') : undefined}
        error={fieldErrors.role}
      >
        {Object.entries(LABEL_BY_ROLE).map(([value, label]) => (
          <option key={value} value={value}>
            {t(label)}
          </option>
        ))}
      </SelectField>
      {!user && (
        <TextField
          label={t('Mật khẩu tạm')}
          name="password"
          type="password"
          autoComplete="new-password"
          required
          hint={`${t(PASSWORD_HINT)} ${t('Người dùng phải đổi khi đăng nhập lần đầu.')}`}
          error={passwordIssue ?? fieldErrors.password}
        />
      )}
      {error && Object.keys(fieldErrors).length === 0 && (
        <p role="alert" className="text-sm text-danger">
          {t(error.message)}
        </p>
      )}
      <Button type="submit" loading={pending} className="justify-self-start">
        {submitLabel}
      </Button>
    </form>
  );
}
