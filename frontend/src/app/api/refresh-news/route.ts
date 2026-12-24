import { revalidatePath } from 'next/cache';

/** Đường dẫn theo cây thư mục, nên mỗi dòng gồm cả ba ngôn ngữ. */
const PAGES = [
  '/(public)/[lang]',
  '/(public)/[lang]/tin-tuc',
  '/(public)/[lang]/tin-tuc/chuyen-muc/[category]',
  '/(public)/[lang]/tin-tuc/[slug]',
];

/**
 * Báo các trang tin tức dựng lại ở lần xem kế tiếp, để bài vừa đăng, sửa hoặc gỡ hiện đúng ngay.
 * Không nhận tham số và không trả dữ liệu, nên không cần đăng nhập: gọi thừa chỉ làm trang dựng lại.
 */
export function POST() {
  for (const page of PAGES) revalidatePath(page, 'page');
  revalidatePath('/sitemap.xml');
  return new Response(null, { status: 204 });
}
