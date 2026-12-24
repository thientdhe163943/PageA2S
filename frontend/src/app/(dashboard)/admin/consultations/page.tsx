'use client';

import Link from 'next/link';
import { type FormEvent, useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { PageHeader } from '@/components/shared/page-header';
import { Pagination } from '@/components/shared/pagination';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SelectField, TextField } from '@/components/ui/field';
import { ErrorMessage, LoadingMessage } from '@/components/ui/status-message';
import { useConsultations } from '@/hooks/use-consultations';
import { CONSULTATION_STATUS_LABEL } from '@/lib/consultations/status';
import { useI18n } from '@/lib/i18n/lang-provider';
import { serviceNameOf } from '@/lib/site/service-list';
import { formatDateTime } from '@/lib/utils/format';
import type { ConsultationListQuery, ConsultationStatus } from '@/types/consultations';

export default function ConsultationsPage() {
  const { lang, t } = useI18n();
  const [query, setQuery] = useState<ConsultationListQuery>({ page: 1 });
  const consultations = useConsultations(query);

  function handleFilter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setQuery({
      page: 1,
      search: String(form.get('search')).trim() || undefined,
      status: (String(form.get('status')) as ConsultationStatus) || undefined,
    });
  }

  return (
    <>
      <PageHeader title={t('Yêu cầu tư vấn')} />
      <Card>
        <form role="search" onSubmit={handleFilter} className="mb-4 flex flex-wrap items-end gap-2">
          <div className="min-w-60 flex-1">
            <TextField label={t('Tìm theo họ tên, số điện thoại hoặc email')} name="search" type="search" />
          </div>
          <SelectField label={t('Trạng thái')} name="status" defaultValue="">
            <option value="">{t('Tất cả')}</option>
            {Object.entries(CONSULTATION_STATUS_LABEL).map(([value, label]) => (
              <option key={value} value={value}>
                {t(label)}
              </option>
            ))}
          </SelectField>
          <Button type="submit" variant="secondary">
            {t('Lọc')}
          </Button>
        </form>

        {consultations.isPending ? (
          <LoadingMessage />
        ) : consultations.isError ? (
          <ErrorMessage message={consultations.error.message} onRetry={() => void consultations.refetch()} />
        ) : consultations.data.data.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">
            {query.search || query.status
              ? t('Không có yêu cầu nào phù hợp.')
              : t('Chưa có yêu cầu nào. Khách gửi form trên website sẽ hiện ở đây.')}
          </p>
        ) : (
          <>
            <DataTable headers={[t('Họ tên'), t('Điện thoại'), t('Dịch vụ'), t('Trạng thái'), t('Gửi lúc')]}>
              {consultations.data.data.map((c) => (
                <tr key={c.id} className="border-b border-border last:border-0">
                  <td className="py-3 pr-4">
                    <Link
                      href={`/admin/consultations/${c.id}`}
                      className="font-medium text-primary underline-offset-2 hover:underline"
                    >
                      {c.fullName}
                    </Link>
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap">{c.phone}</td>
                  <td className="py-3 pr-4">{t(serviceNameOf(c.service))}</td>
                  <td className={c.status === 'NEW' ? 'py-3 pr-4 font-semibold' : 'py-3 pr-4'}>
                    {t(CONSULTATION_STATUS_LABEL[c.status])}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap">{formatDateTime(c.createdAt, lang)}</td>
                </tr>
              ))}
            </DataTable>
            <Pagination
              meta={consultations.data.meta}
              onPageChange={(page) => setQuery((q) => ({ ...q, page }))}
            />
          </>
        )}
      </Card>
    </>
  );
}
