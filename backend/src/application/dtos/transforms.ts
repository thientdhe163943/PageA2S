/** Dùng với @Transform của class-transformer. Giá trị không phải chuỗi giữ nguyên để validator báo lỗi. */
export const trim = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() : value;

/** Ô không bắt buộc bị để trống thì coi như không có giá trị. */
export const trimToNull = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() || null : value;

/** Danh sách chữ người dùng nhập: bỏ khoảng trắng thừa, mục trống và mục trùng (không phân biệt hoa thường). */
export const uniqueTexts = ({ value }: { value: unknown }): unknown => {
  if (!Array.isArray(value) || !value.every((item) => typeof item === 'string')) return value;
  const seen = new Map(value.map((item) => [item.trim().toLowerCase(), item.trim()]));
  seen.delete('');
  return [...seen.values()];
};
