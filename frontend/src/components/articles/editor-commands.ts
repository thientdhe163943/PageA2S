import type { ChainedCommands, Editor } from '@tiptap/core';
import type { Node as ProseMirrorNode } from '@tiptap/pm/model';
import { NodeSelection, TextSelection } from '@tiptap/pm/state';
import type { MediaAsset } from '@/types/media';
import { MAX_INDENT } from './editor-extensions';

export const imageNode = (asset: MediaAsset) => ({
  type: 'image',
  attrs: { src: asset.fileName, naturalWidth: asset.width, naturalHeight: asset.height },
});
const emptyParagraph = { type: 'paragraph' };
const column = (content: object) => ({ type: 'column', content: [content] });

/** Hai cột; có ảnh thì ảnh nằm ở cột bên `side`. */
export const columnsNode = (asset?: MediaAsset, side: 'left' | 'right' = 'left') => {
  const first = column(asset ? imageNode(asset) : emptyParagraph);
  const second = column(emptyParagraph);
  return { type: 'columns', content: side === 'left' ? [first, second] : [second, first] };
};

export const calloutNode = { type: 'callout', content: [emptyParagraph] };

/** Khối ngoài cùng đang chứa con trỏ. */
function currentBlock({ state }: Editor): { pos: number; node: ProseMirrorNode } | null {
  const { $from } = state.selection;
  const pos = $from.depth > 0 ? $from.before(1) : $from.pos;
  const node = state.doc.nodeAt(pos);
  return node && { pos, node };
}

/** Đổi chỗ khối đang chọn với khối liền trước hoặc liền sau. */
export function moveBlock(editor: Editor, step: 1 | -1) {
  const block = currentBlock(editor);
  if (!block) return;
  const { pos, node } = block;
  const { doc, tr } = editor.state;
  const neighbour = step < 0 ? doc.resolve(pos).nodeBefore : doc.nodeAt(pos + node.nodeSize);
  if (!neighbour) return;
  const target = pos + step * neighbour.nodeSize;
  tr.delete(pos, pos + node.nodeSize).insert(target, node);
  tr.setSelection(
    node.isAtom ? NodeSelection.create(tr.doc, target) : TextSelection.near(tr.doc.resolve(target + 1)),
  );
  editor.view.dispatch(tr.scrollIntoView());
  editor.view.focus();
}

export function deleteBlock(editor: Editor) {
  const block = currentBlock(editor);
  if (block)
    editor
      .chain()
      .focus()
      .deleteRange({ from: block.pos, to: block.pos + block.node.nodeSize })
      .run();
}

/** Thụt lề: trong danh sách thì đổi cấp mục, ngoài ra dịch đoạn văn hoặc tiêu đề một bậc. */
export function changeIndent(editor: Editor, step: 1 | -1) {
  const chain = editor.chain().focus();
  if (editor.isActive('listItem')) {
    (step > 0 ? chain.sinkListItem('listItem') : chain.liftListItem('listItem')).run();
    return;
  }
  chain
    .command(({ tr, state }) => {
      state.doc.nodesBetween(state.selection.from, state.selection.to, (node, pos) => {
        if (node.type.name !== 'paragraph' && node.type.name !== 'heading') return;
        const indent = Math.min(MAX_INDENT, Math.max(0, Number(node.attrs.indent) + step));
        tr.setNodeAttribute(pos, 'indent', indent);
      });
      return true;
    })
    .run();
}

export const BLOCK_FORMATS: {
  value: string;
  label: string;
  apply: (chain: ChainedCommands) => ChainedCommands;
}[] = [
  { value: 'paragraph', label: 'Đoạn văn', apply: (chain) => chain.setParagraph() },
  { value: 'h2', label: 'Tiêu đề lớn', apply: (chain) => chain.setHeading({ level: 2 }) },
  { value: 'h3', label: 'Tiêu đề vừa', apply: (chain) => chain.setHeading({ level: 3 }) },
  { value: 'h4', label: 'Tiêu đề nhỏ', apply: (chain) => chain.setHeading({ level: 4 }) },
  { value: 'codeBlock', label: 'Chữ nguyên dạng', apply: (chain) => chain.setCodeBlock() },
];

export function currentFormat(editor: Editor): string {
  if (editor.isActive('codeBlock')) return 'codeBlock';
  const level = [2, 3, 4].find((l) => editor.isActive('heading', { level: l }));
  return level ? `h${level}` : 'paragraph';
}
