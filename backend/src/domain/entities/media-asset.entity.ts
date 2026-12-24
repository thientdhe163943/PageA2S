export interface MediaAssetProps {
  id: string;
  fileName: string;
  originalName: string;
  width: number;
  height: number;
  size: number;
  createdAt: Date;
}

/** Một ảnh trong thư viện. */
export class MediaAsset {
  readonly id: string;
  readonly fileName: string;
  readonly originalName: string;
  readonly width: number;
  readonly height: number;
  /** Dung lượng sau khi nén, tính bằng byte. */
  readonly size: number;
  readonly createdAt: Date;

  constructor(props: MediaAssetProps) {
    this.id = props.id;
    this.fileName = props.fileName;
    this.originalName = props.originalName;
    this.width = props.width;
    this.height = props.height;
    this.size = props.size;
    this.createdAt = props.createdAt;
  }
}
