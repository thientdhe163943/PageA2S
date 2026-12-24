import { cn } from '@/lib/utils/cn';
import { Icon } from './icons';
import { SiteLink, type SiteLinkProps } from './site-link';

export const goldButton =
  'inline-flex min-h-[54px] items-center justify-center bg-gold px-[30px] font-semibold text-ink glare transition-[filter] hover:brightness-105';

export const GoldLink = ({ className, ...rest }: SiteLinkProps) => (
  <SiteLink className={cn(goldButton, className)} {...rest} />
);

/** Mũi tên trượt nhẹ khi rê chuột vào phần tử cha có class `group`. */
export const MovingArrow = ({ className }: { className?: string }) => (
  <Icon
    name="arrow"
    className={cn('transition-transform duration-200 group-hover:translate-x-[5px]', className)}
  />
);

export const ArrowLink = ({
  className,
  arrowClassName,
  children,
  ...rest
}: SiteLinkProps & { arrowClassName?: string }) => (
  <SiteLink
    className={cn('group inline-flex min-h-11 items-center gap-2.5 font-semibold text-navy', className)}
    {...rest}
  >
    {children}
    <MovingArrow className={arrowClassName} />
  </SiteLink>
);
