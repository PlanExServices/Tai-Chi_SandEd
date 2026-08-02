import { Button } from '@/components/ui/button';

/** Landing-page teaser for the breathing companion. Pure CSS animation (no JS). */
export function BreathTeaser() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="breathe-heading">
      <div className="border-hairline from-accent-soft/25 to-surface flex flex-col items-center gap-8 rounded-4xl border bg-gradient-to-br p-8 sm:flex-row sm:p-10">
        <div className="relative flex h-40 w-40 shrink-0 items-center justify-center" aria-hidden="true">
          <span className="border-accent/30 tcs-ripple absolute inset-0 rounded-full border" />
          <span className="border-accent/40 tcs-ripple tcs-ripple-2 absolute inset-3 rounded-full border" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="bg-accent/20 font-display text-accent flex h-24 w-24 items-center justify-center rounded-full text-2xl">
              4-4-4-4
            </span>
          </span>
        </div>
        <div className="text-center sm:text-left">
          <h2 id="breathe-heading" className="font-display text-ink text-3xl">
            Need two minutes of quiet?
          </h2>
          <p className="text-ink-muted mx-auto mt-3 max-w-xl sm:mx-0">
            A guided box breath — in for four, hold for four, out for four. Follow the circle, let the day
            soften.
          </p>
          <div className="mt-6 flex justify-center sm:justify-start">
            <Button href="/breathe" variant="secondary" size="lg">
              Open the breathing circle
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
