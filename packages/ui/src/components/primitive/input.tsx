import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  error?: boolean;
  startSlot?: ReactNode;
  endSlot?: ReactNode;
}

const baseField = [
  'flex w-full h-9 min-w-0 rounded-md bg-bg-subtle text-sm text-text-primary',
  'border border-border-default',
  'placeholder:text-text-tertiary',
  'transition-colors duration-[var(--animate-duration-fast)]',
  'hover:border-border-strong',
  'focus-visible:outline-none focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-brand-500',
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border-default',
  'aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:ring-danger',
].join(' ');

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, error, startSlot, endSlot, disabled, type = 'text', ...props },
  ref,
) {
  const hasAffix = Boolean(startSlot || endSlot);

  if (!hasAffix) {
    return (
      <input
        ref={ref}
        type={type}
        disabled={disabled}
        aria-invalid={error || undefined}
        className={cn(baseField, 'px-3', className)}
        {...props}
      />
    );
  }

  return (
    <div
      data-disabled={disabled || undefined}
      data-error={error || undefined}
      className={cn(
        'group relative flex w-full items-center',
        baseField,
        'focus-within:border-transparent focus-within:ring-2 focus-within:ring-brand-500',
        'data-[error=true]:border-danger data-[error=true]:focus-within:ring-danger',
        'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50',
        'overflow-hidden p-0',
        className,
      )}
    >
      {startSlot ? (
        <span className="flex shrink-0 items-center pl-3 text-text-tertiary">{startSlot}</span>
      ) : null}
      <input
        ref={ref}
        type={type}
        disabled={disabled}
        aria-invalid={error || undefined}
        className={cn(
          'peer h-full w-full min-w-0 bg-transparent px-3 text-sm text-text-primary',
          'placeholder:text-text-tertiary',
          'focus:outline-none',
          startSlot ? 'pl-2' : '',
          endSlot ? 'pr-2' : '',
        )}
        {...props}
      />
      {endSlot ? (
        <span className="flex shrink-0 items-center pr-3 text-text-tertiary">{endSlot}</span>
      ) : null}
    </div>
  );
});
