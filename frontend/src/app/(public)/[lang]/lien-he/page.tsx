import { ConsultationSection } from '@/components/site/consultation-section';
import { Icon, type IconName } from '@/components/site/icons';
import { MovingArrow } from '@/components/site/links';
import { Reveal } from '@/components/site/reveal';
import { PageIntro, PictureSlot, Section, SectionTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import { company, contactLinks, isFilled } from '@/lib/site/company';
import { PATHS } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({
    lang,
    title: t('Liên hệ'),
    description: t('Gọi điện, nhắn Zalo hoặc để lại số điện thoại để được tư vấn kế toán và thuế miễn phí.'),
    path: PATHS.contact,
  });
}

const CHANNELS = [
  { icon: 'phone' as IconName, label: 'Gọi điện', value: company.phone, href: contactLinks.phone },
  { icon: 'chat' as IconName, label: 'Nhắn Zalo', value: company.zalo, href: contactLinks.zalo },
  { icon: 'mail' as IconName, label: 'Gửi email', value: company.email, href: contactLinks.email },
].filter(({ value }) => isFilled(value));

const PREPARE = [
  ['Ngành nghề và quy mô', 'Bạn bán gì, có bao nhiêu nhân viên.'],
  ['Số hóa đơn mỗi tháng', 'Ước lượng là đủ, cả đầu vào và đầu ra.'],
  ['Việc đang gấp nhất', 'Hạn nộp sắp tới, thông báo của cơ quan thuế hoặc sổ sách cũ.'],
];

export default async function ContactPage() {
  const { t } = await getI18n();
  return (
    <>
      <section className="site-wrap pt-[clamp(48px,6vw,88px)] pb-[clamp(40px,5vw,72px)]">
        <PageIntro title={t('Nói chuyện với người hiểu sổ sách')}>
          {t(
            'Gọi ngay, nhắn tin hoặc để lại số điện thoại. Chúng tôi hỏi vài câu ngắn rồi đề xuất việc nên làm trước.',
          )}
        </PageIntro>
        <div className="mt-[clamp(32px,4vw,56px)] grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4 animate-rise">
          {CHANNELS.map(({ icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              className="flex min-h-[92px] items-center gap-[18px] border border-line px-6 text-ink transition-colors hover:bg-mist"
            >
              <Icon name={icon} stroke={1.5} className="size-[30px] text-navy" />
              <span className="flex min-w-0 flex-col">
                <span className="text-xl font-medium">{t(label)}</span>
                <span className="text-base break-words text-soft">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <ConsultationSection
        title={t('Đăng ký tư vấn miễn phí')}
        description={t('Điền tên và số điện thoại là đủ. Chuyên viên sẽ gọi lại cho bạn.')}
        showNextSteps
      />

      <Section>
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] items-center gap-x-20 gap-y-11">
          <div className="flex flex-col items-start gap-8">
            <SectionTitle className="text-ink">{t('Văn phòng')}</SectionTitle>
            <dl className="w-full">
              {[
                [t('Địa chỉ'), t(company.address), t(company.formerArea)],
                [t('Giờ làm việc'), t(company.workingHours)],
                [t('Điện thoại'), company.phone],
                [t('Email'), company.email],
              ]
                .filter(([, value]) => isFilled(value!))
                .map(([label, value, note]) => (
                  <div key={label} className="border-t border-line py-5">
                    <dt className="text-soft">{label}</dt>
                    <dd className="text-[21px] leading-normal text-pretty text-ink">{value}</dd>
                    {note && <dd className="mt-1 text-base text-soft">{note}</dd>}
                  </div>
                ))}
            </dl>
            {contactLinks.directions && (
              <a
                href={contactLinks.directions}
                target="_blank"
                rel="noopener"
                className="group inline-flex min-h-11 items-center gap-2.5 font-semibold text-navy"
              >
                {t('Chỉ đường trên Google Maps')} <MovingArrow />
              </a>
            )}
          </div>
          {contactLinks.mapEmbed ? (
            <iframe
              src={contactLinks.mapEmbed}
              title={t('Bản đồ tới {company}', { company: company.name })}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[520px] w-full border-0 max-pad:h-[340px]"
            />
          ) : (
            <PictureSlot className="h-[520px] tilt-right max-pad:h-[260px]">
              Google Maps
              <br />
              {t('hiện khi có địa chỉ văn phòng')}
            </PictureSlot>
          )}
        </Reveal>
      </Section>

      <Section tone="mist" spacing="compact">
        <Reveal className="flex flex-col gap-10">
          <SectionTitle className="text-ink">
            {t('Có sẵn ba thông tin này, cuộc gọi sẽ nhanh hơn')}
          </SectionTitle>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-14 gap-y-8">
            {PREPARE.map(([title, text]) => (
              <div key={title} className="flex flex-col gap-2 border-t border-ink pt-5">
                <dt className="text-[22px] leading-snug font-medium text-ink">{t(title)}</dt>
                <dd className="text-soft">{t(text)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>
    </>
  );
}
