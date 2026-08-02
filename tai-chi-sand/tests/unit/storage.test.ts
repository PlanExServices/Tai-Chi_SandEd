import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  clearProgress,
  loadProgress,
  saveProgress,
  storageAvailable,
  STORAGE_KEY,
} from '@/lib/persistence/storage';
import { DEFAULT_PROGRESS, parseProgress, type ProgressState } from '@/lib/validation/schemas';

describe('storage adapter', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns defaults when nothing is stored', () => {
    const { state, source } = loadProgress();
    expect(source).toBe('default');
    expect(state).toEqual(DEFAULT_PROGRESS);
  });

  it('round-trips a valid state', () => {
    const custom: ProgressState = {
      ...DEFAULT_PROGRESS,
      completedLessons: ['commencing-form'],
      totalMinutes: 7,
      sessions: 3,
      settings: { theme: 'dark', audioGuide: true, speed: 1.25 },
    };
    expect(saveProgress(custom)).toBe(true);
    const { state, source } = loadProgress();
    expect(source).toBe('storage');
    expect(state).toEqual(custom);
  });

  it('repairs corrupted JSON and resets to defaults', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not valid json!!');
    const { state, source } = loadProgress();
    expect(source).toBe('repaired');
    expect(state).toEqual(DEFAULT_PROGRESS);
    // repaired value is persisted back
    const stored = window.localStorage.getItem(STORAGE_KEY);
    expect(stored).not.toBeNull();
    expect(parseProgress(JSON.parse(stored as string))).not.toBeNull();
  });

  it('repairs a valid-JSON-but-wrong-shape value', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 99, hello: 'world' }));
    const { state, source } = loadProgress();
    expect(source).toBe('repaired');
    expect(state).toEqual(DEFAULT_PROGRESS);
  });

  it('repairs tampered values that fail validation (script-like strings)', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        completedLessons: ['<script>alert(1)</script>'],
        totalMinutes: 'x',
        sessions: -5,
      }),
    );
    const { state } = loadProgress();
    expect(state.completedLessons).toEqual([]);
    expect(state.totalMinutes).toBe(0);
  });

  it('falls back to defaults when localStorage is unavailable', () => {
    const original = window.localStorage;
    Object.defineProperty(window, 'localStorage', { value: undefined, writable: true });
    try {
      const { state, source } = loadProgress();
      expect(source).toBe('default');
      expect(state).toEqual(DEFAULT_PROGRESS);
      expect(storageAvailable()).toBe(false);
      expect(saveProgress(state)).toBe(false);
    } finally {
      Object.defineProperty(window, 'localStorage', { value: original, writable: true });
    }
  });

  it('clears stored progress', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROGRESS));
    const cleared = clearProgress();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(cleared).toEqual(DEFAULT_PROGRESS);
  });

  it('does not crash when setItem throws (quota/private mode)', () => {
    const original = window.localStorage;
    const throwingStorage = {
      getItem: () => null,
      setItem: vi.fn(() => {
        throw new Error('QuotaExceededError');
      }),
      removeItem: vi.fn(),
      clear: vi.fn(),
      key: () => null,
      length: 0,
    } as unknown as Storage;
    Object.defineProperty(window, 'localStorage', { value: throwingStorage, writable: true });
    try {
      expect(saveProgress(DEFAULT_PROGRESS)).toBe(false);
    } finally {
      Object.defineProperty(window, 'localStorage', { value: original, writable: true });
    }
  });
});
