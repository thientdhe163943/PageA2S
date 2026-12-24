import type { MetadataRoute } from 'next';
import { isReadyToPublish } from '@/lib/site/company';
import { SITE_URL } from '@/lib/site/seo';

/** Thông tin công ty còn chỗ trống thì chưa cho máy tìm kiếm lập chỉ mục. */
export default function robots(): MetadataRoute.Robots {
  if (!isReadyToPublish) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/login', '/profile', '/change-password'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
