'use client';

import { motion } from 'framer-motion';
import { ChevronsLeft, ChevronsRight, FileText, Plus, Settings, UserPlus } from 'lucide-react';
import {
  Avatar,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  cn,
} from '@blackhaus/ui';
import { Logo } from './logo';
import { NavLink } from './nav-link';
import { NAV_ITEMS } from './nav-items';
import { useShell } from './shell-context';

export function Sidebar() {
  const { collapsed, toggleCollapsed } = useShell();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 56 : 240 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'hidden shrink-0 flex-col border-r border-border-subtle bg-bg-subtle',
        'md:flex',
      )}
      aria-label="Navegação principal"
    >
      <SidebarContent collapsed={collapsed} onToggle={toggleCollapsed} />
    </motion.aside>
  );
}

interface SidebarContentProps {
  collapsed: boolean;
  onToggle?: () => void;
  onNavigate?: () => void;
  isMobile?: boolean;
}

export function SidebarContent({
  collapsed,
  onToggle,
  onNavigate,
  isMobile = false,
}: SidebarContentProps) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      {/* Header / Logo */}
      <div
        className={cn(
          'flex h-14 items-center border-b border-border-subtle px-4',
          collapsed && !isMobile && 'justify-center px-0',
        )}
      >
        <Logo collapsed={collapsed && !isMobile} />
      </div>

      {/* "+ Novo" button */}
      <div className={cn('px-3 pt-3', collapsed && !isMobile && 'px-2')}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            {collapsed && !isMobile ? (
              <Tooltip delayDuration={200}>
                <TooltipTrigger asChild>
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full px-0"
                    aria-label="Criar novo"
                  >
                    <Plus size={16} strokeWidth={2} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={8}>
                  Criar novo
                </TooltipContent>
              </Tooltip>
            ) : (
              <Button
                variant="primary"
                size="md"
                className="w-full justify-center"
                leftSlot={<Plus size={16} strokeWidth={2} />}
              >
                Novo
              </Button>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" sideOffset={6}>
            <DropdownMenuLabel>Criar</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <UserPlus size={14} strokeWidth={1.75} className="mr-2 text-text-tertiary" />
              Novo lead
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileText size={14} strokeWidth={1.75} className="mr-2 text-text-tertiary" />
              Nova nota
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Nav items */}
      <nav className={cn('flex-1 overflow-y-auto px-3 pt-4', collapsed && !isMobile && 'px-2')}>
        <ul className="flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <NavLink item={item} collapsed={collapsed && !isMobile} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div
        className={cn(
          'flex flex-col gap-2 border-t border-border-subtle p-3',
          collapsed && !isMobile && 'items-center px-2',
        )}
      >
        <div className={cn('flex items-center gap-2', collapsed && !isMobile && 'flex-col gap-3')}>
          <Avatar name="Eros Borba" size="md" />
          {!(collapsed && !isMobile) ? (
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-text-primary">Eros Borba</p>
              <p className="truncate text-[11px] text-text-tertiary">Imobiliária Demo</p>
            </div>
          ) : null}
          <Button
            variant="icon"
            size="sm"
            aria-label="Configurações"
            className={cn(collapsed && !isMobile && 'w-8')}
          >
            <Settings size={14} strokeWidth={1.75} />
          </Button>
        </div>

        {!isMobile && onToggle ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            aria-label={collapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
            className={cn(
              'justify-center text-text-tertiary hover:text-text-primary',
              collapsed ? 'w-8 px-0' : 'w-full',
            )}
          >
            {collapsed ? (
              <ChevronsRight size={14} strokeWidth={1.75} />
            ) : (
              <>
                <ChevronsLeft size={14} strokeWidth={1.75} className="mr-2" />
                <span className="text-[11px]">Recolher</span>
              </>
            )}
          </Button>
        ) : null}

        {!(collapsed && !isMobile) ? (
          <p className="text-center text-[10px] uppercase tracking-wider text-text-disabled">
            powered by Blackhaus
          </p>
        ) : null}
      </div>
    </div>
  );
}
