'use client';

import { useShell } from './shell-context';
import { SidebarContent } from './sidebar';
import { Sheet } from './sheet';

export function MobileNav() {
  const { mobileOpen, setMobileOpen } = useShell();

  return (
    <Sheet open={mobileOpen} onOpenChange={setMobileOpen} side="left" ariaLabel="Navegação">
      <SidebarContent collapsed={false} isMobile onNavigate={() => setMobileOpen(false)} />
    </Sheet>
  );
}
