'use client';

import { useEffect, useRef, useState } from 'react';
import { useProgress } from '@/lib/state/progress';

const CHOICES = [3, 5, 10] as const;
type Phase = 'idle' | 'running' | 'paused' | 'done';

function format(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function PracticeTimer() {
  const { addPractice } = useProgress();
  const [phase, setPhase] = useState<Phase>('idle');
  const [choice, setChoice] = useState<number>(5);
  const [remaining, setRemaining] = useState(5 * 60);
  const [total, setTotal] = useState(5 * 60);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const start = (minutes: number) => {
    setChoice(minutes);
    setTotal(minutes * 60);
    setRemaining(minutes * 60);
    setPhase('running');
  };

  useEffect(() => {
    if (phase !== 'running') return;
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          // session complete
          addPractice(choice);
          setPhase('done');
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [phase, choice, addPractice]);

  const pct = total > 0 ? ((total - remaining) / total) * 100 : 0;

  return (
    <section
      aria-labelledby="timer-heading"
      className="border-hairline bg-surface rounded-4xl border p-6 sm:p-8"
    >
      <h2 id="timer-heading" className="font-display text-ink text-2xl">
        Practice timer
      </h2>
      <p className="text-ink-muted mt-1 text-sm">
        Pick a length, then just practice. Your minutes are added to the garden.
      </p>

      {phase === 'done' ? (
        <div className="bg-accent/10 mt-6 rounded-3xl p-6 text-center">
          <p className="font-display text-ink text-2xl">Session complete</p>
          <p className="text-ink-muted mt-2 text-sm">
            {choice} minutes added to your zen garden. The tide will still be here tomorrow.
          </p>
          <button
            type="button"
            onClick={() => setPhase('idle')}
            className="bg-primary text-primary-ink hover:bg-primary-deep mt-5 min-h-12 rounded-full px-6"
          >
            Start another session
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            {CHOICES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setChoice(m)}
                disabled={phase === 'running' || phase === 'paused'}
                aria-pressed={choice === m}
                className={`min-h-11 rounded-full border px-5 text-sm transition-colors ${
                  choice === m && phase === 'idle'
                    ? 'border-primary bg-primary/15 text-ink font-medium'
                    : 'border-hairline text-ink-muted hover:border-primary/50 hover:text-ink disabled:opacity-50'
                }`}
              >
                {m} min
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div className="text-center sm:text-left">
              <p className="font-display text-ink text-5xl tabular-nums" aria-live="polite">
                {phase === 'idle' ? '—' : format(remaining)}
              </p>
              {phase === 'running' && (
                <p className="text-ink-muted mt-1 text-xs">Breathing is allowed. Rush is not.</p>
              )}
            </div>

            <div className="flex items-center gap-2">
              {phase === 'idle' && (
                <button
                  type="button"
                  onClick={() => start(choice)}
                  className="bg-primary text-primary-ink hover:bg-primary-deep min-h-12 rounded-full px-6"
                >
                  Start
                </button>
              )}
              {phase === 'running' && (
                <button
                  type="button"
                  onClick={() => {
                    setPhase('paused');
                  }}
                  className="border-hairline text-ink hover:bg-surface-2 min-h-12 rounded-full border px-6"
                >
                  Pause
                </button>
              )}
              {phase === 'paused' && (
                <button
                  type="button"
                  onClick={() => setPhase('running')}
                  className="bg-primary text-primary-ink hover:bg-primary-deep min-h-12 rounded-full px-6"
                >
                  Resume
                </button>
              )}
              {phase !== 'idle' && (
                <button
                  type="button"
                  onClick={() => {
                    setPhase('idle');
                    setRemaining(choice * 60);
                  }}
                  className="border-hairline text-ink-muted hover:text-ink min-h-12 rounded-full border px-6"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          <div
            className="bg-surface-2 mt-5 h-2 w-full overflow-hidden rounded-full"
            role="progressbar"
            aria-valuenow={Math.round(pct)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Practice timer progress"
          >
            <div
              className="bg-accent h-full rounded-full transition-[width] duration-1000 ease-linear"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
