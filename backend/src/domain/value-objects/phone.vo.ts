/**
 * Số Việt Nam: di động 10 chữ số hoặc số bàn 11 chữ số (đầu 02).
 * Số nước ngoài: dấu cộng, mã quốc gia rồi số máy, tổng cộng 8 đến 15 chữ số theo chuẩn E.164.
 * Frontend giữ bản sao ở `lib/utils/validate.ts`.
 */
export const PHONE_PATTERN = /^(0(2\d{9}|[35789]\d{8})|\+[1-9]\d{7,14})$/;

/** Bỏ dấu ngăn cách, đưa 00 đầu số về dấu cộng và +84/84 về 0, để cùng một số luôn được lưu giống nhau. */
export const normalizePhone = (value: string): string =>
  value
    .normalize('NFKC') // chữ số và dấu cộng toàn hình của bàn phím tiếng Nhật
    .replace(/^(\s*(?:\+|00).*?)\(0\)/, '$1') // +44 (0)20…: số 0 trong ngoặc chỉ dùng khi gọi trong nước
    .replace(/[\s.()\p{Pd}]/gu, '')
    .replace(/^00(?=[1-9]\d{6,}$)/, '+')
    .replace(/^(\+840?|84(?=\d{9,10}$))/, '0')
    .replace(/^\+810/, '+81');
