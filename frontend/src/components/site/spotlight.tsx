'use client';

import type { HTMLAttributes, PointerEvent } from 'react';

/** Khung chứa các thẻ có class `spotlight`: báo cho thẻ biết con trỏ đang ở đâu để vệt sáng đi theo. */
export const SpotlightGroup = (props: HTMLAttributes<HTMLDivElement>) => (
  <div {...props} onPointerMove={followPointer} />
);

function followPointer({ target, clientX, clientY }: PointerEvent) {
  const card = (target as Element).closest<HTMLElement>('.spotlight');
  if (!card) return;
  const { left, top } = card.getBoundingClientRect();
  card.style.setProperty('--spot-x', `${clientX - left}px`);
  card.style.setProperty('--spot-y', `${clientY - top}px`);
}
