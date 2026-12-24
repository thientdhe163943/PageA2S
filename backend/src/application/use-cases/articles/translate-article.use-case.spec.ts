import 'reflect-metadata';
import { makeDoc } from '../../../../test/support/fakes.js';
import type { TranslationResult, TranslatorPort } from '../../ports/translator.port.js';
import { TranslateArticleUseCase } from './translate-article.use-case.js';

const text = (value: string, ...marks: object[]) => ({
  type: 'text',
  text: value,
  ...(marks.length > 0 && { marks }),
});
const bold = { type: 'bold' };
const italic = { type: 'italic' };
const link = { type: 'link', attrs: { href: '/lien-he' } };

function setup(
  reply: (texts: string[]) => TranslationResult = (texts) => ({ texts: texts.map((t) => `[${t}]`) }),
) {
  const sent: string[][] = [];
  const translator: TranslatorPort = {
    translate: async (texts) => {
      sent.push(texts);
      return reply(texts);
    },
  };
  const useCase = new TranslateArticleUseCase(translator);
  const run = (...content: object[]) =>
    useCase.execute({ lang: 'en', title: 'Tiêu đề', summary: '', content: { type: 'doc', content } });
  return { sent, run };
}

describe('TranslateArticleUseCase', () => {
  it('ghép câu bị tách vì định dạng để dịch nguyên câu, giữ định dạng chung', async () => {
    const t = setup();
    const result = await t.run({
      type: 'paragraph',
      content: [text('Nộp ', bold), text('đúng hạn', bold, italic), { type: 'hardBreak' }, text('Dòng hai')],
    });
    expect(t.sent).toEqual([['Tiêu đề', 'Nộp đúng hạn', 'Dòng hai']]);
    expect(result).toMatchObject({ title: '[Tiêu đề]', summary: '' });
    expect(result.content.content![0].content).toEqual([
      text('[Nộp đúng hạn]', bold),
      { type: 'hardBreak' },
      text('[Dòng hai]'),
    ]);
  });

  it('giữ liên kết, khối mã và ảnh; có dịch chú thích ảnh', async () => {
    const t = setup();
    const src = `${'0'.repeat(8)}-0000-4000-8000-${'0'.repeat(12)}.webp`;
    const result = await t.run(
      { type: 'paragraph', content: [text('Xem '), text('trang này', link)] },
      { type: 'codeBlock', content: [text('=SUM(A1)')] },
      { type: 'image', attrs: { src, caption: 'Chú thích' } },
    );
    const [paragraph, code, image] = result.content.content!;
    expect(paragraph.content).toEqual([text('[Xem ]'), text('[trang này]', link)]);
    expect(code.content).toEqual([text('=SUM(A1)')]);
    expect(image.attrs).toMatchObject({ src, caption: '[Chú thích]' });
  });

  it('đoạn dịch ra rỗng thì giữ chữ gốc', async () => {
    const t = setup((texts) => ({ texts: texts.map(() => ' ') }));
    const result = await t.run(...makeDoc('Nội dung').content);
    expect(result.content).toMatchObject(makeDoc('Nội dung'));
  });

  it('báo rõ khi hết lượt, khi dịch vụ lỗi và khi chưa có chữ', async () => {
    const failing = (failure: 'quota' | 'unavailable') => setup(() => ({ failure })).run();
    await expect(failing('quota')).rejects.toMatchObject({ code: 'ERR_TRANSLATE_QUOTA', statusCode: 503 });
    await expect(failing('unavailable')).rejects.toMatchObject({ code: 'ERR_TRANSLATE_UNAVAILABLE' });
    const empty = new TranslateArticleUseCase({ translate: async () => ({ texts: [] }) });
    await expect(
      empty.execute({ lang: 'ja', title: '', summary: '', content: makeDoc('') }),
    ).rejects.toMatchObject({ code: 'ERR_TRANSLATE_EMPTY' });
  });
});
