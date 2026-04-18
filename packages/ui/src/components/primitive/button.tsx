import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Spinner, type SpinnerSize } from './spinner';

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2',
    'rounded-md font-medium select-none whitespace-nowrap',
    'transition-colors duration-[var(--animate-duration-fast)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base',
    'disabled:pointer-events-none disabled:opacity-50',
    'aria-[busy=true]:cursor-progress',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-600',
        secondary:
          'bg-bg-elevated text-text-primary border border-border-default hover:bg-bg-hover hover:border-border-strong active:bg-bg-active',
        ghost: 'bg-transparent text-text-primary hover:bg-bg-hover active:bg-bg-active',
        danger: 'bg-danger text-white hover:brightness-110 active:brightness-95',
        icon: 'bg-transparent text-text-secondary hover:bg-bg-hover hover:text-text-primary active:bg-bg-active',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-9 px-4 text-sm',
        lg: 'h-10 px-5 text-sm',
      },
    },
    compoundVariants: [
      { variant: 'icon', size: 'sm', className: 'w-8 px-0' },
      { variant: 'icon', size: 'md', className: 'w-9 px-0' },
      { variant: 'icon', size: 'lg', className: 'w-10 px-0' },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'>, ButtonVariantProps {
  asChild?: boolean;
  loading?: boolean;
  disabled?: boolean;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
}

const spinnerSizeFor = (size: ButtonVariantProps['size']): SpinnerSize =>
  size === 'lg' ? 'lg' : size === 'sm' ? 'sm' : 'md';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant,
    size,
    asChild = false,
    loading = false,
    disabled = false,
    leftSlot,
    rightSlot,
    children,
    type,
    ...props
  },
  ref,
) {
  const Comp = asChild ? Slot : 'button';
  const isDisabled = disabled || loading;

  return (
    <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      aria-disabled={isDisabled || undefined}
      disabled={asChild ? undefined : isDisabled}
      type={asChild ? undefined : (type ?? 'button')}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? (
            <Spinner size={spinnerSizeFor(size)} aria-hidden="true" />
          ) : leftSlot ? (
            <span className="inline-flex shrink-0 items-center" aria-hidden="true">
              {leftSlot}
            </span>
          ) : null}
          {children}
          {!loading && rightSlot ? (
            <span className="inline-flex shrink-0 items-center" aria-hidden="true">
              {rightSlot}
            </span>
          ) : null}
        </>
      )}
    </Comp>
  );
});

export { buttonVariants };
export type { ButtonVariantProps };
