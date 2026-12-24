import 'reflect-metadata';
import { randomUUID } from 'node:crypto';
import {
  InMemoryArticleRepository,
  InMemoryFileStorage,
  InMemoryMediaAssetRepository,
  makeArticle,
  RecordingAuditLog,
} from '../../../../test/support/fakes.js';
import type { ImageProcessorPort } from '../../ports/image-processor.port.js';
import { DeleteMediaUseCase } from './delete-media.use-case.js';
import { ImportImageUseCase } from './import-image.use-case.js';
import { ReadMediaUseCase } from './read-media.use-case.js';
import { UploadImageUseCase } from './upload-image.use-case.js';

const actorId = randomUUID();
const bytes = new Uint8Array([1, 2, 3]);

function setup(articles = new InMemoryArticleRepository()) {
  const media = new InMemoryMediaAssetRepository();
  const storage = new InMemoryFileStorage();
  const images: ImageProcessorPort = {
    toWebp: async (input) => (input.length > 0 ? { content: input, width: 10, height: 5 } : null),
  };
  const downloaded: string[] = [];
  const downloader = {
    download: async (url: string) => {
      downloaded.push(url);
      return bytes;
    },
  };
  const upload = new UploadImageUseCase(media, images, storage);
  return {
    media,
    storage,
    downloaded,
    upload,
    import: new ImportImageUseCase(downloader, upload),
    read: new ReadMediaUseCase(storage),
    remove: new DeleteMediaUseCase(media, articles, storage, new RecordingAuditLog()),
  };
}

describe('thư viện ảnh', () => {
  it('đặt tên file mới và đọc lại được, file không phải ảnh bị từ chối', async () => {
    const t = setup();
    const saved = await t.upload.execute({
      content: bytes,
      originalName: '../../a.png',
    });
    expect(saved.fileName).toMatch(/^[0-9a-f-]{36}\.webp$/);
    expect(await t.read.execute({ fileName: saved.fileName })).toEqual(bytes);
    await expect(t.upload.execute({ content: new Uint8Array(), originalName: 'x' })).rejects.toMatchObject({
      code: 'ERR_IMAGE_INVALID',
    });
    await expect(t.read.execute({ fileName: '../.env' })).rejects.toMatchObject({ statusCode: 404 });
  });

  it('chỉ lấy ảnh từ máy chủ ảnh của Google', async () => {
    const t = setup();
    const good = 'https://lh7-rt.googleusercontent.com/docsz/abc?key=1';
    await expect(t.import.execute({ url: good })).resolves.toMatchObject({
      width: 10,
    });
    for (const url of [
      'http://lh3.googleusercontent.com/a',
      'https://googleusercontent.com.evil.example/a',
      'https://evil.example/.googleusercontent.com',
      'https://lh3.googleusercontent.com:8080/a',
      'http://localhost:4000/',
      'x',
    ]) {
      await expect(t.import.execute({ url })).rejects.toMatchObject({
        code: 'ERR_IMAGE_IMPORT_FAILED',
      });
    }
    expect(t.downloaded).toEqual([good]);
  });

  it('không xóa ảnh đang dùng trong bài', async () => {
    const articles = new InMemoryArticleRepository();
    const t = setup(articles);
    const used = await t.upload.execute({
      content: bytes,
      originalName: 'a.png',
    });
    const unused = await t.upload.execute({
      content: bytes,
      originalName: 'b.png',
    });
    articles.rows.push(makeArticle({ coverImage: used.fileName }));
    await expect(t.remove.execute({ id: used.id, actorId })).rejects.toMatchObject({
      code: 'ERR_MEDIA_IN_USE',
    });
    await t.remove.execute({ id: unused.id, actorId });
    expect(t.media.rows.map((m) => m.id)).toEqual([used.id]);
    expect(t.storage.files.size).toBe(1);
  });
});
