import type { StaticImageData } from 'next/image';
import city from '@/assets/site/city.jpg';
import calculator from '@/assets/site/news/calculator.jpg';
import coins from '@/assets/site/news/coins.jpg';
import dashboard from '@/assets/site/news/dashboard.jpg';
import receipt from '@/assets/site/news/receipt.jpg';
import spreadsheet from '@/assets/site/news/spreadsheet.jpg';
import room from '@/assets/site/room.jpg';
import sign from '@/assets/site/sign.jpg';
import latte from '@/assets/site/tiles/latte.jpg';
import pottery from '@/assets/site/tiles/pottery.jpg';
import towers from '@/assets/site/towers.jpg';
import { isMediaFile, mediaUrl } from '@/lib/utils/rich-content';
import type { ArticleCategory } from '@/types/articles';

/** Năm chuyên mục, theo thứ tự hiện trên website. `slug` là phần cuối của đường dẫn chuyên mục. */
export const ARTICLE_CATEGORIES: { code: ArticleCategory; slug: string; label: string }[] = [
  { code: 'TAX_NEWS', slug: 'tin-tuc-thue', label: 'Tin tức thuế' },
  { code: 'ACCOUNTING_KNOWLEDGE', slug: 'kien-thuc-ke-toan', label: 'Kiến thức kế toán' },
  { code: 'FINANCIAL_REPORTS', slug: 'bao-cao-tai-chinh', label: 'Báo cáo tài chính' },
  { code: 'BUSINESS_POLICY', slug: 'chinh-sach-doanh-nghiep', label: 'Chính sách doanh nghiệp' },
  { code: 'EXPERT_ANALYSIS', slug: 'phan-tich-chuyen-mon', label: 'Phân tích chuyên môn' },
];

export const categoryLabel = (code: ArticleCategory) =>
  ARTICLE_CATEGORIES.find((c) => c.code === code)?.label ?? '';

/** Ảnh bìa có sẵn, chọn được bên cạnh ảnh admin tải lên. Bài viết lưu tên khóa. */
export const ARTICLE_COVERS: Record<string, { image: StaticImageData; label: string }> = {
  receipt: { image: receipt, label: 'Hóa đơn bán hàng' },
  calculator: { image: calculator, label: 'Tính toán số liệu' },
  spreadsheet: { image: spreadsheet, label: 'Bảng tính trên máy' },
  dashboard: { image: dashboard, label: 'Biểu đồ báo cáo' },
  coins: { image: coins, label: 'Các chồng tiền xu' },
  sign: { image: sign, label: 'Ký hồ sơ' },
  towers: { image: towers, label: 'Tòa nhà văn phòng' },
  room: { image: room, label: 'Phòng họp' },
  city: { image: city, label: 'Thành phố lúc hoàng hôn' },
  pottery: { image: pottery, label: 'Xưởng thủ công' },
  latte: { image: latte, label: 'Quán cà phê' },
};

/** Phần thuộc tính của `next/image` riêng cho từng loại ảnh. Ảnh có sẵn có bản mờ để hiện trong lúc tải. */
type Cover = { src: StaticImageData; placeholder: 'blur' } | { src: string };

export function coverOf(key: string | null): Cover | undefined {
  if (isMediaFile(key)) return { src: mediaUrl(key) };
  const image = key ? ARTICLE_COVERS[key]?.image : undefined;
  return image && { src: image, placeholder: 'blur' };
}

export const coverPath = (cover: Cover) => (typeof cover.src === 'string' ? cover.src : cover.src.src);

/** Mọi thẻ bài viết đều có ảnh, bài chưa chọn ảnh thì dùng ảnh này. */
export const FALLBACK_COVER: Cover = { src: towers, placeholder: 'blur' };
