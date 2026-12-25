import { describe, expect, it } from 'vitest';
import { countUp } from './count-up';

describe('countUp', () => {
  it.each([
    ['1.200+', '0+', '600+'],
    ['2.000.000+', '0+', '1.000.000+'],
    ['12,500', '0', '6,250'],
    ['98%', '0%', '49%'],
    ['4,9/5', '0,0/5', '2,5/5'],
    ['Hơn 15 năm', 'Hơn 0 năm', 'Hơn 8 năm'],
  ])('%s giữ dấu phân cách và chữ hai bên', (value, start, half) => {
    const at = countUp(value)!;
    expect([at(0), at(0.5), at(1)]).toEqual([start, half, value]);
  });

  it.each(['[XX]', '[XX]%', ''])('không có số thì đứng yên: "%s"', (value) => {
    expect(countUp(value)).toBeNull();
  });
});
