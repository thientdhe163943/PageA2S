import { describe, expect, it } from 'vitest';
import { fitImage, shrinkForUpload } from './image-file';

describe('fitImage', () => {
  it('thu ảnh lớn về khung tối đa, giữ tỉ lệ', () => {
    expect(fitImage(6000, 4000)).toEqual({ width: 2000, height: 1333 });
    expect(fitImage(3000, 12000)).toEqual({ width: 1000, height: 4000 });
  });
  it('không phóng to ảnh nhỏ', () => {
    expect(fitImage(800, 600)).toEqual({ width: 800, height: 600 });
  });
});

describe('shrinkForUpload', () => {
  it('giữ nguyên file đã đủ nhỏ', async () => {
    const file = new File(['nhỏ'], 'a.png', { type: 'image/png' });
    expect(await shrinkForUpload(file)).toBe(file);
  });
});
