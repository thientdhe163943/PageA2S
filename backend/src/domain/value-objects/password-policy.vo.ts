/** Frontend giữ bản sao của quy tắc này ở `lib/utils/validate.ts`. */
export const PasswordPolicy = {
  minLength: 8,
  // bcrypt chỉ dùng 72 byte đầu, phần dư bị bỏ qua âm thầm nên phải chặn.
  maxBytes: 72,

  isSatisfiedBy(value: string): boolean {
    return (
      value.length >= this.minLength &&
      new TextEncoder().encode(value).length <= this.maxBytes &&
      /\p{L}/u.test(value) &&
      /\d/.test(value)
    );
  },
};
