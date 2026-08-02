'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import type { Lesson } from '@/lib/domain/types';
import { usePoseTimeline } from '@/lib/pose/usePoseTimeline';
import { FigureSvg } from '@/components/figure/FigureSvg';
import { useProgress } from '@/lib/state/progress';
import { getNextLesson } from '@/lib/domain/lessons';
import { usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery';

const SPEEDS = [0.75, 1, 1.25] as const;
const BREATH_LABEL = {
  inhale: 'Breathe in',
  exhale: 'Breathe out',
  hold: 'Hold softly',
  rest: 'Rest',
} as const;

/**
 * Lesson player. The page renders it with `key={lesson.slug}` so state resets
 * cleanly when navigating between lessons (no manual reset effects).
 */
export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const { progress, markComplete, addPractice, setSettings } = useProgress();
  const speed = SPEEDS.includes(progress.settings.speed as (typeof SPEEDS)[number])
    ? (progress.settings.speed as (typeof SPEEDS)[number])
    : 1;
  const reducedMotion = usePrefersReducedMotion();
  const [playRequested, setPlayRequested] = useState(false);
  const [manualStep, setManualStep] = useState(0);
  const [justCompleted, setJustCompleted] = useState(false);
  const [audioOk, setAudioOk] = useState(true);
  const [audioRequested, setAudioRequested] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const justCompletedRef = useRef(false);

  // Completed = stored in the zen garden (persisted) or completed just now.
  const alreadyDone = progress.completedLessons.includes(lesson.slug);
  const completed = alreadyDone || justCompleted;

  const manual = reducedMotion && !playRequested;
  const { frame, playing, setPlaying, restart } = usePoseTimeline(lesson.keyframes, {
    speed,
    autoplay: !reducedMotion,
    manual,
    onWrap: completeOnce,
  });

  function completeOnce() {
    if (justCompletedRef.current) return;
    justCompletedRef.current = true;
    setJustCompleted(true);
    if (!alreadyDone) {
      markComplete(lesson.slug);
      addPractice(1);
    }
  }

  const effectivePlaying = playing && !manual;

  const currentKeyframeIndex = manual
    ? Math.min(manualStep, lesson.keyframes.length - 1)
    : frame.keyframeIndex;
  const currentKeyframe = lesson.keyframes[currentKeyframeIndex];
  const currentPose = manual ? currentKeyframe.pose : frame.pose;
  const currentLabel = manual ? currentKeyframe.label : frame.label;
  const currentBreath = manual ? currentKeyframe.breath : frame.breath;
  const activeStep = currentKeyframe.step;
  const nextLesson = getNextLesson(lesson.slug);

  const togglePlay = () => {
    if (manual) {
      setPlayRequested(true);
      setPlaying(true);
    } else {
      setPlaying(!playing);
    }
  };

  const toggleAudio = () => {
    if (audioPlaying) {
      audioRef.current?.pause();
      setAudioPlaying(false);
      setSettings({ audioGuide: false });
      return;
    }
    // Mount the audio element on first request (lazy — nothing fetched until needed),
    // then start playback once the element exists in the next render.
    if (!audioRequested) setAudioRequested(true);
    window.setTimeout(() => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.volume = 0.9;
      void audio.play().then(
        () => {
          setAudioPlaying(true);
          setSettings({ audioGuide: true });
        },
        () => setAudioPlaying(false),
      );
    }, 0);
  };

  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    setSettings({ speed: next });
  };

  const stepManual = (dir: 1 | -1) => {
    setManualStep((s) => Math.min(lesson.keyframes.length - 1, Math.max(0, s + dir)));
  };

  return (
    <div>
      {/* hidden audio element (narration; no captions needed) — mounted on first request */}
      {lesson.audio && audioOk && audioRequested && (
        <audio
          ref={audioRef}
          src={lesson.audio}
          preload="none"
          onEnded={() => setAudioPlaying(false)}
          onError={() => {
            setAudioOk(false);
            setAudioPlaying(false);
          }}
        />
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        {/* Figure + controls */}
        <section
          aria-label="Demonstration"
          className="border-hairline bg-surface rounded-4xl border p-5 sm:p-7"
        >
          <div className="relative mx-auto w-full max-w-md">
            <FigureSvg pose={currentPose} label={`${lesson.name}: ${currentLabel}`} className="w-full" />
            <div className="pointer-events-none absolute inset-x-0 bottom-1 flex justify-center">
              <span className="border-hairline bg-surface/90 text-ink rounded-full border px-4 py-1.5 text-sm">
                {currentLabel}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={
                effectivePlaying
                  ? 'Pause demonstration'
                  : manual
                    ? 'Play animation (step through poses manually)'
                    : 'Play demonstration'
              }
              className="bg-primary text-primary-ink hover:bg-primary-deep inline-flex min-h-12 items-center gap-2 rounded-full px-6"
            >
              {effectivePlaying ? <PauseIcon /> : <PlayIcon />}
              {effectivePlaying ? 'Pause' : manual ? 'Play animation' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => {
                restart();
                if (audioRef.current) {
                  audioRef.current.currentTime = 0;
                }
              }}
              aria-label="Restart demonstration from the beginning"
              className="border-hairline text-ink hover:bg-surface-2 inline-flex min-h-12 items-center gap-2 rounded-full border px-5"
            >
              <RestartIcon />
              Restart
            </button>

            {manual && (
              <>
                <button
                  type="button"
                  onClick={() => stepManual(-1)}
                  aria-label="Previous pose"
                  className="border-hairline text-ink hover:bg-surface-2 inline-flex min-h-12 items-center rounded-full border px-4"
                >
                  ← Prev pose
                </button>
                <button
                  type="button"
                  onClick={() => stepManual(1)}
                  aria-label="Next pose"
                  className="border-hairline text-ink hover:bg-surface-2 inline-flex min-h-12 items-center rounded-full border px-4"
                >
                  Next pose →
                </button>
              </>
            )}

            <button
              type="button"
              onClick={cycleSpeed}
              aria-label={`Playback speed ${speed}×. Click to change.`}
              className="border-hairline text-ink hover:bg-surface-2 inline-flex min-h-12 items-center rounded-full border px-4 text-sm"
            >
              {speed}×
            </button>

            {lesson.audio && audioOk && (
              <button
                type="button"
                onClick={toggleAudio}
                aria-pressed={audioPlaying}
                aria-label={audioPlaying ? 'Stop audio guide' : 'Play audio guide'}
                className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-5 text-sm ${
                  audioPlaying
                    ? 'border-accent bg-accent/15 text-ink'
                    : 'border-hairline text-ink hover:bg-surface-2'
                }`}
              >
                {audioPlaying ? <SoundOnIcon /> : <SoundOffIcon />}
                {audioPlaying ? 'Audio on' : 'Audio guide'}
              </button>
            )}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-sm">
            <span
              className="bg-accent/15 text-accent rounded-full px-3.5 py-1.5 font-medium"
              aria-live="polite"
            >
              {BREATH_LABEL[currentBreath]}
            </span>
            {manual && (
              <span className="bg-surface-2 text-ink-muted rounded-full px-3.5 py-1.5">
                Reduced motion — step through poses manually
              </span>
            )}
          </div>

          {completed ? (
            <div className="bg-accent/10 mt-6 rounded-3xl p-5 text-center">
              <p className="font-display text-ink text-xl">Stone lit ✦</p>
              <p className="text-ink-muted mt-1 text-sm">
                You&apos;ve completed {lesson.name}. One minute of practice added to your garden.
              </p>
              {nextLesson && (
                <Link
                  href={`/learn/${nextLesson.slug}`}
                  className="bg-primary text-primary-ink hover:bg-primary-deep mt-4 inline-flex min-h-12 items-center gap-2 rounded-full px-6"
                >
                  Next: {nextLesson.name} →
                </Link>
              )}
            </div>
          ) : (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={completeOnce}
                className="border-primary/60 text-ink hover:bg-primary/10 inline-flex min-h-12 items-center gap-2 rounded-full border px-6"
              >
                Mark complete
              </button>
            </div>
          )}
        </section>

        {/* Steps */}
        <section aria-label="Steps" className="border-hairline bg-surface rounded-4xl border p-5 sm:p-7">
          <h2 className="font-display text-ink text-2xl">Follow along</h2>
          <p className="text-ink-muted mt-1 text-sm">{lesson.breathNote}</p>
          <ol className="mt-5 space-y-3">
            {lesson.steps.map((step) => {
              const isActive = activeStep === step.n;
              return (
                <li
                  key={step.n}
                  aria-current={isActive ? 'step' : undefined}
                  className={`rounded-2xl border p-4 transition-colors ${
                    isActive ? 'border-primary/60 bg-primary/8' : 'border-hairline bg-surface-2/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm ${
                        isActive ? 'bg-primary text-primary-ink' : 'bg-surface-2 text-ink-muted'
                      }`}
                      aria-hidden="true"
                    >
                      {step.n}
                    </span>
                    <div>
                      <h3 className="text-ink font-medium">{step.title}</h3>
                      <p className="text-ink-muted mt-1 text-sm leading-relaxed">{step.detail}</p>
                      <p className="text-accent mt-1.5 text-xs italic">☁ {step.breath}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      {/* Supporting content */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="border-hairline bg-surface rounded-4xl border p-6">
          <h2 className="font-display text-ink text-xl">What this move cultivates</h2>
          <ul className="text-ink-muted mt-3 space-y-2 text-sm">
            {lesson.benefits.map((b) => (
              <li key={b} className="flex gap-2">
                <span aria-hidden="true">✦</span>
                {b}
              </li>
            ))}
          </ul>
        </section>
        <section className="border-hairline bg-surface rounded-4xl border p-6">
          <h2 className="font-display text-ink text-xl">Gentle tips</h2>
          <ul className="text-ink-muted mt-3 list-disc space-y-2 pl-5 text-sm">
            {lesson.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
        <section className="border-hairline bg-surface rounded-4xl border p-6">
          <h2 className="font-display text-ink text-xl">Easy to soften</h2>
          <ul className="text-ink-muted mt-3 list-disc space-y-2 pl-5 text-sm">
            {lesson.commonMistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}
function RestartIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
}
function SoundOnIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}
function SoundOffIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="m16 9 6 6M22 9l-6 6" />
    </svg>
  );
}
