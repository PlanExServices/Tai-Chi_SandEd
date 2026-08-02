/**
 * Persistence adapter — the ONLY module allowed to touch window.localStorage.
 * Corruption-safe: any read failure (missing, invalid JSON, wrong shape, quota,
 * disabled storage) falls back to defaults and never throws into the UI.
 */

import { DEFAULT_PROGRESS, parseProgress, type ProgressState } from '@/lib/validation/schemas';

export const STORAGE_KEY = 'tcs.progress.v1';

export function storageAvailable(): boolean {
  try {
    const probe = '__tcs_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

/**
 * Load progress from localStorage. Returns the parsed, validated state.
 * `source` tells callers whether the value came from storage ('storage'),
 * was repaired after corruption ('repaired'), or is a fresh/fallback default ('default').
 */
export function loadProgress(): { state: ProgressState; source: 'storage' | 'repaired' | 'default' } {
  try {
    if (!storageAvailable()) return { state: DEFAULT_PROGRESS, source: 'default' };
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return { state: DEFAULT_PROGRESS, source: 'default' };
    let parsed: unknown = null;
    try {
      parsed = JSON.parse(raw) as unknown;
    } catch {
      parsed = null; // corrupted JSON — treated as "needs repair" below
    }
    const state = parseProgress(parsed);
    if (!state) {
      // Corrupted, wrong shape, or tampered — reset and persist the repaired state.
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROGRESS));
      } catch {
        /* storage full/disabled — memory fallback is fine */
      }
      return { state: DEFAULT_PROGRESS, source: 'repaired' };
    }
    return { state, source: 'storage' };
  } catch {
    return { state: DEFAULT_PROGRESS, source: 'default' };
  }
}

/** Persist state. Returns false if the write failed (quota/private mode). */
export function saveProgress(state: ProgressState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

/** Reset stored progress to defaults. */
export function clearProgress(): ProgressState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  return DEFAULT_PROGRESS;
}
