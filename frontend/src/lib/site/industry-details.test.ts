import { describe, expect, it } from 'vitest';
import { industries } from './industries';
import { industryBySlug } from './industry-details';
import { serviceList } from './service-list';

const asIs = (text: string) => text;

describe('nội dung ngành nghề', () => {
  it.each(industries.map((item) => item.slug))('%s có đủ nội dung và dịch vụ hợp lệ', (slug) => {
    const industry = industryBySlug(slug, asIs)!;
    expect(industry.focus).toHaveLength(3);
    expect(industry.faqs.length).toBeGreaterThan(0);
    for (const service of industry.services) expect(serviceList.map((item) => item.slug)).toContain(service);
  });

  it('đường dẫn lạ thì không có nội dung', () => {
    expect(industryBySlug('khong-co', asIs)).toBeUndefined();
  });
});
