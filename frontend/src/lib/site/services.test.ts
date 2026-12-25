import { describe, expect, it } from 'vitest';
import { serviceList } from './service-list';
import { faqGroups, serviceBySlug } from './services';

describe('nội dung dịch vụ', () => {
  it.each(serviceList.map((s) => s.slug))('%s có đủ nội dung và dịch vụ liên quan hợp lệ', (slug) => {
    const service = serviceBySlug(slug)!;
    expect(service.faqs.length).toBeGreaterThan(0);
    expect(service.related).not.toContain(slug);
    for (const related of service.related) expect(serviceBySlug(related)).toBeDefined();
  });

  it('trang hỏi đáp không lặp câu hỏi nào', () => {
    const questions = faqGroups((text) => text).flatMap(({ faqs }) => faqs.map(([question]) => question));
    expect(new Set(questions).size).toBe(questions.length);
  });
});
