import { Icon } from '@/components/site/icons';
import { Reveal } from '@/components/site/reveal';
import { SectionTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';

export type TextPair = readonly [title: string, text: string];

export interface ContentBlock {
  id: string;
  /** Chữ trong mục lục; bỏ trống thì dùng tiêu đề. */
  nav?: string;
  title: string;
  body: React.ReactNode;
}

/** Thân một trang dài: mục lục đi theo khi cuộn và các mục nội dung. Nhận chữ đã dịch. */
export async function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  const { t } = await getI18n();
  return (
    <div className="grid items-start desk:grid-cols-[248px_minmax(0,1fr)] desk:gap-22">
      <nav
        aria-label={t('Trong trang này')}
        className="sticky top-29 flex flex-col border-t border-ink max-desk:hidden"
      >
        {blocks.map(({ id, nav, title }) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex min-h-[50px] items-center border-b border-line text-navy transition-colors hover:bg-mist"
          >
            {nav ?? title}
          </a>
        ))}
      </nav>
      <div className="flex min-w-0 flex-col gap-[clamp(64px,7vw,104px)]">
        {blocks.map(({ id, title, body }) => (
          <section key={id} id={id} className="scroll-mt-28">
            <Reveal className="flex flex-col gap-8">
              <SectionTitle className="text-ink">{title}</SectionTitle>
              {body}
            </Reveal>
          </section>
        ))}
      </div>
    </div>
  );
}

export const CheckList = ({ items, className }: { items: string[]; className?: string }) => (
  <ul className={className ?? 'flex flex-col gap-3'}>
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <Icon name="tick" stroke={2} className="mt-[5px] text-gold-deep" />
        {item}
      </li>
    ))}
  </ul>
);

export const NumberedList = ({ items }: { items: TextPair[] }) => (
  <ol>
    {items.map(([title, text], i) => (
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

/** Bảng hai cột: vấn đề thường gặp và cách công ty xử lý. */
export async function ProblemTable({ problems }: { problems: TextPair[] }) {
  const { t } = await getI18n();
  return (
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
        {problems.map(([problem, solution]) => (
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
}

/** Các câu cùng `name` thì mở câu này sẽ đóng câu kia. */
export const FaqList = ({
  faqs,
  name = 'faq',
  openFirst = true,
}: {
  faqs: TextPair[];
  name?: string;
  openFirst?: boolean;
}) => (
  <div className="border-b border-line">
    {faqs.map(([question, answer], i) => (
      <details
        key={question}
        name={name}
        open={openFirst && i === 0}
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
