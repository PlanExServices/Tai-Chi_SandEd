'use client';

import Link from 'next/link';
import type { Lesson } from '@/lib/domain/types';
import { useProgress } from '@/lib/state/progress';
import { FigureSvg } from '@/components/figure/FigureSvg';

export function LessonCard({ lesson }: { lesson: Lesson }) {
  const { progress } = useProgress();
  const done = progress.completedLessons.includes(lesson.slug);
  const signaturePose = lesson.keyframes[1]?.pose ?? lesson.keyframes[0].pose;

  return (
    <Link
      href={`/learn/${lesson.slug}`}
      className="group border-hairline bg-surface hover:border-primary/50 hover:bg-surface-2 flex flex-col overflow-hidden rounded-3xl border transition-colors"
      aria-label={`${lesson.name} (${lesson.pinyin})${done ? ' — completed' : ''}`}
    >
      <div className="bg-surface-2/70 relative">
        <FigureSvg pose={signaturePose} className="mx-auto aspect-square w-full max-w-56" decorative />
        {done && (
          <span className="bg-accent/15 text-accent absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Completed
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-ink text-lg">{lesson.name}</h3>
          <span className="text-ink-muted text-xs" lang="zh">
            {lesson.nameZh}
          </span>
        </div>
        <p className="text-ink-muted mt-0.5 text-xs italic">{lesson.pinyin}</p>
        <p className="text-ink-muted mt-3 line-clamp-3 text-sm leading-relaxed">{lesson.summary}</p>
        <div className="text-ink-muted mt-4 flex items-center gap-2 text-xs">
          <span className="border-hairline rounded-full border px-2.5 py-1">{lesson.difficulty}</span>
          <span className="border-hairline rounded-full border px-2.5 py-1">~{lesson.minutes} min</span>
          <span
            className="text-ink ml-auto transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
