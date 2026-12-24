import type { AccountingService } from '@/types/consultations';

export type ServiceIcon =
  | 'book'
  | 'percent'
  | 'chart'
  | 'check'
  | 'building'
  | 'trend'
  | 'search'
  | 'scale';

/** Phần gọn của mỗi dịch vụ, dùng ở menu, form và trang quản trị. Nội dung chi tiết ở `services.ts`. */
export interface ServiceSummary {
  slug: string;
  /** Mã gửi lên backend khi khách chọn dịch vụ này. */
  code: AccountingService;
  icon: ServiceIcon;
  name: string;
  short: string;
  /** Đọc nối sau "Phù hợp khi". */
  fit: string;
}

export const serviceList: ServiceSummary[] = [
  {
    slug: 'ke-toan-tron-goi',
    code: 'FULL_ACCOUNTING',
    icon: 'book',
    name: 'Kế toán trọn gói',
    short: 'Ghi sổ, kê khai và lập báo cáo hằng tháng thay cho phòng kế toán.',
    fit: 'chưa có phòng kế toán hoặc muốn giao trọn việc này ra ngoài.',
  },
  {
    slug: 'ke-toan-thue',
    code: 'TAX_ACCOUNTING',
    icon: 'percent',
    name: 'Kế toán thuế',
    short: 'Kê khai và nộp hồ sơ thuế đúng hạn, đúng quy định hiện hành.',
    fit: 'đã có người ghi sổ, cần người chịu trách nhiệm phần thuế.',
  },
  {
    slug: 'bao-cao-tai-chinh',
    code: 'FINANCIAL_REPORTING',
    icon: 'chart',
    name: 'Báo cáo tài chính',
    short: 'Lập và giải trình báo cáo tài chính cuối năm.',
    fit: 'cần báo cáo để nộp, vay vốn hoặc làm việc với nhà đầu tư.',
  },
  {
    slug: 'quyet-toan-thue',
    code: 'TAX_FINALIZATION',
    icon: 'check',
    name: 'Quyết toán thuế',
    short: 'Chuẩn bị hồ sơ, rà soát rủi ro và làm việc cùng cơ quan thuế.',
    fit: 'kết thúc năm tài chính hoặc nhận quyết định kiểm tra.',
  },
  {
    slug: 'thanh-lap-doanh-nghiep',
    code: 'COMPANY_FORMATION',
    icon: 'building',
    name: 'Thành lập doanh nghiệp',
    short: 'Tư vấn loại hình, đăng ký và thiết lập thuế ban đầu.',
    fit: 'chuẩn bị mở công ty và chưa rõ thủ tục.',
  },
  {
    slug: 'tu-van-tai-chinh',
    code: 'FINANCIAL_ADVISORY',
    icon: 'trend',
    name: 'Tư vấn tài chính doanh nghiệp',
    short: 'Dòng tiền, chi phí và kế hoạch vốn dựa trên số liệu thật.',
    fit: 'muốn kiểm soát chi phí, dòng tiền hoặc lập kế hoạch vốn.',
  },
  {
    slug: 'ra-soat-so-sach',
    code: 'BOOKKEEPING_REVIEW',
    icon: 'search',
    name: 'Rà soát sổ sách',
    short: 'Tìm và khắc phục sai sót trước kỳ thanh tra, kiểm tra thuế.',
    fit: 'vừa đổi kế toán hoặc nghi ngờ số liệu cũ.',
  },
  {
    slug: 'tu-van-phap-ly-thue',
    code: 'TAX_LEGAL_ADVISORY',
    icon: 'scale',
    name: 'Tư vấn pháp lý về thuế',
    short: 'Giải đáp và hỗ trợ các vấn đề pháp lý liên quan đến thuế.',
    fit: 'có vướng mắc với cơ quan thuế và cần căn cứ pháp lý.',
  },
];

export const serviceNameOf = (code: AccountingService | null) =>
  serviceList.find((s) => s.code === code)?.name ?? 'Chưa rõ, cần tư vấn';
