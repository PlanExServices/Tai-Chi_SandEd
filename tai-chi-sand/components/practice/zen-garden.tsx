'use client';

import Link from 'next/link';
import { LESSONS } from '@/lib/domain/lessons';
import { useProgress } from '@/lib/state/progress';

export function ZenGarden() {
  const { progress, storageOk, storageRepaired, resetProgress } = useProgress();
  const doneCount = progress.completedLessons.length;
  const lit = (slug: string) => progress.completedLessons.includes(slug);

  return (
    <section
      aria-labelledby="garden-heading"
      className="border-hairline bg-surface rounded-4xl border p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id="garden-heading" className="font-display text-ink text-2xl">
            Your zen garden
          </h2>
          <p className="text-ink-muted mt-1 text-sm">
            {doneCount === 0
              ? 'No stones lit yet — every finished lesson lights one.'
              : doneCount === LESSONS.length
                ? 'Every stone is lit. The garden is complete — keep visiting to tend it.'
                : `${doneCount} of ${LESSONS.length} stones lit.`}
          </p>
        </div>
        {doneCount > 0 && (
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  'Reset your progress? This clears the zen garden and practice stats on this device.',
                )
              ) {
                resetProgress();
              }
            }}
            className="text-ink-muted hover:text-ink min-h-11 rounded-full px-3 text-sm underline-offset-4 hover:underline"
          >
            Reset progress
          </button>
        )}
      </div>

      <ul className="mt-6 flex flex-wrap gap-4" aria-label="Lesson progress stones">
        {LESSONS.map((lesson, i) => {
          const isLit = lit(lesson.slug);
          return (
            <li key={lesson.slug}>
              <Link
                href={`/learn/${lesson.slug}`}
                aria-label={`${lesson.name}${isLit ? ' — completed' : ' — not yet completed'}`}
                title={lesson.name}
                className="group flex flex-col items-center gap-1.5"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full border text-lg transition-all ${
                    isLit
                      ? 'border-primary bg-primary text-primary-ink shadow-md'
                      : 'border-hairline bg-surface-2 text-ink-muted group-hover:border-primary/50 group-hover:text-ink'
                  }`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className="sr-only">{lesson.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <dl className="border-hairline mt-7 grid grid-cols-3 gap-4 border-t pt-5 text-center">
        <div>
          <dt className="text-ink-muted text-xs">Stones lit</dt>
          <dd className="font-display text-ink mt-1 text-2xl">{doneCount}</dd>
        </div>
        <div>
          <dt className="text-ink-muted text-xs">Minutes practiced</dt>
          <dd className="font-display text-ink mt-1 text-2xl">{progress.totalMinutes}</dd>
        </div>
        <div>
          <dt className="text-ink-muted text-xs">Sessions</dt>
          <dd className="font-display text-ink mt-1 text-2xl">{progress.sessions}</dd>
        </div>
      </dl>

      {!storageOk && (
        <p className="bg-surface-2 text-ink-muted mt-5 rounded-2xl p-3 text-sm">
          Progress is not being saved in this browser, so it will last only for this visit.
        </p>
      )}
      {storageRepaired && (
        <p className="bg-surface-2 text-ink-muted mt-5 rounded-2xl p-3 text-sm">
          Stored progress couldn&apos;t be read, so it was reset to a fresh start.
        </p>
      )}
    </section>
  );
}
