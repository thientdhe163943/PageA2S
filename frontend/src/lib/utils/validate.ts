/** Giữ trùng với `domain/value-objects/password-policy.vo.ts` ở backend. */
export const PASSWORD_HINT = 'Ít nhất 8 ký tự, gồm cả chữ và số.';

export function passwordError(value: string): string | undefined {
  const ok =
    value.length >= 8 &&
    new TextEncoder().encode(value).length <= 72 &&
    /\p{L}/u.test(value) &&
    /\d/.test(value);
  return ok ? undefined : PASSWORD_HINT;
}

const normalizePhone = (value: string) =>
  value
    .normalize('NFKC') // chữ số và dấu cộng toàn hình của bàn phím tiếng Nhật
    .replace(/^(\s*(?:\+|00).*?)\(0\)/, '$1') // +44 (0)20…: số 0 trong ngoặc chỉ dùng khi gọi trong nước
    .replace(/[\s.()\p{Pd}]/gu, '')
    .replace(/^00(?=[1-9]\d{6,}$)/, '+')
    .replace(/^(\+840?|84(?=\d{9,10}$))/, '0')
    .replace(/^\+810/, '+81');

/** Giữ trùng với `domain/value-objects/phone.vo.ts` ở backend: số Việt Nam, hoặc số nước ngoài có mã quốc gia. */
export function phoneError(value: string): string | undefined {
  if (!value.trim()) return 'Nhập số điện thoại để chúng tôi gọi lại.';
  return /^(0(2\d{9}|[35789]\d{8})|\+[1-9]\d{7,14})$/.test(normalizePhone(value))
    ? undefined
    : 'Số điện thoại chưa đúng, ví dụ 0901 234 567 hoặc +81 90 1234 5678.';
}

/** Email không bắt buộc: chỉ báo lỗi khi đã nhập. */
export const optionalEmailError = (value: string): string | undefined =>
  !value.trim() || /^\S+@\S+\.\S+$/.test(value.trim()) ? undefined : 'Email cần có dạng ten@congty.vn.';
