import { industries } from './industries';
import { serviceList } from './service-list';

export const PATHS = {
  home: '/',
  about: '/gioi-thieu',
  services: '/dich-vu',
  industries: '/nganh-nghe',
  news: '/tin-tuc',
  newsSearch: '/tin-tuc/tim-kiem',
  contact: '/lien-he',
  faq: '/cau-hoi-thuong-gap',
  privacy: '/chinh-sach-bao-mat',
  terms: '/dieu-khoan-su-dung',
} as const;

export const servicePath = (slug: string) => `${PATHS.services}/${slug}`;
export const industryPath = (slug: string) => `${PATHS.industries}/${slug}`;
export const articlePath = (slug: string) => `${PATHS.news}/${slug}`;
export const categoryPath = (slug: string) => `${PATHS.news}/chuyen-muc/${slug}`;

export interface NavLink {
  label: string;
  href: string;
}

export interface NavEntry extends NavLink {
  /** Có thì mục này mở danh sách thả xuống trên máy tính. */
  menu?: { description: string; links: NavLink[] };
}

export const MAIN_NAV: NavEntry[] = [
  { label: 'Trang chủ', href: PATHS.home },
  { label: 'Giới thiệu', href: PATHS.about },
  {
    label: 'Dịch vụ',
    href: PATHS.services,
    menu: {
      description: 'Kế toán, thuế và tư vấn tài chính cho mọi giai đoạn của doanh nghiệp.',
      links: serviceList.map((s) => ({ label: s.name, href: servicePath(s.slug) })),
    },
  },
  {
    label: 'Ngành nghề',
    href: PATHS.industries,
    menu: {
      description: 'Mỗi ngành có loại chứng từ, cơ cấu chi phí và rủi ro thuế riêng.',
      links: industries.map((i) => ({ label: i.name, href: industryPath(i.slug) })),
    },
  },
  { label: 'Tin tức', href: PATHS.news },
  { label: 'Liên hệ', href: PATHS.contact },
];
