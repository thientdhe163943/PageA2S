import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { localePath } from '@/lib/i18n/lang';
import { headingId, isMediaFile, mediaUrl, textOf } from '@/lib/utils/rich-content';
import type { RichMark, RichNode } from '@/types/articles';
import type { Lang } from '@/types/lang';

/**
 * Nội dung bài viết dựng từ tài liệu của trình soạn thảo, dùng cho website và bản xem trước. Không có HTML thô nào
 * được chèn vào trang. Kiểu chữ nằm ở `app/article-body.css`.
 */
export const ArticleBody = ({ content, lang = 'vi' }: { content: RichNode; lang?: Lang }) => (
  <div className="article-body">{renderChildren(content, lang)}</div>
);

const VIDEO_TITLES: Record<Lang, string> = { vi: 'Video', en: 'Video', ja: '動画' };

export const VideoFrame = ({ src, title }: { src: string; title: string }) => (
  <iframe
    src={src}
    title={title}
    loading="lazy"
    allow="fullscreen; picture-in-picture; encrypted-media"
    referrerPolicy="strict-origin-when-cross-origin"
    className="block aspect-video w-full border-0"
  />
);

/** `lang` là ngôn ngữ người đọc đang xem, để link trong bài dẫn tới trang cùng ngôn ngữ. */
const renderChildren = (node: RichNode, lang: Lang): ReactNode =>
  node.content?.map((child, index) => <Node key={index} node={child} lang={lang} />);

function Node({ node, lang }: { node: RichNode; lang: Lang }): ReactNode {
  const attrs = node.attrs ?? {};
  switch (node.type) {
    case 'text':
      return (node.marks ?? []).reduce<ReactNode>(
        (children, mark) => (
          <Mark mark={mark} lang={lang}>
            {children}
          </Mark>
        ),
        node.text,
      );
    case 'hardBreak':
      return <br />;
    case 'paragraph':
      // Dòng trống admin cố ý để lại vẫn chiếm một dòng, như trong trình soạn thảo.
      return <p {...blockProps(attrs)}>{node.content?.length ? renderChildren(node, lang) : <br />}</p>;
    case 'heading': {
      const Tag = `h${attrs.level}` as 'h2' | 'h3' | 'h4';
      return (
        <Tag id={attrs.level === 2 ? headingId(textOf(node)) : undefined} {...blockProps(attrs)}>
          {renderChildren(node, lang)}
        </Tag>
      );
    }
    case 'bulletList':
      return <ul>{renderChildren(node, lang)}</ul>;
    case 'orderedList':
      return <ol start={Number(attrs.start) || 1}>{renderChildren(node, lang)}</ol>;
    case 'listItem':
      return <li>{renderChildren(node, lang)}</li>;
    case 'blockquote':
      return <blockquote>{renderChildren(node, lang)}</blockquote>;
    case 'codeBlock':
      return <pre>{renderChildren(node, lang)}</pre>;
    case 'horizontalRule':
      return <hr />;
    case 'callout':
      return <aside className="article-callout">{renderChildren(node, lang)}</aside>;
    case 'columns':
      return <div className="article-columns">{renderChildren(node, lang)}</div>;
    case 'column':
      return <div className="article-column">{renderChildren(node, lang)}</div>;
    case 'table':
      return (
        <div className="article-table">
          <table>
            <tbody>{renderChildren(node, lang)}</tbody>
          </table>
        </div>
      );
    case 'tableRow':
      return <tr>{renderChildren(node, lang)}</tr>;
    case 'tableHeader':
      return <th {...cellProps(attrs)}>{renderChildren(node, lang)}</th>;
    case 'tableCell':
      return <td {...cellProps(attrs)}>{renderChildren(node, lang)}</td>;
    case 'image': {
      if (!isMediaFile(attrs.src)) return null;
      const caption = String(attrs.caption ?? '');
      return (
        <figure className="article-media" data-align={attrs.align} style={{ width: String(attrs.width) }}>
          <Image
            src={mediaUrl(attrs.src)}
            alt={caption}
            width={Number(attrs.naturalWidth)}
            height={Number(attrs.naturalHeight)}
            sizes="(min-width: 800px) 740px, 100vw"
          />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      );
    }
    case 'video':
      return (
        <div className="article-media" data-align={attrs.align} style={{ width: String(attrs.width) }}>
          <VideoFrame src={String(attrs.src)} title={VIDEO_TITLES[lang]} />
        </div>
      );
    default:
      return null; // khối mới hơn bản website này: bỏ qua thay vì làm hỏng cả trang
  }
}

function blockProps({ textAlign, indent }: Record<string, unknown>) {
  if (!textAlign && !indent) return {};
  return {
    'data-indent': indent || undefined,
    style: { textAlign, '--indent': indent || undefined } as CSSProperties,
  };
}

const cellProps = ({ colspan, rowspan }: Record<string, unknown>) => ({
  colSpan: Number(colspan) || 1,
  rowSpan: Number(rowspan) || 1,
});

function Mark({ mark, lang, children }: { mark: RichMark; lang: Lang; children: ReactNode }): ReactNode {
  switch (mark.type) {
    case 'bold':
      return <strong>{children}</strong>;
    case 'italic':
      return <em>{children}</em>;
    case 'underline':
      return <u>{children}</u>;
    case 'strike':
      return <s>{children}</s>;
    case 'code':
      return <code>{children}</code>;
    case 'highlight':
      return <mark>{children}</mark>;
    case 'textStyle':
      return <span style={{ color: String(mark.attrs?.color) }}>{children}</span>;
    case 'link': {
      const href = String(mark.attrs?.href);
      if (href.startsWith('/')) return <Link href={localePath(lang, href)}>{children}</Link>;
      return (
        <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener' })}>
          {children}
        </a>
      );
    }
    default:
      return children;
  }
}
