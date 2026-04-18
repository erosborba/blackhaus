'use client';

import { forwardRef, useCallback, useEffect, useRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  autoGrow?: boolean;
  maxRows?: number;
}

const baseField = [
  'flex w-full min-w-0 rounded-md bg-bg-subtle text-sm text-text-primary',
  'border border-border-default px-3 py-2',
  'placeholder:text-text-tertiary',
  'transition-colors duration-[var(--animate-duration-fast)]',
  'hover:border-border-strong',
  'focus-visible:outline-none focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-brand-500',
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border-default',
  'aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:ring-danger',
  'resize-y',
].join(' ');

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, error, autoGrow = false, maxRows, rows = 3, onChange, style, ...props },
  ref,
) {
  const innerRef = useRef<HTMLTextAreaElement | null>(null);

  const setRefs = useCallback(
    (node: HTMLTextAreaElement | null) => {
      innerRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const resize = useCallback(() => {
    const el = innerRef.current;
    if (!el || !autoGrow) return;
    el.style.height = 'auto';
    const lineHeight = parseFloat(getComputedStyle(el).lineHeight || '20') || 20;
    const maxHeight = maxRows ? lineHeight * maxRows + 16 : Infinity;
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
    el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden';
  }, [autoGrow, maxRows]);

  useEffect(() => {
    if (autoGrow) resize();
  }, [autoGrow, resize, props.value]);

  return (
    <textarea
      ref={setRefs}
      rows={rows}
      aria-invalid={error || undefined}
      className={cn(baseField, autoGrow && 'resize-none overflow-hidden', className)}
      style={style}
      onChange={(e) => {
        onChange?.(e);
        if (autoGrow) resize();
      }}
      {...props}
    />
  );
});
