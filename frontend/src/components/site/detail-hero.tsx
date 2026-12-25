import Image, { type StaticImageData } from 'next/image';
import type { NavLink } from '@/lib/site/navigation';
import { Breadcrumb } from './breadcrumb';
import { PageTitle } from './section';

/** Đầu trang chi tiết trên nền tối: đường dẫn, tiêu đề, đoạn dẫn, nút và ảnh. `parents` như ở `Breadcrumb`, còn lại là chữ đã dịch. */
export const DetailHero = ({
  parents,
  current,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  parents: NavLink[];
  current: string;
  title: string;
  intro: string;
  image: StaticImageData;
  imageAlt: string;
  children: React.ReactNode;
}) => (
  <section className="bg-ink text-white">
    <div className="site-wrap pt-[clamp(32px,3.4vw,48px)] pb-[clamp(56px,6vw,88px)]">
      <div className="text-pale">
        <Breadcrumb parents={parents} current={current} />
      </div>
      <div className="mt-[clamp(24px,3vw,40px)] grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-x-20 gap-y-11">
        <div className="flex flex-col items-start gap-6 animate-unblur">
          <PageTitle>{title}</PageTitle>
          <p className="text-xl text-pretty text-pale">{intro}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-2">{children}</div>
        </div>
        <div className="relative h-[260px] tilt-right animate-rise-late pad:h-[460px]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            placeholder="blur"
            sizes="(min-width: 1100px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);
