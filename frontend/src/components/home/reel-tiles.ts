import archive from '@/assets/site/accounting/archive.jpg';
import bookkeeping from '@/assets/site/accounting/bookkeeping.jpg';
import contract from '@/assets/site/accounting/contract.jpg';
import finance from '@/assets/site/accounting/finance.jpg';
import invoice from '@/assets/site/accounting/invoice.jpg';
import reconcile from '@/assets/site/accounting/reconcile.jpg';
import report from '@/assets/site/accounting/report.jpg';
import review from '@/assets/site/accounting/review.jpg';
import taxFiling from '@/assets/site/accounting/tax-filing.jpg';

/** Các thẻ trong băng ảnh đầu trang chủ; thẻ đầu tiên nằm giữa khi trang vừa mở. Ảnh từ Unsplash. */
export const REEL_TILES = [
  { label: 'Kê khai thuế', image: taxFiling },
  { label: 'Báo cáo tài chính', image: report },
  { label: 'Hóa đơn, chứng từ', image: invoice },
  { label: 'Ghi sổ kế toán', image: bookkeeping },
  { label: 'Lưu trữ hồ sơ', image: archive },
  { label: 'Tư vấn tài chính', image: finance },
  { label: 'Hợp đồng dịch vụ', image: contract },
  { label: 'Rà soát sổ sách', image: review },
  { label: 'Đối chiếu số liệu', image: reconcile },
];
