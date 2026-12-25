/** Hình học của băng thẻ, tính theo đơn vị khung (u): các thẻ nằm ở mặt trong của một hình trụ. */
export const PITCH = 196;

const PUSH = 0.083;
/** Đường giữa của băng thẻ. */
export const MIDDLE = 207;
/** Bề rộng thẻ ở tâm, cũng là thẻ hẹp nhất: nhãn lấy theo nó thì vừa mọi thẻ. */
export const MIN_WIDTH = 170;
/** Bề ngang nhìn thấy tối đa: rộng hơn nữa thì 9 thẻ không phủ kín hai mép. */
export const MAX_VIEW = 1680;

export interface Curve {
  /** Khoảng cách từ tâm mà tại đó d = 1. */
  radius: number;
  /** Chặn trên của d khi tính bề rộng thẻ. */
  maxD: number;
}

export interface CardShape {
  left: number;
  right: number;
  width: number;
  leftHeight: number;
  rightHeight: number;
  /** Độ nâng tâm thẻ so với đường giữa. */
  lift: number;
}

/** Đẩy tâm thẻ ra ngoài để khe giữa các thẻ đều nhau dù thẻ ở mép rộng hơn. */
export const push = (t: number, radius: number) => t * (1 + PUSH * (t / radius) ** 2);

/** Hàm ngược của push(), để thẻ đang kéo luôn nằm dưới con trỏ kể cả ở gần mép. */
export function unpush(x: number, radius: number): number {
  const k = PUSH / radius ** 2;
  let t = x;
  for (let i = 0; i < 8; i++) t -= (t + k * t ** 3 - x) / (1 + 3 * k * t * t);
  return t;
}

/** Đưa t về [-span/2, span/2) để băng thẻ lặp liền mạch. */
export const wrap = (t: number, span: number) => ((((t + span / 2) % span) + span) % span) - span / 2;

const edgeHeight = (x: number, radius: number) => 280 + 92 * (Math.abs(x) / radius) ** 2.6;

export function cardShape(t: number, { radius, maxD }: Curve): CardShape {
  const x = push(t, radius);
  const d = Math.min(Math.abs(x) / radius, maxD);
  const width = MIN_WIDTH + 48 * d * d;
  const left = x - width / 2;
  const right = x + width / 2;
  return {
    left,
    right,
    width,
    leftHeight: edgeHeight(left, radius),
    rightHeight: edgeHeight(right, radius),
    lift: 12 * d * d,
  };
}

/** Khung bao và đường cắt của một thẻ, tính bằng px: hai cạnh đứng cao khác nhau, cùng tâm theo chiều dọc. */
export function cardBox(shape: CardShape, px: number) {
  const width = shape.width * px;
  const left = shape.leftHeight * px;
  const right = shape.rightHeight * px;
  const height = Math.max(left, right);
  /** Khoảng trống phía trên (và phía dưới) thẻ tại vị trí x. */
  const insetAt = (x: number) => (height - (left + ((right - left) * x) / width)) / 2;
  const n = (v: number) => v.toFixed(2);
  const l = insetAt(0);
  const r = insetAt(width);
  return {
    width,
    height,
    insetAt,
    clipPath: `polygon(0px ${n(l)}px, ${n(width)}px ${n(r)}px, ${n(width)}px ${n(height - r)}px, 0px ${n(height - l)}px)`,
  };
}
