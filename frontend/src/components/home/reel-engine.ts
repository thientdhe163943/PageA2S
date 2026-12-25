import { cardBox, cardShape, MAX_VIEW, MIDDLE, MIN_WIDTH, PITCH, unpush, wrap } from './reel-geometry';

const AUTO = -40; // u mỗi giây, phải sang trái
const DECAY = 3; // đà mất 95% mỗi giây
const MAX_FLING = 3000;
const LABEL_INSET = 14;
const LABEL_LEFT = 14;
const LABEL_RIGHT = 10;

export interface Reel {
  setPaused(paused: boolean): void;
  /** Trôi đúng một thẻ: 1 là thẻ phía trước, -1 là thẻ phía sau. */
  step(direction: 1 | -1): void;
  destroy(): void;
}

/** Chạy băng thẻ trên DOM do React dựng sẵn. Vẽ lại mỗi khung hình nên không đi qua state của React. */
export function mountReel(reel: HTMLElement): Reel {
  const cards = Array.from(reel.children, (el) => ({
    el: el as HTMLElement,
    label: el.querySelector<HTMLElement>('[data-label]')!,
  }));
  const span = PITCH * cards.length;
  const lifetime = new AbortController();
  const { signal } = lifetime;

  const view = { px: 1, half: 720, radius: 706, maxD: 1.3, labelWidth: 0 };
  let paused = false;
  let offset = 0;
  let momentum = 0;
  let last = 0;
  let frame = 0;
  let drag: { id: number; t: number; trail: [time: number, t: number][] } | null = null;

  function draw() {
    const { px, half, labelWidth } = view;
    cards.forEach(({ el, label }, i) => {
      const shape = cardShape(wrap(i * PITCH + offset, span), view);
      const visible = shape.right > -half && shape.left < half;
      el.style.visibility = visible ? 'visible' : 'hidden';
      if (!visible) return;

      const box = cardBox(shape, px);
      const top = (MIDDLE - shape.lift) * px - box.height / 2;
      el.style.width = `${box.width.toFixed(2)}px`;
      el.style.height = `${box.height.toFixed(2)}px`;
      el.style.transform = `translate(${((shape.left + half) * px).toFixed(2)}px, ${top.toFixed(2)}px)`;
      el.style.clipPath = box.clipPath;
      // Nhãn nằm sát cạnh đáy đang nghiêng. Dùng transform để nhãn đi mượt theo thẻ, không giật từng pixel.
      const inset = Math.max(box.insetAt(LABEL_LEFT), box.insetAt(LABEL_LEFT + labelWidth));
      label.style.transform = `translateY(${(box.height - inset - LABEL_INSET).toFixed(2)}px) translateY(-100%)`;
    });
  }

  function measure() {
    const w = reel.clientWidth;
    const h = reel.clientHeight;
    if (!w || !h) return;
    view.px = Math.max(w / MAX_VIEW, h / 410);
    view.half = w / view.px / 2;
    view.radius = (view.half * 706) / 720; // độ cong tính theo phần nhìn thấy
    // Bề rộng nhãn không đổi theo thẻ, để chữ không lúc một dòng lúc hai dòng.
    view.labelWidth = Math.floor(MIN_WIDTH * view.px) - LABEL_LEFT - LABEL_RIGHT;
    for (const { label } of cards) label.style.width = `${view.labelWidth}px`;
    draw();
  }

  function tick(now: number) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    if (!drag) {
      const keep = Math.exp(-DECAY * dt);
      offset += (momentum * (1 - keep)) / DECAY + (paused ? 0 : AUTO * dt);
      momentum = Math.abs(momentum) < 0.5 ? 0 : momentum * keep;
    }
    offset %= span;
    draw();
    frame = requestAnimationFrame(tick);
  }

  function start() {
    if (frame) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function step(direction: 1 | -1) {
    if (!drag) momentum = direction * PITCH * DECAY;
  }

  /* ---------- Kéo và hất ---------- */
  const pointerT = (e: PointerEvent) =>
    unpush((e.clientX - reel.getBoundingClientRect().left) / view.px - view.half, view.radius);

  function grab(e: PointerEvent) {
    if (drag || e.button !== 0) return;
    const t = pointerT(e);
    drag = { id: e.pointerId, t, trail: [[e.timeStamp, t]] };
    momentum = 0;
    reel.setPointerCapture(e.pointerId);
    reel.dataset.dragging = '';
  }

  function move(e: PointerEvent) {
    if (e.pointerId !== drag?.id) return;
    const t = pointerT(e);
    offset += t - drag.t;
    drag.t = t;
    drag.trail.push([e.timeStamp, t]);
    while (drag.trail.length > 2 && e.timeStamp - drag.trail[0]![0] > 100) drag.trail.shift();
  }

  function release(e: PointerEvent) {
    if (e.pointerId !== drag?.id) return;
    const [t0, x0] = drag.trail[0]!;
    const [t1, x1] = drag.trail.at(-1)!;
    const held = e.timeStamp - t1 > 80; // dừng tay trước khi thả thì không trôi
    const fling = !held && t1 - t0 >= 5 && e.type === 'pointerup';
    const speed = fling ? ((x1 - x0) / (t1 - t0)) * 1000 : 0;
    momentum = Math.max(-MAX_FLING, Math.min(MAX_FLING, speed));
    drag = null;
    delete reel.dataset.dragging;
  }

  reel.addEventListener('pointerdown', grab, { signal });
  reel.addEventListener('pointermove', move, { signal });
  reel.addEventListener('pointerup', release, { signal });
  reel.addEventListener('pointercancel', release, { signal });
  reel.addEventListener('lostpointercapture', release, { signal });
  reel.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      step(e.key === 'ArrowLeft' ? 1 : -1);
    },
    { signal },
  );

  const resize = new ResizeObserver(measure);
  resize.observe(reel);
  // Cuộn khỏi băng ảnh thì ngừng vẽ để đỡ tốn pin.
  const viewport = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop()));
  viewport.observe(reel);
  measure();

  return {
    setPaused: (value) => (paused = value),
    step,
    destroy() {
      lifetime.abort();
      resize.disconnect();
      viewport.disconnect();
      stop();
    },
  };
}
