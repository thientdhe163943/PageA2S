import { Icon } from '@/components/site/icons';
import { Reveal } from '@/components/site/reveal';
import { SectionTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import type { Translate } from '@/lib/i18n/translator';
import type { Service } from '@/lib/site/services';

const Block = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-28">
    <Reveal className="flex flex-col gap-8">
      <SectionTitle className="text-ink">{title}</SectionTitle>
      {children}
    </Reveal>
  </section>
);

const blocksOf = (service: Service, t: Translate) => [
  { id: 'tong-quan', nav: t('Tổng quan'), title: t('Tổng quan dịch vụ'), body: <Overview {...service} /> },
  {
    id: 'van-de',
    nav: t('Vấn đề và giải pháp'),
    title: t('Vấn đề thường gặp và cách chúng tôi xử lý'),
    body: <Problems service={service} t={t} />,
  },
  { id: 'cong-viec', nav: service.workTitle, title: service.workTitle, body: <Work {...service} /> },
  {
    id: 'quy-trinh',
    nav: t('Quy trình triển khai'),
    title: t('Quy trình triển khai'),
    body: <Steps {...service} />,
  },
  { id: 'loi-ich', nav: t('Lợi ích'), title: t('Bạn nhận được gì'), body: <Benefits {...service} /> },
  {
    id: 'hoi-dap',
    nav: t('Câu hỏi thường gặp'),
    title: t('Câu hỏi thường gặp'),
    body: <Faqs {...service} />,
  },
];

/** `service` đã ở đúng ngôn ngữ đang xem. Phần thân trang chi tiết dịch vụ: mục lục đi theo khi cuộn và sáu mục nội dung. */
export async function ServiceContent({ service }: { service: Service }) {
  const { t } = await getI18n();
  const blocks = blocksOf(service, t);
  return (
    <div className="grid items-start desk:grid-cols-[248px_minmax(0,1fr)] desk:gap-22">
      <nav
        aria-label={t('Trong trang này')}
        className="sticky top-29 flex flex-col border-t border-ink max-desk:hidden"
      >
        {blocks.map(({ id, nav }) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex min-h-[50px] items-center border-b border-line text-navy transition-colors hover:bg-mist"
          >
            {nav}
          </a>
        ))}
      </nav>
      <div className="flex min-w-0 flex-col gap-[clamp(64px,7vw,104px)]">
        {blocks.map(({ id, title, body }) => (
          <Block key={id} id={id} title={title}>
            {body}
          </Block>
        ))}
      </div>
    </div>
  );
}

const Overview = ({ overview }: Service) => <p className="text-[21px] text-pretty">{overview}</p>;

const Problems = ({ service, t }: { service: Service; t: Translate }) => (
  <table className="w-full border-separate border-spacing-0 text-left">
    <thead className="text-lg">
      <tr>
        <th
          scope="col"
          className="w-[42%] border-b border-ink pr-6 pb-3.5 align-bottom font-semibold text-soft"
        >
          {t('Vấn đề thường gặp')}
        </th>
        <th scope="col" className="border-b border-ink pb-3.5 align-bottom font-semibold text-gold-deep">
          {t('Giải pháp của chúng tôi')}
        </th>
      </tr>
    </thead>
    <tbody className="align-top">
      {service.problems.map(([problem, solution]) => (
        <tr key={problem}>
          <th
            scope="row"
            className="border-b border-line py-[22px] pr-6 text-[clamp(18px,1.5vw,21px)] leading-snug font-normal text-ink"
          >
            {problem}
          </th>
          <td className="border-b border-line py-[22px]">{solution}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const Work = ({ work }: Service) => (
  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-x-10 gap-y-9">
    {work.map(({ title, items }) => (
      <div key={title} className="flex flex-col gap-4 border-t border-ink pt-[18px]">
        <h3 className="text-2xl leading-snug font-medium text-ink">{title}</h3>
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3">
              <Icon name="tick" stroke={2} className="mt-[5px] text-gold-deep" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const Steps = ({ steps }: Service) => (
  <ol>
    {steps.map(([title, text], i) => (
      <li key={title} className="flex gap-[clamp(20px,3vw,44px)] border-t border-line py-6 first:border-ink">
        <span aria-hidden className="w-11 flex-none text-[44px] leading-none font-light text-gold-deep">
          {i + 1}
        </span>
        <div className="flex flex-col gap-1.5">
          <h3 className="text-[22px] leading-snug font-medium text-ink">{title}</h3>
          <p className="text-soft">{text}</p>
        </div>
      </li>
    ))}
  </ol>
);

const Benefits = ({ benefits }: Service) => (
  <dl className="grid gap-x-16 gap-y-9 pad:grid-cols-2">
    {benefits.map(([title, text]) => (
      <div key={title} className="flex flex-col gap-2">
        <dt className="text-[23px] leading-snug font-medium text-ink">{title}</dt>
        <dd className="text-soft">{text}</dd>
      </div>
    ))}
  </dl>
);

const Faqs = ({ faqs }: Service) => (
  <div className="border-b border-line">
    {faqs.map(([question, answer], i) => (
      <details
        key={question}
        name="faq"
        open={i === 0}
        className="group border-t border-line first:border-ink"
      >
        <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-6 text-[21px] leading-snug text-ink [&::-webkit-details-marker]:hidden">
          {question}
          <Icon
            name="plus"
            className="size-[22px] text-navy transition-transform duration-200 group-open:rotate-45"
          />
        </summary>
        <p className="max-w-[680px] pb-[26px] text-soft">{answer}</p>
      </details>
    ))}
  </div>
);
