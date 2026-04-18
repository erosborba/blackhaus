import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export type KbdProps = HTMLAttributes<HTMLElement>;

export const Kbd = forwardRef<HTMLElement, KbdProps>(function Kbd(
  { className, children, ...props },
  ref,
) {
  return (
    <kbd
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center',
        'min-w-5 h-5 px-1.5',
        'rounded-sm border border-border-default bg-bg-elevated',
        'font-mono text-[11px] leading-none text-text-secondary',
        'shadow-elev-1',
        className,
      )}
      {...props}
    >
      {children}
    </kbd>
  );
});
