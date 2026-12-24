import type { Metadata } from 'next';
import { company } from '@/lib/site/company';
import type { Lang } from '@/types/lang';
import './globals.css';
import { Providers } from './providers';

export const rootMetadata: Metadata = {
  title: { default: company.name, template: `%s | ${company.name}` },
};

/**
 * Khung HTML chung. Mỗi nhóm trang có root layout riêng vì website lấy `lang` từ địa chỉ trang, còn trang quản trị lấy
 * từ cookie.
 */
export const RootDocument = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
  <html lang={lang} data-scroll-behavior="smooth">
    <body>
      <Providers>{children}</Providers>
    </body>
  </html>
);
