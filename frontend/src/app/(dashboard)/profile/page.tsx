'use client';

import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLogoutAll } from '@/hooks/use-auth';
import { LABEL_BY_ROLE } from '@/lib/auth/routes';
import { useI18n } from '@/lib/i18n/lang-provider';
import { useAuthStore } from '@/stores/auth.store';

export default function ProfilePage() {
  const { t } = useI18n();
  const user = useAuthStore((s) => s.user);
  const logoutAll = useLogoutAll();
  if (!user) return null;

  const rows = [
    [t('Họ tên'), user.fullName],
    [t('Email'), user.email],
    [t('Vai trò'), t(LABEL_BY_ROLE[user.role])],
  ];
  return (
    <>
      <PageHeader title={t('Hồ sơ của tôi')} />
      <Card className="grid max-w-lg gap-6">
        <dl className="grid gap-3 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[7rem_1fr] gap-2">
              <dt className="text-muted">{label}</dt>
              <dd className="break-words">{value}</dd>
            </div>
          ))}
        </dl>
        <Button
          variant="danger"
          className="justify-self-start"
          loading={logoutAll.isPending}
          onClick={() => logoutAll.mutate()}
        >
          {t('Đăng xuất khỏi mọi thiết bị')}
        </Button>
      </Card>
    </>
  );
}
