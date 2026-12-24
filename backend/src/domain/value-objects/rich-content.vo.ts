import { MEDIA_FILE_PATTERN } from './media-file.vo.js';
import { toVideoEmbed } from './video-embed.vo.js';

/**
 * Nội dung bài viết là tài liệu JSON của trình soạn thảo. Chỉ các khối, định dạng và thuộc tính khai báo ở đây
 * được lưu; website dựng trang từ tài liệu này nên không có HTML nào của người dùng được chạy.
 * Thêm khối mới thì khai báo ở đây, ở trình soạn thảo và ở `ArticleBody` của frontend.
 */
export interface RichMark {
  type: string;
  attrs?: Record<string, unknown>;
}
export interface RichNode {
  type: string;
  attrs?: Record<string, unknown>;
  text?: string;
  marks?: RichMark[];
  content?: RichNode[];
}

const MAX_DEPTH = 20;
const MAX_NODES = 10_000;
const MAX_TEXT = 100_000;

const BLOCKS = [
  'paragraph',
  'heading',
  'bulletList',
  'orderedList',
  'blockquote',
  'codeBlock',
  'horizontalRule',
  'image',
  'video',
  'table',
  'columns',
  'callout',
];
const INLINE = ['text', 'hardBreak'];

/** Khối con được phép có trong từng loại khối. */
const CHILDREN: Record<string, string[]> = {
  doc: BLOCKS,
  paragraph: INLINE,
  heading: INLINE,
  bulletList: ['listItem'],
  orderedList: ['listItem'],
  listItem: BLOCKS,
  blockquote: BLOCKS,
  codeBlock: ['text'],
  horizontalRule: [],
  hardBreak: [],
  image: [],
  video: [],
  table: ['tableRow'],
  tableRow: ['tableCell', 'tableHeader'],
  tableCell: BLOCKS,
  tableHeader: BLOCKS,
  columns: ['column'],
  column: BLOCKS,
  callout: BLOCKS,
};

type Attrs = Record<string, unknown>;

const oneOf = <T>(allowed: readonly T[], value: unknown, fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;
const integer = (value: unknown, min: number, max: number, fallback: number): number =>
  Number.isInteger(value) && (value as number) >= min && (value as number) <= max
    ? (value as number)
    : fallback;
const percent = (value: unknown): string => {
  const match = typeof value === 'string' ? /^(\d{1,3})%$/.exec(value) : null;
  return `${integer(match && Number(match[1]), 5, 100, 100)}%`;
};
const hexColor = (value: unknown): string | null =>
  typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : null;

const textBlock = (a: Attrs): Attrs => ({
  textAlign: oneOf(['left', 'center', 'right', 'justify'], a.textAlign, null as string | null),
  indent: integer(a.indent, 0, 8, 0),
});
const cell = (a: Attrs): Attrs => ({
  colspan: integer(a.colspan, 1, 50, 1),
  rowspan: integer(a.rowspan, 1, 200, 1),
  colwidth:
    Array.isArray(a.colwidth) && a.colwidth.length <= 50
      ? a.colwidth.map((w) => integer(w, 20, 2000, 100))
      : null,
});

/** Giữ lại thuộc tính hợp lệ. Trả null khi thiếu thứ làm khối đó vô nghĩa (ảnh không có file, video lạ). */
const NODE_ATTRS: Record<string, (attrs: Attrs) => Attrs | null> = {
  paragraph: textBlock,
  heading: (a) => ({ level: oneOf([2, 3, 4], a.level, 2), ...textBlock(a) }),
  orderedList: (a) => ({ start: integer(a.start, 1, 100_000, 1) }),
  tableCell: cell,
  tableHeader: cell,
  image: (a) =>
    typeof a.src === 'string' && MEDIA_FILE_PATTERN.test(a.src)
      ? {
          src: a.src,
          caption: typeof a.caption === 'string' ? a.caption.trim().slice(0, 300) : '',
          width: percent(a.width),
          align: oneOf(['center', 'left', 'float-left', 'float-right'], a.align, 'center'),
          // Kích thước gốc, để website chừa đúng chỗ trước khi ảnh tải xong
          naturalWidth: integer(a.naturalWidth, 1, 4000, 1200),
          naturalHeight: integer(a.naturalHeight, 1, 4000, 800),
        }
      : null,
  video: (a) => {
    const src = typeof a.src === 'string' ? toVideoEmbed(a.src) : null;
    if (!src) return null;
    return {
      src,
      width: percent(a.width),
      align: oneOf(['center', 'left', 'right'], a.align, 'center'),
    };
  },
};

/** Link ra ngoài, email, điện thoại, hoặc trang trong website (`/lien-he`). */
const isSafeLink = (href: unknown): href is string =>
  typeof href === 'string' &&
  href.length <= 2000 &&
  (/^\/(?![/\\])/.test(href) || (/^(https?|mailto|tel):/i.test(href) && URL.canParse(href)));

/** Định dạng không hợp lệ thì bỏ, chữ vẫn giữ. */
function toMark(value: unknown): RichMark | null {
  if (!isObject(value)) return null;
  const attrs = isObject(value.attrs) ? value.attrs : {};
  switch (value.type) {
    case 'bold':
    case 'italic':
    case 'underline':
    case 'strike':
    case 'code':
    case 'highlight':
      return { type: value.type };
    case 'link':
      return isSafeLink(attrs.href) ? { type: 'link', attrs: { href: attrs.href } } : null;
    case 'textStyle': {
      const color = hexColor(attrs.color);
      return color ? { type: 'textStyle', attrs: { color } } : null;
    }
    default:
      return null;
  }
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Kiểm tra và làm sạch tài liệu gửi lên. Trả null nếu có khối lạ, sai cấu trúc hoặc quá lớn. */
export function parseRichContent(input: unknown): RichNode | null {
  let nodes = 0;
  let textLength = 0;

  const visit = (value: unknown, allowed: string[], depth: number): RichNode | null => {
    if (!isObject(value) || typeof value.type !== 'string' || !allowed.includes(value.type)) return null;
    if (depth > MAX_DEPTH || ++nodes > MAX_NODES) return null;
    const { type } = value;

    if (type === 'text') {
      if (typeof value.text !== 'string' || !value.text) return null;
      textLength += value.text.length;
      if (textLength > MAX_TEXT) return null;
      const marks = Array.isArray(value.marks) ? value.marks.map(toMark).filter((m) => m !== null) : [];
      return { type, text: value.text, ...(marks.length > 0 && { marks }) };
    }

    const node: RichNode = { type };
    const readAttrs = NODE_ATTRS[type];
    if (readAttrs) {
      const attrs = readAttrs(isObject(value.attrs) ? value.attrs : {});
      if (!attrs) return null;
      node.attrs = attrs;
    }
    if (value.content !== undefined) {
      if (!Array.isArray(value.content)) return null;
      node.content = [];
      for (const child of value.content) {
        const parsed = visit(child, CHILDREN[type], depth + 1);
        if (!parsed) return null;
        node.content.push(parsed);
      }
    }
    return node;
  };

  return visit(input, ['doc'], 0);
}

/** Toàn bộ chữ trong tài liệu, các khối cách nhau một dấu cách. */
export function richContentText(node: RichNode): string {
  if (node.type === 'text') return node.text ?? '';
  if (node.type === 'hardBreak') return ' ';
  const inline = node.type === 'paragraph' || node.type === 'heading';
  return (node.content ?? []).map(richContentText).join(inline ? '' : ' ');
}

const hasMedia = (node: RichNode): boolean =>
  node.type === 'image' || node.type === 'video' || (node.content ?? []).some(hasMedia);

/** Bài chỉ toàn dòng trống, đường kẻ hay bảng rỗng thì coi như chưa có nội dung. */
export const isRichContentEmpty = (doc: RichNode): boolean =>
  richContentText(doc).trim() === '' && !hasMedia(doc);
