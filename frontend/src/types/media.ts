/** Một ảnh trong thư viện. */
export interface MediaAsset {
  id: string;
  fileName: string;
  originalName: string;
  width: number;
  height: number;
  size: number;
  createdAt: string;
}

export interface MediaListQuery {
  page?: number;
  limit?: number;
  search?: string;
}
