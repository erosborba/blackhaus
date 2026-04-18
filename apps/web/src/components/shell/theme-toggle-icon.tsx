'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@blackhaus/ui';

export function ThemeToggleIcon() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme !== 'light' : true;

  return (
    <Tooltip delayDuration={200}>
      <TooltipTrigger asChild>
        <Button
          variant="icon"
          size="md"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          aria-label="Alternar tema"
          suppressHydrationWarning
        >
          {isDark ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">Alternar tema</TooltipContent>
    </Tooltip>
  );
}
