import { describe, expect, it } from 'vitest';
import { optionalEmailError, phoneError } from './validate';

describe('phoneError', () => {
  it.each([
    '0901234567',
    '090 123 4567',
    '+84 901 234 567',
    '84901234567',
    '024.3825.1234',
    '+81 90-1234-5678',
    '+81 090 1234 5678',
    '＋８１ ９０－１２３４－５６７８',
    '0081 90 1234 5678',
    '+44 (0)20 7946 0958',
    '+1 (415) 555-2671',
    '+84 0901 234 567',
  ])('nhận %s', (phone) => expect(phoneError(phone)).toBeUndefined());
  it.each([
    '',
    '12345',
    '0101234567',
    '09012345678',
    '090-1234-5678',
    '+81 90',
    '+0123456789',
    '+1234567890123456',
    'abc',
  ])('từ chối "%s"', (phone) => expect(phoneError(phone)).toBeDefined());
});

describe('optionalEmailError', () => {
  it('bỏ trống thì không báo lỗi, nhập sai thì báo', () => {
    expect(optionalEmailError(' ')).toBeUndefined();
    expect(optionalEmailError('an@congty.vn')).toBeUndefined();
    expect(optionalEmailError('an@congty')).toBeDefined();
  });
});
