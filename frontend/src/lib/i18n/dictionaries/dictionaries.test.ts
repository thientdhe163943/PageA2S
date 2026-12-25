import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { admin } from './admin';
import { common } from './common';
import { industries } from './industries';
import { pages } from './pages';
import { services } from './services';

const SRC = join(import.meta.dirname, '../../..');
const website = { ...services, ...industries, ...pages, ...common };
const adminSite = { ...common, ...admin };
const VIETNAMESE = /[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i;

/** Có câu không mang dấu ("Xem website"), nên chữ nằm thẳng trong JSX thì chữ nào cũng bắt. */
const WORD = /\p{L}{2,}/u;
const SAME_IN_ALL = /^(blur|Google Maps|https:.*)$/;
const SHOWN_ATTRIBUTES = ['alt', 'aria-label', 'hint', 'label', 'placeholder', 'title'];

const filesIn = (dir: string) =>
  readdirSync(join(SRC, dir), { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !file.includes('.test.'))
    .map((file) => join(dir, file));

const FILES = [
  ...['app/(public)', 'components/home', 'components/news', 'components/services', 'components/site'].flatMap(
    filesIn,
  ),
  ...['articles', 'company', 'industries', 'industry-details', 'navigation', 'service-list', 'services'].map(
    (name) => `lib/site/${name}.ts`,
  ),
];

/** Dữ liệu và thông báo mà component chạy trên trình duyệt hiển thị. */
const CLIENT_DATA = [
  'lib/site/industries.ts',
  'lib/site/navigation.ts',
  'lib/api/client.ts',
  'components/home/reel-tiles.ts',
];

const ADMIN_FILES = [
  ...[
    'app/(auth)',
    'app/(dashboard)',
    'components/articles',
    'components/media',
    'components/shared',
    'components/ui',
    'hooks',
  ].flatMap(filesIn),
  ...[
    'api/client',
    'articles/draft',
    'articles/status',
    'auth/routes',
    'consultations/status',
    'site/articles',
    'utils/image-file',
    'utils/validate',
  ].map((name) => `lib/${name}.ts`),
];

const BACKEND = join(SRC, '../../backend/src/application');

/** Tên các ảnh có sẵn, chỉ hiện trong trang quản trị. */
const NOT_SHOWN = [
  'Hóa đơn bán hàng',
  'Tính toán số liệu',
  'Bảng tính trên máy',
  'Biểu đồ báo cáo',
  'Các chồng tiền xu',
  'Ký hồ sơ',
  'Tòa nhà văn phòng',
  'Phòng họp',
  'Thành phố lúc hoàng hôn',
  'Xưởng thủ công',
  'Quán cà phê',
];

/** Mọi đoạn chữ tiếng Việt trong mã. Chữ nằm thẳng trong JSX hoặc trong mẫu có biến thì không dịch được nên tách riêng. */
function textsIn(file: string) {
  const code = readFileSync(join(SRC, file), 'utf8');
  const texts: string[] = [];
  const untranslatable: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isStringLiteralLike(node)) {
      const { parent } = node;
      const isTranslated =
        ts.isCallExpression(parent) &&
        ts.isIdentifier(parent.expression) &&
        ['t', 'tArticle'].includes(parent.expression.text) &&
        parent.arguments[0] === node;
      if (ts.isJsxAttribute(parent)) {
        const isShown = SHOWN_ATTRIBUTES.includes(parent.name.getText());
        if ((isShown ? WORD : VIETNAMESE).test(node.text) && !SAME_IN_ALL.test(node.text))
          untranslatable.push(node.text);
      } else if (isTranslated || (VIETNAMESE.test(node.text) && !node.text.startsWith('['))) {
        texts.push(node.text);
      }
    } else if (
      (ts.isJsxText(node) && WORD.test(node.text) && !SAME_IN_ALL.test(node.text.trim())) ||
      ((ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node)) && VIETNAMESE.test(node.text))
    ) {
      untranslatable.push(node.text.trim());
    }
    ts.forEachChild(node, visit);
  };
  visit(ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true));
  return { texts, untranslatable, isClient: code.startsWith("'use client'") };
}

const missingFrom = (dictionary: object, texts: string[]) => texts.filter((text) => !(text in dictionary));

describe('bản dịch của website', () => {
  it('mọi chữ tiếng Việt đều đi qua t() và đều có bản dịch', () => {
    const problems = FILES.flatMap((file) => {
      const { texts, untranslatable } = textsIn(file);
      const missing = missingFrom(website, texts).filter((text) => !NOT_SHOWN.includes(text));
      return [...untranslatable, ...missing].map((text) => `${file}: ${text}`);
    });
    expect(problems).toEqual([]);
  });

  it('trang quản trị cũng vậy', () => {
    const problems = ADMIN_FILES.flatMap((file) => {
      const { texts, untranslatable } = textsIn(file);
      return [...untranslatable, ...missingFrom(adminSite, texts)].map((text) => `${file}: ${text}`);
    });
    expect(problems).toEqual([]);
  });

  it('mọi thông báo lỗi của máy chủ đều có bản dịch cho trang quản trị', () => {
    const catalog = readFileSync(join(BACKEND, 'messages/message-catalog.ts'), 'utf8');
    const dtos = readdirSync(join(BACKEND, 'dtos'), { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.ts'))
      .map((file) => readFileSync(join(BACKEND, 'dtos', file), 'utf8'))
      .join('\n');
    const errors = [...catalog.matchAll(/ERR_\w+:\s+'([^']+)'/g)].map(([, text]) => text);
    const fieldErrors = [
      ...dtos.matchAll(/(?:message:|_MESSAGE =|defaultMessage: \(\) =>)\s+['`]([^'`]+)['`]/g),
    ].map(([, text]) => text);
    expect(errors.length).toBeGreaterThan(20);
    expect(fieldErrors.length).toBeGreaterThan(10);

    // Máy chủ điền sẵn tham số nên từ điển ghi câu đã ghép; ở đây chỉ so phần chữ cố định.
    const keys = Object.keys(adminSite);
    const isTranslated = (text: string) => {
      const fixedParts = text
        .split(/\$?\{[^}]+\}/)
        .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      const pattern = new RegExp(`^${fixedParts.join('.+')}$`);
      return keys.some((key) => pattern.test(key));
    };
    expect([...errors, ...fieldErrors].filter((text) => !isTranslated(text))).toEqual([]);
  });

  it('chữ dùng trên trình duyệt nằm trong common', () => {
    const files = [...FILES.filter((file) => textsIn(file).isClient), ...CLIENT_DATA];
    const problems = files.flatMap((file) =>
      missingFrom(common, textsIn(file).texts)
        .filter((text) => !NOT_SHOWN.includes(text))
        .map((text) => `${file}: ${text}`),
    );
    expect(problems).toEqual([]);
  });

  it('bản dịch không để trống, giữ đủ tham số và không còn tiếng Việt', () => {
    const paramsOf = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
    for (const [text, translations] of [...Object.entries(website), ...Object.entries(admin)]) {
      for (const translated of translations) {
        expect(translated.trim(), text).not.toBe('');
        expect(paramsOf(translated), text).toEqual(paramsOf(text));
        expect(VIETNAMESE.test(translated), translated).toBe(false);
      }
    }
  });

  it('không có câu nào khai báo hai lần ở các file khác nhau', () => {
    // Website và trang quản trị là hai bộ chữ riêng, chỉ dùng chung `common`.
    for (const dictionaries of [
      [common, pages, services, industries],
      [common, admin],
    ]) {
      const keys = dictionaries.flatMap((dictionary) => Object.keys(dictionary));
      expect(keys.filter((key, i) => keys.indexOf(key) !== i)).toEqual([]);
    }
  });
});
