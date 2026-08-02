import type { Metadata } from 'next';
import { LESSONS } from '@/lib/domain/lessons';
import { ZenGarden } from '@/components/practice/zen-garden';
import { PracticeTimer } from '@/components/practice/practice-timer';
import { LessonCard } from '@/components/lessons/lesson-card';

export const metadata: Metadata = {
  title: 'Practice — Tai Chi in the Sand',
  description:
    'Beginner Tai Chi lessons with animated demonstrations, breathing cues, and optional audio guidance. Track your progress in your zen garden.',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Tai Chi in the Sand — Beginner Tai Chi',
  description:
    'A free beginner Tai Chi course: eight gentle moves taught with animated demonstrations, step-by-step instructions, breathing cues, and optional audio guidance.',
  provider: { '@type': 'Organization', name: 'Tai Chi in the Sand', url: '/' },
  hasCourseInstance: [
    {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: 'PT2H',
      offering: { '@type': 'Offer', category: 'Free', price: '0', priceCurrency: 'USD' },
    },
  ],
};

export default function LearnPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="max-w-3xl">
        <h1 className="font-display text-ink text-4xl sm:text-5xl">Practice</h1>
        <p className="text-ink-muted mt-3 text-lg leading-relaxed">
          Eight moves, taught slowly. Watch the figure, follow the steps, and let the breath do its quiet
          work. There is no score and no finish line — only the practice.
        </p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <ZenGarden />
        <PracticeTimer />
      </div>

      <section className="mt-14" aria-labelledby="lessons-heading">
        <h2 id="lessons-heading" className="font-display text-ink text-3xl">
          The lessons
        </h2>
        <p className="text-ink-muted mt-2">Start with number one and move in order — or wander freely.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LESSONS.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      </section>

      <section className="border-hairline bg-surface text-ink-muted mt-14 rounded-4xl border p-6 text-sm leading-relaxed sm:p-8">
        <h2 className="font-display text-ink text-xl">A note on the practice</h2>
        <p className="mt-2">
          These are simplified, stylized demonstrations for slow, mindful movement — not a substitute for
          instruction from a certified Tai Chi teacher, and not medical advice. Move at your own pace, and
          stop if anything hurts. If standing is hard, most of these moves can be explored seated.
        </p>
      </section>
    </div>
  );
}
