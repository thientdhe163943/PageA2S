'use client';

import { usePathname } from 'next/navigation';
import { type MouseEvent, useCallback, useState } from 'react';
import { LangFlag } from '@/components/shared/lang-flag';
import { splitLang } from '@/lib/i18n/lang';
import { company, contactLinks } from '@/lib/site/company';
import { MAIN_NAV, type NavEntry, type NavLink, PATHS } from '@/lib/site/navigation';
import { cn } from '@/lib/utils/cn';
import { BrandLogo } from './brand-logo';
import { Icon } from './icons';
import { useI18n } from '@/lib/i18n/lang-provider';
import { LanguageLinks } from './language-switcher';
import { goldButton, MovingArrow } from './links';
import { LogoIntro } from './logo-intro';
import { SiteLink } from './site-link';

/** Đường dẫn trang đang xem, đã bỏ phần ngôn ngữ để so được với các mục menu. */
const useSitePath = () => splitLang(usePathname()).path;

const LANG_MENU = 'lang';

const isActive = (href: string, pathname: string) =>
  href === PATHS.home
    ? pathname === href
    : !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`));

/** Link tới một mục ngay trong trang đang xem dùng thẻ thường, để trình duyệt phát sự kiện hashchange. */
const NavAnchor = ({ href, ...rest }: React.ComponentProps<'a'> & { href: string }) => {
  const pathname = useSitePath();
  return href.startsWith('/#') && pathname === '/' ? (
    <a href={href.slice(1)} {...rest} />
  ) : (
    <SiteLink href={href} {...rest} />
  );
};

export function SiteHeader() {
  const { lang, t } = useI18n();
  const pathname = useSitePath();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === PATHS.home;
  /** Lượt màn mở đang chạy: 0 là lúc tải trang chủ, từ 1 là những lần bấm về trang chủ. */
  const [intro, setIntro] = useState(isHome ? 0 : null);
  const endIntro = useCallback(() => setIntro(null), []);
  const dropdown = MAIN_NAV.find((entry) => entry.label === openMenu);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  /** Về đầu trang chủ kèm màn mở. Bấm kèm phím để mở tab mới thì trang này đứng yên. */
  const goHome = (event: MouseEvent) => {
    closeAll();
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setIntro((intro ?? 0) + 1);
  };

  return (
    <>
      <header
        onMouseLeave={() => setOpenMenu(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') closeAll();
        }}
        className={cn(
          'sticky top-0 z-30 border-b print:static',
          isHome ? 'border-ink-line bg-ink text-white' : 'border-line bg-white text-ink',
        )}
      >
        <div className="site-wrap flex min-h-[76px] items-center justify-between gap-3">
          <SiteLink href={PATHS.home} onClick={goHome}>
            <BrandLogo onDark={isHome} />
          </SiteLink>

          <nav aria-label={t('Menu chính')} className="hidden gap-3 whitespace-nowrap desk:flex xl:gap-8">
            {MAIN_NAV.map((entry) => (
              <DesktopItem
                key={entry.label}
                entry={entry}
                active={isActive(entry.href, pathname)}
                accent={isHome ? 'text-gold' : 'text-gold-deep'}
                open={openMenu === entry.label}
                onOpen={() => setOpenMenu(entry.menu ? entry.label : null)}
                onToggle={() => setOpenMenu(openMenu === entry.label ? null : entry.label)}
                onNavigate={entry.href === PATHS.home ? goHome : closeAll}
              />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative max-desk:hidden">
              <button
                type="button"
                aria-label={t('Chọn ngôn ngữ')}
                aria-expanded={openMenu === LANG_MENU}
                onClick={() => setOpenMenu(openMenu === LANG_MENU ? null : LANG_MENU)}
                className="flex min-h-11 items-center gap-1.5 px-2 text-base font-medium whitespace-nowrap uppercase"
              >
                <LangFlag lang={lang} />
                {lang}
                <Icon
                  name="chevron"
                  stroke={2.2}
                  className={cn('size-3 transition-transform', openMenu === LANG_MENU && 'rotate-180')}
                />
              </button>
              {openMenu === LANG_MENU && (
                <div className="absolute top-full right-0 grid min-w-44 bg-navy py-2 text-white shadow-[0_18px_36px_rgba(6,22,43,0.34)] animate-drop">
                  <LanguageLinks className="flex min-h-11 items-center gap-2.5 px-5 text-base hover:bg-white/10 focus-visible:-outline-offset-2 aria-[current]:text-gold" />
                </div>
              )}
            </div>
            <SiteLink
              href={PATHS.contact}
              onClick={closeAll}
              className={cn(
                'inline-flex min-h-[46px] items-center border border-gold px-5 text-base font-semibold whitespace-nowrap transition-colors',
                isHome ? 'text-gold hover:bg-gold hover:text-ink' : 'bg-gold text-ink hover:brightness-110',
              )}
            >
              <span className="max-desk:hidden">{t('Đăng ký tư vấn')}</span>
              <span className="desk:hidden">{t('Tư vấn')}</span>
            </SiteLink>
            <button
              type="button"
              aria-label={mobileOpen ? t('Đóng menu') : t('Mở menu')}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="-mr-3 grid size-12 place-items-center desk:hidden"
            >
              <Icon name={mobileOpen ? 'close' : 'menu'} className="size-6" />
            </button>
          </div>
        </div>

        {dropdown?.menu && <Dropdown title={dropdown.label} menu={dropdown.menu} onNavigate={closeAll} />}
        {mobileOpen && <MobileMenu pathname={pathname} onNavigate={closeAll} onGoHome={goHome} />}
      </header>
      {intro !== null && <LogoIntro key={intro} onLoad={intro === 0} isReady={isHome} onDone={endIntro} />}
    </>
  );
}

function DesktopItem({
  entry,
  active,
  accent,
  open,
  onOpen,
  onToggle,
  onNavigate,
}: {
  entry: NavEntry;
  active: boolean;
  accent: string;
  open: boolean;
  onOpen: () => void;
  onToggle: () => void;
  onNavigate: (event: MouseEvent) => void;
}) {
  const { t } = useI18n();
  return (
    <div onMouseEnter={onOpen} className="flex items-center">
      <NavAnchor
        href={entry.href}
        onClick={onNavigate}
        aria-current={active ? 'page' : undefined}
        className="group relative flex min-h-12 items-center text-[17px] font-medium"
      >
        {t(entry.label)}
        <span
          aria-hidden
          className={cn(
            'absolute inset-x-0 bottom-0 h-0.5 origin-left bg-current transition-transform duration-200 group-hover:scale-x-100',
            accent,
            active || open ? 'scale-x-100' : 'scale-x-0',
          )}
        />
      </NavAnchor>
      {entry.menu && (
        <button
          type="button"
          aria-label={t('Mở danh sách {name}', { name: t(entry.label).toLowerCase() })}
          aria-expanded={open}
          onClick={onToggle}
          className="grid h-11 w-7 place-items-center"
        >
          <Icon
            name="chevron"
            stroke={2.2}
            className={cn('size-3 transition-transform', open && 'rotate-180')}
          />
        </button>
      )}
    </div>
  );
}

function Dropdown({
  title,
  menu,
  onNavigate,
}: {
  title: string;
  menu: { description: string; links: NavLink[] };
  onNavigate: () => void;
}) {
  const { t } = useI18n();
  return (
    <div className="absolute inset-x-0 top-full bg-navy text-white shadow-[0_28px_48px_rgba(6,22,43,0.34)] animate-drop max-desk:hidden">
      <div className="site-wrap grid grid-cols-[320px_minmax(0,1fr)] gap-18 pt-11 pb-13">
        <div className="flex flex-col gap-3.5">
          <p className="text-[34px] leading-tight font-light">{t(title)}</p>
          <p className="text-pale">{t(menu.description)}</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-12">
          {menu.links.map(({ label, href }) => (
            <li key={href}>
              <NavAnchor
                href={href}
                onClick={onNavigate}
                className="group flex min-h-[58px] items-center justify-between border-b border-navy-line text-xl"
              >
                {t(label)}
                <MovingArrow className="text-gold" />
              </NavAnchor>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({
  pathname,
  onNavigate,
  onGoHome,
}: {
  pathname: string;
  onNavigate: () => void;
  onGoHome: (event: MouseEvent) => void;
}) {
  const { t } = useI18n();
  return (
    <div
      data-nav-open
      className="absolute inset-x-0 top-full flex h-[calc(100dvh-77px)] flex-col overflow-y-auto border-t border-ink-line bg-ink px-5 pt-3 pb-8 text-white animate-drop desk:hidden"
    >
      <nav aria-label={t('Menu điện thoại')} className="flex flex-col">
        {MAIN_NAV.map(({ label, href }) => {
          const active = isActive(href, pathname);
          return (
            <NavAnchor
              key={href}
              href={href}
              onClick={href === PATHS.home ? onGoHome : onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex min-h-[62px] items-center justify-between border-b border-ink-line text-[25px] font-light',
                active && 'text-gold',
              )}
            >
              {t(label)}
              <Icon name="arrow" className={active ? undefined : 'text-[#8fa0b5]'} />
            </NavAnchor>
          );
        })}
      </nav>
      <div role="group" aria-label={t('Chọn ngôn ngữ')} className="mt-5 grid grid-cols-3 gap-2">
        <LanguageLinks className="flex min-h-12 items-center justify-center gap-2 border border-[#4a5b73] whitespace-nowrap max-[430px]:flex-col max-[430px]:gap-1 max-[430px]:py-2 font-medium aria-[current]:border-gold aria-[current]:text-gold" />
      </div>
      <div className="mt-5 flex flex-col gap-2.5">
        <SiteLink href={PATHS.contact} onClick={onNavigate} className={goldButton}>
          {t('Đăng ký tư vấn')}
        </SiteLink>
        <a
          href={contactLinks.phone}
          className="flex min-h-[54px] items-center justify-center border border-[#4a5b73] font-semibold"
        >
          {t('Gọi {phone}', { phone: company.phone })}
        </a>
      </div>
    </div>
  );
}
