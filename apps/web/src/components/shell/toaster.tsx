'use client';

import { useTheme } from 'next-themes';
import { Toaster as SonnerToaster } from 'sonner';

export function Toaster() {
  const { resolvedTheme } = useTheme();

  return (
    <SonnerToaster
      theme={resolvedTheme === 'light' ? 'light' : 'dark'}
      position="bottom-right"
      offset={16}
      gap={8}
      closeButton
      toastOptions={{
        unstyled: false,
        classNames: {
          toast: [
            'group pointer-events-auto relative flex w-full items-center gap-3',
            'rounded-lg border border-border-subtle bg-bg-elevated p-4',
            'shadow-elev-3 text-sm text-text-primary',
          ].join(' '),
          title: 'font-medium text-text-primary',
          description: 'text-text-secondary text-[13px]',
          actionButton:
            'bg-brand-500 text-white rounded-md px-2.5 py-1 text-xs font-medium hover:bg-brand-600',
          cancelButton:
            'bg-bg-hover text-text-secondary rounded-md px-2.5 py-1 text-xs font-medium hover:bg-bg-active',
          closeButton:
            'bg-bg-elevated border border-border-default text-text-secondary hover:bg-bg-hover',
          success: '[&_[data-icon]]:text-success',
          error: '[&_[data-icon]]:text-danger',
          warning: '[&_[data-icon]]:text-warning',
          info: '[&_[data-icon]]:text-info',
        },
      }}
    />
  );
}
