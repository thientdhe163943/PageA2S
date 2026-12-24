'use client';

import { Search, Upload } from 'lucide-react';
import Image from 'next/image';
import { type DragEvent, type ReactNode, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ErrorMessage, LoadingMessage } from '@/components/ui/status-message';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useMediaLibrary, useUploadMedia } from '@/hooks/use-media';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import { IMAGE_TYPES } from '@/lib/utils/image-file';
import { mediaUrl } from '@/lib/utils/rich-content';
import type { MediaAsset } from '@/types/media';

/** Lưới ảnh kèm ô tìm và tải lên, dùng ở trang Thư viện ảnh và hộp chọn ảnh. `renderItem` vẽ phần quanh từng ảnh. */
export function MediaLibrary({
  renderItem,
  onUploaded,
}: {
  renderItem: (asset: MediaAsset, thumbnail: ReactNode) => ReactNode;
  onUploaded?: (assets: MediaAsset[]) => void;
}) {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const library = useMediaLibrary(useDebouncedValue(search.trim()));
  const upload = useUploadMedia();
  const assets = library.data?.pages.flatMap((page) => page.data) ?? [];
  const uploadErrors = upload.error ? [t(upload.error.message)] : (upload.data?.errors ?? []);

  function send(files: File[]) {
    if (files.length > 0 && !upload.isPending) {
      upload.mutate(files, { onSuccess: ({ saved }) => onUploaded?.(saved) });
    }
  }
  function handleDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    send([...event.dataTransfer.files]);
  }

  return (
    <div
      className={cn('grid gap-4', dragging && 'outline-2 outline-offset-8 outline-primary outline-dashed')}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-56 flex-1 sm:max-w-sm">
          <span className="sr-only">{t('Tìm theo tên file')}</span>
          <Search size={18} aria-hidden className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t('Tìm theo tên file')}
            className="min-h-11 w-full border border-border bg-surface pr-3 pl-10"
          />
        </label>
        <Button loading={upload.isPending} onClick={() => input.current?.click()} className="min-h-11 gap-2">
          <Upload size={17} aria-hidden />
          {upload.isPending ? t('Đang tải lên…') : t('Tải ảnh lên')}
        </Button>
        <input
          ref={input}
          type="file"
          multiple
          hidden
          accept={IMAGE_TYPES.join(',')}
          onChange={(event) => {
            send([...(event.target.files ?? [])]);
            event.target.value = '';
          }}
        />
        <p className="text-sm text-muted">
          {t('JPEG, PNG hoặc WebP, tối đa 10 MB mỗi ảnh. Kéo thả vào đây cũng được.')}
        </p>
      </div>

      {uploadErrors.length > 0 && (
        <ul role="alert" className="grid gap-1 text-sm text-danger">
          {uploadErrors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}

      {library.isPending ? (
        <LoadingMessage />
      ) : library.isError ? (
        <ErrorMessage message={library.error.message} onRetry={() => void library.refetch()} />
      ) : assets.length === 0 ? (
        <p className="py-14 text-center text-muted">
          {search
            ? t('Không có ảnh nào khớp tên này.')
            : t('Thư viện chưa có ảnh. Tải ảnh đầu tiên lên để dùng trong bài viết.')}
        </p>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
          {assets.map((asset) => (
            <li key={asset.id}>
              {renderItem(
                asset,
                <Image
                  src={mediaUrl(asset.fileName)}
                  alt={asset.originalName}
                  width={300}
                  height={214}
                  className="aspect-7/5 w-full bg-background object-cover"
                />,
              )}
            </li>
          ))}
        </ul>
      )}
      {library.hasNextPage && (
        <Button
          variant="secondary"
          loading={library.isFetchingNextPage}
          onClick={() => void library.fetchNextPage()}
          className="justify-self-center"
        >
          {t('Xem thêm ảnh')}
        </Button>
      )}
    </div>
  );
}
