'use client';

import type { ReactNode } from 'react';
import { TooltipProvider } from '@blackhaus/ui';
import { useKeyboardNav } from '../../hooks/use-keyboard-nav';
import { CommandPalette } from './command-palette';
import { MobileNav } from './mobile-nav';
import { PageTransition } from './page-transition';
import { ShellProvider } from './shell-context';
import { ShortcutsDialog } from './shortcuts-dialog';
import { Sidebar } from './sidebar';
import { Toaster } from './toaster';
import { Topbar } from './topbar';

function ShellInner({ children }: { children: ReactNode }) {
  useKeyboardNav();
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-bg-base">
      <Sidebar />
      <MobileNav />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
      <CommandPalette />
      <ShortcutsDialog />
      <Toaster />
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider delayDuration={300}>
      <ShellProvider>
        <ShellInner>{children}</ShellInner>
      </ShellProvider>
    </TooltipProvider>
  );
}
