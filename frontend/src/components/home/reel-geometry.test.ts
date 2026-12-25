import { describe, expect, it } from 'vitest';
import { cardBox, cardShape, LABEL_BOTTOM, MIDDLE, PITCH, push, unpush, wrap } from './reel-geometry';

const DESKTOP = { radius: 706, maxD: Infinity };

describe('hình học băng thẻ', () => {
  it('thẻ ở giữa là hình chữ nhật 170 x 280', () => {
    const card = cardShape(0, DESKTOP);
    expect(card.width).toBe(170);
    expect(card.leftHeight).toBeCloseTo(card.rightHeight);
    expect(card.leftHeight).toBeCloseTo(280, 0);
  });

  it('thẻ ở mép cao hơn, cạnh ngoài cao hơn cạnh trong', () => {
    const card = cardShape(3 * PITCH, DESKTOP);
    expect(card.rightHeight).toBeGreaterThan(card.leftHeight);
    expect(card.rightHeight).toBeGreaterThan(365);
  });

  it('đường đặt nhãn nằm trong mọi thẻ dù thẻ trôi tới đâu', () => {
    for (let t = -4 * PITCH; t <= 4 * PITCH; t += 7) {
      const card = cardShape(t, DESKTOP);
      const bottom = MIDDLE - card.lift + Math.min(card.leftHeight, card.rightHeight) / 2;
      expect(bottom).toBeGreaterThan(LABEL_BOTTOM - 10);
    }
  });

  it('các thẻ nhìn thấy không chồng lên nhau', () => {
    for (let shift = 0; shift < PITCH; shift += 7) {
      for (let i = -4; i < 4; i++) {
        const a = cardShape(i * PITCH + shift, DESKTOP);
        const b = cardShape((i + 1) * PITCH + shift, DESKTOP);
        const gapInFrame = a.right < 720 && b.left > -720;
        if (gapInFrame) expect(b.left - a.right).toBeGreaterThan(15);
      }
    }
  });

  it('unpush là hàm ngược của push', () => {
    for (const radius of [314, 706]) {
      for (const t of [-700, -150, 0, 80, 640]) {
        expect(unpush(push(t, radius), radius)).toBeCloseTo(t, 3);
      }
    }
  });

  it('wrap giữ vị trí trong một vòng', () => {
    expect(wrap(980, 1960)).toBe(-980);
    expect(wrap(-1000, 1960)).toBe(960);
    expect(wrap(0, 1960)).toBe(0);
  });

  it('khung thẻ bao trọn cạnh cao hơn và đường cắt cân theo chiều dọc', () => {
    const shape = cardShape(3 * PITCH, DESKTOP);
    const box = cardBox(shape, 2);
    expect(box.height).toBeCloseTo(shape.rightHeight * 2);
    expect(box.insetAt(box.width)).toBeCloseTo(0);
    expect(box.insetAt(0)).toBeCloseTo(shape.rightHeight - shape.leftHeight);
    expect(box.clipPath).toMatch(/^polygon\((-?[\d.]+px -?[\d.]+px(, )?){4}\)$/);
  });
});
