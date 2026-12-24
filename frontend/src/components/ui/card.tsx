import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export const Card = ({ className, ...rest }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('border border-border bg-surface p-5', className)} {...rest} />
);
