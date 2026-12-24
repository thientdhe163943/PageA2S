import { GoldLink } from '@/components/site/links';
import { PageTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';

export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <div className="site-wrap flex flex-col items-start gap-6 py-[clamp(64px,10vw,144px)]">
      <PageTitle className="text-ink">{t('Không tìm thấy trang')}</PageTitle>
      <p className="max-w-[560px] text-xl text-soft">
        {t('Đường dẫn này không còn dùng hoặc đã bị gõ nhầm.')}
      </p>
      <GoldLink href={PATHS.home}>{t('Về trang chủ')}</GoldLink>
    </div>
  );
}
