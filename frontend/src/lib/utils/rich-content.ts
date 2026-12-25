import type { RichNode } from '@/types/articles';
import { slugify } from './slug';

export const EMPTY_DOC: RichNode = { type: 'doc', content: [{ type: 'paragraph' }] };

/** Tên file trong thư viện ảnh. Ảnh có `src` khác dạng này là ảnh vừa dán, chưa tải lên xong. */
export const isMediaFile = (src: unknown): src is string =>
  typeof src === 'string' && /^[0-9a-f-]{36}\.webp$/.test(src);

export const mediaUrl = (fileName: string) => `/media/${fileName}`;

export const textOf = (node: RichNode): string => node.text ?? node.content?.map(textOf).join('') ?? '';

const someNode = (node: RichNode, test: (node: RichNode) => boolean): boolean =>
  test(node) || (node.content?.some((child) => someNode(child, test)) ?? false);

/** Chưa có chữ, ảnh hay video nào. */
export const isDocEmpty = (doc: RichNode) =>
  !someNode(doc, (n) => n.type === 'image' || n.type === 'video' || !!n.text?.trim());

export const hasPendingImage = (doc: RichNode) =>
  someNode(doc, (n) => n.type === 'image' && !isMediaFile(n.attrs?.src));

/** Có chữ ngoài bảng Latin, ví dụ tiếng Nhật. */
const NON_LATIN = /[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u;

/**
 * Id của một tiêu đề trong bài. Mục lục và phần nội dung cùng dùng hàm này nên luôn khớp nhau. `slugify` bỏ hết chữ
 * Nhật khiến các tiêu đề trùng id, nên tiêu đề loại đó giữ nguyên chữ.
 */
export const headingId = (text: string) =>
  (NON_LATIN.test(text) ? text.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') : slugify(text)) ||
  'muc';

/** Các tiêu đề lớn trong bài, dùng làm mục lục. */
export const articleHeadings = (doc: RichNode): { id: string; text: string }[] =>
  (doc.content ?? [])
    .filter((node) => node.type === 'heading' && node.attrs?.level === 2)
    .map((node) => textOf(node).trim())
    .filter(Boolean)
    .map((text) => ({ id: headingId(text), text }));

/**
 * Địa chỉ người dùng gõ vào ô liên kết: thiếu `https://` thì thêm, email thì thành `mailto:`, `/lien-he` là trang
 * trong website. Trả null nếu không thành link dùng được.
 */
export function normalizeHref(value: string): string | null {
  const text = value.trim();
  if (/^\/(?![/\\])/.test(text)) return text;
  if (/\s|^\//.test(text)) return null;
  if (/^(mailto|tel):./i.test(text)) return text;
  if (/^[^@/:]+@[^@/:]+\.[^@/:]+$/.test(text)) return `mailto:${text}`;
  const url = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  return URL.canParse(url) && new URL(url).hostname.includes('.') ? url : null;
}
