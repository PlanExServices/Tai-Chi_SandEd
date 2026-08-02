import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getLesson, LESSON_SLUGS } from '@/lib/domain/lessons';
import { LessonPlayer } from '@/components/player/lesson-player';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return LESSON_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) {
    return { title: 'Lesson not found' };
  }
  return {
    title: lesson.name,
    description: lesson.summary,
    openGraph: {
      title: `${lesson.name} (${lesson.pinyin}) — Tai Chi in the Sand`,
      description: lesson.summary,
    },
  };
}

export default async function LessonPage({ params }: PageProps) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `${lesson.name} (${lesson.nameZh}, ${lesson.pinyin})`,
    description: lesson.summary,
    totalTime: `PT${lesson.minutes}M`,
    step: lesson.steps.map((s) => ({
      '@type': 'HowToStep',
      position: s.n,
      name: s.title,
      text: `${s.detail} ${s.breath}.`,
    })),
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm">
        <Link href="/learn" className="text-ink-muted hover:text-ink underline-offset-4 hover:underline">
          ← All lessons
        </Link>
      </nav>

      <header className="max-w-3xl">
        <p className="text-ink-muted text-sm">
          Lesson {LESSON_SLUGS.indexOf(lesson.slug) + 1} of {LESSON_SLUGS.length} · {lesson.difficulty} · ~
          {lesson.minutes} min
        </p>
        <h1 className="font-display text-ink mt-2 text-4xl sm:text-5xl">{lesson.name}</h1>
        <p className="text-ink-muted mt-1 text-sm italic">
          <span lang="zh">{lesson.nameZh}</span> · {lesson.pinyin}
        </p>
        <p className="text-ink-muted mt-4 max-w-2xl text-lg leading-relaxed">{lesson.summary}</p>
      </header>

      <div className="mt-8">
        <LessonPlayer key={lesson.slug} lesson={lesson} />
      </div>
    </div>
  );
}
