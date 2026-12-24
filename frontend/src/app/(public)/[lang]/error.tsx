'use client';

import { useI18n } from '@/lib/i18n/lang-provider';
import { goldButton } from '@/components/site/links';
import { PageTitle } from '@/components/site/section';

export default function PublicError({ retry }: { error: Error; retry: () => void }) {
  const { t } = useI18n();
  return (
    <div className="site-wrap flex flex-col items-start gap-6 py-[clamp(64px,10vw,144px)]">
      <PageTitle className="text-ink">{t('Trang này chưa tải được')}</PageTitle>
      <p className="max-w-[560px] text-xl text-soft">
        {t(
          'Hệ thống đang gặp sự cố tạm thời. Bạn thử tải lại sau ít phút, hoặc liên hệ với chúng tôi nếu cần gấp.',
        )}
      </p>
      <button type="button" onClick={() => retry()} className={goldButton}>
        {t('Tải lại')}
      </button>
    </div>
  );
}
