/** Vài hàm ngắn để viết tài liệu của trình soạn thảo trong các script tạo bài viết. */
import {
  parseRichContent,
  type RichMark,
  type RichNode,
} from '../src/domain/value-objects/rich-content.vo.js';
import type { Prisma } from '../src/infrastructure/persistence/prisma/generated/client.js';

export const text = (value: string, ...marks: RichMark[]): RichNode => ({
  type: 'text',
  text: value,
  ...(marks.length && { marks }),
});
export const bold = (value: string) => text(value, { type: 'bold' });
export const link = (value: string, href: string) => text(value, { type: 'link', attrs: { href } });
export const p = (...content: (string | RichNode)[]): RichNode => ({
  type: 'paragraph',
  content: content.map((item) => (typeof item === 'string' ? text(item) : item)),
});
export const h2 = (value: string): RichNode => ({
  type: 'heading',
  attrs: { level: 2 },
  content: [text(value)],
});
const listOf =
  (type: string) =>
  (...items: (string | RichNode)[]): RichNode => ({
    type,
    content: items.map((item) => ({
      type: 'listItem',
      content: [typeof item === 'string' ? p(item) : item],
    })),
  });
export const list = listOf('bulletList');
export const steps = listOf('orderedList');
export const callout = (...content: (string | RichNode)[]): RichNode => ({
  type: 'callout',
  content: [p(...content)],
});
export const table = ([head, ...rows]: string[][]): RichNode => {
  const row = (type: string, cells: string[]) => ({
    type: 'tableRow',
    content: cells.map((cell) => ({ type, content: [p(cell)] })),
  });
  return {
    type: 'table',
    content: [row('tableHeader', head), ...rows.map((r) => row('tableCell', r))],
  };
};

/** Kiểm tra bằng đúng quy tắc của trình soạn thảo rồi trả về dạng Prisma lưu được. */
export function doc(...content: RichNode[]): Prisma.InputJsonObject {
  const parsed = parseRichContent({ type: 'doc', content });
  if (!parsed) throw new Error('Nội dung bài viết không hợp lệ.');
  return parsed as unknown as Prisma.InputJsonObject;
}
