import { Logger } from '@nestjs/common';
import type { TranslationResult, TranslatorPort } from '../../application/ports/translator.port.js';
import type { TranslationLang } from '../../domain/enums/article-lang.enum.js';

const ENDPOINT = 'https://api.mymemory.translated.net/get';
const TIMEOUT_MS = 20_000;
const CONCURRENCY = 4;
/** MyMemory nhận tối đa 500 byte mỗi lần; chữ tiếng Việt có dấu chiếm 2 đến 3 byte. */
const MAX_BYTES = 480;

const bytesOf = (text: string) => Buffer.byteLength(text, 'utf8');

/** Cắt đoạn dài ở cuối câu; câu vẫn quá dài thì cắt ở khoảng trắng. */
export function splitForTranslation(text: string, maxBytes = MAX_BYTES): string[] {
  if (bytesOf(text) <= maxBytes) return [text];
  const sentences = text.split(/(?<=[.!?…:;])\s+/);
  const units = sentences.length > 1 ? sentences : text.split(/\s+/);
  const parts: string[] = [];
  for (const unit of units) {
    const joined = parts.length > 0 ? `${parts[parts.length - 1]} ${unit}` : unit;
    if (parts.length > 0 && bytesOf(joined) <= maxBytes) parts[parts.length - 1] = joined;
    else if (sentences.length > 1) parts.push(...splitForTranslation(unit, maxBytes));
    else parts.push(unit);
  }
  return parts;
}

const ENTITIES: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };

/** MyMemory đôi khi trả ký tự đã mã hóa kiểu HTML. */
const decodeEntities = (text: string) =>
  text.replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, dec?: string, hex?: string, name?: string) => {
    if (name) return ENTITIES[name.toLowerCase()] ?? all;
    const code = dec ? Number(dec) : Number.parseInt(hex!, 16);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : all;
  });

interface MyMemoryResponse {
  responseStatus?: number | string;
  quotaFinished?: boolean | null;
  responseData?: { translatedText?: unknown };
}

/** Dịch miễn phí bằng MyMemory: không cần khóa, giới hạn số ký tự mỗi ngày; khai báo email thì được nhiều hơn. */
export class MyMemoryTranslatorAdapter implements TranslatorPort {
  private readonly logger = new Logger(MyMemoryTranslatorAdapter.name);

  constructor(private readonly contactEmail?: string) {}

  async translate(texts: string[], lang: TranslationLang): Promise<TranslationResult> {
    const jobs = texts.map((text) => ({
      lead: /^\s*/.exec(text)![0],
      trail: text.trim() ? /\s*$/.exec(text)![0] : '',
      parts: text.trim() ? splitForTranslation(text.trim()) : [],
    }));
    const queue = [...new Set(jobs.flatMap((job) => job.parts))];
    const translated = new Map<string, string>();
    let failure: 'quota' | 'unavailable' | null = null;

    let next = 0;
    const worker = async () => {
      while (next < queue.length && !failure) {
        const part = queue[next++];
        const result = await this.request(part, lang);
        if ('failure' in result) failure = result.failure;
        else translated.set(part, result.text);
      }
    };
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    if (failure) return { failure };

    const joiner = lang === 'ja' ? '' : ' ';
    return {
      texts: jobs.map(
        ({ lead, trail, parts }) => lead + parts.map((part) => translated.get(part)!).join(joiner) + trail,
      ),
    };
  }

  private async request(
    text: string,
    lang: TranslationLang,
  ): Promise<{ text: string } | { failure: 'quota' | 'unavailable' }> {
    const query = new URLSearchParams({ q: text, langpair: `vi|${lang}` });
    if (this.contactEmail) query.set('de', this.contactEmail);
    try {
      const response = await fetch(`${ENDPOINT}?${query.toString()}`, {
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const body = (await response.json().catch(() => null)) as MyMemoryResponse | null;
      const result = body?.responseData?.translatedText;
      const status = Number(body?.responseStatus);
      // Hết lượt thì MyMemory có thể trả mã 429, hoặc trả lời cảnh báo thay cho bản dịch.
      if (
        response.status === 429 ||
        status === 429 ||
        body?.quotaFinished ||
        (typeof result === 'string' && /MYMEMORY WARNING|ALL AVAILABLE FREE TRANSLATIONS/i.test(result))
      ) {
        return { failure: 'quota' };
      }
      if (response.ok && status === 200 && typeof result === 'string' && result.trim()) {
        return { text: decodeEntities(result).trim() };
      }
      this.logger.warn(`MyMemory trả lỗi ${response.status}/${status}`);
    } catch (error) {
      this.logger.warn(`Không gọi được MyMemory: ${(error as Error).message}`);
    }
    return { failure: 'unavailable' };
  }
}
