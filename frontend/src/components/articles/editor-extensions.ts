import { type Attribute, Extension, mergeAttributes, Node } from '@tiptap/core';
import Highlight from '@tiptap/extension-highlight';
import { TableKit } from '@tiptap/extension-table';
import TextAlign from '@tiptap/extension-text-align';
import { Color, TextStyle } from '@tiptap/extension-text-style';
import { ReactNodeViewRenderer } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { canImportImage } from '@/lib/utils/paste-clean';
import { isMediaFile, mediaUrl } from '@/lib/utils/rich-content';
import { toVideoEmbed } from '@/lib/utils/video';
import { MediaNodeView } from './media-node-view';

/*
 * Các khối của trình soạn thảo. Tên khối và thuộc tính phải khớp `rich-content.vo.ts` ở backend và
 * `components/shared/article-body.tsx`.
 */

export const MAX_INDENT = 8;

/** Thuộc tính đi qua HTML bằng `data-*`, để sao chép và dán trong trình soạn không mất. */
const dataAttribute = (name: string, fallback: string | number): Attribute => ({
  default: fallback,
  parseHTML: (el: HTMLElement) => {
    const value = el.getAttribute(`data-${name}`);
    if (value === null) return fallback;
    return typeof fallback === 'number' ? Number(value) || fallback : value;
  },
  renderHTML: () => ({}), // từng khối tự ghi trong renderHTML
});

const dataOf = (attrs: Record<string, unknown>, names: string[]) =>
  Object.fromEntries(names.map((name) => [`data-${name}`, attrs[name]]));

const mediaNodeView = () =>
  ReactNodeViewRenderer(MediaNodeView, {
    className: 'article-media',
    attrs: ({ node }) => ({
      'data-align': String(node.attrs.align),
      style: `width:${node.attrs.width}`,
    }),
  });

const ImageBlock = Node.create({
  name: 'image',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return {
      src: { default: '', renderHTML: () => ({}) },
      caption: dataAttribute('caption', ''),
      width: dataAttribute('width', '100%'),
      align: dataAttribute('align', 'center'),
      naturalWidth: dataAttribute('natural-width', 1200),
      naturalHeight: dataAttribute('natural-height', 800),
    };
  },
  parseHTML() {
    return [
      {
        tag: 'img[src]',
        getAttrs: (el) => {
          const src = el.getAttribute('src') ?? '';
          const fileName = /\/media\/([0-9a-f-]{36}\.webp)$/.exec(src)?.[1];
          if (fileName) return { src: fileName };
          return canImportImage(src) ? { src } : false; // ảnh trang khác: không nhận
        },
      },
    ];
  },
  renderHTML({ node }) {
    const { src, naturalWidth, naturalHeight } = node.attrs;
    return [
      'img',
      {
        src: isMediaFile(src) ? mediaUrl(src) : src,
        ...dataOf(node.attrs, ['caption', 'width', 'align']),
        'data-natural-width': naturalWidth,
        'data-natural-height': naturalHeight,
      },
    ];
  },
  addNodeView: mediaNodeView,
});

const VideoBlock = Node.create({
  name: 'video',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return {
      src: { default: '', renderHTML: () => ({}) },
      width: dataAttribute('width', '100%'),
      align: dataAttribute('align', 'center'),
    };
  },
  parseHTML() {
    return [
      {
        tag: 'iframe[src]',
        getAttrs: (el) => {
          const src = toVideoEmbed(el.getAttribute('src') ?? '');
          return src ? { src } : false;
        },
      },
    ];
  },
  renderHTML({ node }) {
    return ['iframe', { src: node.attrs.src, ...dataOf(node.attrs, ['width', 'align']) }];
  },
  addNodeView: mediaNodeView,
});

const container = (name: string, className: string, content: string, tag = 'div') =>
  Node.create({
    name,
    group: name === 'column' ? undefined : 'block',
    content,
    defining: true,
    isolating: name === 'column',
    parseHTML: () => [{ tag: `${tag}[data-block="${name}"]` }],
    renderHTML: ({ HTMLAttributes }) => [
      tag,
      mergeAttributes(HTMLAttributes, { 'data-block': name, class: className }),
      0,
    ],
  });

/** Thụt lề đoạn văn và tiêu đề, mỗi bậc 40px. */
const Indent = Extension.create({
  name: 'indent',
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', 'heading'],
        attributes: {
          indent: {
            default: 0,
            parseHTML: (el) => Math.min(MAX_INDENT, Math.max(0, Number(el.getAttribute('data-indent')) || 0)),
            renderHTML: ({ indent }) =>
              indent ? { 'data-indent': indent, style: `--indent:${indent}` } : {},
          },
        },
      },
    ];
  },
});

export const editorExtensions = [
  StarterKit.configure({
    heading: { levels: [2, 3, 4] },
    link: { openOnClick: false, defaultProtocol: 'https' },
  }),
  TextAlign.configure({ types: ['heading', 'paragraph'] }),
  TextStyle,
  Color,
  Highlight,
  Indent,
  TableKit.configure({ table: { resizable: false, renderWrapper: true } }),
  ImageBlock,
  VideoBlock,
  container('columns', 'article-columns', 'column{2}'),
  container('column', 'article-column', 'block+'),
  container('callout', 'article-callout', 'block+', 'aside'),
];
