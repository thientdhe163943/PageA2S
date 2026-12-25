import { slugify } from '@/lib/utils/slug';

/** Bảy ngành và ba việc kế toán cần theo dõi sát của từng ngành. Nội dung trang chi tiết ở `industry-details.ts`. */
export const industries = [
  { name: 'Thương mại', points: ['Hàng tồn kho và giá vốn', 'Công nợ khách hàng, nhà cung cấp', 'Chiết khấu và hàng bán trả lại'] },
  { name: 'Sản xuất', points: ['Tính giá thành sản phẩm', 'Định mức nguyên vật liệu', 'Sản phẩm dở dang, khấu hao máy móc'] },
  { name: 'Xây dựng', points: ['Chi phí theo từng công trình', 'Doanh thu theo khối lượng nghiệm thu', 'Nhà thầu phụ, nhân công thời vụ'] },
  { name: 'Công nghệ', points: ['Doanh thu thuê bao và dự án', 'Chi phí phát triển sản phẩm', 'Giao dịch với đối tác nước ngoài'] },
  { name: 'Dịch vụ', points: ['Doanh thu nhận trước', 'Chi phí nhân sự', 'Chi phí thiếu hóa đơn, chứng từ'] },
  { name: 'Nhà hàng và khách sạn', points: ['Hóa đơn từ máy tính tiền', 'Nguyên liệu tươi và hao hụt', 'Lao động bán thời gian'] },
  { name: 'Doanh nghiệp vừa và nhỏ', points: ['Tách tiền công ty và tiền cá nhân', 'Lịch kê khai theo tháng hoặc quý', 'Dòng tiền ngắn hạn'] },
].map((item) => ({ ...item, slug: slugify(item.name) }));
