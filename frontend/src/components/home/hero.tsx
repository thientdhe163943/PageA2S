import Image from 'next/image';
import building from '@/assets/site/asia-group-building.jpg';
import { ArrowLink, GoldLink } from '@/components/site/links';
import { PageTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';
import { ReelCarousel } from './reel-carousel';

export async function Hero() {
  const { t } = await getI18n();
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Tòa nhà Asia Group, nơi đặt văn phòng công ty: chỉ để làm nền nên phủ màu đậm cho chữ luôn dễ đọc. */}
      <Image
        src={building}
        alt=""
        fill
        loading="eager"
        placeholder="blur"
        sizes="100vw"
        className="-z-10 object-cover object-[50%_40%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink via-ink/72 via-30% to-ink/90" />
      <div className="site-wrap flex flex-col items-center gap-5 pt-8 text-center">
        <PageTitle className="text-[clamp(38px,min(4.6vw,7.2svh),66px)] leading-[1.14] animate-unblur">
          {t('Bạn lo kinh doanh,')}
          <br />
          {t('chúng tôi lo con số')}
        </PageTitle>
        <p className="max-w-[620px] text-lg leading-normal lg:max-w-none text-balance text-pale animate-rise">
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
