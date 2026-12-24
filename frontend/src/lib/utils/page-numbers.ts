/** Các số trang cần hiện: trang đầu, trang cuối và quanh trang đang mở. `null` là chỗ rút gọn. */
export function pageNumbers(page: number, totalPages: number): (number | null)[] {
  const shown = [...new Set([1, page - 1, page, page + 1, totalPages])].filter((n) => n >= 1 && n <= totalPages);
  return shown.flatMap((n, i) => {
    const gap = i === 0 ? 1 : n - shown[i - 1];
    if (gap === 2) return [n - 1, n]; // chỉ thiếu một trang thì hiện luôn trang đó
    return gap > 2 ? [null, n] : [n];
  });
}
