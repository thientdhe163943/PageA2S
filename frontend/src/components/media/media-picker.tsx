'use client';

import { Check, X } from 'lucide-react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import type { MediaAsset } from '@/types/media';
import { MediaLibrary } from './media-library';

interface Props {
  multiple?: boolean;
  onClose: () => void;
  onSelect: (assets: MediaAsset[]) => void;
  /** Phần thêm phía trên thư viện, ví dụ các ảnh có sẵn của website. */
  children?: ReactNode;
}

/** Hộp chọn ảnh từ thư viện. Ảnh vừa tải lên được chọn sẵn. */
export function MediaPicker({ open, ...props }: Props & { open: boolean }) {
  const { t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-label={t('Chọn ảnh')}
      onClose={props.onClose}
      className="m-auto h-[min(760px,92dvh)] w-[min(1000px,94vw)] border border-border bg-surface p-0 text-foreground backdrop:bg-black/50"
    >
      {/* Chỉ dựng khi mở, để mỗi lần mở bắt đầu với lựa chọn trống. */}
      {open && <PickerBody {...props} />}
    </dialog>
  );
}

function PickerBody({ multiple, onClose, onSelect, children }: Props) {
  const { t } = useI18n();
  const [selected, setSelected] = useState<MediaAsset[]>([]);

  const add = (assets: MediaAsset[]) =>
    setSelected((current) => (multiple ? [...current, ...assets] : assets.slice(-1)));
  const toggle = (asset: MediaAsset) =>
    selected.some((s) => s.id === asset.id)
      ? setSelected(selected.filter((s) => s.id !== asset.id))
      : add([asset]);

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-border px-5 py-3">
        <h2 className="text-lg font-semibold">{multiple ? t('Chọn một hoặc nhiều ảnh') : t('Chọn ảnh')}</h2>
        <button
          type="button"
          aria-label={t('Đóng')}
          onClick={onClose}
          className="grid size-10 place-items-center hover:bg-background"
        >
          <X size={20} aria-hidden />
        </button>
      </header>
      <div className="grid flex-1 content-start gap-6 overflow-auto p-5">
        {children}
        <MediaLibrary
          onUploaded={add}
          renderItem={(asset, thumbnail) => {
            const order = selected.findIndex((s) => s.id === asset.id);
            return (
              <button
                type="button"
                aria-pressed={order >= 0}
                onClick={() => toggle(asset)}
                className={cn(
                  'relative block w-full text-left text-sm outline-offset-2',
                  order >= 0 && 'outline-3 outline-primary',
                )}
              >
                {thumbnail}
                {order >= 0 && (
                  <span className="absolute top-2 right-2 grid size-7 place-items-center bg-primary text-xs font-semibold text-on-primary">
                    {multiple ? order + 1 : <Check size={16} aria-hidden />}
                  </span>
                )}
                <span className="block truncate px-1 py-1.5">{asset.originalName}</span>
              </button>
            );
          }}
        />
      </div>
      <footer className="flex justify-end gap-2 border-t border-border px-5 py-3">
        <Button variant="secondary" onClick={onClose}>
          {t('Hủy')}
        </Button>
        <Button disabled={selected.length === 0} onClick={() => onSelect(selected)}>
          {multiple && selected.length > 1
            ? t('Chèn {count} ảnh', { count: selected.length })
            : t('Dùng ảnh này')}
        </Button>
      </footer>
    </div>
  );
}
