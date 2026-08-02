'use client';

import { getLesson } from '@/lib/domain/lessons';
import { usePoseTimeline } from '@/lib/pose/usePoseTimeline';
import { FigureSvg } from '@/components/figure/FigureSvg';
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery';

/** Calm looping figure for the landing hero — a living preview of the practice. */
export function HeroFigure() {
  const lesson = getLesson('commencing-form');
  const reducedMotion = usePrefersReducedMotion();

  const { frame } = usePoseTimeline(lesson?.keyframes ?? [], {
    speed: 0.9,
    autoplay: !reducedMotion,
    manual: reducedMotion,
  });

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="bg-primary/10 absolute inset-0 -z-10 rounded-full blur-3xl" aria-hidden="true" />
      <FigureSvg pose={frame.pose} label="Animated preview of the Commencing Form" className="w-full" />
      <p className="sr-only" aria-live="polite">
        {frame.label}
      </p>
      <div className="border-hairline bg-surface/90 text-ink-muted pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border px-3 py-1 text-xs">
        {frame.label}
      </div>
    </div>
  );
}
