import { describe, expect, it } from 'vitest';
import { localePath, splitLang } from './lang';

describe('đường dẫn theo ngôn ngữ', () => {
  it('thêm tiền tố, tiếng Việt và link ra ngoài giữ nguyên', () => {
    expect(localePath('vi', '/lien-he')).toBe('/lien-he');
    expect(localePath('en', '/lien-he')).toBe('/en/lien-he');
    expect(localePath('ja', '/')).toBe('/ja');
    expect(localePath('en', '/#nganh-nghe')).toBe('/en#nganh-nghe');
    expect(localePath('ja', '/en/lien-he')).toBe('/en/lien-he');
    expect(localePath('en', '#lien-he')).toBe('#lien-he');
    expect(localePath('en', 'https://example.com/')).toBe('https://example.com/');
  });

  it('tách tiền tố, không nhầm với đường dẫn chỉ bắt đầu giống', () => {
    expect(splitLang('/en')).toEqual({ lang: 'en', path: '/' });
    expect(splitLang('/vi/tin-tuc/a')).toEqual({ lang: 'vi', path: '/tin-tuc/a' });
    expect(splitLang('/english')).toEqual({ lang: 'vi', path: '/english' });
    expect(splitLang('/')).toEqual({ lang: 'vi', path: '/' });
  });
});
