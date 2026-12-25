import { ContentBlocks, FaqList } from '@/components/site/content-blocks';
import { JsonLd } from '@/components/site/json-ld';
import { ArrowLink } from '@/components/site/links';
import { PageIntro } from '@/components/site/section';
import { SlimCta } from '@/components/site/slim-cta';
import { getI18n } from '@/lib/i18n/server';
import { PATHS, servicePath } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';
import { faqGroups } from '@/lib/site/services';

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({
    lang,
    title: t('Câu hỏi thường gặp'),
    description: t('Giải đáp về phí dịch vụ, bảo mật, khai thuế, báo cáo tài chính và thành lập công ty.'),
    path: PATHS.faq,
  });
}

export default async function FaqPage() {
  const { t } = await getI18n();
  const groups = faqGroups(t);
  return (
    <>
      <div className="site-wrap flex flex-col gap-[clamp(48px,6vw,88px)] pt-[clamp(48px,6vw,88px)] pb-[clamp(52px,8.4vw,120px)]">
        <PageIntro title={t('Câu hỏi thường gặp')}>
          {t('Câu trả lời ngắn về cách làm việc, phí và từng dịch vụ, để bạn nắm trước khi gọi.')}
        </PageIntro>
        <ContentBlocks
          blocks={groups.map(({ id, title, faqs, serviceSlug }, i) => ({
            id,
            title,
            body: (
              <>
                <FaqList faqs={faqs} name={id} openFirst={i === 0} />
                {serviceSlug && (
                  <ArrowLink href={servicePath(serviceSlug)} className="self-start">
                    {t('Xem dịch vụ này')}
                  </ArrowLink>
                )}
              </>
            ),
          }))}
        />
      </div>

      <SlimCta
        title={t('Chưa thấy câu trả lời bạn cần?')}
        description={t('Gửi câu hỏi, chuyên viên sẽ xem tình huống cụ thể và gọi lại.')}
        action={t('Hỏi chuyên viên')}
      />

      <JsonLd
        data={{
          '@type': 'FAQPage',
          mainEntity: groups
            .flatMap(({ faqs }) => faqs)
            .map(([question, answer]) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
        }}
      />
    </>
  );
}
