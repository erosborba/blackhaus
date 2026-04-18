'use client';

import { createContext, forwardRef, useContext } from 'react';
import type { ComponentPropsWithoutRef, ElementRef } from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../utils/cn';

type TabsVariant = 'segmented' | 'underline';

const TabsVariantContext = createContext<TabsVariant>('underline');

export interface TabsProps extends ComponentPropsWithoutRef<typeof TabsPrimitive.Root> {
  variant?: TabsVariant;
}

export const Tabs = forwardRef<ElementRef<typeof TabsPrimitive.Root>, TabsProps>(function Tabs(
  { variant = 'underline', className, children, ...props },
  ref,
) {
  return (
    <TabsVariantContext.Provider value={variant}>
      <TabsPrimitive.Root
        ref={ref}
        data-variant={variant}
        className={cn('flex flex-col gap-4', className)}
        {...props}
      >
        {children}
      </TabsPrimitive.Root>
    </TabsVariantContext.Provider>
  );
});

export const TabsList = forwardRef<
  ElementRef<typeof TabsPrimitive.List>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(function TabsList({ className, ...props }, ref) {
  const variant = useContext(TabsVariantContext);
  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(
        'inline-flex items-center',
        variant === 'segmented'
          ? 'gap-1 rounded-md border border-border-subtle bg-bg-subtle p-1'
          : 'gap-1 border-b border-border-subtle',
        className,
      )}
      {...props}
    />
  );
});

export const TabsTrigger = forwardRef<
  ElementRef<typeof TabsPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(function TabsTrigger({ className, ...props }, ref) {
  const variant = useContext(TabsVariantContext);
  const segmented = [
    'inline-flex h-7 items-center justify-center rounded-sm px-3',
    'text-xs font-medium text-text-secondary',
    'transition-colors duration-[var(--animate-duration-fast)]',
    'hover:text-text-primary',
    'data-[state=active]:bg-bg-elevated data-[state=active]:text-text-primary data-[state=active]:shadow-elev-1',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base',
    'disabled:pointer-events-none disabled:opacity-50',
  ].join(' ');
  const underline = [
    'relative inline-flex h-9 items-center justify-center px-3 -mb-px',
    'text-sm font-medium text-text-secondary',
    'border-b-2 border-transparent',
    'transition-colors duration-[var(--animate-duration-fast)]',
    'hover:text-text-primary',
    'data-[state=active]:text-text-primary data-[state=active]:border-brand-500',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base',
    'disabled:pointer-events-none disabled:opacity-50',
  ].join(' ');

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(variant === 'segmented' ? segmented : underline, className)}
      {...props}
    />
  );
});

export const TabsContent = forwardRef<
  ElementRef<typeof TabsPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(function TabsContent({ className, ...props }, ref) {
  return (
    <TabsPrimitive.Content
      ref={ref}
      className={cn(
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-md',
        className,
      )}
      {...props}
    />
  );
});
