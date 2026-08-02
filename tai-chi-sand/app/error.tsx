'use client';

/** Zen error boundary — shown if a page throws at runtime. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-display text-primary text-6xl italic" aria-hidden="true">
        ~
      </p>
      <h1 className="font-display text-ink mt-4 text-3xl">The tide brought something unexpected</h1>
      <p className="text-ink-muted mt-3 max-w-md">
        A wave washed over this page. Reload to try again — your progress is safe on this device.
      </p>
      <button
        type="button"
        onClick={reset}
        className="bg-primary text-primary-ink hover:bg-primary-deep mt-8 min-h-12 rounded-full px-7"
      >
        Reload this page
      </button>
    </div>
  );
}
