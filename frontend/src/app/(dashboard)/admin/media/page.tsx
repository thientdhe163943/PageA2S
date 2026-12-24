'use client';

import { Trash2 } from 'lucide-react';
import { MediaLibrary } from '@/components/media/media-library';
import { PageHeader } from '@/components/shared/page-header';
import { useDeleteMedia } from '@/hooks/use-media';
import { useI18n } from '@/lib/i18n/lang-provider';
import { mediaUrl } from '@/lib/utils/rich-content';
import type { MediaAsset } from '@/types/media';

export default function MediaPage() {
  const { t } = useI18n();
  const remove = useDeleteMedia();

  function handleDelete(asset: MediaAsset) {
    if (window.confirm(t('Xóa ảnh "{name}"? Không khôi phục được.', { name: asset.originalName })))
      remove.mutate(asset.id);
  }

  return (
    <div data-wide>
      <PageHeader title={t('Thư viện ảnh')} />
      {remove.error && (
        <p role="alert" className="mb-4 text-sm text-danger">
          {t(remove.error.message)}
        </p>
      )}
      <MediaLibrary
        renderItem={(asset, thumbnail) => (
          <figure className="overflow-hidden border border-border bg-surface">
            <a href={mediaUrl(asset.fileName)} target="_blank" title={t('Xem ảnh gốc')}>
              {thumbnail}
            </a>
            <figcaption className="flex items-center gap-1 py-1 pr-1 pl-3 text-sm">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{asset.originalName}</span>
                <span className="text-muted">
                  {asset.width} × {asset.height}
                </span>
              </span>
              <button
                type="button"
                title={t('Xóa ảnh')}
                aria-label={t('Xóa ảnh {name}', { name: asset.originalName })}
                disabled={remove.isPending}
                onClick={() => handleDelete(asset)}
                className="grid size-10 flex-none place-items-center text-danger hover:bg-danger/10"
              >
                <Trash2 size={17} aria-hidden />
              </button>
            </figcaption>
          </figure>
        )}
      />
    </div>
  );
}
