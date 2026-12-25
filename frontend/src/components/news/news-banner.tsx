import Image from 'next/image';
import binders from '@/assets/site/news/binders.jpg';
import { cn } from '@/lib/utils/cn';

/** Ảnh lớn ở đầu các trang tin tức, tiêu đề đặt đè lên ảnh. `children` là phần nhỏ quanh tiêu đề. */
export const NewsBanner = ({
  title,
  lang,
  centered,
  above,
  children,
}: {
  title: string;
  /** Ngôn ngữ thật của tiêu đề, khi có thể khác ngôn ngữ của trang. */
  lang?: string;
  centered?: boolean;
  above?: React.ReactNode;
  children?: React.ReactNode;
}) => (
  <div className="px-[clamp(10px,1.4vw,20px)] pt-[clamp(10px,1.4vw,20px)]">
    <div className="relative isolate flex min-h-[clamp(300px,38vw,540px)] items-center overflow-hidden bg-ink text-white">
      <Image
        src={binders}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/65" />
      <div
        className={cn(
          'site-wrap flex flex-col gap-5 py-[clamp(36px,5vw,72px)] animate-unblur',
          centered && 'items-center text-center',
        )}
      >
        {above}
        <h1
          lang={lang}
          className="max-w-[1160px] text-[clamp(29px,4.2vw,62px)] leading-[1.28] font-bold text-balance uppercase"
        >
          {title}
        </h1>
        {children}
      </div>
    </div>
  </div>
);
