import { isRichContentEmpty, parseRichContent, type RichNode, richContentText } from './rich-content.vo.js';
import { toVideoEmbed } from './video-embed.vo.js';

const FILE = '0f8fad5b-d9cb-469f-a165-70867728950e.webp';
const doc = (...content: unknown[]) => ({ type: 'doc', content });
const p = (...content: unknown[]) => ({ type: 'paragraph', content });
const text = (value: string, ...marks: unknown[]) => ({
  type: 'text',
  text: value,
  marks,
});

describe('parseRichContent', () => {
  it('bỏ định dạng và thuộc tính lạ, giữ chữ', () => {
    const parsed = parseRichContent(
      doc({
        ...p(
          text('a', { type: 'bold', attrs: { onclick: 'x' } }, { type: 'script' }),
          text('b', { type: 'link', attrs: { href: 'javascript:alert(1)' } }),
          text('c', {
            type: 'link',
            attrs: { href: '/lien-he', target: '_blank' },
          }),
          text('d', {
            type: 'textStyle',
            attrs: { color: 'red;background:url(x)' },
          }),
        ),
        attrs: { textAlign: 'center', style: 'position:fixed', indent: 99 },
      }),
    );
    expect(parsed?.content?.[0]).toEqual({
      type: 'paragraph',
      attrs: { textAlign: 'center', indent: 0 },
      content: [
        { type: 'text', text: 'a', marks: [{ type: 'bold' }] },
        { type: 'text', text: 'b' },
        {
          type: 'text',
          text: 'c',
          marks: [{ type: 'link', attrs: { href: '/lien-he' } }],
        },
        { type: 'text', text: 'd' },
      ],
    });
  });

  it('chỉ nhận ảnh trong thư viện và video YouTube, Vimeo', () => {
    const image = (src: string) => parseRichContent(doc({ type: 'image', attrs: { src, width: '500%' } }));
    expect(image(FILE)?.content?.[0].attrs).toEqual({
      src: FILE,
      caption: '',
      width: '100%',
      align: 'center',
      naturalWidth: 1200,
      naturalHeight: 800,
    });
    for (const src of ['https://evil.example/a.png', 'data:image/png;base64,AA', `../${FILE}`]) {
      expect(image(src)).toBeNull();
    }
    expect(parseRichContent(doc({ type: 'video', attrs: { src: 'https://evil.example' } }))).toBeNull();
  });

  it.each([
    ['không phải tài liệu', p(text('a'))],
    ['khối lạ', doc({ type: 'iframe' })],
    ['khối đặt sai chỗ', doc({ type: 'listItem', content: [p()] })],
    ['chữ nằm ngoài đoạn', doc(text('a'))],
    ['quá nhiều chữ', doc(p(text('a'.repeat(100_001))))],
    [
      'lồng quá sâu',
      doc(
        Array.from({ length: 30 }).reduce<unknown>(
          (inner) => ({ type: 'blockquote', content: [inner] }),
          p(),
        ),
      ),
    ],
  ])('từ chối %s', (_, input) => {
    expect(parseRichContent(input)).toBeNull();
  });
});

describe('đọc nội dung', () => {
  it('tách chữ giữa các khối nhưng không tách giữa chữ khác định dạng', () => {
    const content = parseRichContent(
      doc(p(text('kế '), text('to'), text('án', { type: 'bold' })), p(text('thuế'))),
    );
    expect(richContentText(content as RichNode)).toBe('kế toán thuế');
  });

  it('chỉ có dòng trống là chưa có nội dung, chỉ có ảnh thì đã có', () => {
    expect(isRichContentEmpty(doc(p(), { type: 'horizontalRule' }) as RichNode)).toBe(true);
    expect(isRichContentEmpty(doc({ type: 'image' }) as RichNode)).toBe(false);
  });
});

describe('toVideoEmbed', () => {
  const youtube = 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ';
  it.each([
    ['https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10s', youtube],
    ['https://youtu.be/dQw4w9WgXcQ?si=abc', youtube],
    ['https://m.youtube.com/shorts/dQw4w9WgXcQ', youtube],
    [youtube, youtube],
    ['https://vimeo.com/123456789', 'https://player.vimeo.com/video/123456789'],
    ['https://vimeo.com/123456789/abcdef1234', 'https://player.vimeo.com/video/123456789?h=abcdef1234'],
    [
      'https://player.vimeo.com/video/123456789?h=abcdef1234',
      'https://player.vimeo.com/video/123456789?h=abcdef1234',
    ],
    ['https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ', null],
    ['javascript:alert(1)//youtu.be/dQw4w9WgXcQ', null],
    ['không phải link', null],
  ])('%s', (input, expected) => {
    expect(toVideoEmbed(input)).toBe(expected);
  });
});
