import { client, unwrap, unwrapPage } from '@/lib/api/client';
import type { ApiResponse } from '@/types/api';
import type { MediaAsset, MediaListQuery } from '@/types/media';

const ADMIN = '/admin/media';

export const mediaApi = {
  findMany: (query: MediaListQuery) =>
    client.get<ApiResponse<MediaAsset[]>>(ADMIN, { params: query }).then(unwrapPage),
  upload: (file: File) => {
    const body = new FormData();
    body.append('file', file);
    return client.post<ApiResponse<MediaAsset>>(ADMIN, body, { timeout: 120_000 }).then(unwrap);
  },
  /** Máy chủ tự lấy ảnh dán từ Google Docs về thư viện. */
  importFromUrl: (url: string) =>
    client.post<ApiResponse<MediaAsset>>(`${ADMIN}/import`, { url }).then(unwrap),
  remove: (id: string) => client.delete<ApiResponse<null>>(`${ADMIN}/${id}`).then(unwrap),
};
