import { localePath } from '@/lib/i18n/lang';
import { getI18n } from '@/lib/i18n/server';
import type { NavLink } from '@/lib/site/navigation';
import { SITE_URL } from '@/lib/site/seo';
import { JsonLd } from './json-ld';
import { SiteLink } from './site-link';

/** `parents` nhận nhãn tiếng Việt như khai báo ở menu, còn `current` là chữ đã đúng ngôn ngữ. */
export async function Breadcrumb({ parents, current }: { parents: NavLink[]; current: string }) {
  const { lang, t } = await getI18n();
  return (
    <nav aria-label={t('Đường dẫn')} className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-base">
      {parents.map(({ label, href }) => (
        <span key={href} className="contents">
          <SiteLink href={href} className="inline-flex min-h-8 items-center underline underline-offset-4">
            {t(label)}
          </SiteLink>
          <span aria-hidden>/</span>
        </span>
      ))}
      <span aria-current="page">{current}</span>
      <JsonLd
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: [
            ...parents.map(({ label, href }) => ({ label: t(label), href: localePath(lang, href) })),
            { label: current, href: undefined },
          ].map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.label,
            ...(item.href && { item: SITE_URL + item.href }),
          })),
        }}
      />
    </nav>
  );
}
