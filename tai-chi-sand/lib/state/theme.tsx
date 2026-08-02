'use client';

import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import type { ThemePreference } from '@/lib/validation/schemas';
import { useProgress } from '@/lib/state/progress';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';

interface ThemeContextValue {
  preference: ThemePreference;
  effective: 'light' | 'dark';
  setPreference: (p: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { progress, setSettings } = useProgress();
  const preference = progress.settings.theme;
  const systemDark = useMediaQuery('(prefers-color-scheme: dark)', false);

  const effective = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;

  // Sync the DOM to the effective theme (external-system sync; the pre-paint bootstrap
  // script in the layout already applied the persisted theme before first paint).
  useEffect(() => {
    const dark = effective === 'dark';
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  }, [effective]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      preference,
      effective,
      setPreference: (p) => setSettings({ theme: p }),
    }),
    [preference, effective, setSettings],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
