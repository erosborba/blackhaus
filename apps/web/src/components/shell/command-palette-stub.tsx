'use client';

import { Search } from 'lucide-react';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
} from '@blackhaus/ui';
import { useShell } from './shell-context';

export function CommandPaletteStub() {
  const { commandPaletteOpen, setCommandPaletteOpen } = useShell();

  return (
    <Dialog open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen}>
      <DialogContent showCloseButton={false} className="max-w-xl p-0">
        <DialogHeader className="px-4 pb-3 pt-4">
          <DialogTitle className="sr-only">Busca rápida</DialogTitle>
          <DialogDescription className="sr-only">
            Busque leads, empreendimentos, conversas e ações
          </DialogDescription>
          <Input
            autoFocus
            placeholder="Digite um comando ou busque…"
            startSlot={<Search size={14} strokeWidth={1.75} className="text-text-tertiary" />}
            className="h-10"
          />
        </DialogHeader>
        <DialogBody className="border-t border-border-subtle px-4 py-8 text-center">
          <p className="text-sm text-text-secondary">Busca completa em breve.</p>
          <p className="mt-1 text-xs text-text-tertiary">
            Use <span className="font-mono">g i</span> · <span className="font-mono">g p</span> ·{' '}
            <span className="font-mono">g a</span> para navegar.
          </p>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
