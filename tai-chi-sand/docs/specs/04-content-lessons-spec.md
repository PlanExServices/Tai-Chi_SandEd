# 04 — Content & Lessons Specification

## Content policy

- All copy is original, written in-house. Move names are common public-domain
  translations of Yang-style short-form names (with Chinese characters and pinyin).
- Every lesson page and the /about page carry this disclaimer (visible, plain language):

  > **Relaxation practice.** These are simplified, stylized demonstrations for slow,
  > mindful movement — not a substitute for instruction from a certified Tai Chi
  > teacher. Move at your own pace; stop if anything hurts. Not medical advice.

- No fabricated testimonials, reviews, or statistics anywhere.
- Narration audio is AI-generated voiceover produced for this project (see decisions.md).

## Lesson library (8 moves, ordered beginner → gentle progression)

| #   | Slug                      | English                          | 中文     | Pinyin           |
| --- | ------------------------- | -------------------------------- | -------- | ---------------- |
| 1   | commencing-form           | Commencing Form                  | 起势     | Qǐ Shì           |
| 2   | parting-wild-horses-mane  | Parting the Wild Horse's Mane    | 野马分鬃 | Yě Mǎ Fēn Zōng   |
| 3   | white-crane-spreads-wings | White Crane Spreads Its Wings    | 白鹤亮翅 | Bái Hè Liàng Chì |
| 4   | brush-knee-twist-step     | Brush Knee and Twist Step        | 搂膝拗步 | Lǒu Xī Ǎo Bù     |
| 5   | wave-hands-like-clouds    | Wave Hands Like Clouds           | 云手     | Yún Shǒu         |
| 6   | single-whip               | Single Whip                      | 单鞭     | Dān Biān         |
| 7   | golden-rooster-stands     | Golden Rooster Stands on One Leg | 金鸡独立 | Jīn Jī Dú Lì     |
| 8   | closing-form              | Closing Form                     | 收势     | Shōu Shì         |

## Per-lesson structure (typed — see lib/domain/types.ts)

```
Lesson {
  slug, name, nameZh, pinyin,
  difficulty: 'gentle' | 'moderate',
  minutes,                    // suggested practice time
  summary,                    // 2–3 sentences
  benefits: string[],         // 3 short lines
  breathNote,                 // one-line breathing guidance
  steps: Step[],              // 4–6 steps; Step { n, title, detail, breath }
  keyframes: Keyframe[],      // pose timeline; Keyframe { durMs, label, pose }
  tips: string[],             // 2–3
  commonMistakes: string[],   // 2
  audio: string | null        // path to narration asset
}
```

## Writing quality bar

- Steps ≤ 22 words, imperative, concrete ("Let the right hand float to chest height,
  palm facing your body").
- Breath cue on every step ("Inhale as the arms rise", "Exhale as the hands press down").
- One idea per tip; mistakes phrased kindly ("The arms drift too high — keep them soft
  at shoulder height or below").
- Inclusive, no ability assumptions ("If standing is hard, this move works seated too").

## Audio narration scripts

~60–90 seconds per lesson, calm female/male narration, generated once and committed as
MP3 under `public/audio/<slug>.mp3` (~110–150 KB each). Script template: greeting →
what the move cultivates → walk the 3–5 main beats → closing breath reminder → disclaimer
sentence. Scripts are committed alongside lessons in `lib/domain/` as `script` fields so
the audio is reproducible/re-generable.

## Figure animation spec

- Stylized 2D front-facing figure (original code-drawn SVG) on a sand circle with gentle
  ripple rings. Figure colors from design tokens (driftwood ink on sand; light on dark).
- Each move = 3–5 keyframe poses; timeline loops with a still "breath beat" at each pose
  (Tai Chi pauses); total loop 24–40 s at 1×.
- The current pose label is shown in the player (e.g., "Raise the hands").
- Footprints drawn under the figure shift with weight (visual weight-shift cue).
- `prefers-reduced-motion` → figure renders static; user steps poses manually.

## Breathing companion content

Box breath: in 4s — hold 4s — out 4s — hold 4s; user chooses 2/4/6 rounds (~2–5 min).
Copy: warm, non-clinical ("Let the breath find its own pace").
