import Form from 'next/form';
import { Icon } from '@/components/site/icons';
import { SiteLink } from '@/components/site/site-link';
import { localePath } from '@/lib/i18n/lang';
import { getI18n } from '@/lib/i18n/server';
import { PATHS, servicePath } from '@/lib/site/navigation';
import { serviceList } from '@/lib/site/service-list';
import { cn } from '@/lib/utils/cn';

/** Một ô nền xám ở cột bên phải, tiêu đề có vạch màu phía sau. */
export const SidebarBox = ({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <section className={cn('bg-mist p-[clamp(20px,1.8vw,26px)]', className)}>
    <h2 className="mb-4 flex items-center gap-3 text-[23px] leading-snug font-bold text-ink after:h-0.5 after:w-11 after:flex-none after:bg-gold">
      {title}
    </h2>
    {children}
  </section>
);

/** Cột bên phải của trang tin tức và trang bài viết: ô tìm kiếm, danh sách dịch vụ, rồi tới `children`. */
export async function NewsSidebar({ search, children }: { search?: string; children?: React.ReactNode }) {
  const { lang, t } = await getI18n();
  return (
    <aside className="flex flex-col gap-7">
      <SidebarBox title={t('Tìm kiếm')}>
        <Form action={localePath(lang, PATHS.newsSearch)} role="search" className="flex">
          <input
            key={search}
            type="search"
            name="q"
            required
            maxLength={100}
            defaultValue={search}
            aria-label={t('Tìm bài viết')}
            placeholder={t('Tìm bài viết')}
            className="h-[58px] min-w-0 flex-1 bg-white px-5 text-ink placeholder:text-soft focus-visible:-outline-offset-2"
          />
          <button
            type="submit"
            aria-label={t('Tìm kiếm')}
            className="flex w-[60px] flex-none items-center justify-center bg-navy text-white transition-colors hover:bg-gold hover:text-ink"
          >
            <Icon name="search" className="size-6" />
          </button>
        </Form>
      </SidebarBox>
      <SidebarBox title={t('Dịch vụ của chúng tôi')}>
        <ul>
          {serviceList.map(({ slug, name }) => (
            <li key={slug}>
              <SiteLink
                href={servicePath(slug)}
                className="flex min-h-11 items-center text-copy transition-[color,translate] duration-200 hover:translate-x-1.5 hover:text-gold-deep"
              >
                {t(name)}
              </SiteLink>
            </li>
          ))}
        </ul>
      </SidebarBox>
      {children}
    </aside>
  );
}
