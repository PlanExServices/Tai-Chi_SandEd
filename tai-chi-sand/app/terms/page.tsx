import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms — Tai Chi in the Sand',
  description: 'Terms of use for Tai Chi in the Sand.',
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <p className="border-hairline bg-surface text-ink-muted inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium">
        Draft — requires professional review before commercial use
      </p>
      <h1 className="font-display text-ink mt-4 text-4xl sm:text-5xl">Terms of use</h1>

      <div className="text-ink-muted mt-8 space-y-8 text-base leading-relaxed">
        <section>
          <h2 className="font-display text-ink text-2xl">1. Acceptance</h2>
          <p className="mt-3">
            By using Tai Chi in the Sand (&quot;the site&quot;), you agree to these terms. If you do not
            agree, please do not use the site.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">2. The service</h2>
          <p className="mt-3">
            The site provides free, self-paced instructional demonstrations of simplified Tai Chi-inspired
            movement and breathing exercises. It is provided &quot;as is&quot; for relaxation and general
            wellness. It is not a medical, therapeutic, or professional instruction service.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">3. Health disclaimer</h2>
          <p className="mt-3">
            Movement and breathing content is not medical advice. Consult a qualified health professional
            before beginning any exercise program, especially if you have an injury or medical condition. Stop
            immediately if you feel pain, dizziness, or discomfort.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">4. Content</h2>
          <p className="mt-3">
            All text, figures, narration, and design on this site are original to the project. You may use the
            site for personal, non-commercial purposes. You may not republish or redistribute the content
            commercially without permission.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">5. Limitation of liability</h2>
          <p className="mt-3">
            To the maximum extent permitted by law, the site is provided without warranties of any kind, and
            we are not liable for any damages arising from its use or from following its content.
          </p>
        </section>

        <section>
          <h2 className="font-display text-ink text-2xl">6. Changes</h2>
          <p className="mt-3">
            These terms may be updated from time to time; the current version will always be published on this
            page.
          </p>
        </section>
      </div>
    </div>
  );
}
