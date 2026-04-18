'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Tooltip, TooltipContent, TooltipTrigger, cn } from '@blackhaus/ui';
import type { NavItem } from './nav-items';

interface NavLinkProps {
  item: NavItem;
  collapsed: boolean;
  onNavigate?: () => void;
}

export function NavLink({ item, collapsed, onNavigate }: NavLinkProps) {
  const pathname = usePathname();
  const Icon = item.icon;
  const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);

  const link = (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'group relative flex h-9 items-center gap-3 rounded-md px-2.5 text-sm transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-subtle',
        isActive
          ? 'bg-bg-hover text-text-primary'
          : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary',
        collapsed && 'justify-center px-0',
      )}
    >
      {isActive ? (
        <span
          aria-hidden="true"
          className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-brand-500"
        />
      ) : null}
      <Icon size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
      {!collapsed ? <span className="truncate font-medium">{item.label}</span> : null}
    </Link>
  );

  if (!collapsed) return link;

  return (
    <Tooltip delayDuration={200}>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={8}>
        {item.label}
        {item.shortcut ? <span className="ml-2 text-text-tertiary">{item.shortcut}</span> : null}
      </TooltipContent>
    </Tooltip>
  );
}
