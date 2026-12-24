/** Đổi chữ tiếng Việt thành dạng không dấu nối bằng gạch ngang, giống `slug.vo.ts` ở backend. */
export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replaceAll('đ', 'd')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
