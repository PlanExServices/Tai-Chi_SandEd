import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy — Tai Chi in the Sand',
  description:
    'Privacy policy for Tai Chi in the Sand: what we store, what we do not, and why privacy is the design.',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <p className="border-hairline bg-surface text-ink-muted inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium">
        Draft — requires professional review before commercial use
      </p>
      <h1 className="font-display text-ink mt-4 text-4xl sm:text-5xl">Privacy</h1>

      <div className="text-ink-muted mt-8 space-y-8 text-base leading-relaxed">
        <section>
          <h2 className="font-display text-ink text-2xl">The short version</h2>
          <p className="mt-3">
            Tai Chi in the Sand does not collect personal data. There are no accounts, no forms, no cookies
            set by this site, and no third-party analytics or tracking scripts. Your practice progress lives
            in your own browser and never leaves it.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">What is stored on your device</h2>
          <p className="mt-3">
            To remember which lessons you have completed and your display preferences (theme, playback speed,
            audio setting), the site stores a small JSON value in your browser&apos;s local storage under the
            key <code className="bg-surface-2 rounded px-1.5 py-0.5 text-sm">tcs.progress.v1</code>. This data
            never leaves your device. Clearing your browser&apos;s site data removes it. If local storage is
            unavailable or becomes unreadable, the site simply starts fresh.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">What is not collected</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>No name, email, or contact information.</li>
            <li>
              No health data. Breathing and movement content here is a relaxation practice, not medical
              advice.
            </li>
            <li>No location data, no analytics, no advertising identifiers.</li>
            <li>No cookies set by the site itself.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">Hosting</h2>
          <p className="mt-3">
            The site is served as static content by a hosting provider (such as Vercel) that may keep standard
            server logs (for example, IP address and requested pages) for operational and security purposes.
            We do not access or use those logs for profiling.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">Children</h2>
          <p className="mt-3">
            The site is a general-audience relaxation resource and does not knowingly collect any personal
            information from anyone, including children.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">Changes</h2>
          <p className="mt-3">If this policy changes, the updated version will be published on this page.</p>
        </section>
      </div>
    </div>
  );
}
