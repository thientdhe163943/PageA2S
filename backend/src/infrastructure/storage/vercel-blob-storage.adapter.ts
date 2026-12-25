import { del, get, put } from '@vercel/blob';
import type { FileStoragePort } from '../../application/ports/file-storage.port.js';

/** Dùng khi chạy trên Vercel, nơi ổ đĩa không giữ file. Kho để riêng tư: website đọc ảnh qua API như với ổ đĩa. */
export class VercelBlobStorageAdapter implements FileStoragePort {
  constructor(private readonly token: string) {}

  async save(key: string, content: Uint8Array): Promise<void> {
    await put(key, Buffer.from(content), {
      access: 'private',
      allowOverwrite: true,
      token: this.token,
    });
  }

  async read(key: string): Promise<Uint8Array | null> {
    const file = await get(key, { access: 'private', token: this.token });
    if (file?.statusCode !== 200) return null;
    return new Uint8Array(await new Response(file.stream).arrayBuffer());
  }

  async delete(key: string): Promise<void> {
    await del(key, { token: this.token });
  }
}
