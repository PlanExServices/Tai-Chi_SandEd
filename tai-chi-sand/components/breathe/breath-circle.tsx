'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const PHASE_MS = 4000;
const PHASES = [
  { key: 'inhale', label: 'Breathe in', scale: 1 },
  { key: 'hold1', label: 'Hold', scale: 1 },
  { key: 'exhale', label: 'Breathe out', scale: 0.55 },
  { key: 'hold2', label: 'Hold', scale: 0.55 },
] as const;
const ROUNDS = [2, 4, 6] as const;

type RunState = 'idle' | 'running' | 'paused' | 'done';

export function BreathCircle() {
  const [rounds, setRounds] = useState<number>(4);
  const [state, setState] = useState<RunState>('idle');
  const [elapsed, setElapsed] = useState(0); // ms into the whole session
  const [phaseIdx, setPhaseIdx] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(0);

  const totalMs = rounds * PHASES.length * PHASE_MS;
  const phaseProgress = (elapsed % PHASE_MS) / PHASE_MS;
  const phase = PHASES[phaseIdx % PHASES.length];
  const round = Math.floor(elapsed / (PHASES.length * PHASE_MS)) + 1;
  const remainingMs = Math.max(0, totalMs - elapsed);
  const eased = (1 - Math.cos(phaseProgress * Math.PI)) / 2;
  const scale =
    phase.key === 'inhale' ? 0.55 + 0.45 * eased : phase.key === 'exhale' ? 1 - 0.45 * eased : phase.scale;

  const stop = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  }, []);

  const finish = useCallback(() => {
    stop();
    setState('done');
  }, [stop]);

  const run = useCallback(() => {
    lastRef.current = performance.now();
    const tick = (now: number) => {
      const dt = now - lastRef.current;
      lastRef.current = now;
      setElapsed((e) => {
        const next = e + dt;
        setPhaseIdx(Math.floor(next / PHASE_MS) % PHASES.length);
        if (next >= totalMs) {
          finish();
          return totalMs;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [finish, totalMs]);

  useEffect(() => {
    if (state === 'running') {
      run();
      return stop;
    }
    return undefined;
  }, [state, run, stop]);

  useEffect(() => stop, [stop]);

  const start = (r: number) => {
    setRounds(r);
    setElapsed(0);
    setPhaseIdx(0);
    setState('running');
  };

  const resetToIdle = () => {
    stop();
    setElapsed(0);
    setPhaseIdx(0);
    setState('idle');
  };

  const fmt = (ms: number) => {
    const s = Math.ceil(ms / 1000);
    return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  };

  return (
    <section
      aria-label="Guided breathing exercise"
      className="border-hairline bg-surface rounded-4xl border p-6 text-center sm:p-10"
    >
      {state === 'done' ? (
        <div className="py-8">
          <p className="font-display text-ink text-3xl">Thank you for breathing</p>
          <p className="text-ink-muted mx-auto mt-3 max-w-md">
            {rounds} rounds complete. The tide came in and went out, and you took a few fuller breaths than
            before.
          </p>
          <button
            type="button"
            onClick={resetToIdle}
            className="bg-primary text-primary-ink hover:bg-primary-deep mt-6 min-h-12 rounded-full px-6"
          >
            Breathe again
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {ROUNDS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRounds(r)}
                disabled={state === 'running' || state === 'paused'}
                aria-pressed={rounds === r}
                className={`min-h-11 rounded-full border px-5 text-sm transition-colors ${
                  rounds === r && state === 'idle'
                    ? 'border-primary bg-primary/15 text-ink font-medium'
                    : 'border-hairline text-ink-muted hover:border-primary/50 hover:text-ink disabled:opacity-50'
                }`}
              >
                {r} rounds
              </button>
            ))}
          </div>

          <div className="relative mx-auto mt-10 flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
            <div className="border-hairline absolute inset-0 rounded-full border" aria-hidden="true" />
            <div
              className="bg-accent/20 flex h-64 w-64 items-center justify-center rounded-full transition-transform duration-150 ease-linear sm:h-80 sm:w-80"
              style={{ transform: `scale(${scale})` }}
              aria-hidden="true"
            >
              <span className="bg-accent/25 h-full w-full rounded-full" />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="font-display text-ink text-3xl" aria-live="polite">
                {state === 'idle' ? 'Ready?' : phase.label}
              </p>
              <p className="text-ink-muted mt-1 text-sm">
                {state === 'idle'
                  ? 'Choose your rounds'
                  : state === 'paused'
                    ? 'Paused'
                    : `Round ${round} of ${rounds} · ${fmt(remainingMs)} left`}
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            {state === 'idle' && (
              <button
                type="button"
                onClick={() => start(rounds)}
                className="bg-primary text-primary-ink hover:bg-primary-deep min-h-12 rounded-full px-7"
              >
                Begin
              </button>
            )}
            {state === 'running' && (
              <button
                type="button"
                onClick={() => {
                  stop();
                  setState('paused');
                }}
                className="border-hairline text-ink hover:bg-surface-2 min-h-12 rounded-full border px-7"
              >
                Pause
              </button>
            )}
            {state === 'paused' && (
              <button
                type="button"
                onClick={() => setState('running')}
                className="bg-primary text-primary-ink hover:bg-primary-deep min-h-12 rounded-full px-7"
              >
                Resume
              </button>
            )}
            {state !== 'idle' && (
              <button
                type="button"
                onClick={resetToIdle}
                className="border-hairline text-ink-muted hover:text-ink min-h-12 rounded-full border px-7"
              >
                Stop
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
