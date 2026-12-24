import 'reflect-metadata';
import { randomUUID } from 'node:crypto';
import {
  InMemoryArticleRepository,
  InMemoryMediaAssetRepository,
  makeArticle,
  makeDoc,
  RecordingAuditLog,
} from '../../../../test/support/fakes.js';
import { ArticleCategory } from '../../../domain/enums/article-category.enum.js';
import { ArticleStatus } from '../../../domain/enums/article-status.enum.js';
import {
  ListArticlesQueryDto,
  ListPublishedArticlesQueryDto,
} from '../../dtos/articles/list-articles-query.dto.js';
import { CreateArticleUseCase } from './create-article.use-case.js';
import { DeleteArticleUseCase } from './delete-article.use-case.js';
import { DuplicateArticleUseCase } from './duplicate-article.use-case.js';
import { GetArticleOverviewUseCase } from './get-article-overview.use-case.js';
import { GetPublishedArticleUseCase } from './get-published-article.use-case.js';
import { ListArticlesUseCase } from './list-articles.use-case.js';
import { ListPublishedArticlesUseCase } from './list-published-articles.use-case.js';
import { RecordArticleViewUseCase } from './record-article-view.use-case.js';
import { SetArticleArchivedUseCase } from './set-article-archived.use-case.js';
import { SetArticlePublishedUseCase } from './set-article-published.use-case.js';
import { UpdateArticleUseCase } from './update-article.use-case.js';

const actorId = randomUUID();
const publishedAt = new Date('2026-12-01T00:00:00Z');
const live = {
  status: ArticleStatus.PUBLISHED,
  publishedAt,
  wasPublished: true,
};
const archived = { status: ArticleStatus.ARCHIVED };
const form = {
  title: 'Quyết toán thuế năm 2026',
  summary: 'Tóm tắt',
  category: ArticleCategory.ACCOUNTING_KNOWLEDGE,
  content: makeDoc('Nội dung'),
};

function setup(...rows: ReturnType<typeof makeArticle>[]) {
  const repo = new InMemoryArticleRepository(rows);
  const audit = new RecordingAuditLog();
  return {
    repo,
    audit,
    create: new CreateArticleUseCase(repo, audit),
    update: new UpdateArticleUseCase(repo, audit),
    setPublished: new SetArticlePublishedUseCase(repo, audit),
    setArchived: new SetArticleArchivedUseCase(repo, audit),
    duplicate: new DuplicateArticleUseCase(repo, audit),
    recordView: new RecordArticleViewUseCase(repo),
    overview: new GetArticleOverviewUseCase(repo, new InMemoryMediaAssetRepository()),
    listAll: new ListArticlesUseCase(repo),
    remove: new DeleteArticleUseCase(repo, audit),
    read: new GetPublishedArticleUseCase(repo),
    list: new ListPublishedArticlesUseCase(repo),
  };
}

describe('CreateArticleUseCase', () => {
  it('tạo bản nháp, đường dẫn lấy từ tiêu đề', async () => {
    const created = await setup().create.execute({ ...form, actorId });
    expect(created).toMatchObject({
      slug: 'quyet-toan-thue-nam-2026',
      status: ArticleStatus.DRAFT,
      publishedAt: null,
    });
  });

  it('từ chối đường dẫn trùng và tiêu đề không tạo được đường dẫn', async () => {
    const t = setup(makeArticle({ slug: 'trung' }));
    await expect(t.create.execute({ ...form, slug: 'trung', actorId })).rejects.toMatchObject({
      code: 'ERR_CONFLICT',
      details: { field: 'slug' },
    });
    await expect(t.create.execute({ ...form, title: '???', actorId })).rejects.toMatchObject({
      code: 'ERR_ARTICLE_SLUG_REQUIRED',
    });
  });
});

describe('UpdateArticleUseCase', () => {
  it('bản nháp đổi được đường dẫn, bài từng đăng thì không', async () => {
    const draft = makeArticle({ slug: 'nhap' });
    const unpublished = makeArticle({
      slug: 'da-dang',
      publishedAt,
      wasPublished: true,
    });
    const t = setup(draft, unpublished);
    const slug = 'moi';
    await expect(t.update.execute({ ...form, id: draft.id, slug, actorId })).resolves.toMatchObject({ slug });
    await expect(
      t.update.execute({ ...form, id: unpublished.id, slug: 'khac', actorId }),
    ).rejects.toMatchObject({ code: 'ERR_ARTICLE_SLUG_LOCKED' });
    await expect(
      t.update.execute({
        ...form,
        id: unpublished.id,
        slug: 'da-dang',
        actorId,
      }),
    ).resolves.toMatchObject({ title: form.title });
  });

  it('không cho xóa trống nội dung của bài đang đăng', async () => {
    const article = makeArticle(live);
    const t = setup(article);
    await expect(
      t.update.execute({
        ...form,
        id: article.id,
        content: makeDoc(' ', ''),
        actorId,
      }),
    ).rejects.toMatchObject({ code: 'ERR_ARTICLE_EMPTY' });
  });

  it('bài đang đăng luôn có ngày đăng; bản nháp thì bỏ được', async () => {
    const published = makeArticle({ slug: 'dang', ...live });
    const draft = makeArticle({ slug: 'nhap', publishedAt });
    const t = setup(published, draft);
    const save = (id: string) => t.update.execute({ ...form, id, publishedAt: null, actorId });
    expect((await save(published.id)).publishedAt).toBe(publishedAt.toISOString());
    expect((await save(draft.id)).publishedAt).toBeNull();
  });

  it('từ chối bài trong thùng rác, khối lạ trong nội dung và link video lạ', async () => {
    const trashed = makeArticle(archived);
    const draft = makeArticle({ slug: 'nhap' });
    const t = setup(trashed, draft);
    await expect(t.update.execute({ ...form, id: trashed.id, actorId })).rejects.toMatchObject({
      code: 'ERR_ARTICLE_ARCHIVED',
    });
    const content = { type: 'doc', content: [{ type: 'iframe' }] };
    await expect(t.update.execute({ ...form, id: draft.id, content, actorId })).rejects.toMatchObject({
      code: 'ERR_ARTICLE_CONTENT_INVALID',
    });
    const videoUrl = 'https://evil.example/video';
    await expect(t.update.execute({ ...form, id: draft.id, videoUrl, actorId })).rejects.toMatchObject({
      code: 'ERR_VIDEO_URL_INVALID',
    });
  });
});

describe('SetArticlePublishedUseCase', () => {
  it('không đăng bài chưa có nội dung', async () => {
    const article = makeArticle({ content: makeDoc('  ') });
    await expect(
      setup(article).setPublished.execute({
        id: article.id,
        isPublished: true,
        actorId,
      }),
    ).rejects.toMatchObject({ code: 'ERR_ARTICLE_EMPTY' });
  });

  it('gỡ rồi đăng lại vẫn giữ ngày đăng đầu tiên', async () => {
    const article = makeArticle(live);
    const t = setup(article);
    const run = (isPublished: boolean) => t.setPublished.execute({ id: article.id, isPublished, actorId });
    expect((await run(false)).status).toBe(ArticleStatus.DRAFT);
    expect(await run(true)).toMatchObject({
      status: ArticleStatus.PUBLISHED,
      publishedAt: publishedAt.toISOString(),
    });
    expect(t.audit.actions).toEqual(['ARTICLE_UNPUBLISH', 'ARTICLE_PUBLISH']);
  });
});

describe('phần công khai', () => {
  it('chỉ thấy bài đang đăng, danh sách không kèm nội dung', async () => {
    const t = setup(makeArticle({ slug: 'nhap' }), makeArticle({ slug: 'dang', ...live }));
    const { data } = await t.list.execute(new ListPublishedArticlesQueryDto());
    expect(data.map((a) => a.slug)).toEqual(['dang']);
    expect(data[0]).not.toHaveProperty('content');
    await expect(t.read.execute({ slug: 'dang', lang: 'vi' })).resolves.toMatchObject({
      content: form.content,
    });
    await expect(t.read.execute({ slug: 'nhap', lang: 'vi' })).rejects.toMatchObject({
      statusCode: 404,
    });
  });
});

describe('hẹn giờ đăng', () => {
  it('bài có ngày đăng ở tương lai chưa hiện với khách và chưa đếm lượt xem', async () => {
    const publishedAt = new Date(Date.now() + 3_600_000);
    const article = makeArticle({ slug: 'hen-gio', publishedAt });
    const t = setup(article);
    const scheduled = await t.setPublished.execute({
      id: article.id,
      isPublished: true,
      actorId,
    });
    expect(scheduled).toMatchObject({
      status: 'PUBLISHED',
      publishedAt: publishedAt.toISOString(),
    });
    await expect(t.read.execute({ slug: 'hen-gio', lang: 'vi' })).rejects.toMatchObject({
      statusCode: 404,
    });
    expect((await t.list.execute(new ListPublishedArticlesQueryDto())).data).toEqual([]);
    await t.recordView.execute({ slug: 'hen-gio' });
    expect(t.repo.views).toEqual([]);
  });
});

describe('thùng rác', () => {
  it('bài đang đăng vào thùng rác thì ẩn ngay, khôi phục thành bản nháp và vẫn khóa đường dẫn', async () => {
    const article = makeArticle({ slug: 'dang', ...live });
    const t = setup(article);
    const run = (isArchived: boolean) => t.setArchived.execute({ id: article.id, isArchived, actorId });
    await run(true);
    await expect(t.read.execute({ slug: 'dang', lang: 'vi' })).rejects.toMatchObject({
      statusCode: 404,
    });
    await expect(
      t.setPublished.execute({ id: article.id, isPublished: true, actorId }),
    ).rejects.toMatchObject({ code: 'ERR_ARTICLE_ARCHIVED' });
    expect(await run(false)).toMatchObject({
      status: ArticleStatus.DRAFT,
      isSlugLocked: true,
    });
  });

  it('danh sách của admin chỉ kèm bài trong thùng rác khi được yêu cầu', async () => {
    const t = setup(makeArticle({ slug: 'nhap' }), makeArticle({ slug: 'rac', ...archived }));
    const slugs = async (query: Partial<ListArticlesQueryDto>) =>
      (await t.listAll.execute(Object.assign(new ListArticlesQueryDto(), query))).data.map((a) => a.slug);
    expect(await slugs({})).toEqual(['nhap']);
    expect(await slugs({ includeArchived: true })).toEqual(['nhap', 'rac']);
    expect(await slugs({ status: ArticleStatus.ARCHIVED })).toEqual(['rac']);
    expect(await t.overview.execute()).toMatchObject({
      total: 1,
      drafts: 1,
      published: 0,
    });
  });

  it('chỉ xóa vĩnh viễn bài đã nằm trong thùng rác', async () => {
    const trashed = makeArticle({ slug: 'rac', ...archived });
    const draft = makeArticle({ slug: 'nhap' });
    const t = setup(trashed, draft);
    await t.remove.execute({ id: trashed.id, actorId });
    expect(t.repo.rows).toEqual([draft]);
    await expect(t.remove.execute({ id: draft.id, actorId })).rejects.toMatchObject({
      code: 'ERR_ARTICLE_NOT_ARCHIVED',
    });
  });
});

describe('DuplicateArticleUseCase', () => {
  it('tạo bản nháp mới, tự tìm đường dẫn còn trống', async () => {
    const source = makeArticle({
      slug: 'goc',
      isFeatured: true,
      tags: ['thuế'],
      ...live,
    });
    const t = setup(source);
    const run = () => t.duplicate.execute({ id: source.id, actorId });
    expect(await run()).toMatchObject({
      slug: 'goc-ban-sao',
      title: 'Bài mẫu (bản sao)',
      status: ArticleStatus.DRAFT,
      publishedAt: null,
      isFeatured: false,
      tags: ['thuế'],
      content: source.content,
    });
    expect((await run()).slug).toBe('goc-ban-sao-2');
  });
});

describe('RecordArticleViewUseCase', () => {
  it('chỉ đếm bài khách đọc được', async () => {
    const article = makeArticle({ slug: 'dang', ...live });
    const t = setup(article, makeArticle({ slug: 'nhap' }));
    for (const slug of ['dang', 'nhap', 'khong-co']) await t.recordView.execute({ slug });
    expect(t.repo.views).toEqual([article.id]);
  });
});

describe('bản dịch', () => {
  const en = { title: 'Tax 2026', summary: '', content: makeDoc(''), coverImage: null };

  it('phần chưa dịch dùng bản tiếng Việt, bài chưa dịch hiện nguyên bản tiếng Việt', async () => {
    const t = setup(makeArticle({ slug: 'dang', summary: 'Tóm tắt', translations: { en }, ...live }));
    await expect(t.read.execute({ slug: 'dang', lang: 'en' })).resolves.toMatchObject({
      lang: 'en',
      title: 'Tax 2026',
      summary: 'Tóm tắt',
      content: form.content,
      translatedLangs: ['en'],
    });
    await expect(t.read.execute({ slug: 'dang', lang: 'ja' })).resolves.toMatchObject({
      lang: 'vi',
      title: 'Bài mẫu',
    });
    const { data } = await t.list.execute(Object.assign(new ListPublishedArticlesQueryDto(), { lang: 'en' }));
    expect(data[0]).toMatchObject({ lang: 'en', title: 'Tax 2026' });
    expect(data[0]).not.toHaveProperty('translations');
  });

  it('bỏ bản dịch trống; sửa bài không gửi bản dịch thì giữ bản cũ; nhân bản chép cả bản dịch', async () => {
    const t = setup();
    const blank = { title: '', summary: '', content: makeDoc('') };
    const created = await t.create.execute({ ...form, translations: { en, ja: blank }, actorId });
    expect(Object.keys(created.translations)).toEqual(['en']);
    const updated = await t.update.execute({ ...form, id: created.id, actorId });
    expect(updated.translatedLangs).toEqual(['en']);
    const copy = await t.duplicate.execute({ id: created.id, actorId });
    expect(copy.translatedLangs).toEqual(['en']);
    const cleared = await t.update.execute({ ...form, id: created.id, translations: {}, actorId });
    expect(cleared.translatedLangs).toEqual([]);
  });

  it('lọc bài theo ngôn ngữ đã dịch', async () => {
    const t = setup(makeArticle({ slug: 'a', translations: { en } }), makeArticle({ slug: 'b' }));
    const { data } = await t.listAll.execute(
      Object.assign(new ListArticlesQueryDto(), { translatedTo: 'en' }),
    );
    expect(data.map((a) => a.slug)).toEqual(['a']);
  });
});
