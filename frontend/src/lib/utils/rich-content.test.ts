import { describe, expect, it } from 'vitest';
import type { RichNode } from '@/types/articles';
import { articleHeadings, EMPTY_DOC, hasPendingImage, isDocEmpty, normalizeHref } from './rich-content';

const text = (value: string): RichNode => ({ type: 'text', text: value });
const heading = (level: number, ...content: RichNode[]): RichNode => ({
  type: 'heading',
  attrs: { level },
  content,
});
const doc = (...content: RichNode[]): RichNode => ({ type: 'doc', content });

describe('articleHeadings', () => {
  it('chỉ lấy tiêu đề lớn, nối chữ khác định dạng và bỏ tiêu đề trống', () => {
    const content = doc(heading(2, text('Kê khai '), text('đúng hạn')), heading(3, text('Con')), heading(2));
    expect(articleHeadings(content)).toEqual([{ id: 'ke-khai-dung-han', text: 'Kê khai đúng hạn' }]);
  });

  it('tiêu đề tiếng Nhật có id riêng, không trùng nhau', () => {
    const content = doc(
      heading(2, text('1月から5月までの期限')),
      heading(2, text('月ごとの準備')),
      heading(2, text('1月')),
    );
    expect(articleHeadings(content).map(({ id }) => id)).toEqual(['1月から5月までの期限', '月ごとの準備', '1月']);
  });
});

describe('trạng thái nội dung', () => {
  const image = (src: string): RichNode => ({ type: 'image', attrs: { src } });

  it('biết bài còn trống', () => {
    expect(isDocEmpty(EMPTY_DOC)).toBe(true);
    expect(isDocEmpty(doc({ type: 'paragraph', content: [text('  ')] }))).toBe(true);
    expect(isDocEmpty(doc({ type: 'callout', content: [{ type: 'paragraph', content: [text('a')] }] }))).toBe(false);
  });

  it('biết còn ảnh dán chưa tải lên', () => {
    const saved = image('0f8fad5b-d9cb-469f-a165-70867728950e.webp');
    expect(hasPendingImage(doc(saved))).toBe(false);
    expect(hasPendingImage(doc(saved, { type: 'columns', content: [image('data:image/png;base64,AA')] }))).toBe(true);
  });
});

describe('normalizeHref', () => {
  it.each([
    ['vov.vn/kinh-te', 'https://vov.vn/kinh-te'],
    [' https://vov.vn ', 'https://vov.vn'],
    ['/lien-he', '/lien-he'],
    ['a@congty.vn', 'mailto:a@congty.vn'],
    ['tel:0901234567', 'tel:0901234567'],
    ['//evil.example', null],
    ['javascript:alert(1)', null],
    ['hai chữ', null],
    ['', null],
  ])('%s', (input, expected) => {
    expect(normalizeHref(input)).toBe(expected);
  });
});
