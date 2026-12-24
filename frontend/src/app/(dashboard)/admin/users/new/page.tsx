'use client';

import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/shared/page-header';
import { UserForm } from '@/components/shared/user-form';
import { Card } from '@/components/ui/card';
import { useCreateUser } from '@/hooks/use-users';
import { useI18n } from '@/lib/i18n/lang-provider';

export default function NewUserPage() {
  const { t } = useI18n();
  const router = useRouter();
  const create = useCreateUser();
  return (
    <>
      <PageHeader title={t('Thêm người dùng')} />
      <Card>
        <UserForm
          submitLabel={t('Tạo người dùng')}
          pending={create.isPending}
          error={create.error}
          onSubmit={(values) => create.mutate(values, { onSuccess: () => router.push('/admin/users') })}
        />
      </Card>
    </>
  );
}
