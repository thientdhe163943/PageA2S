import { Logger } from '@nestjs/common';
import { MyMemoryTranslatorAdapter, splitForTranslation } from './my-memory-translator.adapter.js';

const reply = (translatedText: string, responseStatus: number | string = 200, status = 200) =>
  new Response(JSON.stringify({ responseStatus, responseData: { translatedText } }), { status });

describe('MyMemoryTranslatorAdapter', () => {
  const fetchMock = vi.fn<(url: string) => Promise<Response>>();
  const queryOf = (call: number) => new URL(fetchMock.mock.calls[call][0]).searchParams;

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
    vi.spyOn(Logger.prototype, 'warn').mockImplementation(() => undefined);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('cắt đoạn dài theo câu, không vượt giới hạn và không mất chữ', () => {
    const sentence = 'Doanh nghiệp phải nộp tờ khai thuế giá trị gia tăng đúng thời hạn quy định.';
    const long = Array.from({ length: 12 }, () => sentence).join(' ');
    const parts = splitForTranslation(long);
    expect(parts.length).toBeGreaterThan(1);
    expect(parts.every((part) => Buffer.byteLength(part) <= 480 && part.endsWith('.'))).toBe(true);
    expect(parts.join(' ')).toBe(long);

    const noStops = Array.from({ length: 300 }, () => 'thuế').join(' ');
    const words = splitForTranslation(noStops);
    expect(words.every((part) => Buffer.byteLength(part) <= 480)).toBe(true);
    expect(words.join(' ')).toBe(noStops);
  });

  it('giữ khoảng trắng hai đầu, giải mã ký tự HTML, đoạn trùng chỉ gọi một lần', async () => {
    fetchMock.mockImplementation(async () => reply('Tom &amp; Jerry&#39;s'));
    const result = await new MyMemoryTranslatorAdapter().translate([' Xin chào ', 'Xin chào', '  '], 'en');
    expect(result).toEqual({ texts: [" Tom & Jerry's ", "Tom & Jerry's", '  '] });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(queryOf(0).get('langpair')).toBe('vi|en');
    expect(queryOf(0).has('de')).toBe(false);
  });

  it('gửi email khi có khai báo', async () => {
    fetchMock.mockImplementation(async () => reply('こんにちは'));
    await new MyMemoryTranslatorAdapter('dich@example.com').translate(['Xin chào'], 'ja');
    expect(queryOf(0).get('de')).toBe('dich@example.com');
  });

  it.each([
    ['mã 429', () => reply('', 429, 429), 'quota'],
    ['cảnh báo hết lượt', () => reply('MYMEMORY WARNING: YOU USED ALL AVAILABLE FREE TRANSLATIONS'), 'quota'],
    ['lỗi máy chủ', () => new Response('oops', { status: 500 }), 'unavailable'],
    ['trạng thái lỗi trong thân', () => reply('INVALID LANGUAGE PAIR', '403'), 'unavailable'],
  ])('%s', async (_name, response, failure) => {
    fetchMock.mockImplementation(async () => response());
    expect(await new MyMemoryTranslatorAdapter().translate(['Xin chào'], 'en')).toEqual({ failure });
  });

  it('mất mạng thì báo không dùng được', async () => {
    fetchMock.mockRejectedValue(new Error('mất mạng'));
    expect(await new MyMemoryTranslatorAdapter().translate(['Xin chào'], 'en')).toEqual({
      failure: 'unavailable',
    });
  });
});
