/**
 * Domain types for the Tai Chi lesson library.
 * Pure data — no React, no I/O. See docs/specs/04-content-lessons-spec.md.
 */

/** Joint angles for the stylized front-facing figure.
 * Angles in degrees. Conventions (logical frame, renderer mirrors where needed):
 *  - shoulderL/shoulderR: 0 = arm hanging; positive = arm out to that side/up (90 = horizontal).
 *  - elbowL/elbowR: 0 = forearm straight; positive = soft inward fold.
 *  - hipL/hipR: 0 = leg straight down; positive = leg lifts out/up.
 *  - kneeL/kneeR: 0 = shin straight; positive = shin folds back/out.
 *  - weight: -1 (shift left) .. 1 (shift right); torso leans over the stance.
 *  - torsoLean/headTilt: small corrective tilts, degrees.
 */
export interface Pose {
  shoulderL: number;
  shoulderR: number;
  elbowL: number;
  elbowR: number;
  hipL: number;
  hipR: number;
  kneeL: number;
  kneeR: number;
  weight: number;
  torsoLean: number;
  headTilt: number;
}

export type BreathCue = 'inhale' | 'exhale' | 'hold' | 'rest';

export interface Keyframe {
  /** Time spent moving (or holding, if pose equals previous) before the next keyframe. */
  durMs: number;
  /** Short human label shown in the player (e.g. "Raise the hands"). */
  label: string;
  breath: BreathCue;
  /** Optional 1-based reference to Lesson.steps to highlight in the ticker. */
  step?: number;
  pose: Pose;
}

export interface Step {
  n: number;
  title: string;
  detail: string;
  breath: string;
}

export type Difficulty = 'gentle' | 'moderate';

export interface Lesson {
  slug: string;
  name: string;
  nameZh: string;
  pinyin: string;
  difficulty: Difficulty;
  minutes: number;
  summary: string;
  benefits: string[];
  breathNote: string;
  steps: Step[];
  keyframes: Keyframe[];
  tips: string[];
  commonMistakes: string[];
  /** Path to narration asset under /public, or null. */
  audio: string | null;
  /** Narration script (the source text the audio was generated from). */
  script: string;
}
