'use client';

/**
 * ProgressProvider — application state for practice progress + settings.
 *
 * eslint-disable react-hooks/set-state-in-effect --
 * This file's only setState-in-effect calls are the two legitimate external-system
 * syncs that the rule itself documents as acceptable: (1) hydrating state from
 * localStorage once on mount (SSR has no storage, so it must happen post-mount),
 * and (2) reporting the result of a storage write. No other effect in this file
 * sets state.
 */
/* eslint-disable react-hooks/set-state-in-effect */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { ProgressState, Settings } from '@/lib/validation/schemas';
import { DEFAULT_PROGRESS } from '@/lib/validation/schemas';
import { clearProgress, loadProgress, saveProgress, storageAvailable } from '@/lib/persistence/storage';

interface ProgressContextValue {
  progress: ProgressState;
  /** False when localStorage is unavailable; app falls back to in-memory state. */
  storageOk: boolean;
  /** True when stored data was repaired after corruption. */
  storageRepaired: boolean;
  markComplete: (slug: string) => void;
  addPractice: (minutes: number) => void;
  setSettings: (patch: Partial<Settings>) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(DEFAULT_PROGRESS);
  const [storageOk, setStorageOk] = useState(true);
  const [storageRepaired, setStorageRepaired] = useState(false);
  const firstPersistRef = useRef(true);

  // Hydrate once on mount (external storage read — see file header).
  useEffect(() => {
    const { state, source } = loadProgress();
    setProgress(state);
    setStorageRepaired(source === 'repaired');
    setStorageOk(storageAvailable());
  }, []);

  // Persist on every change after hydration.
  useEffect(() => {
    if (firstPersistRef.current) {
      firstPersistRef.current = false;
      return;
    }
    const ok = saveProgress(progress);
    setStorageOk(ok);
  }, [progress]);

  // Multi-tab sync: another tab wrote progress → adopt it (last-write-wins).
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== 'tcs.progress.v1' || e.newValue === null) return;
      try {
        const parsed = JSON.parse(e.newValue) as unknown;
        import('@/lib/validation/schemas').then(({ parseProgress }) => {
          const state = parseProgress(parsed);
          if (state) setProgress(state);
        });
      } catch {
        /* ignore malformed cross-tab writes */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const markComplete = useCallback((slug: string) => {
    setProgress((p) =>
      p.completedLessons.includes(slug)
        ? p
        : { ...p, completedLessons: [...p.completedLessons, slug], lastPracticed: nowIso() },
    );
  }, []);

  const addPractice = useCallback((minutes: number) => {
    setProgress((p) => ({
      ...p,
      totalMinutes: p.totalMinutes + Math.max(0, minutes),
      sessions: p.sessions + 1,
      lastPracticed: nowIso(),
    }));
  }, []);

  const setSettings = useCallback((patch: Partial<Settings>) => {
    setProgress((p) => ({ ...p, settings: { ...p.settings, ...patch } }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(clearProgress());
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      storageOk,
      storageRepaired,
      markComplete,
      addPractice,
      setSettings,
      resetProgress,
    }),
    [progress, storageOk, storageRepaired, markComplete, addPractice, setSettings, resetProgress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

/* eslint-enable react-hooks/set-state-in-effect */

function nowIso(): string {
  return new Date().toISOString();
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
