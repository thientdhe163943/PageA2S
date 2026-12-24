/** Bản dịch của một ngôn ngữ, khóa là câu tiếng Việt. */
export type Messages = Record<string, string>;

/** Câu tiếng Việt kèm hai bản dịch, theo thứ tự English rồi 日本語. */
export type Dictionary = Record<string, readonly [en: string, ja: string]>;

export type Translate = (text: string, params?: Record<string, string | number>) => string;

/** Dịch theo câu tiếng Việt. Câu chưa có bản dịch thì hiện nguyên tiếng Việt. `{tên}` được thay bằng tham số. */
export const createTranslator =
  (messages: Messages): Translate =>
  (text, params) => {
    const translated = messages[text] ?? text;
    return params
      ? translated.replace(/\{(\w+)\}/g, (all, name: string) => String(params[name] ?? all))
      : translated;
  };
