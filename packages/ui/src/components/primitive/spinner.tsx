import { forwardRef } from 'react';
import type { SVGAttributes } from 'react';
import { cn } from '../../utils/cn';

const sizeMap = {
  sm: 14,
  md: 16,
  lg: 18,
} as const;

export type SpinnerSize = keyof typeof sizeMap;

export interface SpinnerProps extends Omit<SVGAttributes<SVGSVGElement>, 'children'> {
  size?: SpinnerSize;
  label?: string;
}

export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(function Spinner(
  { size = 'md', label = 'Carregando', className, ...props },
  ref,
) {
  const dimension = sizeMap[size];
  return (
    <svg
      ref={ref}
      role="status"
      aria-label={label}
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      fill="none"
      className={cn('animate-spin', className)}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="42 20"
        opacity="0.9"
      />
    </svg>
  );
});
