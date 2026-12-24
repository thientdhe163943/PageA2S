'use client';

import { ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { MediaPicker } from '@/components/media/media-picker';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n/lang-provider';
import { ARTICLE_COVERS, coverOf } from '@/lib/site/articles';

/** Ảnh đại diện: chọn từ thư viện, tải ảnh mới, hoặc dùng một ảnh có sẵn của website. */
export function CoverField({
  value,
  onChange,
  error,
  label,
  hint,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
  hint?: string;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const cover = coverOf(value);

  function choose(next: string) {
    onChange(next);
    setOpen(false);
  }

  return (
    <div className="grid gap-2">
      <p className="text-sm font-medium">{label ?? t('Ảnh đại diện')}</p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative grid aspect-video w-full place-items-center overflow-hidden border border-dashed border-border bg-background text-sm text-muted hover:border-primary"
      >
        {cover ? (
          <Image {...cover} alt={t('Ảnh đại diện đang chọn')} fill sizes="400px" className="object-cover" />
        ) : (
          <span className="grid justify-items-center gap-2">
            <ImageIcon size={26} aria-hidden />
            {t('Chọn hoặc tải ảnh lên')}
          </span>
        )}
      </button>
      {cover && (
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setOpen(true)}>
            {t('Đổi ảnh')}
          </Button>
          <Button variant="secondary" onClick={() => onChange('')}>
            {t('Bỏ ảnh')}
          </Button>
        </div>
      )}
      {(error || hint) && (
        <p className={`text-sm ${error ? 'text-danger' : 'text-muted'}`}>{error ? t(error) : hint}</p>
      )}

      <MediaPicker open={open} onClose={() => setOpen(false)} onSelect={([asset]) => choose(asset.fileName)}>
        <section aria-label={t('Ảnh có sẵn của website')} className="grid gap-2">
          <h3 className="font-semibold">{t('Ảnh có sẵn của website')}</h3>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
            {Object.entries(ARTICLE_COVERS).map(([key, { image, label }]) => (
              <li key={key}>
                <button type="button" onClick={() => choose(key)} className="block w-full text-left text-sm">
                  <Image src={image} alt="" sizes="160px" className="aspect-7/5 w-full object-cover" />
                  <span className="block truncate py-1">{t(label)}</span>
                </button>
              </li>
            ))}
          </ul>
          <h3 className="mt-2 font-semibold">{t('Thư viện ảnh')}</h3>
        </section>
      </MediaPicker>
    </div>
  );
}
