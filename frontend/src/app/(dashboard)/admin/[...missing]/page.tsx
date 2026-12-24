import { notFound } from 'next/navigation';

/** Đường dẫn quản trị không có trang nào: hiện trang 404 trong khung quản trị. */
export default function UnknownAdminPage() {
  notFound();
}
