import { notFound } from 'next/navigation';

/** Đường dẫn không có trang nào: hiện trang 404 trong khung của website, đúng ngôn ngữ đang xem. */
export default function UnknownPage() {
  notFound();
}
