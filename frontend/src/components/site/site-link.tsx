'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { localePath } from '@/lib/i18n/lang';
import { useI18n } from '@/lib/i18n/lang-provider';

export type SiteLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { href: string };

/** Link giữa các trang công khai, giữ nguyên ngôn ngữ đang xem. */
export function SiteLink({ href, ...rest }: SiteLinkProps) {
  const { lang } = useI18n();
  return <Link href={localePath(lang, href)} {...rest} />;
}
