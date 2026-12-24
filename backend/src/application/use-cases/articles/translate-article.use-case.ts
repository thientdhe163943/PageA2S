import { Inject, Injectable } from '@nestjs/common';
import {
  TRANSLATION_SUMMARY_MAX_LENGTH,
  TRANSLATION_TITLE_MAX_LENGTH,
} from '../../../domain/entities/article.entity.js';
import {
  parseRichContent,
  type RichMark,
  type RichNode,
} from '../../../domain/value-objects/rich-content.vo.js';
import type {
  TranslateArticleRequestDto,
  TranslateArticleResponseDto,
} from '../../dtos/articles/translate-article.dto.js';
import { BusinessRuleError, ServiceUnavailableError } from '../../errors/application-error.js';
import { TRANSLATOR_PORT, type TranslatorPort } from '../../ports/translator.port.js';

/** Một đoạn chữ cần dịch và chỗ đặt bản dịch vào. */
interface Slot {
  text: string;
  put: (translated: string) => void;
}

const hasLink = (node: RichNode) => node.marks?.some((mark) => mark.type === 'link') ?? false;
const sameMark = (a: RichMark, b: RichMark) => JSON.stringify(a) === JSON.stringify(b);

/** Gộp các mảnh chữ liền nhau thành một mảnh, giữ những định dạng mà mảnh nào cũng có. */
function mergeRun(run: RichNode[]): RichNode[] {
  if (run.length < 2 || run.some(hasLink)) return run;
  const marks = (run[0].marks ?? []).filter((mark) =>
    run.every((node) => node.marks?.some((other) => sameMark(mark, other))),
  );
  return [{ type: 'text', text: run.map((node) => node.text).join(''), ...(marks.length > 0 && { marks }) }];
}

/**
 * Máy dịch từng mảnh rời rất kém, nên câu bị tách vì chữ đậm, nghiêng, màu được ghép lại để dịch nguyên câu;
 * định dạng của riêng một mảnh trong câu sẽ mất. Câu có liên kết vẫn dịch từng mảnh để không mất liên kết.
 */
function mergeText(children: RichNode[]): RichNode[] {
  const merged: RichNode[] = [];
  let run: RichNode[] = [];
  for (const child of children) {
    if (child.type === 'text') {
      run.push(child);
      continue;
    }
    merged.push(...mergeRun(run), child);
    run = [];
  }
  return [...merged, ...mergeRun(run)];
}

/** Chép tài liệu và gom mọi đoạn chữ cần dịch vào `slots`. Khối mã giữ nguyên. */
function prepare(node: RichNode, slots: Slot[]): RichNode {
  const copy: RichNode = { ...node };
  if (node.type === 'codeBlock') return copy;
  if (node.type === 'text') {
    slots.push({ text: node.text!, put: (text) => (copy.text = text) });
  }
  if (node.type === 'image' && node.attrs?.caption) {
    const attrs = { ...node.attrs };
    copy.attrs = attrs;
    slots.push({ text: String(attrs.caption), put: (text) => (attrs.caption = text) });
  }
  if (node.content) copy.content = mergeText(node.content).map((child) => prepare(child, slots));
  return copy;
}

/**
 * Dịch tự động bản tiếng Việt đang soạn. Chỉ gửi chữ ra dịch vụ ngoài; ảnh, bảng, video và bố cục giữ nguyên.
 * Kết quả trả về cho admin đọc lại, chưa lưu vào bài.
 */
@Injectable()
export class TranslateArticleUseCase {
  constructor(@Inject(TRANSLATOR_PORT) private readonly translator: TranslatorPort) {}

  async execute(input: TranslateArticleRequestDto): Promise<TranslateArticleResponseDto> {
    const source = parseRichContent(input.content);
    if (!source) throw new BusinessRuleError('ERR_ARTICLE_CONTENT_INVALID');

    const result = { title: input.title, summary: input.summary };
    const slots: Slot[] = [
      { text: input.title, put: (text) => (result.title = text) },
      { text: input.summary, put: (text) => (result.summary = text) },
    ];
    const draft = prepare(source, slots);
    const wanted = slots.filter((slot) => slot.text.trim());
    if (wanted.length === 0) throw new BusinessRuleError('ERR_TRANSLATE_EMPTY');

    const translation = await this.translator.translate(
      wanted.map((slot) => slot.text),
      input.lang,
    );
    if ('failure' in translation) {
      throw new ServiceUnavailableError(
        undefined,
        translation.failure === 'quota' ? 'ERR_TRANSLATE_QUOTA' : 'ERR_TRANSLATE_UNAVAILABLE',
      );
    }
    // Đoạn nào dịch ra rỗng thì giữ chữ gốc, để không mất nội dung.
    wanted.forEach((slot, i) => slot.put(translation.texts[i]?.trim() ? translation.texts[i] : slot.text));

    const content = parseRichContent(draft);
    if (!content) throw new ServiceUnavailableError(undefined, 'ERR_TRANSLATE_UNAVAILABLE');
    return {
      title: result.title.slice(0, TRANSLATION_TITLE_MAX_LENGTH),
      summary: result.summary.slice(0, TRANSLATION_SUMMARY_MAX_LENGTH),
      content,
    };
  }
}
