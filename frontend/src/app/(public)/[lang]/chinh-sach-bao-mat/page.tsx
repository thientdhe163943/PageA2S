import type { TextPair } from '@/components/site/content-blocks';
import { PolicyArticle } from '@/components/site/policy-article';
import { getI18n } from '@/lib/i18n/server';
import { PATHS } from '@/lib/site/navigation';
import { pageMetadata } from '@/lib/site/seo';

export async function generateMetadata() {
  const { lang, t } = await getI18n();
  return pageMetadata({
    lang,
    title: t('Chính sách bảo mật'),
    description: t(
      'Website thu thập thông tin gì khi bạn đăng ký tư vấn, dùng vào việc gì và cách yêu cầu xóa.',
    ),
    path: PATHS.privacy,
  });
}

/** Mô tả đúng những gì hệ thống đang làm. Công ty cần duyệt phần pháp lý trước khi chạy thật. */
const SECTIONS: TextPair[] = [
  [
    'Thông tin chúng tôi nhận',
    'Khi bạn gửi form đăng ký tư vấn, chúng tôi lưu họ tên, số điện thoại, dịch vụ quan tâm, cùng email và nội dung nếu bạn điền. Website không yêu cầu bạn tạo tài khoản.',
  ],
  [
    'Mục đích sử dụng',
    'Thông tin chỉ dùng để liên hệ, tìm hiểu nhu cầu và gửi đề xuất dịch vụ. Chúng tôi không bán thông tin của bạn.',
  ],
  ['Người được xem', 'Chỉ nhân viên được cấp quyền trên hệ thống quản trị của công ty.'],
  [
    'Thời gian lưu giữ',
    'Chúng tôi giữ thông tin để liên hệ tư vấn cho đến khi không còn cần dùng, hoặc cho đến khi bạn yêu cầu xóa.',
  ],
  ['Quyền của bạn', 'Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin đã gửi bằng cách liên hệ {contact}.'],
];

export default async function PrivacyPage() {
  const { t } = await getI18n();
  return <PolicyArticle title={t('Chính sách bảo mật')} sections={SECTIONS} />;
}
