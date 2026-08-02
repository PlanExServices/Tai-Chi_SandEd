import { describe, expect, it } from 'vitest';
import { DEFAULT_PROGRESS, parseProgress, progressSchema, settingsSchema } from '@/lib/validation/schemas';

describe('progress schema', () => {
  it('accepts the default state', () => {
    expect(progressSchema.safeParse(DEFAULT_PROGRESS).success).toBe(true);
  });

  it('rejects unknown versions and negative minutes', () => {
    expect(progressSchema.safeParse({ ...DEFAULT_PROGRESS, version: 2 }).success).toBe(false);
    expect(progressSchema.safeParse({ ...DEFAULT_PROGRESS, totalMinutes: -1 }).success).toBe(false);
    expect(progressSchema.safeParse({ ...DEFAULT_PROGRESS, sessions: -2 }).success).toBe(false);
  });

  it('rejects non-ISO lastPracticed', () => {
    expect(progressSchema.safeParse({ ...DEFAULT_PROGRESS, lastPracticed: 'not-a-date' }).success).toBe(
      false,
    );
  });

  it('rejects invalid lesson slugs in completedLessons', () => {
    expect(progressSchema.safeParse({ ...DEFAULT_PROGRESS, completedLessons: ['UPPER CASE'] }).success).toBe(
      false,
    );
  });

  it('rejects out-of-range speed', () => {
    expect(settingsSchema.safeParse({ theme: 'light', audioGuide: true, speed: 3 }).success).toBe(false);
    expect(settingsSchema.safeParse({ theme: 'system', audioGuide: false, speed: 1 }).success).toBe(true);
  });

  it('parseProgress returns null for garbage', () => {
    expect(parseProgress(null)).toBeNull();
    expect(parseProgress('hello')).toBeNull();
    expect(parseProgress({})).toBeNull();
    expect(parseProgress(42)).toBeNull();
  });
});
