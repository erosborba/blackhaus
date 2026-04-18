'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useShell } from '../components/shell/shell-context';

const GOTO_MAP: Record<string, string> = {
  i: '/inbox',
  p: '/pipeline',
  a: '/agenda',
  e: '/empreendimentos',
  h: '/hitl',
  g: '/gestao',
};

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return false;
}

export function useKeyboardNav() {
  const router = useRouter();
  const { toggleCollapsed, setCommandPaletteOpen, setShortcutsOpen } = useShell();
  const gPressedAt = useRef<number>(0);

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      const isMod = e.metaKey || e.ctrlKey;

      // ⌘K / Ctrl+K — command palette
      if (isMod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }

      // Ignore typing contexts for the rest
      if (isTypingTarget(e.target)) return;
      if (e.altKey || e.metaKey || e.ctrlKey) return;

      // `?` — shortcuts dialog
      if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen(true);
        return;
      }

      // `[` — toggle sidebar
      if (e.key === '[') {
        e.preventDefault();
        toggleCollapsed();
        return;
      }

      // `g` then nav key
      const now = Date.now();
      const key = e.key.toLowerCase();
      if (key === 'g') {
        gPressedAt.current = now;
        return;
      }
      if (now - gPressedAt.current < 1000 && GOTO_MAP[key]) {
        e.preventDefault();
        gPressedAt.current = 0;
        router.push(GOTO_MAP[key]);
      }
    }

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [router, toggleCollapsed, setCommandPaletteOpen, setShortcutsOpen]);
}
