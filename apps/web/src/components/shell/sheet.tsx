'use client';

import type { ReactNode } from 'react';
import { DialogOverlay, DialogPortal, cn } from '@blackhaus/ui';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: 'left' | 'right';
  children: ReactNode;
  ariaLabel: string;
  className?: string;
}

export function Sheet({
  open,
  onOpenChange,
  side = 'left',
  children,
  ariaLabel,
  className,
}: SheetProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <DialogPortal forceMount>
            <DialogOverlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              />
            </DialogOverlay>
            <DialogPrimitive.Content
              asChild
              forceMount
              aria-label={ariaLabel}
              onOpenAutoFocus={(e) => e.preventDefault()}
            >
              <motion.div
                initial={{ x: side === 'left' ? '-100%' : '100%' }}
                animate={{ x: 0 }}
                exit={{ x: side === 'left' ? '-100%' : '100%' }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'fixed top-0 z-50 flex h-dvh w-[280px] max-w-[85vw] flex-col',
                  'border-border-subtle bg-bg-subtle shadow-elev-3',
                  side === 'left' ? 'left-0 border-r' : 'right-0 border-l',
                  'focus:outline-none',
                  className,
                )}
              >
                <DialogPrimitive.Title className="sr-only">{ariaLabel}</DialogPrimitive.Title>
                {children}
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPortal>
        ) : null}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
