import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { LESSONS, AUDIO_MANIFEST, LESSON_SLUGS, getLesson, getNextLesson } from '@/lib/domain/lessons';
import { lessonSchema } from '@/lib/validation/schemas';

const PUBLIC = resolve(__dirname, '../../public');

describe('lesson library integrity', () => {
  it('has between 6 and 12 lessons with unique, well-formed slugs', () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(6);
    expect(LESSONS.length).toBeLessThanOrEqual(12);
    const slugs = LESSONS.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
    expect(LESSON_SLUGS).toEqual(slugs);
  });

  it('validates every lesson against the schema', () => {
    for (const lesson of LESSONS) {
      const parsed = lessonSchema.safeParse(lesson);
      expect(
        parsed.success,
        `lesson ${lesson.slug} failed schema: ${JSON.stringify(parsed.success ? '' : parsed.error.issues)}`,
      ).toBe(true);
    }
  });

  it('numbers steps consecutively from 1 and keeps keyframes ≥3 with positive durations', () => {
    for (const lesson of LESSONS) {
      lesson.steps.forEach((s, i) => expect(s.n).toBe(i + 1));
      expect(lesson.keyframes.length).toBeGreaterThanOrEqual(3);
      for (const kf of lesson.keyframes) {
        expect(kf.durMs).toBeGreaterThan(0);
        expect(kf.label.length).toBeGreaterThan(0);
      }
    }
  });

  it('only references existing steps from keyframes', () => {
    for (const lesson of LESSONS) {
      const maxStep = lesson.steps.length;
      for (const kf of lesson.keyframes) {
        if (kf.step !== undefined) {
          expect(kf.step, `${lesson.slug} keyframe step ${kf.step} out of range`).toBeGreaterThanOrEqual(1);
          expect(kf.step).toBeLessThanOrEqual(maxStep);
        }
      }
    }
  });

  it('has audio assets that exist on disk for every declared audio path', () => {
    for (const path of AUDIO_MANIFEST) {
      expect(path.startsWith('/audio/'), `${path} should start with /audio/`).toBe(true);
      const file = resolve(PUBLIC, path.replace(/^\//, ''));
      expect(existsSync(file), `missing audio asset ${path}`).toBe(true);
    }
    // every lesson with audio is listed in the manifest
    for (const lesson of LESSONS) {
      if (lesson.audio) expect(AUDIO_MANIFEST).toContain(lesson.audio);
    }
  });

  it('orders lessons so closing-form is last and commencing-form is first', () => {
    expect(LESSONS[0].slug).toBe('commencing-form');
    expect(LESSONS[LESSONS.length - 1].slug).toBe('closing-form');
  });

  it('looks up lessons and next-lessons correctly', () => {
    expect(getLesson('commencing-form')?.nameZh).toBe('起势');
    expect(getLesson('nope')).toBeUndefined();
    expect(getNextLesson('commencing-form')?.slug).toBe('parting-wild-horses-mane');
    expect(getNextLesson('closing-form')).toBeUndefined();
  });

  it('keeps narration scripts under the speech-tool limit and non-empty', () => {
    for (const lesson of LESSONS) {
      expect(lesson.script.length).toBeGreaterThan(200);
      expect(lesson.script.length).toBeLessThanOrEqual(1500);
    }
  });
});
