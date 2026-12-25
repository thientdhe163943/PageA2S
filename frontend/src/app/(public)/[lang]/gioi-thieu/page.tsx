import Image from 'next/image';
import room from '@/assets/site/room.jpg';
import { ArrowLink } from '@/components/site/links';
import { Reveal } from '@/components/site/reveal';
import { PageIntro, PictureSlot, Section, SectionTitle } from '@/components/site/section';
import { SlimCta } from '@/components/site/slim-cta';
import { getI18n } from '@/lib/i18n/server';
import { company, filledOnly } from '@/lib/site/company';
import { PATHS } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';
import { formatDate } from '@/lib/utils/format';

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({
    lang,
    title: t('Giới thiệu'),
    description: t(
      'Đội ngũ, cách làm việc và những điều chúng tôi cam kết khi giữ sổ sách cho doanh nghiệp.',
    ),
    path: PATHS.about,
    image: room.src,
  });
}

const DIRECTION = [
  [
    'Tầm nhìn',
    'Trở thành đơn vị kế toán mà doanh nghiệp Việt Nam nghĩ đến đầu tiên khi cần số liệu đáng tin.',
  ],
  [
    'Sứ mệnh',
    'Giúp chủ doanh nghiệp hiểu rõ con số của mình và làm đúng nghĩa vụ thuế, không phải lo từng kỳ hạn.',
  ],
];

const VALUES = [
  ['Chính xác', 'Số liệu được đối chiếu với chứng từ gốc trước khi đưa vào báo cáo.'],
  ['Minh bạch', 'Rủi ro và chi phí được nói rõ ngay từ đầu, kể cả khi khó nghe.'],
  ['Bảo mật', 'Hồ sơ chỉ mở cho người trực tiếp phụ trách.'],
  ['Đồng hành', 'Không dừng ở nộp tờ khai mà giải thích con số có ý nghĩa gì.'],
];

/** Năm chân dung xếp theo đường cong của băng thẻ trang chủ: hai bên cao, ở giữa thấp. */
const PORTRAIT_SHAPES = [
  'h-[430px] [clip-path:polygon(0_0,100%_6%,100%_94%,0_100%)]',
  'h-[384px] [clip-path:polygon(0_0,100%_3.5%,100%_96.5%,0_100%)]',
  'h-[360px]',
  'h-[384px] [clip-path:polygon(0_3.5%,100%_0,100%_100%,0_96.5%)]',
  'h-[430px] [clip-path:polygon(0_6%,100%_0,100%_100%,0_94%)]',
];

/** Chưa có thông tin thật thì cả mục tự ẩn. */
const team = filledOnly(company.team);
const certificates = filledOnly(company.certificates);

export default async function AboutPage() {
  const { lang, t } = await getI18n();
  const registration = [
    ['Tên công ty', company.legalName],
    ['Tên tiếng Anh', company.englishName],
    ['Tên viết tắt', company.shortName],
    ['Mã số thuế', company.taxCode],
    ['Ngày hoạt động', formatDate(company.activeSince, lang)],
    ['Người đại diện pháp luật', t(company.representative)],
    ['Cơ quan thuế quản lý', t(company.taxOffice)],
    ['Địa chỉ', t(company.address)],
  ];
  return (
    <>
      <section>
        <div className="site-wrap pt-[clamp(48px,6vw,88px)] pb-[clamp(36px,4vw,56px)]">
          <PageIntro title={t('Giữ sổ sách rõ ràng để bạn yên tâm điều hành')}>
            {t(
              '{company} cung cấp dịch vụ kế toán, thuế và tư vấn tài chính cho doanh nghiệp tại Việt Nam.',
              {
                company: company.name,
              },
            )}
          </PageIntro>
        </div>
        <div className="relative h-[clamp(260px,42vw,620px)] tilt-wide animate-rise-late">
          <Image
            src={room}
            alt={t('Văn phòng làm việc với khung cửa kính lớn')}
            fill
            loading="eager"
            fetchPriority="high"
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
      </section>

      <Section>
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-x-22 gap-y-10">
          <SectionTitle className="text-ink">{t('Câu chuyện của chúng tôi')}</SectionTitle>
          <div className="flex flex-col gap-5 text-[21px] text-pretty">
            {company.story.map((paragraph) => (
              <p key={paragraph}>{t(paragraph)}</p>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section tone="ink">
        <Reveal className="grid gap-x-16 gap-y-12 pad:grid-cols-2">
          {DIRECTION.map(([title, text]) => (
            <div key={title} className="flex flex-col gap-5 border-t border-[#4a5b73] pt-6">
              <h2 className="text-lg font-semibold text-gold">{t(title)}</h2>
              <p className="text-[clamp(25px,2.6vw,37px)] leading-[1.36] font-light tracking-[-0.01em] text-pretty">
                {t(text)}
              </p>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section>
        <Reveal className="flex flex-col gap-13">
          <SectionTitle className="text-ink">{t('Bốn điều chúng tôi không thỏa hiệp')}</SectionTitle>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-12 gap-y-10">
            {VALUES.map(([title, text]) => (
              <div key={title} className="flex flex-col gap-3">
                <dt className="text-[32px] leading-tight font-light text-ink">{t(title)}</dt>
                <dd className="text-pretty text-soft">{t(text)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      {team.length > 0 && (
        <Section tone="mist">
          <Reveal className="flex flex-col gap-13">
            <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
              <SectionTitle className="text-ink">{t('Người trực tiếp làm hồ sơ của bạn')}</SectionTitle>
              <p className="max-w-[400px] text-lg text-soft">
                {t('Đội ngũ gồm kế toán trưởng, chuyên viên thuế và chuyên viên tư vấn tài chính.')}
              </p>
            </div>
            {/* Trên điện thoại hàng này cuộn ngang nên cần nhận được focus từ bàn phím. */}
            <ul
              tabIndex={0}
              aria-label={t('Đội ngũ')}
              className="flex snap-x snap-proximity items-center gap-4 overflow-x-auto pb-3 pad:grid pad:grid-cols-5 pad:gap-7 pad:overflow-visible pad:pb-0"
            >
              {team.map(({ name, role, detail }, i) => (
                <li
                  key={i}
                  className="flex flex-col gap-4 max-pad:w-[64%] max-pad:flex-none max-pad:snap-center"
                >
                  <PictureSlot className={PORTRAIT_SHAPES[i % PORTRAIT_SHAPES.length]}>
                    {t('Ảnh chân dung')}
                  </PictureSlot>
                  <div>
                    <h3 className="text-xl font-medium text-ink">{name}</h3>
                    <p className="text-soft">{t(role)}</p>
                    <p className="text-base text-soft">{t(detail)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>
      )}

      <Section className="[&>div]:pb-0">
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-x-22 gap-y-12">
          <div className="flex flex-col items-start gap-6">
            <SectionTitle className="text-ink">{t('Năng lực và kinh nghiệm')}</SectionTitle>
            <p className="text-lg text-soft">
              {t('Số liệu do công ty tổng hợp, tính đến {date}.', {
                date: t(company.statsAsOf),
              })}
            </p>
            <ArrowLink href={PATHS.services}>{t('Xem các dịch vụ')}</ArrowLink>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-x-12">
            {company.stats.map(({ value, label }) => (
              <p key={label} className="flex flex-col gap-1.5 border-t border-ink pt-6 pb-8">
                <span className="text-[min(54px,15vw)] leading-[1.1] font-light tracking-[-0.03em] whitespace-nowrap text-ink">
                  {t(value)}
                </span>
                <span className="text-lg text-soft">{t(label)}</span>
              </p>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section>
        <Reveal className="grid gap-x-22 gap-y-10 desk:grid-cols-[1fr_2fr]">
          <SectionTitle className="text-ink">{t('Thông tin doanh nghiệp')}</SectionTitle>
          <dl className="border-t border-ink">
            {registration.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-x-8 gap-y-0.5 border-b border-line py-4 pad:grid-cols-[240px_minmax(0,1fr)]"
              >
                <dt className="text-soft">{t(label!)}</dt>
                <dd className="text-pretty text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      {certificates.length > 0 && (
        <Section className="[&>div]:pt-0">
          <Reveal className="flex flex-col gap-12">
            <SectionTitle className="text-ink">{t('Giấy phép và chứng chỉ')}</SectionTitle>
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-8">
              {certificates.map(({ title, detail }) => (
                <li key={title} className="flex flex-col gap-[18px]">
                  <PictureSlot className="h-[280px]">{t('Bản chụp giấy tờ')}</PictureSlot>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl leading-snug font-medium text-balance text-ink">{t(title)}</h3>
                    <p className="text-soft">{t(detail)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>
      )}

      <SlimCta
        title={t('Gặp người sẽ phụ trách hồ sơ của bạn')}
        description={t('Buổi trao đổi đầu tiên giúp hai bên hiểu nhau trước khi ký bất cứ điều gì.')}
      />
    </>
  );
}
