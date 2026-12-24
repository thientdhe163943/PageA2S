import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

const TONES = {
  white: '',
  mist: 'bg-mist',
  ink: 'bg-ink text-white',
  navy: 'bg-navy text-white',
};

const SPACING = {
  normal: 'py-[clamp(52px,8.4vw,120px)]',
  compact: 'py-[clamp(52px,6vw,88px)]',
};

/** Một mục của trang: nền chạy hết chiều ngang, nội dung nằm trong khung chung. */
export const Section = ({
  tone = 'white',
  spacing = 'normal',
  className,
  innerClassName,
  children,
  ...rest
}: HTMLAttributes<HTMLElement> & {
  tone?: keyof typeof TONES;
  spacing?: keyof typeof SPACING;
  innerClassName?: string;
}) => (
  <section className={cn('scroll-mt-[76px]', TONES[tone], className)} {...rest}>
    <div className={cn('site-wrap', SPACING[spacing], innerClassName)}>{children}</div>
  </section>
);

export const PageTitle = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <h1
    className={cn(
      'text-[clamp(38px,5.4vw,78px)] leading-[1.14] font-light tracking-[-0.03em] text-balance',
      className,
    )}
  >
    {children}
  </h1>
);

export const SectionTitle = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <h2
    className={cn(
      'text-[clamp(32px,3.8vw,54px)] leading-[1.2] font-light tracking-[-0.02em] text-balance',
      className,
    )}
  >
    {children}
  </h2>
);

/** Đầu trang của các trang trong: tiêu đề bên trái, một đoạn dẫn ngắn bên phải. */
export const PageIntro = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-7">
    <div className="flex-[1_1_min(560px,100%)] animate-unblur">
      <PageTitle className="text-ink">{title}</PageTitle>
    </div>
    <p className="flex-[0_1_380px] text-[clamp(18px,1.5vw,20px)] text-pretty text-soft animate-rise">
      {children}
    </p>
  </div>
);

/** Khung xám giữ chỗ cho ảnh hoặc bản đồ công ty chưa cung cấp. */
export const PictureSlot = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div
    className={cn(
      'flex items-center justify-center bg-[#dde3ea] p-4 text-center text-[15px] leading-snug text-[#4a5563]',
      className,
    )}
  >
    {children}
  </div>
);
