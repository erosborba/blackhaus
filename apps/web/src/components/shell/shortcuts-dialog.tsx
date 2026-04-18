'use client';

import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Kbd,
  Separator,
} from '@blackhaus/ui';
import { useShell } from './shell-context';

interface Shortcut {
  keys: string[];
  label: string;
}

interface ShortcutGroup {
  title: string;
  items: Shortcut[];
}

const GROUPS: ShortcutGroup[] = [
  {
    title: 'Navegação',
    items: [
      { keys: ['g', 'i'], label: 'Ir para Inbox' },
      { keys: ['g', 'p'], label: 'Ir para Pipeline' },
      { keys: ['g', 'a'], label: 'Ir para Agenda' },
      { keys: ['g', 'e'], label: 'Ir para Empreendimentos' },
      { keys: ['g', 'h'], label: 'Ir para HITL' },
      { keys: ['g', 'g'], label: 'Ir para Gestão' },
    ],
  },
  {
    title: 'Geral',
    items: [
      { keys: ['⌘', 'K'], label: 'Busca rápida' },
      { keys: ['['], label: 'Recolher / expandir sidebar' },
      { keys: ['?'], label: 'Mostrar atalhos' },
    ],
  },
];

export function ShortcutsDialog() {
  const { shortcutsOpen, setShortcutsOpen } = useShell();

  return (
    <Dialog open={shortcutsOpen} onOpenChange={setShortcutsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Atalhos de teclado</DialogTitle>
        </DialogHeader>
        <DialogBody className="flex flex-col gap-5">
          {GROUPS.map((group, idx) => (
            <div key={group.title} className="flex flex-col gap-2">
              {idx > 0 ? <Separator /> : null}
              <p className="text-[11px] font-medium uppercase tracking-wider text-text-tertiary">
                {group.title}
              </p>
              <ul className="flex flex-col gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between text-sm text-text-secondary"
                  >
                    <span>{item.label}</span>
                    <span className="flex items-center gap-1">
                      {item.keys.map((k, i) => (
                        <Kbd key={i}>{k}</Kbd>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
