'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Keyframe } from '@/lib/domain/types';
import { createTimeline } from '@/lib/pose/poseEngine';

interface UsePoseTimelineOptions {
  speed?: number;
  autoplay?: boolean;
  /** When true (e.g. prefers-reduced-motion), the loop never advances on its own. */
  manual?: boolean;
  /** Invoked when the loop completes one full pass (once per pass). */
  onWrap?: () => void;
}

/**
 * Drives a pose timeline with requestAnimationFrame.
 *
 * Important correctness note: the animation clock lives in a ref (`msRef`) and the
 * setState updater is kept pure (it only mirrors the ref into React state for
 * rendering). Side effects (the onWrap callback) run in the rAF tick itself, never
 * inside a state updater, so they can't be double-invoked by React.
 *
 * Wrap detection uses elapsed-time crossing of `totalMs` (not keyframe-index
 * comparison), so it is immune to any out-of-order rendering.
 */
export function usePoseTimeline(keyframes: readonly Keyframe[], options: UsePoseTimelineOptions = {}) {
  const { speed = 1, autoplay = true, manual = false, onWrap } = options;
  const timeline = useMemo(() => createTimeline(keyframes), [keyframes]);

  const [ms, setMs] = useState(0);
  const msRef = useRef(0);
  const [playing, setPlaying] = useState(autoplay && !manual);
  const crossedRef = useRef(false);
  const onWrapRef = useRef(onWrap);
  const totalMsRef = useRef(timeline.totalMs);

  useEffect(() => {
    totalMsRef.current = timeline.totalMs;
  }, [timeline]);

  useEffect(() => {
    onWrapRef.current = onWrap;
  }, [onWrap]);

  useEffect(() => {
    if (!playing || manual) return;
    let raf = 0;
    let last = performance.now();
    crossedRef.current = false;
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      const next = msRef.current + dt * speed;
      msRef.current = next;
      // Fire once per full loop pass, based on elapsed time crossing totalMs.
      if (!crossedRef.current && next >= totalMsRef.current) {
        crossedRef.current = true;
        onWrapRef.current?.();
      }
      setMs(next); // pure mirror for rendering
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, manual, timeline]);

  // Pause the loop when the tab is hidden (no wasted cycles).
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const frame = timeline.frameAt(ms);

  return {
    frame,
    timeline,
    playing,
    setPlaying,
    restart: () => {
      msRef.current = 0;
      crossedRef.current = false;
      setMs(0);
    },
    totalMs: timeline.totalMs,
  };
}
