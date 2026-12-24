import { NodeViewWrapper, type ReactNodeViewProps } from '@tiptap/react';
import {
  AlignCenter,
  AlignHorizontalJustifyStart,
  AlignLeft,
  AlignRight,
  Captions,
  type LucideIcon,
  PanelLeft,
  PanelRight,
  Trash2,
} from 'lucide-react';
import Image from 'next/image';
import { type PointerEvent, useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n/lang-provider';
import { isMediaFile, mediaUrl } from '@/lib/utils/rich-content';

interface Position {
  value: string;
  label: string;
  icon: LucideIcon;
}
const IMAGE_POSITIONS: Position[] = [
  { value: 'float-left', label: 'Ảnh bên trái, chữ bao bên phải', icon: PanelLeft },
  { value: 'center', label: 'Ảnh ở giữa', icon: AlignCenter },
  { value: 'float-right', label: 'Ảnh bên phải, chữ bao bên trái', icon: PanelRight },
  { value: 'left', label: 'Ảnh sát trái, không bao chữ', icon: AlignHorizontalJustifyStart },
];
const VIDEO_POSITIONS: Position[] = [
  { value: 'left', label: 'Căn trái', icon: AlignLeft },
  { value: 'center', label: 'Căn giữa', icon: AlignCenter },
  { value: 'right', label: 'Căn phải', icon: AlignRight },
];
const WIDTHS = ['33%', '50%', '75%', '100%'];
const CORNERS = ['nw', 'ne', 'sw', 'se'] as const;

/** Bề rộng vùng chữ mà phần trăm của ảnh được tính theo. */
function contentWidthOf(el: HTMLElement): number {
  const { paddingLeft, paddingRight } = getComputedStyle(el);
  return el.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
}

/** Ảnh và video trong trình soạn: bấm chọn để hiện thanh vị trí, kích thước, chú thích và bốn góc kéo. */
export function MediaNodeView({ node, updateAttributes, selected, deleteNode, editor }: ReactNodeViewProps) {
  const { t } = useI18n();
  const frame = useRef<HTMLDivElement>(null);
  const [resizing, setResizing] = useState<string | null>(null);
  const [captionOpen, setCaptionOpen] = useState(false);
  const isImage = node.type.name === 'image';
  const { src, caption, align, width } = node.attrs as Record<string, string>;
  const active = selected && editor.isEditable;

  /** Kéo góc: bề rộng hiện ngay trên khối, chỉ ghi vào tài liệu khi thả tay để hoàn tác là một bước. */
  function startResize(event: PointerEvent<HTMLSpanElement>, corner: (typeof CORNERS)[number]) {
    const outer = frame.current?.closest<HTMLElement>('.article-media');
    if (!outer?.parentElement) return;
    event.preventDefault();
    event.stopPropagation();
    const handle = event.currentTarget;
    const total = contentWidthOf(outer.parentElement);
    const startWidth = outer.offsetWidth;
    const startX = event.clientX;
    const direction = (corner.endsWith('e') ? 1 : -1) * (align === 'center' ? 2 : 1);
    let next = width;

    handle.setPointerCapture(event.pointerId);
    handle.onpointermove = (move) => {
      const pixels = startWidth + direction * (move.clientX - startX);
      next = `${Math.round(Math.min(100, Math.max(10, (pixels / total) * 100)))}%`;
      outer.style.width = next;
      setResizing(next);
    };
    handle.onpointerup = handle.onpointercancel = () => {
      handle.onpointermove = handle.onpointerup = handle.onpointercancel = null;
      setResizing(null);
      if (next !== width) updateAttributes({ width: next });
    };
  }

  return (
    <NodeViewWrapper as={isImage ? 'figure' : 'div'}>
      <div ref={frame} className="re-frame" data-selected={active || undefined} data-drag-handle>
        {isImage ? (
          <Image
            src={isMediaFile(src) ? mediaUrl(src) : src}
            alt={caption}
            width={Number(node.attrs.naturalWidth)}
            height={Number(node.attrs.naturalHeight)}
            unoptimized
            draggable={false}
          />
        ) : (
          <iframe src={src} title={t('Video')} tabIndex={-1} />
        )}
        {resizing && <span className="re-size">{resizing}</span>}
        {active &&
          CORNERS.map((corner) => (
            <span
              key={corner}
              className="re-handle"
              data-corner={corner}
              onPointerDown={(event) => startResize(event, corner)}
            />
          ))}
        {active && !resizing && (
          <div
            className="re-bubble"
            role="toolbar"
            aria-label={isImage ? t('Tùy chọn ảnh') : t('Tùy chọn video')}
          >
            {(isImage ? IMAGE_POSITIONS : VIDEO_POSITIONS).map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                title={t(label)}
                aria-label={t(label)}
                aria-pressed={align === value}
                onClick={() => updateAttributes({ align: value })}
              >
                <Icon size={17} aria-hidden />
              </button>
            ))}
            <span className="re-separator" />
            {WIDTHS.map((value) => (
              <button
                key={value}
                type="button"
                aria-label={t('Rộng {value}', { value })}
                aria-pressed={width === value}
                onClick={() => updateAttributes({ width: value })}
              >
                {value}
              </button>
            ))}
            <span className="re-separator" />
            {isImage && (
              <button
                type="button"
                title={t('Chú thích ảnh')}
                aria-label={t('Chú thích ảnh')}
                aria-pressed={captionOpen}
                onClick={() => setCaptionOpen(true)}
              >
                <Captions size={17} aria-hidden />
              </button>
            )}
            <button
              type="button"
              title={isImage ? t('Xóa ảnh') : t('Xóa video')}
              aria-label={isImage ? t('Xóa ảnh') : t('Xóa video')}
              className="text-danger"
              onClick={() => deleteNode()}
            >
              <Trash2 size={17} aria-hidden />
            </button>
          </div>
        )}
      </div>
      {captionOpen ? (
        <input
          autoFocus
          aria-label={t('Chú thích ảnh')}
          placeholder={t('Nhập chú thích, Enter để xong')}
          defaultValue={caption}
          maxLength={300}
          className="re-caption"
          onBlur={(event) => {
            updateAttributes({ caption: event.target.value.trim() });
            setCaptionOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== 'Escape') return;
            event.preventDefault();
            event.stopPropagation();
            event.currentTarget.blur();
          }}
        />
      ) : (
        caption && <figcaption onClick={() => setCaptionOpen(true)}>{caption}</figcaption>
      )}
    </NodeViewWrapper>
  );
}
