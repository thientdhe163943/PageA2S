'use client';

import Link from 'next/link';
import { type FormEvent, useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { PageHeader } from '@/components/shared/page-header';
import { Pagination } from '@/components/shared/pagination';
import { Button, buttonClass } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TextField } from '@/components/ui/field';
import { ErrorMessage, LoadingMessage } from '@/components/ui/status-message';
import { useUsers } from '@/hooks/use-users';
import { LABEL_BY_ROLE } from '@/lib/auth/routes';
import { useI18n } from '@/lib/i18n/lang-provider';
import { formatDateTime } from '@/lib/utils/format';

export default function UsersPage() {
  const { lang, t } = useI18n();
  const [query, setQuery] = useState({ page: 1, search: '' });
  const users = useUsers({ page: query.page, search: query.search || undefined });

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const search = String(new FormData(event.currentTarget).get('search')).trim();
    setQuery({ page: 1, search });
  }

  return (
    <>
      <PageHeader
        title={t('Người dùng')}
        action={
          <Link href="/admin/users/new" className={buttonClass()}>
            {t('Thêm người dùng')}
          </Link>
        }
      />
      <Card>
        <form role="search" onSubmit={handleSearch} className="mb-4 flex max-w-md items-end gap-2">
          <div className="flex-1">
            <TextField label={t('Tìm theo họ tên hoặc email')} name="search" type="search" />
          </div>
          <Button type="submit" variant="secondary">
            {t('Tìm')}
          </Button>
        </form>

        {users.isPending ? (
          <LoadingMessage />
        ) : users.isError ? (
          <ErrorMessage message={users.error.message} onRetry={() => void users.refetch()} />
        ) : users.data.data.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">{t('Không có người dùng nào phù hợp.')}</p>
        ) : (
          <>
            <DataTable
              headers={[t('Họ tên'), t('Email'), t('Vai trò'), t('Trạng thái'), t('Đăng nhập gần nhất')]}
            >
              {users.data.data.map((u) => (
                <tr key={u.id} className="border-b border-border last:border-0">
                  <td className="py-3 pr-4">
                    <Link
                      href={`/admin/users/${u.id}`}
                      className="font-medium text-primary underline-offset-2 hover:underline"
                    >
                      {u.fullName}
                    </Link>
                  </td>
                  <td className="py-3 pr-4">{u.email}</td>
                  <td className="py-3 pr-4">{t(LABEL_BY_ROLE[u.role])}</td>
                  <td className="py-3 pr-4">{u.isActive ? t('Hoạt động') : t('Vô hiệu hóa')}</td>
                  <td className="py-3 pr-4">{formatDateTime(u.lastLoginAt, lang)}</td>
                </tr>
              ))}
            </DataTable>
            <Pagination meta={users.data.meta} onPageChange={(page) => setQuery((q) => ({ ...q, page }))} />
          </>
        )}
      </Card>
    </>
  );
}
