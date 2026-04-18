import { cn } from '@blackhaus/ui';

interface LogoProps {
  collapsed?: boolean;
  className?: string;
}

export function Logo({ collapsed = false, className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2 select-none', className)}>
      <span
        className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-brand-500"
        aria-hidden="true"
      />
      {!collapsed ? (
        <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-text-primary">
          Blackhaus
        </span>
      ) : null}
    </div>
  );
}
