'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';
import {
  CalendarPlus,
  FileText,
  Keyboard,
  PanelLeft,
  Plus,
  Search,
  SunMoon,
  type LucideIcon,
} from 'lucide-react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  Kbd,
} from '@blackhaus/ui';
import { NAV_ITEMS } from './nav-items';
import { useShell } from './shell-context';

export function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    toggleCollapsed,
    collapsed,
    setShortcutsOpen,
  } = useShell();

  return (
    <CommandPaletteContent
      open={commandPaletteOpen}
      onOpenChange={setCommandPaletteOpen}
      onToggleSidebar={toggleCollapsed}
      sidebarCollapsed={collapsed}
      onShowShortcuts={() => setShortcutsOpen(true)}
    />
  );
}

interface CommandPaletteControlledProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
  onShowShortcuts?: () => void;
}

export function CommandPaletteControlled(props: CommandPaletteControlledProps) {
  return <CommandPaletteContent {...props} />;
}

function CommandPaletteContent({
  open,
  onOpenChange,
  onToggleSidebar,
  sidebarCollapsed,
  onShowShortcuts,
}: CommandPaletteControlledProps) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (!open) setInputValue('');
  }, [open]);

  const close = () => onOpenChange(false);

  const runNavigate = (href: string) => {
    close();
    router.push(href);
  };

  const runToggleTheme = () => {
    close();
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const runToggleSidebar = () => {
    close();
    onToggleSidebar?.();
  };

  const runShowShortcuts = () => {
    close();
    onShowShortcuts?.();
  };

  const runCreateMock = (label: string) => {
    close();
    toast.success(`${label} criado`, {
      description: 'Ação mock — integração real vem em M3+',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="max-w-xl p-0">
        <DialogTitle className="sr-only">Busca rápida</DialogTitle>
        <DialogDescription className="sr-only">
          Busque rotas, ações e atalhos do Blackhaus
        </DialogDescription>
        <Command label="Busca rápida">
          <CommandInput
            placeholder="Digite um comando ou busque…"
            value={inputValue}
            onValueChange={setInputValue}
          />
          <CommandList>
            <CommandEmpty>Nenhum resultado encontrado</CommandEmpty>

            <CommandGroup heading="Navegação">
              {NAV_ITEMS.map((item) => (
                <CommandItem
                  key={item.href}
                  value={`nav ${item.label} ${item.href}`}
                  onSelect={() => runNavigate(item.href)}
                >
                  <ItemIcon icon={item.icon} />
                  <span>Ir para {item.label}</span>
                  {item.shortcut ? (
                    <CommandShortcut>
                      {item.shortcut.split(' ').map((key, i) => (
                        <Kbd key={i}>{key}</Kbd>
                      ))}
                    </CommandShortcut>
                  ) : null}
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandGroup heading="Criar">
              <CommandItem value="criar novo lead" onSelect={() => runCreateMock('Novo lead')}>
                <ItemIcon icon={Plus} />
                <span>Novo lead</span>
              </CommandItem>
              <CommandItem value="criar nova nota" onSelect={() => runCreateMock('Nova nota')}>
                <ItemIcon icon={FileText} />
                <span>Nova nota</span>
              </CommandItem>
              <CommandItem value="criar nova visita" onSelect={() => runCreateMock('Nova visita')}>
                <ItemIcon icon={CalendarPlus} />
                <span>Nova visita</span>
              </CommandItem>
            </CommandGroup>

            <CommandGroup heading="Ajustes">
              <CommandItem value="alternar tema dark light" onSelect={runToggleTheme}>
                <ItemIcon icon={SunMoon} />
                <span>Alternar tema</span>
              </CommandItem>
              {onToggleSidebar ? (
                <CommandItem value="recolher expandir sidebar" onSelect={runToggleSidebar}>
                  <ItemIcon icon={PanelLeft} />
                  <span>{sidebarCollapsed ? 'Expandir sidebar' : 'Recolher sidebar'}</span>
                  <CommandShortcut>
                    <Kbd>[</Kbd>
                  </CommandShortcut>
                </CommandItem>
              ) : null}
              {onShowShortcuts ? (
                <CommandItem value="mostrar atalhos teclado" onSelect={runShowShortcuts}>
                  <ItemIcon icon={Keyboard} />
                  <span>Mostrar atalhos</span>
                  <CommandShortcut>
                    <Kbd>?</Kbd>
                  </CommandShortcut>
                </CommandItem>
              ) : null}
            </CommandGroup>

            <CommandGroup heading="Buscar">
              <CommandItem value="buscar em leads" disabled>
                <ItemIcon icon={Search} />
                <span>Buscar em leads…</span>
                <CommandShortcut>
                  <span className="text-[11px] text-text-tertiary">Em breve</span>
                </CommandShortcut>
              </CommandItem>
              <CommandItem value="buscar em empreendimentos" disabled>
                <ItemIcon icon={Search} />
                <span>Buscar em empreendimentos…</span>
                <CommandShortcut>
                  <span className="text-[11px] text-text-tertiary">Em breve</span>
                </CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

function ItemIcon({ icon: Icon }: { icon: LucideIcon }) {
  return <Icon size={16} strokeWidth={1.75} className="shrink-0 text-text-secondary" />;
}
