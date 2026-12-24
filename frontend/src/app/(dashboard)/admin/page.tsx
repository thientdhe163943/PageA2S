'use client';

import { CalendarCheck, Eye, FileText, Images, type LucideIcon, Plus } from 'lucide-react';
import Link from 'next/link';
import { ArticleTable } from '@/components/articles/article-table';
import { buttonClass } from '@/components/ui/button';
import { ErrorMessage, LoadingMessage } from '@/components/ui/status-message';
import { useArticleOverview, useArticles } from '@/hooks/use-articles';
import { LOCALES } from '@/lib/i18n/lang';
import { useI18n } from '@/lib/i18n/lang-provider';
import { company } from '@/lib/site/company';
import { useAuthStore } from '@/stores/auth.store';

export default function OverviewPage() {
  const { t } = useI18n();
  const user = useAuthStore((s) => s.user);
  const overview = useArticleOverview();
  const recent = useArticles({ limit: 5 });

  return (
    <div data-wide className="grid gap-6">
      <section className="bg-ink px-6 py-7 text-white md:px-8">
        <h1 className="text-2xl font-semibold md:text-3xl">
          {t('Chào mừng trở lại, {name}!', { name: user?.fullName ?? '' })}
        </h1>
        <p className="mt-2 text-pale">
          {t('Quản lý bài viết, hình ảnh và nội dung cho website {company}.', { company: company.name })}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/admin/articles/new"
            className="inline-flex min-h-11 items-center gap-2 bg-gold px-5 font-semibold text-ink hover:bg-[#edc069]"
          >
            <Plus size={18} aria-hidden />
            {t('Thêm bài viết mới')}
          </Link>
          <Link
            href="/admin/media"
            className="inline-flex min-h-11 items-center gap-2 border border-navy-line px-5 font-semibold hover:bg-navy"
          >
            <Images size={18} aria-hidden />
            {t('Tải ảnh lên')}
          </Link>
        </div>
      </section>

      {overview.isError ? (
        <ErrorMessage message={overview.error.message} onRetry={() => void overview.refetch()} />
      ) : (
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-4">
          <Stat icon={FileText} label={t('Tổng bài viết')} value={overview.data?.total} />
          <Stat icon={CalendarCheck} label={t('Đã đăng')} value={overview.data?.published} />
          <Stat icon={Eye} label={t('Lượt xem trong 30 ngày')} value={overview.data?.viewsLast30Days} />
          <Stat icon={Images} label={t('Ảnh trong thư viện')} value={overview.data?.mediaCount} />
        </dl>
      )}

      <section className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">{t('Bài viết gần đây')}</h2>
          <Link href="/admin/articles" className={buttonClass('secondary')}>
            {t('Xem tất cả')}
          </Link>
        </div>
        {recent.isPending ? (
          <LoadingMessage />
        ) : recent.isError ? (
          <ErrorMessage message={recent.error.message} onRetry={() => void recent.refetch()} />
        ) : recent.data.data.length === 0 ? (
          <p className="border border-border bg-surface py-14 text-center text-muted">
            {t('Chưa có bài viết.')}
          </p>
        ) : (
          <ArticleTable articles={recent.data.data} />
        )}
      </section>
    </div>
  );
}

const Stat = ({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value?: number }) => {
  const { lang } = useI18n();
  return (
    <div className="flex items-center gap-4 border border-border bg-surface p-5">
      <span className="grid size-11 flex-none place-items-center bg-primary/10 text-primary">
        <Icon size={22} aria-hidden />
      </span>
      <div>
        <dt className="text-sm text-muted">{label}</dt>
        <dd className="text-2xl font-semibold tabular-nums">{value?.toLocaleString(LOCALES[lang]) ?? '…'}</dd>
      </div>
    </div>
  );
};
