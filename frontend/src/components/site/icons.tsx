import type { ServiceIcon } from '@/lib/site/service-list';
import { cn } from '@/lib/utils/cn';

/** Một bộ icon nét mảnh, khung 24. Màu theo `currentColor`. */
const PATHS = {
  book: 'M12 6.5C10 5 7 4.500 3.500 4.500v13c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2v-13c-3.500 0-6.500.5-8.500 2zM12 6.500v13',
  percent:
    'M6 18 18 6M5 7.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0M14 16.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0',
  chart: 'M4 20h16M7 16v-5M12 16V6M17 16v-8',
  check: 'M6 3.500h9l4 4V20.500H6zM15 3.500v4h4M9.500 14l2 2 3.500-4',
  building: 'M5 20.500V4.500h9v16M14 9.500h5v11M3 20.500h18M8 8.500h3M8 12.500h3M8 16.500h3',
  trend: 'M4 17l5.500-5.500 3.500 3.500L20 8M15 8h5v5',
  search: 'M4.500 10.500a6 6 0 1 0 12 0a6 6 0 1 0-12 0m10.500 4.500 5 5',
  scale: 'M12 4v16M7 20h10M5 7h14M5 7l-2.500 6h5zM19 7l-2.500 6h5z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  upRight: 'M7 17 17 7M8.500 7H17v8.500',
  next: 'm9.500 6 6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  chevron: 'm6 9 6 6 6-6',
  plus: 'M12 5v14M5 12h14',
  tick: 'm5 12.500 4.500 4.500L19 7.500',
  menu: 'M4 8h16M4 16h16',
  close: 'M6 6l12 12M18 6 6 18',
  phone:
    'M5 4.500h4l1.500 4.500-2.200 1.600a11 11 0 0 0 5.100 5.100L15 13.500l4.500 1.500v4c0 .6-.4 1-1 1C11 20 4 13 4 5.500c0-.6.4-1 1-1z',
  chat: 'M4 5h16v11H10l-4.500 4v-4H4z',
  mail: 'M3.500 5.500h17v13h-17zM4 6l8 6.500L20 6',
} satisfies Record<ServiceIcon, string> & Record<string, string>;

export type IconName = keyof typeof PATHS;

export const Icon = ({
  name,
  stroke = 1.8,
  className,
}: {
  name: IconName;
  stroke?: number;
  className?: string;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={cn('size-[18px] flex-none', className)}
  >
    <path d={PATHS[name]} />
  </svg>
);
