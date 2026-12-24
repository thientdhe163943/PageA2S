export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const SLUG_MAX_LENGTH = 120;

/** Đổi tiêu đề tiếng Việt thành đường dẫn không dấu. Trả chuỗi rỗng nếu không còn ký tự nào dùng được. */
export function slugify(value: string): string {
  const slug = value
    .toLowerCase()
    .replaceAll('đ', 'd')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (slug.length <= SLUG_MAX_LENGTH) return slug;
  // Cắt ở ranh giới từ để đường dẫn không kết thúc bằng một từ dở dang.
  const cut = slug.slice(0, SLUG_MAX_LENGTH + 1);
  const lastBreak = cut.lastIndexOf('-');
  return lastBreak > 0 ? cut.slice(0, lastBreak) : slug.slice(0, SLUG_MAX_LENGTH);
}
