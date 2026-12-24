import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LocalDiskStorageAdapter } from './local-disk-storage.adapter.js';

describe('LocalDiskStorageAdapter', () => {
  let dir: string;
  let storage: LocalDiskStorageAdapter;

  beforeEach(async () => {
    dir = await mkdtemp(join(tmpdir(), 'o2s-storage-'));
    storage = new LocalDiskStorageAdapter(dir);
  });
  afterEach(() => rm(dir, { recursive: true, force: true }));

  it('lưu, đọc rồi xóa file', async () => {
    await storage.save('a/b.txt', new TextEncoder().encode('xin chào'));
    expect(new TextDecoder().decode((await storage.read('a/b.txt'))!)).toBe('xin chào');
    await storage.delete('a/b.txt');
    expect(await storage.read('a/b.txt')).toBeNull();
  });

  it('từ chối key thoát ra ngoài thư mục gốc', async () => {
    await expect(storage.read('../secret.txt')).rejects.toThrow('không hợp lệ');
  });
});
