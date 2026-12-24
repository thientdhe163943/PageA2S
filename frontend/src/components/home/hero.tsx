import { ArrowLink, GoldLink } from '@/components/site/links';
import { PageTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';
import { ReelCarousel } from './reel-carousel';

export async function Hero() {
  const { t } = await getI18n();
  return (
    <section className="overflow-hidden bg-ink text-white">
      <div className="site-wrap flex flex-col items-center gap-6 pt-9 text-center">
        <PageTitle className="animate-unblur">
          {t('Bạn lo kinh doanh,')}
          <br />
          {t('chúng tôi lo con số')}
        </PageTitle>
        <p className="max-w-[620px] text-xl leading-normal text-balance text-pale animate-rise">
          {t('Kế toán, thuế và tư vấn tài chính cho doanh nghiệp thuộc nhiều ngành nghề tại Việt Nam.')}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 animate-rise">
          <GoldLink href={PATHS.contact}>{t('Tư vấn miễn phí')}</GoldLink>
          <ArrowLink href={PATHS.services} className="min-h-[54px] text-white" arrowClassName="text-gold">
            {t('Khám phá dịch vụ')}
          </ArrowLink>
        </div>
      </div>
      <ReelCarousel />
    </section>
  );
}
