import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  label?: ReactNode;
}

export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(function Separator(
  { className, orientation = 'horizontal', label, role = 'separator', ...props },
  ref,
) {
  if (orientation === 'vertical') {
    return (
      <div
        ref={ref}
        role={role}
        aria-orientation="vertical"
        className={cn('w-px self-stretch bg-border-subtle', className)}
        {...props}
      />
    );
  }

  if (label != null) {
    return (
      <div
        ref={ref}
        role={role}
        aria-orientation="horizontal"
        className={cn('flex items-center gap-3', className)}
        {...props}
      >
        <span className="h-px flex-1 bg-border-subtle" />
        <span className="text-xs text-text-tertiary">{label}</span>
        <span className="h-px flex-1 bg-border-subtle" />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      role={role}
      aria-orientation="horizontal"
      className={cn('h-px w-full bg-border-subtle', className)}
      {...props}
    />
  );
});
