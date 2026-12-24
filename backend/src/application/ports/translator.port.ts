import type { TranslationLang } from '../../domain/enums/article-lang.enum.js';

export const TRANSLATOR_PORT = Symbol('TRANSLATOR_PORT');

/** `quota`: hết lượt dịch trong ngày. `unavailable`: dịch vụ lỗi hoặc không kết nối được. */
export type TranslationResult = { texts: string[] } | { failure: 'quota' | 'unavailable' };

export interface TranslatorPort {
  /** Dịch các đoạn chữ tiếng Việt. Kết quả cùng thứ tự với `texts`, giữ khoảng trắng ở hai đầu mỗi đoạn. */
  translate(texts: string[], lang: TranslationLang): Promise<TranslationResult>;
}
