import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

const VARIANTS = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  secondary: 'border border-border bg-surface hover:bg-background',
  danger: 'border border-danger text-danger hover:border-danger-hover hover:text-danger-hover',
};

export const buttonClass = (variant: keyof typeof VARIANTS = 'primary', className?: string) =>
  cn(
    'inline-flex min-h-10 items-center justify-center px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    className,
  );

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
  loading?: boolean;
}

export function Button({ variant, loading, className, disabled, type = 'button', ...rest }: Props) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass(variant, className)}
      {...rest}
    />
  );
}
