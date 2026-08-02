import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-display text-primary text-7xl italic" aria-hidden="true">
        404
      </p>
      <h1 className="font-display text-ink mt-4 text-3xl">This page drifted out with the tide</h1>
      <p className="text-ink-muted mt-3 max-w-md">
        The address you followed leads to open water. Let&apos;s walk you back to the sand where the practice
        is.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/learn">Back to practice</Button>
        <Button href="/" variant="secondary">
          Home
        </Button>
      </div>
    </div>
  );
}
