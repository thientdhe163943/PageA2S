import { normalizePhone, PHONE_PATTERN } from './phone.vo.js';

const isValid = (value: string) => PHONE_PATTERN.test(normalizePhone(value));

describe('số điện thoại', () => {
  it.each([
    ['0901 234 567', '0901234567'],
    ['+84 901.234.567', '0901234567'],
    ['84901234567', '0901234567'],
    ['(028) 3822-1234', '02838221234'],
    ['+81 90-1234-5678', '+819012345678'],
    ['+81 090 1234 5678', '+819012345678'],
    ['＋８１ ９０－１２３４－５６７８', '+819012345678'],
    ['0081 90 1234 5678', '+819012345678'],
    ['+44 (0)20 7946 0958', '+442079460958'],
    ['+1 (415) 555-2671', '+14155552671'],
    ['+84 0901 234 567', '0901234567'],
  ])('chuẩn hóa %s', (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
    expect(isValid(input)).toBe(true);
  });

  it.each([
    '',
    '12345',
    '0123456789',
    '090123456',
    '09012345678',
    '+81 90',
    '+0123456789',
    '+1234567890123456',
    'không có số',
  ])('từ chối "%s"', (input) => expect(isValid(input)).toBe(false));

  it('giữ nguyên mảnh số bắt đầu bằng 00 để vẫn tìm được', () => {
    expect(normalizePhone('0012')).toBe('0012');
  });
});
