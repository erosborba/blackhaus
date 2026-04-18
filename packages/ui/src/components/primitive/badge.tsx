import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const badgeVariants = cva(
  [
    'inline-flex items-center gap-1.5',
    'rounded-full font-medium whitespace-nowrap select-none',
    'border',
  ],
  {
    variants: {
      variant: {
        neutral: 'bg-bg-subtle text-text-secondary border-border-subtle',
        brand: 'bg-brand-500/15 text-brand-400 border-brand-500/25',
        success: 'bg-success/15 text-success border-success/25',
        warning: 'bg-warning/15 text-warning border-warning/25',
        danger: 'bg-danger/15 text-danger border-danger/25',
        info: 'bg-info/15 text-info border-info/25',
      },
      size: {
        sm: 'h-5 px-2 text-[11px]',
        md: 'h-6 px-2.5 text-xs',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'md',
    },
  },
);

type BadgeVariantProps = VariantProps<typeof badgeVariants>;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, BadgeVariantProps {
  dot?: boolean;
}

const dotColor: Record<NonNullable<BadgeVariantProps['variant']>, string> = {
  neutral: 'bg-text-tertiary',
  brand: 'bg-brand-500',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { className, variant, size, dot = false, children, ...props },
  ref,
) {
  const resolvedVariant = variant ?? 'neutral';
  return (
    <span ref={ref} className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot ? (
        <span
          aria-hidden="true"
          className={cn('inline-block h-1.5 w-1.5 rounded-full', dotColor[resolvedVariant])}
        />
      ) : null}
      {children}
    </span>
  );
});

export { badgeVariants };
export type { BadgeVariantProps };
