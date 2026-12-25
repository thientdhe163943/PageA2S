import Link from 'next/link';
import { LOGIN_PATH } from '@/lib/auth/routes';
import { getI18n } from '@/lib/i18n/server';
import { company, isFilled } from '@/lib/site/company';
import { type NavLink, PATHS, servicePath } from '@/lib/site/navigation';
import { serviceList } from '@/lib/site/service-list';
import { BrandLogo } from './brand-logo';
import { Icon } from './icons';
import { SiteLink } from './site-link';

const linkClass = 'flex min-h-9 items-center text-base text-pale transition-colors hover:text-white';

const serviceLinks = serviceList.map((s) => ({ label: s.name, href: servicePath(s.slug) }));

const COLUMNS: { title: string; links: NavLink[] }[] = [
  { title: 'Dịch vụ', links: serviceLinks.slice(0, 4) },
  { title: 'Tư vấn', links: serviceLinks.slice(4) },
  {
    title: 'Công ty',
    links: [
      { label: 'Giới thiệu', href: PATHS.about },
      { label: 'Ngành nghề', href: PATHS.industries },
      { label: 'Tin tức', href: PATHS.news },
      { label: 'Câu hỏi thường gặp', href: PATHS.faq },
      { label: 'Liên hệ', href: PATHS.contact },
    ],
  },
];

export async function SiteFooter() {
  const { t } = await getI18n();
  return (
    <footer className="border-t border-ink-line bg-ink text-pale">
      <div className="site-wrap pt-18 pb-8">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 pad:gap-x-8 pad:gap-y-10 desk:grid-cols-[1.5fr_1fr_1.25fr_.8fr] desk:gap-12">
          <div className="flex flex-col gap-3.5 max-pad:col-span-2">
            <div className="text-white">
              <BrandLogo onDark large />
            </div>
            <p className="font-semibold text-white">{t(company.slogan)}</p>
            <p className="max-w-[300px]">{t(company.description)}</p>
            <address className="text-base not-italic">
              {t(company.address)}
              {[company.phone, company.email].filter(isFilled).map((line) => (
                <span key={line} className="mt-2 flex items-center gap-2.5">
                  {line === company.phone && <Icon name="phone" className="text-gold animate-ring" />}
                  {line}
                </span>
              ))}
            </address>
          </div>
          {COLUMNS.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-3 font-semibold text-white">{t(title)}</h2>
              <ul className="flex flex-col gap-1">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <SiteLink href={href} className={linkClass}>
                      {t(label)}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-[clamp(36px,4vw,56px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-ink-line pt-6 text-[15px]">
          <p>
            © {new Date().getFullYear()} {t(company.legalName)}. {t('Mã số thuế')} {company.taxCode}
          </p>
          <div className="flex flex-wrap gap-x-6">
            <SiteLink href={PATHS.privacy} className={linkClass}>
              {t('Chính sách bảo mật')}
            </SiteLink>
            <SiteLink href={PATHS.terms} className={linkClass}>
              {t('Điều khoản sử dụng')}
            </SiteLink>
            <Link href={LOGIN_PATH} className={linkClass}>
              {t('Dành cho nhân viên')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
