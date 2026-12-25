import { getI18n } from '@/lib/i18n/server';
import { company, isFilled } from '@/lib/site/company';
import type { TextPair } from './content-blocks';
import { PageTitle } from './section';

/** Trang văn bản như chính sách, điều khoản. `title` là chữ đã dịch; `sections` là chữ tiếng Việt, trong đó `{company}` và `{contact}` lấy từ thông tin công ty. */
export async function PolicyArticle({ title, sections }: { title: string; sections: TextPair[] }) {
  const { t } = await getI18n();
  const params = {
    company: t(company.legalName),
    contact: [company.phone, company.email].filter(isFilled).join(' / '),
  };
  return (
    <article className="site-wrap py-[clamp(48px,6vw,88px)]">
      <PageTitle className="text-ink">{title}</PageTitle>
      <div className="mt-[clamp(32px,4vw,56px)] max-w-[740px] text-[19px]">
        {sections.map(([heading, text]) => (
          <section key={heading} className="border-t border-line py-7 first:border-ink">
            <h2 className="mb-2 text-2xl leading-snug font-medium text-ink">{t(heading)}</h2>
            <p className="text-pretty">{t(text, params)}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
