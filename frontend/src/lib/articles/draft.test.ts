import { describe, expect, it } from 'vitest';
import { localizeRequest, toDraft, toLocalInput, toRequest } from './draft';
import { displayStatusOf } from './status';

describe('bản nháp trong trình soạn', () => {
  it('ô trống thành null, thẻ tách theo dấu phẩy', () => {
    const request = toRequest({ ...toDraft(), title: ' Bài ', tags: 'thuế,  hóa đơn ,, ' });
    expect(request).toMatchObject({
      title: 'Bài',
      slug: null,
      coverImage: null,
      videoUrl: null,
      publishedAt: null,
      tags: ['thuế', 'hóa đơn'],
    });
  });

  it('ngày đăng đi qua ô nhập vẫn là cùng một thời điểm', () => {
    const iso = '2026-12-24T01:30:00.000Z';
    expect(toRequest({ ...toDraft(), publishedAt: toLocalInput(iso) }).publishedAt).toBe(iso);
  });
});

const makeDoc = (text: string) => ({
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
});

describe('bản dịch', () => {
  const draft = toDraft();
  const en = { title: ' Tax ', summary: '', content: draft.content, coverImage: '' };
  const withEn = { ...draft, title: 'Thuế', summary: 'Tóm tắt', content: makeDoc('Chữ'), translations: { ...draft.translations, en } };

  it('chỉ gửi bản dịch có nội dung', () => {
    expect(toRequest(withEn).translations).toEqual({ en: { ...en, title: 'Tax', coverImage: null } });
    expect(toRequest(draft).translations).toEqual({});
  });

  it('phần chưa dịch dùng bản tiếng Việt', () => {
    const request = toRequest(withEn);
    expect(localizeRequest(request, 'en')).toMatchObject({ title: 'Tax', summary: 'Tóm tắt', content: withEn.content });
    expect(localizeRequest(request, 'ja')).toBe(request);
  });
});

describe('displayStatusOf', () => {
  it('bài đã đăng có ngày ở tương lai là hẹn giờ', () => {
    const now = Date.parse('2026-12-24T00:00:00Z');
    const at = (publishedAt: string) => displayStatusOf({ status: 'PUBLISHED', publishedAt }, now);
    expect(at('2026-12-25T00:00:00Z')).toBe('SCHEDULED');
    expect(at('2026-12-23T00:00:00Z')).toBe('PUBLISHED');
    expect(displayStatusOf({ status: 'DRAFT', publishedAt: '2026-12-25T00:00:00Z' }, now)).toBe('DRAFT');
  });
});
