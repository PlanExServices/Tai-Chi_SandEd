import type { Metadata } from 'next';
import { BreathCircle } from '@/components/breathe/breath-circle';

export const metadata: Metadata = {
  title: 'Breathe — Tai Chi in the Sand',
  description:
    'A guided box breathing exercise: in for four, hold for four, out for four. Follow the circle and let the day soften.',
};

export default function BreathePage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6">
      <header className="text-center">
        <h1 className="font-display text-ink text-4xl sm:text-5xl">The breathing circle</h1>
        <p className="text-ink-muted mx-auto mt-3 max-w-2xl text-lg leading-relaxed">
          Box breath: in for four, hold for four, out for four, hold for four. Follow the circle, let the
          breath find its own pace, and give your nervous system two minutes of shoreline.
        </p>
      </header>
      <div className="mt-10">
        <BreathCircle />
      </div>
      <p className="text-ink-muted mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed">
        Breathing exercises are a relaxation practice, not medical advice. If you feel light-headed at any
        point, simply stop and breathe naturally.
      </p>
    </div>
  );
}
