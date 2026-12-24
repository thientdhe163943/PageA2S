import { company } from '@/lib/site/company';
import { cn } from '@/lib/utils/cn';

/** Màu gốc của logo, và bản cho nền tối: phần xanh đậm đổi sang trắng, xanh lá sáng hơn để không chìm. */
const COLORS = {
  light: { navy: '#082f3f', green: '#006236', orange: '#f48120' },
  dark: { navy: '#ffffff', green: '#2aa56a', orange: '#f48120' },
};

const VIEW_BOX = '145 335 1067 551';
const SHAPES = [
  {
    color: 'orange',
    d: 'M601 684.5 630 728.5H388V762.5H548C578 762.5 590 775 590 806V845C590 872 578 886 552 886H221L251 840.5H543V806.5H383C352 806.5 340 794 340 765V724C340 697 352 684.5 381 684.5Z',
  },
  {
    color: 'green',
    d: 'M145 886 352 573C366 550 386 534.5 412 534.5 438 534.5 457 547 470 568L526.5 655H472L436 601C431 594 427 591.5 422.5 591.5 417 591.5 413 595 409 601L221 886Z',
  },
  {
    color: 'navy',
    d: 'M510 335.5 875 886H736L480 500C473 488 467 481.5 459 481.5 451 481.5 445 488 439 498L421.5 526C405 523.5 392 526 378.5 532Z',
  },
  { color: 'orange', d: 'M877 839.5a46.5 46.5 0 1 0 93 0a46.5 46.5 0 1 0-93 0' },
  { color: 'navy', d: 'M997 839.5a46.5 46.5 0 1 0 93 0a46.5 46.5 0 1 0-93 0' },
  { color: 'green', d: 'M1118.5 839.5a46.5 46.5 0 1 0 93 0a46.5 46.5 0 1 0-93 0' },
] as const;

/** Biểu tượng vẽ lại từ file logo gốc (`assets/site/logo.png`) để nét ở mọi kích thước. */
export const LogoMark = ({ onDark, className }: { onDark?: boolean; className?: string }) => (
  <svg viewBox={VIEW_BOX} aria-hidden className={cn('w-auto flex-none', className)}>
    {SHAPES.map(({ color, d }) => (
      <path key={d} fill={COLORS[onDark ? 'dark' : 'light'][color]} d={d} />
    ))}
  </svg>
);

/** Đường viền của biểu tượng. Mỗi nét dài đúng 1 đơn vị để CSS vẽ dần mà không cần đo. */
export const LogoOutline = ({ className }: { className?: string }) => (
  <svg viewBox={VIEW_BOX} aria-hidden className={className}>
    {SHAPES.map(({ d }) => (
      <path
        key={d}
        d={d}
        pathLength={1}
        fill="none"
        stroke={COLORS.light.navy}
        strokeWidth={4.5}
        strokeDasharray={1}
        className="animate-logo-draw"
      />
    ))}
  </svg>
);

/** Biểu tượng kèm tên công ty, dùng ở đầu và chân trang. */
export const BrandLogo = ({ onDark, large }: { onDark?: boolean; large?: boolean }) => (
  <span className="flex flex-none items-center gap-2 pad:gap-3">
    <LogoMark onDark={onDark} className={large ? 'h-14' : 'h-8 pad:h-11'} />
    <span
      className={cn(
        large ? 'text-[22px]' : 'text-[15px] max-[374px]:sr-only pad:text-lg',
        'w-max max-w-[7.4em] leading-[1.15] font-semibold tracking-[-0.01em]',
      )}
    >
      {company.name}
    </span>
  </span>
);
