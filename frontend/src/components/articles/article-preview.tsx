import Image from 'next/image';
import { useState } from 'react';
import { ArticleBody, VideoFrame } from '@/components/shared/article-body';
import { useI18n } from '@/lib/i18n/lang-provider';
import { clientMessages } from '@/lib/i18n/messages';
import { createTranslator } from '@/lib/i18n/translator';
import { categoryLabel, coverOf } from '@/lib/site/articles';
import { cn } from '@/lib/utils/cn';
import { formatDate } from '@/lib/utils/format';
import { toVideoEmbed } from '@/lib/utils/video';
import type { ArticleRequest } from '@/types/articles';
import type { Lang } from '@/types/lang';

const DEVICES = [
  { label: 'Máy tính', width: 900 },
  { label: 'Máy tính bảng', width: 650 },
  { label: 'Di động', width: 375 },
];

/** Xem bài gần như khách sẽ thấy, theo ba cỡ màn hình. */
export function ArticlePreview({ article, lang }: { article: ArticleRequest; lang: Lang }) {
  const [device, setDevice] = useState(DEVICES[0]);
  const { t } = useI18n();
  /** Chữ của trang bài viết theo ngôn ngữ của bài, không theo ngôn ngữ quản trị. */
  const tArticle = createTranslator(clientMessages(lang));
  const cover = coverOf(article.coverImage);
  const video = article.videoUrl && toVideoEmbed(article.videoUrl);
  const author = [article.authorName, article.authorTitle].filter(Boolean).join(', ');

  return (
    <div className="grid gap-4">
      <div role="group" aria-label={t('Cỡ màn hình')} className="flex flex-wrap justify-center gap-2">
        {DEVICES.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={item === device}
            onClick={() => setDevice(item)}
            className={cn(
              'min-h-10 border border-border bg-surface px-4 text-sm font-medium',
              item === device && 'border-primary bg-primary text-on-primary',
            )}
          >
            {t(item.label)}
          </button>
        ))}
      </div>
      <article
        className="site mx-auto w-full overflow-hidden border border-border bg-white text-copy"
        style={{ maxWidth: device.width }}
      >
        <header className="grid gap-4 p-6 pt-8 [container-type:inline-size]">
          <p className="font-semibold text-gold-deep">{tArticle(categoryLabel(article.category))}</p>
          <h1 className="text-[clamp(30px,6cqi,48px)] leading-[1.18] font-light tracking-[-0.02em] text-balance text-ink">
            {article.title || t('Chưa có tiêu đề')}
          </h1>
          <p className="text-soft">
            {[author, formatDate(article.publishedAt ?? new Date().toISOString(), lang)]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </header>
        {cover && (
          <div className="relative aspect-video w-full">
            <Image {...cover} alt="" fill sizes="900px" className="object-cover" />
          </div>
        )}
        <div className="mx-auto grid max-w-[788px] gap-10 p-6 pb-12">
          {video && <VideoFrame src={video} title={tArticle('Video')} />}
          <ArticleBody content={article.content} lang={lang} />
          {lang === 'vi' && article.tags.length > 0 && (
            <p className="text-soft">
              <span className="font-semibold text-ink">{tArticle('Chủ đề:')}</span> {article.tags.join(', ')}
            </p>
          )}
        </div>
      </article>
    </div>
  );
}
