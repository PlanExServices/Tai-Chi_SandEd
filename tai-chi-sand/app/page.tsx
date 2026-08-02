import type { Metadata } from 'next';
import { LESSONS } from '@/lib/domain/lessons';
import { Button } from '@/components/ui/button';
import { HeroFigure } from '@/components/figure/HeroFigure';
import { LessonCard } from '@/components/lessons/lesson-card';
import { BreathTeaser } from '@/components/breathe/breath-teaser';

export const metadata: Metadata = {
  title: 'Tai Chi in the Sand — Learn Tai Chi Slowly',
  description:
    'A calm place to learn beginner Tai Chi moves — watch a slow animated figure, follow the steps, and breathe. Free, no account, no tracking.',
};

export default function HomePage() {
  const previewLessons = LESSONS.slice(0, 4);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- deliberate: ADR-15 (avoid sharp at runtime); hero is a small optimized JPEG with explicit dimensions */}
        <img
          src="/images/hero-sand.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          width={1600}
          height={678}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="from-bg/55 via-bg/70 to-bg absolute inset-0 bg-gradient-to-b" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pt-20">
          <div className="max-w-2xl">
            <p className="border-hairline bg-surface/80 text-ink-muted mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm">
              <span className="bg-accent h-2 w-2 rounded-full" aria-hidden="true" />
              Beginner Tai Chi · free · no account
            </p>
            <h1 className="font-display text-ink text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Slow down. Breathe. <br />
              <span className="text-primary italic">Move like water.</span>
            </h1>
            <p className="text-ink-muted mt-5 max-w-xl text-lg leading-relaxed">
              You don&apos;t need to know Tai Chi to begin. Watch a slow animated figure, follow the steps,
              and let your breath lead. Eight gentle moves, taught visually — like a private lesson on the
              beach.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/learn" size="lg">
                Start practicing
              </Button>
              <Button href="/breathe" size="lg" variant="secondary">
                Try a breathing break
              </Button>
            </div>
            <p className="text-ink-muted mt-6 text-sm">
              Your progress lives only on your device — nothing is tracked or uploaded.
            </p>
          </div>
          <HeroFigure />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="how-heading">
        <h2 id="how-heading" className="font-display text-ink text-3xl">
          How it works
        </h2>
        <p className="text-ink-muted mt-2 max-w-2xl">
          Three quiet steps between you and a calmer few minutes.
        </p>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              n: '1',
              title: 'Watch the figure',
              body: 'Every move is demonstrated by a slow, stylized figure drawn just for this practice — no video library required, nothing to download.',
            },
            {
              n: '2',
              title: 'Follow the steps',
              body: 'Short, plain-language steps with a breathing cue for each. The figure pauses at every key pose so you can settle into it.',
            },
            {
              n: '3',
              title: 'Mark your stone',
              body: 'Finish a lesson and a stone lights up in your zen garden. Build a slow rhythm of practice — two minutes counts.',
            },
          ].map((s) => (
            <li key={s.n} className="border-hairline bg-surface rounded-3xl border p-6">
              <span
                className="bg-primary/15 font-display text-primary flex h-10 w-10 items-center justify-center rounded-full text-lg"
                aria-hidden="true"
              >
                {s.n}
              </span>
              <h3 className="text-ink mt-4 text-lg font-medium">{s.title}</h3>
              <p className="text-ink-muted mt-2 text-sm leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Lesson preview */}
      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6" aria-labelledby="lessons-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="lessons-heading" className="font-display text-ink text-3xl">
              Begin with these
            </h2>
            <p className="text-ink-muted mt-2">Eight moves, ordered from calm to a little more alive.</p>
          </div>
          <Button href="/learn" variant="ghost" className="hidden sm:inline-flex">
            See all lessons →
          </Button>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewLessons.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
        <div className="mt-6 sm:hidden">
          <Button href="/learn" variant="secondary" className="w-full">
            See all lessons
          </Button>
        </div>
      </section>

      {/* Breath teaser */}
      <BreathTeaser />

      {/* Quote */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 text-center sm:px-6">
        <p className="font-display text-ink text-2xl leading-relaxed italic sm:text-3xl">
          “The tide never rushes. Neither do you.”
        </p>
        <p className="text-ink-muted mt-3 text-sm">— a note from the sand</p>
      </section>

      {/* Final CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
        <div className="border-hairline bg-surface rounded-4xl border p-8 text-center sm:p-12">
          <h2 className="font-display text-ink text-3xl">Your first move takes two minutes</h2>
          <p className="text-ink-muted mx-auto mt-3 max-w-xl">
            No experience, no equipment, no account. Just you, a slow figure, and a breath that finally gets
            to finish.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href="/learn" size="lg">
              Enter the practice
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
