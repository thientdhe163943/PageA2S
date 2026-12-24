import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getAdminI18n } from '@/lib/i18n/admin-server';
import { LoginForm } from './login-form';

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getAdminI18n();
  return { title: t('Đăng nhập') };
}

export default async function LoginPage() {
  const { t } = await getAdminI18n();
  return (
    <>
      <h1 className="mb-5 text-2xl font-semibold">{t('Đăng nhập')}</h1>
      <Suspense>
        <LoginForm />
      </Suspense>
    </>
  );
}
