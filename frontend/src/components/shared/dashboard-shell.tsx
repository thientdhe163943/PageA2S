'use client';

import {
  CircleUserRound,
  ExternalLink,
  House,
  Images,
  Inbox,
  KeyRound,
  LogOut,
  type LucideIcon,
  Menu,
  Newspaper,
  Users,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { AdminLanguageSelect } from '@/components/shared/admin-language-select';
import { BrandLogo } from '@/components/site/brand-logo';
import { useLogout } from '@/hooks/use-auth';
import { activeNavHref, canAccess, LABEL_BY_ROLE, NAV_ITEMS } from '@/lib/auth/routes';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import type { SessionUser } from '@/types/auth';

const ICONS: Record<(typeof NAV_ITEMS)[number]['icon'], LucideIcon> = {
  home: House,
  news: Newspaper,
  images: Images,
  inbox: Inbox,
  users: Users,
  profile: CircleUserRound,
  key: KeyRound,
};
const itemClass =
  'flex min-h-11 w-full items-center gap-3 px-3 text-left font-medium text-pale transition-colors hover:bg-navy hover:text-white focus-visible:outline-gold';

/** Khung trang quản trị. Sidebar cố định trên máy tính, là ngăn kéo trên màn hình hẹp. */
export function DashboardShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const logout = useLogout();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const isOpen = openOn === pathname; // sang trang khác thì ngăn kéo tự đóng
  const activeHref = activeNavHref(pathname);

  return (
    <div className="min-h-screen [--editor-top:calc(var(--header-height)+64px)] [--header-height:64px] lg:pl-66">
      {isOpen && (
        <button
          type="button"
          aria-label={t('Đóng menu')}
          onClick={() => setOpenOn(null)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-66 flex-col overflow-y-auto bg-ink p-4 text-white transition-[translate,visibility] duration-200 motion-reduce:transition-none',
          !isOpen && 'max-lg:invisible max-lg:-translate-x-full',
        )}
      >
        <div className="mb-6 flex items-center justify-between px-2 pt-2">
          <BrandLogo onDark />
          <button
            type="button"
            aria-label={t('Đóng menu')}
            onClick={() => setOpenOn(null)}
            className="grid size-10 place-items-center hover:bg-navy lg:hidden"
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        <nav aria-label={t('Điều hướng chính')} className="grid gap-1">
          {NAV_ITEMS.filter((item) => canAccess(user.role, item.href)).map(({ href, label, icon }) => {
            const Icon = ICONS[icon];
            const active = href === activeHref;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(itemClass, active && 'bg-gold text-ink hover:bg-gold hover:text-ink')}
              >
                <Icon size={20} aria-hidden />
                {t(label)}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto grid gap-1 pt-8">
          <Link href="/" target="_blank" className={itemClass}>
            <ExternalLink size={19} aria-hidden />
            {t('Xem website')}
          </Link>
          <button
            type="button"
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
            className={itemClass}
          >
            <LogOut size={19} aria-hidden />
            {t('Đăng xuất')}
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-35 flex h-(--header-height) items-center gap-3 border-b border-border bg-surface px-4 md:px-8">
        <button
          type="button"
          aria-label={t('Mở menu')}
          aria-expanded={isOpen}
          onClick={() => setOpenOn(pathname)}
          className="grid size-10 place-items-center hover:bg-background lg:hidden"
        >
          <Menu size={22} aria-hidden />
        </button>
        <div className="min-w-0 text-sm">
          <p className="truncate font-semibold">{user.fullName}</p>
          <p className="text-muted">{t(LABEL_BY_ROLE[user.role])}</p>
        </div>
        <div className="ml-auto flex-none">
          <AdminLanguageSelect />
        </div>
      </header>
      {/* Trang cần chỗ rộng (bảng bài viết, trình soạn) đánh dấu bằng data-wide. */}
      <main className="mx-auto max-w-5xl p-4 has-[[data-wide]]:max-w-[1440px] md:p-8">{children}</main>
    </div>
  );
}
