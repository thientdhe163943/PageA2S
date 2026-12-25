'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { onceVisible } from '@/lib/utils/once-visible';

const STEP = 28; // ms giữa hai chữ cái
const MAX_SPREAD = 900; // câu dài thì rút nhịp lại để chữ cuối không tới quá muộn

/** Tách chữ cái theo đúng chỗ trình duyệt đang xuống dòng, để lúc chạy và lúc xong trang không xê dịch. */
function splitLines(node: Text): string[][] {
  const lines: string[][] = [];
  const range = document.createRange();
  let lastTop: number | undefined;
  for (const { segment, index } of new Intl.Segmenter().segment(node.data)) {
    range.setStart(node, index);
    range.setEnd(node, index + segment.length);
    const box = range.getBoundingClientRect();
    const isNewLine = box.width > 0 && (lastTop === undefined || box.top - lastTop > box.height / 2);
    if (isNewLine) lastTop = box.top;
    if (isNewLine || lines.length === 0) lines.push([]);
    lines.at(-1)!.push(segment);
  }
  return lines;
}

/**
 * Từng chữ cái xoay nhẹ và trượt vào khi cuộn tới, một lần. HTML luôn có sẵn cả câu; chỉ tách chữ trong lúc chạy, và khi
 * đó trình đọc màn hình vẫn đọc nguyên câu.
 */
export function Letters({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [running, setRunning] = useState<{ text: string; lines: string[][] }>();

  useEffect(() => {
    const el = ref.current!;
    const stop = onceVisible(el, () => {
      const node = el.firstChild;
      const lines = node instanceof Text ? splitLines(node) : undefined;
      // Đổi sang bản tách chữ ngay trong lượt vẽ này, để câu không chớp hiện trước khi chạy.
      if (lines) flushSync(() => setRunning({ text, lines }));
      el.style.opacity = '';
    });
    if (!stop) return;
    el.style.opacity = '0';
    return () => {
      stop();
      el.style.opacity = '';
    };
  }, [text]);

  if (running?.text !== text) return <span ref={ref}>{text}</span>;

  const total = running.lines.flat().length;
  const step = Math.min(STEP, MAX_SPREAD / total);
  let index = 0;
  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {running.lines.map((line, row) => (
          <span key={row} className="block whitespace-pre">
            {line.map((letter, column) => {
              const order = index++;
              return (
                <span
                  key={column}
                  className="inline-block animate-letter"
                  style={{ animationDelay: `${Math.round(order * step)}ms` }}
                  onAnimationEnd={order === total - 1 ? () => setRunning(undefined) : undefined}
                >
                  {letter}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );
}
