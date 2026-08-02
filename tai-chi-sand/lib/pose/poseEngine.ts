/**
 * Pose timeline engine — pure, deterministic, unit-testable.
 * Interpolates between keyframe poses with slow ease-in-out motion.
 * No DOM, no React, no Date — tests pass explicit timestamps.
 */

import type { Keyframe, Pose } from '@/lib/domain/types';

export const easeInOutSine = (t: number): number => -(Math.cos(Math.PI * t) - 1) / 2;

export const clamp01 = (n: number): number => (n < 0 ? 0 : n > 1 ? 1 : n);

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export function interpolatePose(a: Pose, b: Pose, t: number): Pose {
  const e = easeInOutSine(clamp01(t));
  return {
    shoulderL: lerp(a.shoulderL, b.shoulderL, e),
    shoulderR: lerp(a.shoulderR, b.shoulderR, e),
    elbowL: lerp(a.elbowL, b.elbowL, e),
    elbowR: lerp(a.elbowR, b.elbowR, e),
    hipL: lerp(a.hipL, b.hipL, e),
    hipR: lerp(a.hipR, b.hipR, e),
    kneeL: lerp(a.kneeL, b.kneeL, e),
    kneeR: lerp(a.kneeR, b.kneeR, e),
    weight: lerp(a.weight, b.weight, e),
    torsoLean: lerp(a.torsoLean, b.torsoLean, e),
    headTilt: lerp(a.headTilt, b.headTilt, e),
  };
}

export interface TimelineFrame {
  pose: Pose;
  /** Index of the keyframe whose segment is currently playing. */
  keyframeIndex: number;
  /** Label of the current keyframe. */
  label: string;
  breath: Keyframe['breath'];
  /** Optional 1-based step to highlight. */
  step: number | undefined;
  /** 0..1 progress through the whole loop. */
  loopProgress: number;
}

export interface Timeline {
  totalMs: number;
  frameAt(ms: number): TimelineFrame;
}

/** Build a looping timeline from keyframes. The last keyframe eases back into the first. */
export function createTimeline(keyframes: readonly Keyframe[]): Timeline {
  const k = keyframes.length;
  if (k === 0) throw new Error('timeline requires at least one keyframe');
  const totalMs = keyframes.reduce((sum, kf) => sum + kf.durMs, 0);

  const frameAt = (rawMs: number): TimelineFrame => {
    const ms = ((rawMs % totalMs) + totalMs) % totalMs;
    // Find the segment: segment i consumes keyframes[i].durMs and targets keyframes[i].
    let seg = 0;
    let acc = 0;
    for (let i = 0; i < k; i += 1) {
      acc += keyframes[i].durMs;
      if (ms < acc) {
        seg = i;
        break;
      }
      seg = i; // last segment wraps to keyframes[0]
    }
    const prev = keyframes[(seg - 1 + k) % k];
    const target = keyframes[seg];
    const segStart = acc - target.durMs;
    const tRaw = target.durMs > 0 ? (ms - segStart) / target.durMs : 0;
    return {
      pose: interpolatePose(prev.pose, target.pose, tRaw),
      keyframeIndex: seg,
      label: target.label,
      breath: target.breath,
      step: target.step,
      loopProgress: totalMs > 0 ? ms / totalMs : 0,
    };
  };

  return { totalMs, frameAt };
}
