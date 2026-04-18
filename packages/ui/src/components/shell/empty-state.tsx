import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { icon, title, description, action, secondaryAction, className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'flex w-full flex-col items-center justify-center gap-3 text-center',
        'rounded-lg border border-dashed border-border-subtle bg-bg-subtle/40',
        'px-6 py-12',
        className,
      )}
      {...props}
    >
      {icon ? (
        <div
          aria-hidden="true"
          className="mb-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-bg-elevated text-text-tertiary"
        >
          {icon}
        </div>
      ) : null}
      <h3 className="font-display text-base font-semibold tracking-[-0.01em] text-text-primary">
        {title}
      </h3>
      {description ? <p className="max-w-sm text-sm text-text-secondary">{description}</p> : null}
      {action || secondaryAction ? (
        <div className="mt-2 flex items-center gap-2">
          {secondaryAction}
          {action}
        </div>
      ) : null}
    </div>
  );
});
