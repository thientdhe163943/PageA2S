'use client';

import type { Editor } from '@tiptap/core';
import { Fragment, Slice } from '@tiptap/pm/model';
import { EditorContent, useEditor } from '@tiptap/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MediaPicker } from '@/components/media/media-picker';
import { useImportPastedImage, useUploadMedia } from '@/hooks/use-media';
import { useI18n } from '@/lib/i18n/lang-provider';
import { cn } from '@/lib/utils/cn';
import { cleanPastedHtml } from '@/lib/utils/paste-clean';
import { isMediaFile } from '@/lib/utils/rich-content';
import type { RichNode } from '@/types/articles';
import type { MediaAsset } from '@/types/media';
import { columnsNode, imageNode } from './editor-commands';
import { editorExtensions } from './editor-extensions';
import { EditorToolbar, type MediaTarget } from './editor-toolbar';
import './rich-editor.css';

const imagesOf = (files: FileList | undefined) =>
  [...(files ?? [])].filter((file) => file.type.startsWith('image/'));

/** Dán bỏ định dạng: mỗi dòng thành một đoạn, dòng đầu nối vào chỗ con trỏ. */
function pastePlainText(editor: Editor, text: string) {
  const { schema, tr } = editor.state;
  const paragraphs = text
    .split(/[\r\n]+/)
    .filter((line) => line.trim())
    .map((line) => schema.nodes.paragraph.create(null, schema.text(line)));
  if (paragraphs.length === 0) return;
  editor.view.dispatch(tr.replaceSelection(new Slice(Fragment.from(paragraphs), 1, 1)).scrollIntoView());
}

/**
 * Trình soạn thảo nội dung bài viết. Vùng soạn dùng đúng kiểu chữ của website. Tài liệu chỉ nhận từ `initialContent`
 * lúc mở; muốn nạp nội dung khác thì đổi `key`.
 */
export function RichEditor({
  initialContent,
  onChange,
  error,
}: {
  initialContent: RichNode;
  onChange: (content: RichNode) => void;
  error?: string;
}) {
  const { t } = useI18n();
  const [plainPaste, setPlainPaste] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<MediaTarget | null>(null);
  const [problems, setProblems] = useState<string[]>([]);
  const upload = useUploadMedia();
  const { importing, importPastedImages } = usePastedImages(setProblems);

  async function uploadFiles(files: File[]) {
    const { saved, errors } = await upload.mutateAsync(files);
    setProblems(errors);
    // Chuyển sang ngôn ngữ khác lúc đang tải: ảnh vẫn nằm trong thư viện để chèn sau.
    if (editor && !editor.isDestroyed) editor.chain().focus().insertContent(saved.map(imageNode)).run();
  }

  const editor = useEditor({
    immediatelyRender: false,
    extensions: editorExtensions,
    content: initialContent,
    // Rời trình soạn khi ảnh dán chưa tải xong thì lúc quay lại phải tải tiếp.
    onCreate: ({ editor: current }) => importPastedImages(current),
    onUpdate: ({ editor: current }) => {
      onChange(current.getJSON() as RichNode);
      importPastedImages(current);
    },
    editorProps: {
      attributes: {
        class: 'article-body',
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-label': t('Nội dung bài viết'),
      },
      transformPastedHTML: cleanPastedHtml,
      handlePaste: (_, event) => {
        const images = imagesOf(event.clipboardData?.files);
        const text = event.clipboardData?.getData('text/plain') ?? '';
        // Word và Excel gửi kèm ảnh chụp của đoạn chữ: có chữ thì ưu tiên chữ.
        if (images.length > 0 && !text) {
          void uploadFiles(images);
          return true;
        }
        if (!plainPaste || !text || !editor) return false;
        pastePlainText(editor, text);
        return true;
      },
      handleDrop: (_, event) => {
        const images = imagesOf(event.dataTransfer?.files);
        if (images.length === 0) return false;
        event.preventDefault();
        void uploadFiles(images);
        return true;
      },
    },
  });

  useEffect(() => {
    if (!fullscreen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFullscreen(false);
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [fullscreen]);

  function insertPicked(assets: MediaAsset[]) {
    const chain = editor?.chain().focus();
    if (pickerTarget === 'image') chain?.insertContent(assets.map(imageNode)).run();
    else chain?.insertContent(columnsNode(assets[0], pickerTarget === 'image-left' ? 'left' : 'right')).run();
    setPickerTarget(null);
  }

  if (!editor) return <p role="status">{t('Đang mở trình soạn thảo…')}</p>;

  const isBusy = upload.isPending || importing > 0;
  return (
    <div className="grid gap-1.5">
      <p className="text-sm font-medium">{t('Nội dung')}</p>
      <div
        className={cn(
          'rich-editor border border-border focus-within:border-primary',
          error && 'border-danger',
          fullscreen && 'fixed inset-0 z-50 overflow-auto bg-surface [--editor-top:0px]',
        )}
      >
        <EditorToolbar
          editor={editor}
          plainPaste={plainPaste}
          onPlainPasteChange={setPlainPaste}
          fullscreen={fullscreen}
          onFullscreenChange={setFullscreen}
          onPickMedia={setPickerTarget}
        />
        {plainPaste && <Notice>{t('Đang bật dán bỏ định dạng: nội dung dán vào chỉ giữ chữ.')}</Notice>}
        {isBusy && <Notice role="status">{t('Đang tải ảnh lên thư viện…')}</Notice>}
        {problems.length > 0 && (
          <Notice role="alert" className="text-danger">
            {problems.map((problem) => (
              <span key={problem} className="block">
                {t(problem)}
              </span>
            ))}
          </Notice>
        )}
        <div className="site bg-white">
          <EditorContent editor={editor} className="mx-auto max-w-[820px] [container-type:inline-size]" />
        </div>
      </div>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {t(error)}
        </p>
      )}
      <MediaPicker
        open={pickerTarget !== null}
        multiple={pickerTarget === 'image'}
        onClose={() => setPickerTarget(null)}
        onSelect={insertPicked}
      />
    </div>
  );
}

const Notice = ({ className, ...rest }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn('border-b border-border bg-background px-4 py-2 text-sm', className)} {...rest} />
);

/**
 * Ảnh nằm trong nội dung dán từ Google Docs hay Word được đưa vào thư viện rồi thay địa chỉ tại chỗ. Ảnh nào không
 * lấy được thì bỏ khỏi bài và báo, vì bài chỉ lưu được ảnh trong thư viện.
 */
function usePastedImages(onProblems: (problems: string[]) => void) {
  const [importing, setImporting] = useState(0);
  const seen = useRef(new Set<string>());
  const { mutateAsync } = useImportPastedImage();

  const importPastedImages = useCallback(
    (editor: Editor) => {
      const sources = new Set<string>();
      editor.state.doc.descendants((node) => {
        const { src } = node.attrs;
        if (node.type.name === 'image' && !isMediaFile(src) && !seen.current.has(src)) sources.add(src);
      });

      for (const src of sources) {
        seen.current.add(src);
        setImporting((n) => n + 1);
        mutateAsync(src)
          .catch(() => null)
          .then((asset) => {
            seen.current.delete(src);
            setImporting((n) => n - 1);
            if (!asset)
              onProblems(['Có ảnh không lấy được nên đã bỏ khỏi bài. Hãy lưu ảnh về máy rồi tải lên.']);
            if (editor.isDestroyed) return;
            const { tr, doc } = editor.state;
            const found: number[] = [];
            doc.descendants((node, pos) => {
              if (node.type.name === 'image' && node.attrs.src === src) found.push(pos);
            });
            // Từ cuối lên đầu, để xóa một ảnh không làm lệch vị trí các ảnh trước nó.
            for (const pos of found.reverse()) {
              if (asset)
                tr.setNodeMarkup(pos, undefined, { ...doc.nodeAt(pos)!.attrs, ...imageNode(asset).attrs });
              else tr.delete(pos, pos + 1);
            }
            editor.view.dispatch(tr);
          });
      }
    },
    [mutateAsync, onProblems],
  );
  return { importing, importPastedImages };
}
