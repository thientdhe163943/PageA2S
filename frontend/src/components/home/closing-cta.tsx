import Image from 'next/image';
import city from '@/assets/site/city.jpg';
import { Letters } from '@/components/site/letters';
import { GoldLink } from '@/components/site/links';
import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';

export async function ClosingCta() {
  const { t } = await getI18n();
  return (
    <section className="relative flex scroll-expand min-h-[620px] items-end overflow-hidden bg-ink text-white">
      <Image
        src={city}
        alt={t('Trung tâm Thành phố Hồ Chí Minh lúc hoàng hôn')}
        fill
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-[50%_62%]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-ink/28 to-ink/92" />
      <div className="site-wrap relative flex flex-wrap items-end justify-between gap-x-16 gap-y-8 pt-40 pb-18">
        <h2 className="flex-[1_1_min(520px,100%)] text-[clamp(38px,5vw,72px)] leading-[1.16] font-light tracking-[-0.03em]">
          <Letters text={t('Con số đúng mở ra')} />
          <br />
          <Letters text={t('quyết định đúng')} />
        </h2>
        <div className="flex flex-[0_1_380px] flex-col items-start gap-6">
          <p className="text-[19px]">
            {t('Cho chúng tôi biết doanh nghiệp của bạn đang ở giai đoạn nào và cần hỗ trợ việc gì.')}
          </p>
          <GoldLink href={PATHS.contact}>{t('Đăng ký tư vấn')}</GoldLink>
        </div>
      </div>
    </section>
  );
}
