import {
  CheckList,
  ContentBlocks,
  FaqList,
  NumberedList,
  ProblemTable,
} from '@/components/site/content-blocks';
import { getI18n } from '@/lib/i18n/server';
import type { Service } from '@/lib/site/services';

/** `service` đã ở đúng ngôn ngữ đang xem. Phần thân trang chi tiết dịch vụ gồm sáu mục nội dung. */
export async function ServiceContent({ service }: { service: Service }) {
  const { t } = await getI18n();
  const { overview, problems, workTitle, steps, faqs } = service;
  return (
    <ContentBlocks
      blocks={[
        {
          id: 'tong-quan',
          nav: t('Tổng quan'),
          title: t('Tổng quan dịch vụ'),
          body: <p className="text-[21px] text-pretty">{overview}</p>,
        },
        {
          id: 'van-de',
          nav: t('Vấn đề và giải pháp'),
          title: t('Vấn đề thường gặp và cách chúng tôi xử lý'),
          body: <ProblemTable problems={problems} />,
        },
        { id: 'cong-viec', title: workTitle, body: <Work {...service} /> },
        { id: 'quy-trinh', title: t('Quy trình triển khai'), body: <NumberedList items={steps} /> },
        { id: 'loi-ich', nav: t('Lợi ích'), title: t('Bạn nhận được gì'), body: <Benefits {...service} /> },
        { id: 'hoi-dap', title: t('Câu hỏi thường gặp'), body: <FaqList faqs={faqs} /> },
      ]}
    />
  );
}

const Work = ({ work }: Service) => (
  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-x-10 gap-y-9">
    {work.map(({ title, items }) => (
      <div key={title} className="flex flex-col gap-4 border-t border-ink pt-[18px]">
        <h3 className="text-2xl leading-snug font-medium text-ink">{title}</h3>
        <CheckList items={items} />
      </div>
    ))}
  </div>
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
