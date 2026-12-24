import Link from 'next/link';
import { getAdminI18n } from '@/lib/i18n/admin-server';

export default async function NotFound() {
  const { t } = await getAdminI18n();
  return (
    <div className="grid justify-items-center gap-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">{t('Không tìm thấy trang')}</h1>
      <Link href="/admin" className="text-primary underline">
        {t('Về trang tổng quan')}
      </Link>
    </div>
  );
}
