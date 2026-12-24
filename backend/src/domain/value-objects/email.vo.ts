/** Email luôn được so sánh và lưu ở dạng chữ thường, không có khoảng trắng hai đầu. */
export const normalizeEmail = (value: string): string => value.trim().toLowerCase();
