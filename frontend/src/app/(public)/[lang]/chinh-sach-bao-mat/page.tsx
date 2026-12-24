import { PageTitle } from '@/components/site/section';
import { getI18n } from '@/lib/i18n/server';
import { company } from '@/lib/site/company';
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
const SECTIONS = [
  [
    'Thông tin chúng tôi nhận',
    'Khi bạn gửi form đăng ký tư vấn, chúng tôi lưu họ tên, số điện thoại, dịch vụ quan tâm, cùng email và nội dung nếu bạn điền. Website không yêu cầu bạn tạo tài khoản.',
  ],
  [
    'Mục đích sử dụng',
    'Thông tin chỉ dùng để liên hệ, tìm hiểu nhu cầu và gửi đề xuất dịch vụ. Chúng tôi không bán thông tin của bạn.',
  ],
  ['Người được xem', 'Chỉ nhân viên được cấp quyền trên hệ thống quản trị của công ty.'],
  ['Thời gian lưu giữ', '[Công ty xác nhận thời gian lưu thông tin của người chưa trở thành khách hàng.]'],
  [
    'Quyền của bạn',
    'Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin đã gửi bằng cách liên hệ {phone} hoặc {email}.',
  ],
];

export default async function PrivacyPage() {
  const { t } = await getI18n();
  return (
    <article className="site-wrap py-[clamp(48px,6vw,88px)]">
      <PageTitle className="text-ink">{t('Chính sách bảo mật')}</PageTitle>
      <div className="mt-[clamp(32px,4vw,56px)] max-w-[740px] text-[19px]">
        {SECTIONS.map(([title, text]) => (
          <section key={title} className="border-t border-line py-7 first:border-ink">
            <h2 className="mb-2 text-2xl leading-snug font-medium text-ink">{t(title)}</h2>
            <p className="text-pretty">{t(text, { phone: company.phone, email: company.email })}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
