import { describe, expect, it } from 'vitest';
import { clamp01, createTimeline, easeInOutSine, interpolatePose } from '@/lib/pose/poseEngine';
import type { Pose } from '@/lib/domain/types';

const pose = (over: Partial<Pose> = {}): Pose => ({
  shoulderL: 0,
  shoulderR: 0,
  elbowL: 0,
  elbowR: 0,
  hipL: 0,
  hipR: 0,
  kneeL: 0,
  kneeR: 0,
  weight: 0,
  torsoLean: 0,
  headTilt: 0,
  ...over,
});

describe('easeInOutSine', () => {
  it('is bounded to [0,1]', () => {
    expect(easeInOutSine(0)).toBeCloseTo(0);
    expect(easeInOutSine(0.5)).toBeCloseTo(0.5);
    expect(easeInOutSine(1)).toBeCloseTo(1);
  });
});

describe('clamp01', () => {
  it('clamps values outside [0,1]', () => {
    expect(clamp01(-1)).toBe(0);
    expect(clamp01(2)).toBe(1);
    expect(clamp01(0.4)).toBe(0.4);
  });
});

describe('interpolatePose', () => {
  it('returns a midpoint at t=0.5', () => {
    const a = pose({ shoulderL: 0, weight: -1 });
    const b = pose({ shoulderL: 100, weight: 1 });
    const mid = interpolatePose(a, b, 0.5);
    // eased t at raw 0.5 is exactly 0.5 for easeInOutSine
    expect(mid.shoulderL).toBeCloseTo(50);
    expect(mid.weight).toBeCloseTo(0);
    expect(mid.kneeR).toBe(0);
  });

  it('returns pose a at t=0 and pose b at t=1', () => {
    const a = pose({ shoulderL: 10 });
    const b = pose({ shoulderL: 80 });
    expect(interpolatePose(a, b, 0)).toEqual(a);
    expect(interpolatePose(a, b, 1)).toEqual(b);
  });

  it('never produces NaN for extreme inputs', () => {
    const a = pose({ weight: -1 });
    const b = pose({ weight: 1 });
    const out = interpolatePose(a, b, Number.POSITIVE_INFINITY);
    for (const v of Object.values(out)) {
      expect(Number.isFinite(v)).toBe(true);
    }
  });
});

describe('createTimeline', () => {
  const keyframes = [
    { durMs: 1000, label: 'a', breath: 'inhale' as const, pose: pose({ shoulderL: 0 }) },
    { durMs: 2000, label: 'b', breath: 'exhale' as const, pose: pose({ shoulderL: 90 }) },
    { durMs: 1000, label: 'c', breath: 'hold' as const, pose: pose({ shoulderL: 90 }) },
  ];

  it('reports total duration', () => {
    expect(createTimeline(keyframes).totalMs).toBe(4000);
  });

  it('returns the first keyframe label at the loop start', () => {
    const t = createTimeline(keyframes);
    expect(t.frameAt(0).label).toBe('a');
    expect(t.frameAt(0).keyframeIndex).toBe(0);
  });

  it('moves through segments and wraps around', () => {
    const t = createTimeline(keyframes);
    expect(t.frameAt(999).label).toBe('a');
    expect(t.frameAt(1000).keyframeIndex).toBe(1);
    expect(t.frameAt(3000).label).toBe('c');
    expect(t.frameAt(3999).label).toBe('c');
    // wraps to segment 0 (targets keyframe 'a')
    expect(t.frameAt(4000).label).toBe('a');
    expect(t.frameAt(8000).label).toBe('a'); // two full loops
  });

  it('interpolates toward the target pose within a segment', () => {
    const t = createTimeline(keyframes);
    // segment 1 goes from keyframe 0 (shoulder 0) to keyframe 1 (shoulder 90)
    const mid = t.frameAt(2000); // exactly halfway through the 2000ms segment
    expect(mid.keyframeIndex).toBe(1);
    expect(mid.pose.shoulderL).toBeCloseTo(45);
  });

  it('holds a pose when consecutive keyframes match', () => {
    const t = createTimeline(keyframes);
    // segment 2 (the hold) starts at 3000ms and shares keyframe 1's pose (shoulder 90)
    const atStart = t.frameAt(3000);
    expect(atStart.keyframeIndex).toBe(2);
    expect(atStart.pose.shoulderL).toBeCloseTo(90);
  });

  it('exposes step refs from keyframes', () => {
    const kf = [
      { durMs: 1000, label: 'a', breath: 'inhale' as const, pose: pose(), step: 2 },
      { durMs: 1000, label: 'b', breath: 'exhale' as const, pose: pose() },
    ];
    const t = createTimeline(kf);
    expect(t.frameAt(0).step).toBe(2);
    expect(t.frameAt(1500).step).toBeUndefined();
  });

  it('throws for an empty timeline', () => {
    expect(() => createTimeline([])).toThrow();
  });
});
