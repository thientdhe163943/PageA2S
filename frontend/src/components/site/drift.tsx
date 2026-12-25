import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils/cn';

/**
 * Vật dụng kế toán đã tách nền: trượt vào từ mép `from` khi cuộn tới rồi trôi nhẹ theo tay cuộn. Chỉ để trang trí nên ẩn
 * với trình đọc màn hình. Truyền vào `backdrop` của `Section`; vị trí và bề rộng đặt qua `className`.
 */
export const Drift = ({
  image,
  from,
  className,
}: {
  image: StaticImageData;
  from: 'left' | 'right';
  className?: string;
}) => (
  <div aria-hidden className={cn('pointer-events-none absolute', className)}>
    <Image
      src={image}
      alt=""
      sizes="340px"
      className={cn('h-auto w-full scroll-drift', from === 'left' && '[--drift-from:-1]')}
    />
  </div>
);
