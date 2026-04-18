'use client';

import { forwardRef, useState } from 'react';
import type { HTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const avatarVariants = cva(
  [
    'relative inline-flex items-center justify-center shrink-0',
    'rounded-full overflow-hidden select-none',
    'bg-bg-elevated text-text-primary font-medium',
  ],
  {
    variants: {
      size: {
        sm: 'h-6 w-6 text-[10px]',
        md: 'h-8 w-8 text-xs',
        lg: 'h-10 w-10 text-sm',
        xl: 'h-14 w-14 text-base',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type AvatarVariantProps = VariantProps<typeof avatarVariants>;

const FALLBACK_PALETTE = [
  'bg-brand-500/25 text-brand-400',
  'bg-info/25 text-info',
  'bg-success/25 text-success',
  'bg-warning/25 text-warning',
  'bg-danger/25 text-danger',
  'bg-ai-active/25 text-ai-active',
  'bg-human-active/25 text-human-active',
] as const;

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}

function paletteFor(name: string): string {
  return FALLBACK_PALETTE[hashString(name) % FALLBACK_PALETTE.length]!;
}

export interface AvatarProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'>, AvatarVariantProps {
  src?: string;
  alt?: string;
  name: string;
  imgProps?: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>;
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { className, size, src, alt, name, imgProps, ...props },
  ref,
) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const initials = initialsFor(name);
  const palette = paletteFor(name);

  return (
    <span
      ref={ref}
      className={cn(avatarVariants({ size }), !showImage && palette, className)}
      aria-label={alt ?? name}
      role="img"
      {...props}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt ?? name}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
          {...imgProps}
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  );
});

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  max?: number;
  size?: AvatarVariantProps['size'];
  children: ReactNode;
}

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { className, max, size = 'md', children, ...props },
  ref,
) {
  const array = Array.isArray(children) ? children.flat() : [children];
  const items = array.filter(Boolean);
  const visible = max != null ? items.slice(0, max) : items;
  const overflow = max != null ? items.length - visible.length : 0;

  return (
    <div ref={ref} className={cn('flex items-center -space-x-2', className)} {...props}>
      {visible.map((child, i) => (
        <span key={i} className="rounded-full ring-2 ring-bg-base">
          {child}
        </span>
      ))}
      {overflow > 0 ? (
        <span
          className={cn(
            avatarVariants({ size }),
            'ring-2 ring-bg-base bg-bg-subtle text-text-secondary',
          )}
          aria-label={`Mais ${overflow}`}
        >
          +{overflow}
        </span>
      ) : null}
    </div>
  );
});

export { avatarVariants };
export type { AvatarVariantProps };
