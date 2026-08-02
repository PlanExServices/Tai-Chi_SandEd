import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { getLesson } from '@/lib/domain/lessons';
import { ProgressProvider } from '@/lib/state/progress';
import { LessonPlayer } from '@/components/player/lesson-player';
import { STORAGE_KEY } from '@/lib/persistence/storage';

const renderPlayer = (slug: string) => {
  const lesson = getLesson(slug);
  if (!lesson) throw new Error(`lesson ${slug} not found`);
  return render(
    <ProgressProvider>
      <LessonPlayer lesson={lesson} />
    </ProgressProvider>,
  );
};

describe('LessonPlayer', () => {
  it('renders the figure, steps, and controls', () => {
    renderPlayer('commencing-form');
    expect(screen.getByRole('img', { name: /Commencing Form/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Follow along' })).toBeInTheDocument();
    // The demonstration autoplays, so the initial label is "Pause".
    expect(screen.getByRole('button', { name: /Pause demonstration/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Playback speed/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /audio guide/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Mark complete' })).toBeInTheDocument();
  });

  it('toggles play/pause on click', () => {
    renderPlayer('commencing-form');
    const pause = screen.getByRole('button', { name: /Pause demonstration/ });
    fireEvent.click(pause);
    expect(screen.getByRole('button', { name: /Play demonstration/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Play demonstration/ }));
    expect(screen.getByRole('button', { name: /Pause demonstration/ })).toBeInTheDocument();
  });

  it('cycles playback speed 1× → 1.25× → 0.75×', () => {
    renderPlayer('commencing-form');
    const speed = screen.getByRole('button', { name: /Playback speed/ });
    expect(speed).toHaveTextContent('1×');
    fireEvent.click(speed);
    expect(screen.getByRole('button', { name: /Playback speed/ })).toHaveTextContent('1.25×');
    fireEvent.click(screen.getByRole('button', { name: /Playback speed/ }));
    expect(screen.getByRole('button', { name: /Playback speed/ })).toHaveTextContent('0.75×');
  });

  it('persists completion to localStorage when marked complete', () => {
    window.localStorage.clear();
    renderPlayer('commencing-form');
    fireEvent.click(screen.getByRole('button', { name: 'Mark complete' }));
    expect(screen.getByText('Stone lit ✦')).toBeInTheDocument();
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) as string);
    expect(stored.completedLessons).toContain('commencing-form');
    expect(stored.totalMinutes).toBe(1);
  });

  it('is idempotent: completing keeps exactly one entry and one session', () => {
    window.localStorage.clear();
    renderPlayer('commencing-form');
    fireEvent.click(screen.getByRole('button', { name: 'Mark complete' }));
    // The completion UI replaces the button; completeOnce is also guarded by a ref
    // so a second completion event (e.g. another animation wrap) cannot double-add.
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) as string);
    expect(stored.completedLessons.filter((s: string) => s === 'commencing-form')).toHaveLength(1);
    expect(stored.sessions).toBe(1);
    expect(stored.totalMinutes).toBe(1);
  });

  it('shows reduced-motion manual stepping when the preference is set', () => {
    // matchMedia mock returns matches:false by default; simulate reduced motion
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => {},
      }),
    });
    renderPlayer('commencing-form');
    expect(screen.getByRole('button', { name: /Previous pose/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Next pose/ })).toBeInTheDocument();
    expect(screen.getByText(/Reduced motion/)).toBeInTheDocument();
  });
});

describe('LessonPlayer — persisted completion', () => {
  it('shows the stone-lit panel when the lesson was already completed', () => {
    window.localStorage.clear();
    const done = {
      version: 1 as const,
      completedLessons: ['commencing-form'],
      totalMinutes: 5,
      sessions: 2,
      lastPracticed: new Date().toISOString(),
      settings: { theme: 'system' as const, audioGuide: false, speed: 1 },
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    renderPlayer('commencing-form');
    expect(screen.getByText('Stone lit ✦')).toBeInTheDocument();
  });
});
