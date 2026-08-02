import type { Metadata } from 'next';
import { LESSONS } from '@/lib/domain/lessons';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About — Tai Chi in the Sand',
  description:
    'What Tai Chi in the Sand is, why it exists, and the honest limits of a relaxation practice built for the web.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-ink text-4xl sm:text-5xl">About this practice</h1>

      <div className="text-ink-muted mt-8 space-y-8 text-base leading-relaxed">
        <section>
          <h2 className="font-display text-ink text-2xl">Why it exists</h2>
          <p className="mt-3">
            Most people who want to try Tai Chi never start. The classes feel intimidating, the videos are
            long, and it is hard to tell what is actually happening with your arms while you are also trying
            to watch. This site exists to remove every one of those barriers: a slow, clear, animated figure;
            short steps; a breathing cue; nothing to sign up for. Just {LESSONS.length} gentle moves and a
            quiet place to practice them.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">How the demonstrations are made</h2>
          <p className="mt-3">
            Every figure you see is original artwork drawn in code for this project — a stylized figure whose
            joints are animated through each move. There are no video libraries and no licensed footage; the
            figures are simplified and stylized, built to communicate the shape and feeling of each move
            rather than to reproduce any particular teacher&apos;s choreography. Audio guidance is
            pre-recorded narration produced for this site.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">A few honest limits</h2>
          <p className="mt-3">
            Tai Chi is a deep art, and nothing on this site replaces a good teacher. These lessons are a
            relaxation-oriented introduction: they emphasize slow movement, breathing, and calm. They are not
            medical advice, and they are not a therapeutic program. Move at your own pace, and stop if
            anything hurts. If standing is difficult, the moves can be explored seated.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">Your privacy is the design</h2>
          <p className="mt-3">
            There is no account, no login, and no personal data collected. Your progress and preferences are
            stored only in your own browser, and nothing is uploaded anywhere. The site sets no cookies and
            loads no third-party trackers or fonts. See the{' '}
            <a className="text-accent underline underline-offset-4" href="/privacy">
              privacy page
            </a>{' '}
            for details.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">For whom</h2>
          <p className="mt-3">
            For people who want to relax, unwind, and relieve stress. For people who have always been curious
            about Tai Chi and never started. For people who need two minutes of slow movement before the next
            meeting. That is the whole audience — including, most days, the person who built this.
          </p>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/learn" size="lg">
          Begin the practice
        </Button>
        <Button href="/breathe" size="lg" variant="secondary">
          Try the breathing circle
        </Button>
      </div>
    </div>
  );
}
