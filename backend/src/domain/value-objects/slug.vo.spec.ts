import { SLUG_MAX_LENGTH, SLUG_PATTERN, slugify } from './slug.vo.js';

describe('slugify', () => {
  it('bỏ dấu tiếng Việt và ký tự lạ', () => {
    expect(slugify('Đổi địa chỉ, đổi ngành nghề: việc cần làm!')).toBe(
      'doi-dia-chi-doi-nganh-nghe-viec-can-lam',
    );
    expect(slugify('  Nghị định 252/2026/NĐ-CP ')).toBe('nghi-dinh-252-2026-nd-cp');
    expect(slugify('???')).toBe('');
  });

  it('cắt tiêu đề dài ở ranh giới từ', () => {
    const slug = slugify('quyết toán thuế '.repeat(20));
    expect(slug.length).toBeLessThanOrEqual(SLUG_MAX_LENGTH);
    expect(slug).toMatch(SLUG_PATTERN);
    expect(slug).toMatch(/-(quyet|toan|thue)$/);
  });
});
