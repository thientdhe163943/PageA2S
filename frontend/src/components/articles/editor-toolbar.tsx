import type { Editor } from '@tiptap/core';
import { useEditorState } from '@tiptap/react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Bold,
  ChevronDown,
  CircleHelp,
  ClipboardType,
  Columns2,
  Highlighter,
  ImagePlus,
  IndentDecrease,
  IndentIncrease,
  Italic,
  Link2,
  List,
  ListOrdered,
  type LucideIcon,
  Maximize2,
  Minimize2,
  Minus,
  Omega,
  PanelLeft,
  PanelRight,
  Quote,
  Redo2,
  RemoveFormatting,
  SlidersHorizontal,
  SquarePlus,
  Strikethrough,
  Table2,
  Trash2,
  Underline,
  Undo2,
  Video,
} from 'lucide-react';
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/field';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import { normalizeHref } from '@/lib/utils/rich-content';
import { toVideoEmbed } from '@/lib/utils/video';
import {
  BLOCK_FORMATS,
  calloutNode,
  changeIndent,
  columnsNode,
  currentFormat,
  deleteBlock,
  moveBlock,
} from './editor-commands';

const COLORS = [
  '#06162b',
  '#0e2f57',
  '#1f5fa8',
  '#0f766e',
  '#1b6b40',
  '#83621a',
  '#b45309',
  '#a3261c',
  '#9d174d',
  '#6b21a8',
  '#56606e',
  '#8a929e',
];
const CHARACTERS = [...'–—…•·“”‘’«»§¶©®™°±×÷≈≠≤≥½¼¾²³‰€£¥₫→←↑↓⇒✓✔✕★☆①②③④⑤■□●○'];
const SHORTCUTS: [string, string][] = [
  ['Ctrl + B, I, U', 'Đậm, nghiêng, gạch chân'],
  ['Ctrl + Shift + S', 'Gạch ngang chữ'],
  ['Ctrl + Alt + 2, 3, 4', 'Tiêu đề lớn, vừa, nhỏ'],
  ['Ctrl + Alt + 0', 'Đoạn văn'],
  ['Ctrl + Shift + 7, 8', 'Danh sách số, danh sách chấm'],
  ['Ctrl + Shift + B', 'Trích dẫn'],
  ['Ctrl + Shift + L, E, R', 'Căn trái, giữa, phải'],
  ['Tab, Shift + Tab', 'Đổi cấp mục trong danh sách'],
  ['Shift + Enter', 'Xuống dòng trong đoạn'],
  ['Ctrl + Z, Ctrl + Shift + Z', 'Hoàn tác, làm lại'],
];

export type MediaTarget = 'image' | 'image-left' | 'image-right';
type PopoverName = 'link' | 'video' | 'color' | 'characters' | 'help';

/** Hai hàng công cụ: hàng đầu luôn hiện, hàng sau ẩn được; con trỏ nằm trong bảng thì có thêm hàng cho bảng. */
export function EditorToolbar({
  editor,
  plainPaste,
  onPlainPasteChange,
  fullscreen,
  onFullscreenChange,
  onPickMedia,
}: {
  editor: Editor;
  plainPaste: boolean;
  onPlainPasteChange: (on: boolean) => void;
  fullscreen: boolean;
  onFullscreenChange: (on: boolean) => void;
  onPickMedia: (target: MediaTarget) => void;
}) {
  const { t } = useI18n();
  const [showMore, setShowMore] = useState(true);
  const [open, setOpen] = useState<PopoverName | null>(null);
  const [color, setColor] = useState('#a3261c');
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      format: currentFormat(e),
      bold: e.isActive('bold'),
      italic: e.isActive('italic'),
      underline: e.isActive('underline'),
      strike: e.isActive('strike'),
      highlight: e.isActive('highlight'),
      bulletList: e.isActive('bulletList'),
      orderedList: e.isActive('orderedList'),
      blockquote: e.isActive('blockquote'),
      link: e.isActive('link'),
      href: String(e.getAttributes('link').href ?? ''),
      left: e.isActive({ textAlign: 'left' }),
      center: e.isActive({ textAlign: 'center' }),
      right: e.isActive({ textAlign: 'right' }),
      table: e.isActive('table'),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });
  const chain = () => editor.chain().focus();
  const close = () => setOpen(null);
  const toggle = (name: PopoverName) => setOpen(open === name ? null : name);

  function pickColor(value: string) {
    setColor(value);
    chain().setColor(value).run();
  }

  return (
    <div
      // Bấm nút không được lấy tiêu điểm khỏi trình soạn, nếu không chữ gõ ngay sau đó bị mất.
      onMouseDown={(event) => {
        if ((event.target as HTMLElement).closest('button')) event.preventDefault();
      }}
      className="relative z-20 md:sticky md:top-(--editor-top) grid gap-1 border-b border-border bg-background p-2"
    >
      <Row label={t('Hàng công cụ chính')}>
        <select
          aria-label={t('Kiểu khối chữ')}
          value={state.format}
          onChange={(event) =>
            BLOCK_FORMATS.find((f) => f.value === event.target.value)
              ?.apply(chain())
              .run()
          }
          className="h-9 w-32 border border-border bg-surface px-2 text-sm"
        >
          {BLOCK_FORMATS.map(({ value, label }) => (
            <option key={value} value={value}>
              {t(label)}
            </option>
          ))}
        </select>
        <Tool label={t('Đậm')} icon={Bold} active={state.bold} onClick={() => chain().toggleBold().run()} />
        <Tool
          label={t('Nghiêng')}
          icon={Italic}
          active={state.italic}
          onClick={() => chain().toggleItalic().run()}
        />
        <Tool
          label={t('Gạch chân')}
          icon={Underline}
          active={state.underline}
          onClick={() => chain().toggleUnderline().run()}
        />
        <Tool
          label={t('Danh sách chấm')}
          icon={List}
          active={state.bulletList}
          onClick={() => chain().toggleBulletList().run()}
        />
        <Tool
          label={t('Danh sách đánh số')}
          icon={ListOrdered}
          active={state.orderedList}
          onClick={() => chain().toggleOrderedList().run()}
        />
        <Tool
          label={t('Trích dẫn')}
          icon={Quote}
          active={state.blockquote}
          onClick={() => chain().toggleBlockquote().run()}
        />
        <Tool
          label={t('Căn trái')}
          icon={AlignLeft}
          active={state.left}
          onClick={() => chain().toggleTextAlign('left').run()}
        />
        <Tool
          label={t('Căn giữa')}
          icon={AlignCenter}
          active={state.center}
          onClick={() => chain().toggleTextAlign('center').run()}
        />
        <Tool
          label={t('Căn phải')}
          icon={AlignRight}
          active={state.right}
          onClick={() => chain().toggleTextAlign('right').run()}
        />
        <Popover
          open={open === 'link'}
          onClose={close}
          trigger={
            <Tool label={t('Liên kết')} icon={Link2} active={state.link} onClick={() => toggle('link')} />
          }
        >
          <AddressForm
            label={t('Địa chỉ liên kết')}
            placeholder={t('https://… hoặc /lien-he')}
            initial={state.href}
            parse={normalizeHref}
            problem={t('Địa chỉ chưa đúng. Ví dụ: https://vov.vn hoặc /lien-he.')}
            onRemove={state.link ? () => chain().extendMarkRange('link').unsetLink().run() : undefined}
            onDone={close}
            onSubmit={(href) =>
              editor.state.selection.empty && !state.link
                ? chain()
                    .insertContent({ type: 'text', text: href, marks: [{ type: 'link', attrs: { href } }] })
                    .run()
                : chain().extendMarkRange('link').setLink({ href }).run()
            }
          />
        </Popover>
        <Tool label={t('Chèn ảnh')} icon={ImagePlus} onClick={() => onPickMedia('image')} />
        <Popover
          open={open === 'video'}
          onClose={close}
          trigger={<Tool label={t('Chèn video')} icon={Video} onClick={() => toggle('video')} />}
        >
          <AddressForm
            label={t('Link YouTube hoặc Vimeo')}
            placeholder="https://www.youtube.com/watch?v=…"
            initial=""
            parse={toVideoEmbed}
            problem={t('Chỉ nhận link video YouTube hoặc Vimeo.')}
            onDone={close}
            onSubmit={(src) => chain().insertContent({ type: 'video', attrs: { src } }).run()}
          />
        </Popover>
        <Tool
          label={t('Hiện hoặc ẩn hàng công cụ thứ hai')}
          icon={SlidersHorizontal}
          active={showMore}
          onClick={() => setShowMore(!showMore)}
        />
        <span className="ml-auto">
          <Tool
            label={fullscreen ? t('Thoát toàn màn hình (Esc)') : t('Toàn màn hình')}
            icon={fullscreen ? Minimize2 : Maximize2}
            active={fullscreen}
            onClick={() => onFullscreenChange(!fullscreen)}
          />
        </span>
      </Row>

      {showMore && (
        <Row label={t('Hàng công cụ phụ')}>
          <Tool
            label={t('Gạch ngang chữ')}
            icon={Strikethrough}
            active={state.strike}
            onClick={() => chain().toggleStrike().run()}
          />
          <Popover
            open={open === 'color'}
            onClose={close}
            trigger={
              <span className="inline-flex">
                <button
                  type="button"
                  title={t('Màu chữ')}
                  aria-label={t('Màu chữ')}
                  className={toolClass()}
                  onClick={() => pickColor(color)}
                >
                  <span
                    className="border-b-4 px-0.5 text-base leading-5 font-semibold"
                    style={{ borderColor: color }}
                  >
                    A
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={t('Chọn màu chữ')}
                  aria-expanded={open === 'color'}
                  className={cn(toolClass(), 'min-w-6 px-0')}
                  onClick={() => toggle('color')}
                >
                  <ChevronDown size={14} aria-hidden />
                </button>
              </span>
            }
          >
            <div className="grid grid-cols-6 gap-2">
              {COLORS.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-label={t('Màu {value}', { value })}
                  className="size-9 border border-border"
                  style={{ background: value }}
                  onClick={() => {
                    pickColor(value);
                    close();
                  }}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 text-sm">
              <button
                type="button"
                className="min-h-9 font-medium text-primary underline-offset-2 hover:underline"
                onClick={() => {
                  chain().unsetColor().run();
                  close();
                }}
              >
                {t('Bỏ màu')}
              </button>
              <label className="flex items-center gap-2">
                {t('Màu khác')}
                <input type="color" value={color} onChange={(event) => pickColor(event.target.value)} />
              </label>
            </div>
          </Popover>
          <Tool
            label={t('Tô sáng')}
            icon={Highlighter}
            active={state.highlight}
            onClick={() => chain().toggleHighlight().run()}
          />
          <Tool label={t('Đường kẻ ngang')} icon={Minus} onClick={() => chain().setHorizontalRule().run()} />
          <Tool
            label={t('Dán bỏ định dạng')}
            icon={ClipboardType}
            active={plainPaste}
            onClick={() => onPlainPasteChange(!plainPaste)}
          />
          <Tool
            label={t('Xóa định dạng')}
            icon={RemoveFormatting}
            onClick={() => chain().unsetAllMarks().clearNodes().run()}
          />
          <Popover
            open={open === 'characters'}
            onClose={close}
            trigger={<Tool label={t('Ký tự đặc biệt')} icon={Omega} onClick={() => toggle('characters')} />}
          >
            <div className="grid grid-cols-9 gap-1">
              {CHARACTERS.map((char) => (
                <button
                  key={char}
                  type="button"
                  aria-label={t('Chèn {value}', { value: char })}
                  className="grid size-8 place-items-center hover:bg-background"
                  onClick={() => {
                    chain().insertContent(char).run();
                    close();
                  }}
                >
                  {char}
                </button>
              ))}
            </div>
          </Popover>
          <Tool label={t('Giảm thụt lề')} icon={IndentDecrease} onClick={() => changeIndent(editor, -1)} />
          <Tool label={t('Tăng thụt lề')} icon={IndentIncrease} onClick={() => changeIndent(editor, 1)} />
          <Separator />
          <Tool
            label={t('Hai cột')}
            icon={Columns2}
            onClick={() => chain().insertContent(columnsNode()).run()}
          />
          <Tool label={t('Ảnh trái, chữ phải')} icon={PanelLeft} onClick={() => onPickMedia('image-left')} />
          <Tool
            label={t('Chữ trái, ảnh phải')}
            icon={PanelRight}
            onClick={() => onPickMedia('image-right')}
          />
          <Tool
            label={t('Chèn bảng')}
            icon={Table2}
            onClick={() => chain().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
          />
          <Tool
            label={t('Khung lưu ý')}
            icon={SquarePlus}
            onClick={() => chain().insertContent(calloutNode).run()}
          />
          <Separator />
          <Tool label={t('Chuyển khối lên')} icon={ArrowUp} onClick={() => moveBlock(editor, -1)} />
          <Tool label={t('Chuyển khối xuống')} icon={ArrowDown} onClick={() => moveBlock(editor, 1)} />
          <Tool label={t('Xóa khối')} icon={Trash2} onClick={() => deleteBlock(editor)} />
          <Separator />
          <Tool
            label={t('Hoàn tác')}
            icon={Undo2}
            disabled={!state.canUndo}
            onClick={() => chain().undo().run()}
          />
          <Tool
            label={t('Làm lại')}
            icon={Redo2}
            disabled={!state.canRedo}
            onClick={() => chain().redo().run()}
          />
          <Popover
            open={open === 'help'}
            onClose={close}
            trigger={<Tool label={t('Phím tắt')} icon={CircleHelp} onClick={() => toggle('help')} />}
          >
            <dl className="grid grid-cols-[auto_auto] gap-x-5 gap-y-1.5 text-sm whitespace-nowrap">
              {SHORTCUTS.map(([keys, action]) => (
                <div key={keys} className="contents">
                  <dt className="font-medium">{keys}</dt>
                  <dd className="text-muted">{t(action)}</dd>
                </div>
              ))}
            </dl>
          </Popover>
        </Row>
      )}

      {state.table && (
        <Row label={t('Công cụ bảng')}>
          <span className="px-1 text-sm font-medium">{t('Bảng:')}</span>
          <TextTool onClick={() => chain().addRowAfter().run()}>{t('Thêm hàng')}</TextTool>
          <TextTool onClick={() => chain().addColumnAfter().run()}>{t('Thêm cột')}</TextTool>
          <TextTool onClick={() => chain().deleteRow().run()}>{t('Xóa hàng')}</TextTool>
          <TextTool onClick={() => chain().deleteColumn().run()}>{t('Xóa cột')}</TextTool>
          <TextTool onClick={() => chain().mergeOrSplit().run()}>{t('Gộp hoặc tách ô')}</TextTool>
          <TextTool onClick={() => chain().toggleHeaderRow().run()}>{t('Hàng tiêu đề')}</TextTool>
          <TextTool onClick={() => chain().deleteTable().run()}>{t('Xóa bảng')}</TextTool>
        </Row>
      )}
    </div>
  );
}

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div role="toolbar" aria-label={label} className="flex flex-wrap items-center gap-0.5">
    {children}
  </div>
);

const Separator = () => <span aria-hidden className="mx-1 h-5 w-px bg-border" />;

const toolClass = (active?: boolean) =>
  cn(
    'inline-flex h-9 min-w-9 items-center justify-center px-2 text-sm transition-colors hover:bg-border/60 disabled:opacity-35',
    active && 'bg-primary text-on-primary hover:bg-primary-hover',
  );

function Tool({
  label,
  icon: Icon,
  active,
  disabled,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={toolClass(active)}
    >
      <Icon size={18} aria-hidden />
    </button>
  );
}

const TextTool = ({ onClick, children }: { onClick: () => void; children: ReactNode }) => (
  <button type="button" onClick={onClick} className={toolClass()}>
    {children}
  </button>
);

/** Hộp nhỏ dưới một nút công cụ, đóng khi bấm ra ngoài hoặc nhấn Esc. */
function Popover({
  open,
  onClose,
  trigger,
  children,
}: {
  open: boolean;
  onClose: () => void;
  trigger: ReactNode;
  children: ReactNode;
}) {
  const root = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) onClose();
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation(); // Esc đóng hộp này trước, chưa thoát toàn màn hình
      onClose();
    };
    // Nút ở gần mép phải: kéo hộp vào trong màn hình.
    const box = panel.current;
    const overflow = box ? box.getBoundingClientRect().right - (window.innerWidth - 12) : 0;
    if (box && overflow > 0) box.style.translate = `${-overflow}px`;

    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey, true);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey, true);
    };
  }, [open, onClose]);

  return (
    <span ref={root} className="relative inline-flex">
      {trigger}
      {open && (
        <div
          ref={panel}
          className="absolute top-full left-0 z-30 mt-1.5 max-w-[calc(100vw-24px)] overflow-auto border border-border bg-surface p-3 shadow-lg"
        >
          {children}
        </div>
      )}
    </span>
  );
}

function AddressForm({
  label,
  placeholder,
  initial,
  parse,
  problem,
  onSubmit,
  onRemove,
  onDone,
}: {
  label: string;
  placeholder: string;
  initial: string;
  parse: (value: string) => string | null;
  problem: string;
  onSubmit: (address: string) => void;
  onRemove?: () => void;
  onDone: () => void;
}) {
  const { t } = useI18n();
  const [error, setError] = useState<string>();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = parse(String(new FormData(event.currentTarget).get('address')));
    if (!address) return setError(problem);
    onSubmit(address);
    onDone();
  }

  return (
    <form onSubmit={handleSubmit} className="grid w-80 max-w-full gap-3">
      <TextField
        label={label}
        name="address"
        defaultValue={initial}
        placeholder={placeholder}
        error={error}
        autoComplete="off"
        autoFocus
      />
      <div className="flex gap-2">
        <Button type="submit">{t('Áp dụng')}</Button>
        {onRemove && (
          <Button
            variant="secondary"
            onClick={() => {
              onRemove();
              onDone();
            }}
          >
            {t('Bỏ liên kết')}
          </Button>
        )}
      </div>
    </form>
  );
}
