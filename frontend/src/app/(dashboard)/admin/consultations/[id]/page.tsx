'use client';

import { useParams, useRouter } from 'next/navigation';
import type { FormEvent } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TextAreaField } from '@/components/ui/field';
import { ErrorMessage, LoadingMessage } from '@/components/ui/status-message';
import { useConsultation, useDeleteConsultation, useUpdateConsultation } from '@/hooks/use-consultations';
import { CONSULTATION_STATUS_LABEL, NEXT_STATUSES } from '@/lib/consultations/status';
import { useI18n } from '@/lib/i18n/lang-provider';
import { serviceNameOf } from '@/lib/site/service-list';
import { formatDateTime } from '@/lib/utils/format';
import type { Consultation } from '@/types/consultations';

const linkClass = 'text-primary underline underline-offset-2';

export default function ConsultationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const consultation = useConsultation(id);

  if (consultation.isPending) return <LoadingMessage />;
  if (consultation.isError) {
    return <ErrorMessage message={consultation.error.message} onRetry={() => void consultation.refetch()} />;
  }
  return (
    <>
      <PageHeader title={consultation.data.fullName} />
      <div className="grid gap-6">
        <CustomerRequest consultation={consultation.data} />
        <StatusCard consultation={consultation.data} />
        <NoteCard consultation={consultation.data} />
        <DeleteCard consultation={consultation.data} />
      </div>
    </>
  );
}

function CustomerRequest({ consultation: c }: { consultation: Consultation }) {
  const { lang, t } = useI18n();
  const rows: [string, React.ReactNode][] = [
    [
      t('Điện thoại'),
      <a key="phone" href={`tel:${c.phone}`} className={linkClass}>
        {c.phone}
      </a>,
    ],
    [
      t('Email'),
      c.email ? (
        <a key="email" href={`mailto:${c.email}`} className={linkClass}>
          {c.email}
        </a>
      ) : (
        t('Không để lại')
      ),
    ],
    [t('Dịch vụ quan tâm'), t(serviceNameOf(c.service))],
    [t('Gửi lúc'), formatDateTime(c.createdAt, lang)],
    [t('Nội dung'), c.message ?? t('Không có')],
  ];
  return (
    <Card>
      <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[10rem_1fr]">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd className="break-words whitespace-pre-line">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

function StatusCard({ consultation }: { consultation: Consultation }) {
  const { t } = useI18n();
  const update = useUpdateConsultation(consultation.id);
  return (
    <Card className="grid gap-4">
      <h2 className="text-lg font-semibold">
        {t('Trạng thái: {status}', { status: t(CONSULTATION_STATUS_LABEL[consultation.status]) })}
      </h2>
      {update.error && (
        <p role="alert" className="text-sm text-danger">
          {t(update.error.message)}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {NEXT_STATUSES[consultation.status].map(({ status, action }, i) => (
          <Button
            key={status}
            variant={i === 0 ? 'primary' : 'secondary'}
            loading={update.isPending}
            onClick={() => update.mutate({ status })}
          >
            {t(action)}
          </Button>
        ))}
      </div>
    </Card>
  );
}

function NoteCard({ consultation }: { consultation: Consultation }) {
  const { t } = useI18n();
  const update = useUpdateConsultation(consultation.id);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    update.mutate({ staffNote: String(new FormData(event.currentTarget).get('staffNote')) });
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <TextAreaField
          label={t('Ghi chú nội bộ')}
          name="staffNote"
          rows={5}
          maxLength={2000}
          defaultValue={consultation.staffNote ?? ''}
          hint={t('Khách không nhìn thấy ghi chú này.')}
          error={update.error?.message}
        />
        <Button type="submit" variant="secondary" loading={update.isPending} className="justify-self-start">
          {t('Lưu ghi chú')}
        </Button>
      </form>
    </Card>
  );
}

function DeleteCard({ consultation }: { consultation: Consultation }) {
  const { t } = useI18n();
  const router = useRouter();
  const remove = useDeleteConsultation(consultation.id);

  function handleDelete() {
    const question = t('Xóa yêu cầu của {name}? Thông tin sẽ mất hẳn, không khôi phục được.', {
      name: consultation.fullName,
    });
    if (window.confirm(question)) {
      remove.mutate(undefined, { onSuccess: () => router.replace('/admin/consultations') });
    }
  }

  return (
    <Card className="grid gap-4">
      <div>
        <h2 className="text-lg font-semibold">{t('Xóa yêu cầu')}</h2>
        <p className="text-sm text-muted">
          {t('Dùng khi khách yêu cầu xóa thông tin hoặc yêu cầu là thư rác.')}
        </p>
      </div>
      {remove.error && (
        <p role="alert" className="text-sm text-danger">
          {t(remove.error.message)}
        </p>
      )}
      <Button
        variant="danger"
        loading={remove.isPending}
        onClick={handleDelete}
        className="justify-self-start"
      >
        {t('Xóa yêu cầu')}
      </Button>
    </Card>
  );
}
