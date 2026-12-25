import type { TextPair } from '@/components/site/content-blocks';
import { PolicyArticle } from '@/components/site/policy-article';
import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({
    lang,
    title: t('Điều khoản sử dụng'),
    description: t('Phạm vi áp dụng, cách dùng thông tin, bản quyền nội dung và bản dịch trên website.'),
    path: PATHS.terms,
  });
}

/** Bản nháp, công ty cần duyệt phần pháp lý trước khi chạy thật. */
const SECTIONS: TextPair[] = [
  [
    'Phạm vi áp dụng',
    'Điều khoản này áp dụng khi bạn xem website của {company}. Dịch vụ kế toán, thuế được thực hiện theo hợp đồng ký riêng giữa hai bên.',
  ],
  [
    'Thông tin trên website',
    'Bài viết và nội dung dịch vụ mang tính tham khảo chung, có thể chưa kịp cập nhật khi quy định thay đổi. Vui lòng hỏi chuyên viên trước khi áp dụng cho trường hợp của bạn.',
  ],
  [
    'Yêu cầu tư vấn qua form',
    'Gửi form chưa tạo ra hợp đồng dịch vụ hay nghĩa vụ thanh toán. Vui lòng cung cấp thông tin đúng, và chỉ gửi thông tin của người khác khi họ đã đồng ý.',
  ],
  [
    'Bản quyền nội dung',
    'Nội dung do chúng tôi biên soạn thuộc về công ty. Bạn có thể trích dẫn kèm đường dẫn nguồn. Logo của các công ty đối tác thuộc về chủ sở hữu tương ứng.',
  ],
  [
    'Liên kết ra ngoài',
    'Website có liên kết tới dịch vụ của bên thứ ba như Google Maps và Zalo. Cách các bên này xử lý dữ liệu do chính sách của họ quy định.',
  ],
  [
    'Bản dịch',
    'Nội dung tiếng Anh và tiếng Nhật giúp bạn dễ theo dõi. Nếu có khác biệt, bản tiếng Việt được dùng làm căn cứ.',
  ],
  [
    'Thay đổi và liên hệ',
    'Chúng tôi có thể cập nhật điều khoản và đăng bản mới tại trang này. Nếu có câu hỏi, hãy liên hệ {contact}.',
  ],
];

export default async function TermsPage() {
  const { t } = await getI18n();
  return <PolicyArticle title={t('Điều khoản sử dụng')} sections={SECTIONS} />;
}
