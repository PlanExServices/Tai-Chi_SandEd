/**
 * Boundary validation schemas (zod v4).
 * Every value that crosses a boundary (localStorage in, static data at runtime) is
 * validated here. Never use `any`: narrow `unknown` with these schemas.
 */

import { z } from 'zod';

export const poseSchema = z.object({
  shoulderL: z.number(),
  shoulderR: z.number(),
  elbowL: z.number(),
  elbowR: z.number(),
  hipL: z.number(),
  hipR: z.number(),
  kneeL: z.number(),
  kneeR: z.number(),
  weight: z.number().min(-1).max(1),
  torsoLean: z.number(),
  headTilt: z.number(),
});

export const keyframeSchema = z.object({
  durMs: z.number().int().positive(),
  label: z.string().trim().min(1),
  breath: z.enum(['inhale', 'exhale', 'hold', 'rest']),
  step: z.number().int().positive().optional(),
  pose: poseSchema,
});

export const stepSchema = z.object({
  n: z.number().int().positive(),
  title: z.string().trim().min(1),
  detail: z.string().trim().min(1),
  breath: z.string().trim().min(1),
});

export const lessonSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(1),
  nameZh: z.string().trim().min(1),
  pinyin: z.string().trim().min(1),
  difficulty: z.enum(['gentle', 'moderate']),
  minutes: z.number().int().positive(),
  summary: z.string().trim().min(1),
  benefits: z.array(z.string().trim().min(1)).min(1),
  breathNote: z.string().trim().min(1),
  steps: z.array(stepSchema).min(3),
  keyframes: z.array(keyframeSchema).min(3),
  tips: z.array(z.string().trim().min(1)).min(1),
  commonMistakes: z.array(z.string().trim().min(1)).min(1),
  audio: z.string().nullable(),
  script: z.string().trim().min(1),
});

export type LessonData = z.infer<typeof lessonSchema>;

/* ---------- persisted progress ---------- */

export const themePreferenceSchema = z.enum(['light', 'dark', 'system']);
export type ThemePreference = z.infer<typeof themePreferenceSchema>;

export const settingsSchema = z.object({
  theme: themePreferenceSchema,
  audioGuide: z.boolean(),
  speed: z.number().min(0.75).max(1.25),
});

export const progressSchema = z.object({
  version: z.literal(1),
  completedLessons: z.array(z.string().regex(/^[a-z0-9-]+$/)),
  totalMinutes: z.number().min(0),
  sessions: z.number().int().min(0),
  lastPracticed: z.string().datetime().nullable(),
  settings: settingsSchema,
});

export type ProgressState = z.infer<typeof progressSchema>;
export type Settings = z.infer<typeof settingsSchema>;

export const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
  audioGuide: false,
  speed: 1,
};

export const DEFAULT_PROGRESS: ProgressState = {
  version: 1,
  completedLessons: [],
  totalMinutes: 0,
  sessions: 0,
  lastPracticed: null,
  settings: DEFAULT_SETTINGS,
};

/** Coerce an unknown parsed value into a ProgressState, or null if unusable. */
export function parseProgress(raw: unknown): ProgressState | null {
  const parsed = progressSchema.safeParse(raw);
  return parsed.success ? parsed.data : null;
}
