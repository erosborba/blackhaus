'use client';

import { Bell, ChevronDown, Menu, Search } from 'lucide-react';
import {
  Avatar,
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Kbd,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@blackhaus/ui';
import { useShell } from './shell-context';
import { ThemeToggleIcon } from './theme-toggle-icon';

export function Topbar() {
  const { setMobileOpen, setCommandPaletteOpen } = useShell();

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border-subtle bg-bg-base/80 px-4 backdrop-blur">
      {/* Mobile menu trigger */}
      <Button
        variant="icon"
        size="md"
        aria-label="Abrir menu"
        className="md:hidden"
        onClick={() => setMobileOpen(true)}
      >
        <Menu size={16} strokeWidth={1.75} />
      </Button>

      {/* Organization switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="max-w-[220px] justify-start gap-2"
            rightSlot={<ChevronDown size={14} strokeWidth={1.75} />}
          >
            <span
              className="inline-block h-4 w-4 shrink-0 rounded-sm bg-gradient-to-br from-brand-400 to-brand-600"
              aria-hidden="true"
            />
            <span className="truncate">Imobiliária Demo</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" sideOffset={6}>
          <DropdownMenuLabel>Organização atual</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Imobiliária Demo</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Trocar organização</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Search */}
      <div className="ml-auto hidden max-w-md flex-1 md:block">
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="w-full"
          aria-label="Abrir busca rápida"
        >
          <Input
            readOnly
            placeholder="Buscar leads, empreendimentos, conversas…"
            startSlot={<Search size={14} strokeWidth={1.75} className="text-text-tertiary" />}
            endSlot={<Kbd>⌘K</Kbd>}
            className="cursor-pointer"
            tabIndex={-1}
          />
        </button>
      </div>

      <div className="ml-auto flex items-center gap-1 md:ml-0">
        {/* Mobile search */}
        <Tooltip delayDuration={200}>
          <TooltipTrigger asChild>
            <Button
              variant="icon"
              size="md"
              className="md:hidden"
              aria-label="Buscar"
              onClick={() => setCommandPaletteOpen(true)}
            >
              <Search size={16} strokeWidth={1.75} />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Buscar</TooltipContent>
        </Tooltip>

        {/* Notifications */}
        <Tooltip delayDuration={200}>
          <TooltipTrigger asChild>
            <Button variant="icon" size="md" aria-label="Notificações" className="relative">
              <Bell size={16} strokeWidth={1.75} />
              <Badge
                variant="brand"
                size="sm"
                className="absolute -right-0.5 -top-0.5 h-4 min-w-4 justify-center px-1 text-[10px]"
              >
                3
              </Badge>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Notificações</TooltipContent>
        </Tooltip>

        <ThemeToggleIcon />

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Menu do usuário"
              className="ml-1 inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
            >
              <Avatar name="Eros Borba" size="md" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={6}>
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-text-primary">Eros Borba</span>
                <span className="text-[11px] font-normal text-text-tertiary">
                  borba.eros@gmail.com
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem>Preferências</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
