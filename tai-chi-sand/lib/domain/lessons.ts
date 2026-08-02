/**
 * The Tai Chi lesson library — original instructional content written in-house.
 * Moves are inspired by common Yang-style short-form names (public-domain
 * translations); demonstrations are stylized and simplified for relaxation.
 * See docs/specs/04-content-lessons-spec.md for the content policy.
 */

import type { Keyframe, Lesson, Pose } from '@/lib/domain/types';

const REST_POSE: Pose = {
  shoulderL: 8,
  shoulderR: 8,
  elbowL: 12,
  elbowR: 12,
  hipL: 4,
  hipR: 4,
  kneeL: 4,
  kneeR: 4,
  weight: 0,
  torsoLean: 0,
  headTilt: 0,
};

/** Pose helper: merge over the resting pose so keyframes stay readable. */
const p = (patch: Partial<Pose>): Pose => ({ ...REST_POSE, ...patch });

const kf = (
  durMs: number,
  label: string,
  breath: Keyframe['breath'],
  pose: Pose,
  step?: number,
): Keyframe => ({
  durMs,
  label,
  breath,
  pose,
  step,
});

const LESSONS: Lesson[] = [
  {
    slug: 'commencing-form',
    name: 'Commencing Form',
    nameZh: '起势',
    pinyin: 'Qǐ Shì',
    difficulty: 'gentle',
    minutes: 5,
    summary:
      'The gateway to the practice. You learn the two foundations of every form: arms that float as slowly as fog, and a body that stands still and quiet.',
    benefits: [
      'Settles a busy, racing mind',
      'Teaches slow, even breathing',
      'Wakes up the shoulders and spine gently',
    ],
    breathNote: 'Inhale as the arms float up; exhale as they press down.',
    steps: [
      {
        n: 1,
        title: 'Stand tall',
        detail:
          'Feet shoulder-width apart, knees soft, arms hanging. Let the shoulders drop away from the ears.',
        breath: 'Exhale fully and settle into the ground',
      },
      {
        n: 2,
        title: 'Float the arms up',
        detail:
          'Lift both arms slowly to shoulder height, palms facing down, as if raising the morning tide.',
        breath: 'Inhale slowly through the nose',
      },
      {
        n: 3,
        title: 'Hold the top',
        detail: 'Pause at shoulder height. Feel the quiet stretch across the chest without tensing the neck.',
        breath: 'Hold gently — never lock the breath',
      },
      {
        n: 4,
        title: 'Press the hands down',
        detail:
          'Let the hands sink back to your sides, elbows soft, as if pressing water beneath the surface.',
        breath: 'Exhale long and evenly',
      },
      {
        n: 5,
        title: 'Return to stillness',
        detail: 'Stand quietly for a breath or two before you begin again.',
        breath: 'Breathe naturally',
      },
    ],
    keyframes: [
      kf(3200, 'Stand and settle', 'exhale', p({}), 1),
      kf(7000, 'Float the arms up', 'inhale', p({ shoulderL: 86, shoulderR: 86, elbowL: 6, elbowR: 6 }), 2),
      kf(
        2200,
        'Hold at shoulder height',
        'hold',
        p({ shoulderL: 86, shoulderR: 86, elbowL: 6, elbowR: 6 }),
        3,
      ),
      kf(
        7000,
        'Press the hands down',
        'exhale',
        p({ shoulderL: 10, shoulderR: 10, elbowL: 10, elbowR: 10 }),
        4,
      ),
      kf(3200, 'Return to stillness', 'rest', p({}), 5),
    ],
    tips: [
      'Keep the wrists soft — imagine a string tied loosely around each wrist.',
      'Move as slowly as you can while staying smooth; there is no hurry.',
      'The breath leads, the arms follow — not the other way around.',
    ],
    commonMistakes: [
      'Arms drifting above shoulder height — keep them at or below shoulder level.',
      'Holding the breath at the top — keep a soft, easy rhythm.',
    ],
    audio: '/audio/commencing-form.mp3',
    script:
      'Welcome to Tai Chi in the Sand. We begin with the Commencing Form, the quiet gateway to everything that follows. Stand with your feet shoulder-width apart, knees soft, arms hanging at your sides. Let your shoulders drop away from your ears, and take one long, slow exhale. Now, as you inhale, let both arms float up in front of you, palms facing down, as if you are raising the morning tide. Go slowly. There is no hurry here. When your hands reach shoulder height, pause, and feel the gentle stretch across your chest. Hold the breath softly, without locking it. Then, as you exhale, press the hands down as if smoothing the surface of still water, all the way back to your sides. Stand quietly for a moment and notice how the body has settled. Inhale as the arms rise; exhale as they press down. That is the whole secret of this form: slow arms, easy breath, and a mind that lets go. This is a simplified relaxation practice, not a substitute for instruction from a certified Tai Chi teacher. Well done. When you are ready, begin again.',
  },
  {
    slug: 'parting-wild-horses-mane',
    name: "Parting the Wild Horse's Mane",
    nameZh: '野马分鬃',
    pinyin: 'Yě Mǎ Fēn Zōng',
    difficulty: 'gentle',
    minutes: 6,
    summary:
      'A gentle side-to-side rocking that opens the chest and loosens the waist — as if parting tall grass to see the horizon.',
    benefits: [
      'Opens the chest and shoulders',
      'Loosens the waist and hips',
      'Practices soft weight-shifting',
    ],
    breathNote: 'Inhale as each hand rises; exhale as it settles.',
    steps: [
      {
        n: 1,
        title: 'Settle and center',
        detail:
          'Feet a little wider than shoulders, knees soft. Bring both hands to hip height, palms up, as if cradling a small shell.',
        breath: 'Exhale and soften the belly',
      },
      {
        n: 2,
        title: 'Shift to the left',
        detail:
          'Rock your weight onto the left leg. The left hand floats up and out to shoulder height, palm up; the right hand settles beside the right hip, palm down.',
        breath: 'Inhale as the left hand rises',
      },
      {
        n: 3,
        title: 'Rest at the opening',
        detail: 'Pause with the chest open, as if parting tall grass to look at the horizon.',
        breath: 'Hold softly',
      },
      {
        n: 4,
        title: 'Shift to the right',
        detail:
          'Rock onto the right leg and mirror the move: right hand floats up and out, left hand settles at the hip.',
        breath: 'Exhale, then inhale as the right hand rises',
      },
      {
        n: 5,
        title: 'Return to center',
        detail: 'Let both hands sink to your sides and stand evenly once more.',
        breath: 'Exhale fully',
      },
    ],
    keyframes: [
      kf(3200, 'Settle and center', 'exhale', p({ shoulderL: 14, shoulderR: 14, elbowL: 22, elbowR: 22 }), 1),
      kf(
        7000,
        'Shift left; left hand rises',
        'inhale',
        p({ weight: -1, shoulderL: 78, elbowL: 18, shoulderR: 12, elbowR: 20 }),
        2,
      ),
      kf(
        2400,
        'Rest at the opening',
        'hold',
        p({ weight: -1, shoulderL: 78, elbowL: 18, shoulderR: 12, elbowR: 20 }),
        3,
      ),
      kf(
        7000,
        'Shift right; right hand rises',
        'inhale',
        p({ weight: 1, shoulderR: 78, elbowR: 18, shoulderL: 12, elbowL: 20 }),
        4,
      ),
      kf(3200, 'Return to center', 'rest', p({}), 5),
    ],
    tips: [
      'Let the weight change be the engine — the arms are carried by the body.',
      'The rising hand is like smoke, not a sharp lift.',
      'Keep the non-working hand soft beside the hip, palm down.',
    ],
    commonMistakes: [
      'Lifting the shoulder up toward the ear — keep it down and open.',
      'Leaning the torso instead of shifting through the legs.',
    ],
    audio: '/audio/parting-wild-horses-mane.mp3',
    script:
      'Now the second move — Parting the Wild Horse\u2019s Mane. Stand with your feet a little wider than your shoulders, knees soft. Bring both hands to hip height, palms up, as if cradling a small shell. Take a slow exhale. Now rock your weight gently onto your left leg, and as you inhale, let your left hand float up and out until it reaches shoulder height, palm open to the sky, while your right hand settles softly beside your right hip, palm down. Pause there, with the chest open, as if you have parted tall grass and can finally see the horizon. Hold the breath softly. Then exhale, and rock your weight onto the right leg. This time the right hand floats up and out, and the left hand settles at the hip. Move slowly, and let the rocking of your weight carry the arms — they are passengers, not drivers. Inhale as each hand rises, exhale as it settles. This is a simplified relaxation practice, not a substitute for instruction from a certified Tai Chi teacher. Beautiful. When you are ready, return to center and begin again.',
  },
  {
    slug: 'white-crane-spreads-wings',
    name: 'White Crane Spreads Its Wings',
    nameZh: '白鹤亮翅',
    pinyin: 'Bái Hè Liàng Chì',
    difficulty: 'gentle',
    minutes: 6,
    summary:
      'Spread your wings like a white crane on the shore at dawn — one hand lifts to the sky, the other presses toward the sand.',
    benefits: [
      'Opens the upper back and chest',
      'Trains single-leg awareness',
      'Calms the nervous system with long exhales',
    ],
    breathNote: 'Inhale as the wing lifts; exhale as the wings fold.',
    steps: [
      {
        n: 1,
        title: 'Settle like a crane',
        detail:
          'Stand with feet together or hip-width, arms soft at your sides. Imagine standing on a shoreline.',
        breath: 'Exhale and soften',
      },
      {
        n: 2,
        title: 'Shift right; left heel lifts',
        detail:
          'Rock your weight onto the right leg and let the left heel lift lightly, toes touching the sand.',
        breath: 'Inhale as you rise slightly',
      },
      {
        n: 3,
        title: 'Spread the wings',
        detail:
          'The left hand floats up overhead, palm facing forward; the right hand presses gently down beside the hip.',
        breath: 'Continue the inhale; feel the stretch',
      },
      {
        n: 4,
        title: 'Hold the crane',
        detail: 'Pause with the chest open and the spine long, like a crane resting on one leg.',
        breath: 'Hold softly',
      },
      {
        n: 5,
        title: 'Fold the wings',
        detail: 'Let the arms circle down and cross softly at the chest as the weight returns to center.',
        breath: 'Exhale long and slow',
      },
    ],
    keyframes: [
      kf(3200, 'Settle like a crane', 'exhale', p({}), 1),
      kf(4000, 'Shift right; left heel lifts', 'inhale', p({ weight: 1, shoulderL: 24, shoulderR: 14 }), 2),
      kf(
        5000,
        'Spread the wings',
        'inhale',
        p({ weight: 1, shoulderL: 135, shoulderR: 10, elbowL: 8, elbowR: 18 }),
        3,
      ),
      kf(
        2400,
        'Hold the crane',
        'hold',
        p({ weight: 1, shoulderL: 135, shoulderR: 10, elbowL: 8, elbowR: 18 }),
        4,
      ),
      kf(
        6000,
        'Fold the wings',
        'exhale',
        p({ shoulderL: 42, shoulderR: 42, elbowL: 34, elbowR: 34, weight: 0 }),
        5,
      ),
      kf(3200, 'Settle back to center', 'rest', p({}), 1),
    ],
    tips: [
      'The lifted hand is a feather, not a flag — keep the wrist soft.',
      'Ground through the standing leg; the raised heel is a suggestion, not a stretch.',
      'If balance feels unsteady, keep both feet flat — the wings still work.',
    ],
    commonMistakes: [
      'Crunching the neck to look at the lifted hand — keep the gaze soft and forward.',
      'Tensing the standing knee — keep it soft, never locked.',
    ],
    audio: '/audio/white-crane-spreads-wings.mp3',
    script:
      'Next, the White Crane Spreads Its Wings. Stand quietly, as if on a shoreline at dawn. Take a slow exhale. Now rock your weight onto your right leg, and let your left heel lift lightly, so your toes just touch the sand. As you inhale, let your left hand float up overhead, palm facing forward, while your right hand presses gently down beside your hip. Feel the long line from your right foot up through the crown of your head — a white crane standing on one leg. Pause, and hold the breath softly. Then, as you exhale, let both arms circle down and cross softly in front of your chest, and bring your weight back to center. Inhale as the wing lifts, exhale as the wings fold. If your balance wobbles, that is fine — keep both feet flat and still make the wings. This is a simplified relaxation practice, not a substitute for instruction from a certified Tai Chi teacher. Lovely. Let the feathers settle, and begin again when you are ready.',
  },
  {
    slug: 'brush-knee-twist-step',
    name: 'Brush Knee and Twist Step',
    nameZh: '搂膝拗步',
    pinyin: 'Lǒu Xī Ǎo Bù',
    difficulty: 'moderate',
    minutes: 7,
    summary:
      'One hand brushes past the knee like clearing morning mist, the other presses gently forward — a moving meditation for the legs.',
    benefits: [
      'Strengthens the legs with soft weight-shifts',
      'Coordinates opposite hand and foot',
      'Stretches the sides of the waist',
    ],
    breathNote: 'Exhale as the palm presses forward; inhale as it gathers back.',
    steps: [
      {
        n: 1,
        title: 'Settle and step out',
        detail: 'Stand tall, then step the right foot out to a comfortable stance, knees soft.',
        breath: 'Exhale and settle',
      },
      {
        n: 2,
        title: 'Brush the left hand past the knee',
        detail:
          'Rock onto the right leg. The left hand circles down and brushes softly past the left knee, as if clearing mist.',
        breath: 'Inhale as the hand circles',
      },
      {
        n: 3,
        title: 'Push the right palm forward',
        detail:
          'As the weight moves to the left, the right palm presses forward at chest height while the left hand finishes at the hip.',
        breath: 'Exhale as the palm presses',
      },
      {
        n: 4,
        title: 'Hold the push',
        detail: 'Pause with the palm open and the spine long — a gentle wave of energy, not force.',
        breath: 'Hold softly',
      },
      {
        n: 5,
        title: 'Gather back',
        detail: 'Let both hands return to the sides and the weight come back to center.',
        breath: 'Inhale as you gather',
      },
    ],
    keyframes: [
      kf(3200, 'Settle and step out', 'exhale', p({}), 1),
      kf(
        5500,
        'Brush the hand past the knee',
        'inhale',
        p({ weight: 1, shoulderL: 16, elbowL: 58, shoulderR: 12, elbowR: 16 }),
        2,
      ),
      kf(
        6500,
        'Push the right palm forward',
        'exhale',
        p({ weight: -1, shoulderR: 74, elbowR: 12, shoulderL: 20, elbowL: 18 }),
        3,
      ),
      kf(
        2200,
        'Hold the push',
        'hold',
        p({ weight: -1, shoulderR: 74, elbowR: 12, shoulderL: 20, elbowL: 18 }),
        4,
      ),
      kf(
        5000,
        'Gather back',
        'inhale',
        p({ shoulderL: 10, shoulderR: 10, elbowL: 14, elbowR: 14, weight: 0 }),
        5,
      ),
    ],
    tips: [
      'The pressing palm stays at chest height — not a punch, a greeting.',
      'Push with the whole body: the press begins in the back foot.',
      'The brushing hand is light, like sweeping a silk cloth across the knee.',
    ],
    commonMistakes: [
      'Letting the knee drift past the toes when stepping out.',
      'Making the press forceful — it should feel like a soft, steady current.',
    ],
    audio: '/audio/brush-knee-twist-step.mp3',
    script:
      'Now, Brush Knee and Twist Step. From standing, step your right foot out to a comfortable stance, knees soft, and take a slow exhale. Rock your weight onto your right leg, and as you inhale, let your left hand circle down and brush softly past your left knee, as if clearing morning mist from the path. Then, as the weight moves onto the left leg, press your right palm gently forward at chest height, while the left hand comes to rest beside the hip. The press is not a punch — it is a greeting, a soft, steady current that begins in your back foot. Pause with the palm open and the spine long. Hold the breath softly. Then inhale as you gather both hands back and return to center. The secret is the coordination: opposite hand and foot, brushing and pressing, inhale and exhale. This is a simplified relaxation practice, not a substitute for instruction from a certified Tai Chi teacher. Keep the knees soft, and begin again when you are ready.',
  },
  {
    slug: 'wave-hands-like-clouds',
    name: 'Wave Hands Like Clouds',
    nameZh: '云手',
    pinyin: 'Yún Shǒu',
    difficulty: 'gentle',
    minutes: 6,
    summary:
      'The arms drift side to side like clouds crossing the sky, while the weight rocks gently beneath them — pure flowing calm.',
    benefits: [
      'Loosens the waist with continuous motion',
      'Improves balance and coordination',
      'A moving meditation for the shoulders',
    ],
    breathNote: 'Breathe evenly the whole time — no stops, no holds.',
    steps: [
      {
        n: 1,
        title: 'Settle',
        detail:
          'Feet a little wider than shoulders. Let the arms hang, then float the right hand to chest height, palm in, left hand at the belly.',
        breath: 'Exhale and soften',
      },
      {
        n: 2,
        title: 'Hands drift right',
        detail:
          'As the weight rocks left, the right hand sweeps across the body to the right, followed by the left hand.',
        breath: 'Keep breathing evenly',
      },
      {
        n: 3,
        title: 'Hands sweep back',
        detail:
          'As the weight rocks right, the hands drift back across the body to the left, one following the other.',
        breath: 'Even, easy breaths',
      },
      {
        n: 4,
        title: 'Continue the current',
        detail: 'Let the hands keep circling at chest and belly height, like clouds pushed by a slow wind.',
        breath: 'Inhale, exhale — no holding',
      },
      {
        n: 5,
        title: 'Settle the clouds',
        detail: 'Gradually slow the drift and let both hands come to rest at your sides.',
        breath: 'Exhale long and let the clouds pass',
      },
    ],
    keyframes: [
      kf(3200, 'Settle', 'exhale', p({ shoulderL: 34, shoulderR: 46, elbowL: 34, elbowR: 40 }), 1),
      kf(
        6500,
        'Hands drift right',
        'inhale',
        p({ weight: -1, shoulderR: 72, elbowR: 50, shoulderL: 40, elbowL: 34 }),
        2,
      ),
      kf(
        6500,
        'Hands sweep back',
        'exhale',
        p({ weight: 1, shoulderL: 72, elbowL: 50, shoulderR: 40, elbowR: 34 }),
        3,
      ),
      kf(
        6500,
        'Hands drift right again',
        'inhale',
        p({ weight: -1, shoulderR: 70, elbowR: 46, shoulderL: 36, elbowL: 40 }),
        4,
      ),
      kf(4200, 'Settle the clouds', 'exhale', p({}), 5),
    ],
    tips: [
      'The hands are clouds — heavy, slow, and weightless at once.',
      'Lead the sweep with the waist; the arms follow the turning.',
      'Let the eyes follow the drifting hand softly, without straining.',
    ],
    commonMistakes: [
      'Moving the arms faster than the weight — the weight leads.',
      'Raising the hands above the shoulders — keep them chest-high or below.',
    ],
    audio: '/audio/wave-hands-like-clouds.mp3',
    script:
      'Now, Wave Hands Like Clouds. Stand with your feet a little wider than your shoulders, and let your arms hang. Float your right hand up to chest height, palm facing you, and bring your left hand to rest near your belly. Take a slow exhale. Now, as your weight rocks onto the left leg, let your right hand sweep across your body toward the right, with the left hand following like a shadow. Then rock your weight onto the right leg, and let the hands drift back across the body toward the left — one following the other, like clouds pushed by a slow wind. Keep the motion continuous, and keep the breath even. Inhale, exhale — no stopping, no holding. The hands are clouds: heavy, slow, and weightless all at once. Let the waist lead the turning, and let the arms simply follow. When you are ready, let the drift slow down like the wind settling, and bring both hands to rest at your sides. This is a simplified relaxation practice, not a substitute for instruction from a certified Tai Chi teacher. Let the clouds pass, and begin again when you are ready.',
  },
  {
    slug: 'single-whip',
    name: 'Single Whip',
    nameZh: '单鞭',
    pinyin: 'Dān Biān',
    difficulty: 'moderate',
    minutes: 7,
    summary:
      'One hand gathers into a hook behind you, the other presses forward — a quiet, grounded pose that feels like a held note of music.',
    benefits: [
      'Opens the chest and rotates the spine',
      'Strengthens the legs in a deep stance',
      'Teaches the power of a calm, held shape',
    ],
    breathNote: 'Exhale as the palm presses forward; rest at the held note.',
    steps: [
      {
        n: 1,
        title: 'Settle',
        detail:
          'Stand tall with feet wider than shoulders, arms soft. Sink the hips like sitting onto a low stool.',
        breath: 'Exhale and sink',
      },
      {
        n: 2,
        title: 'Gather the hook',
        detail:
          'Rock the weight to the left. The right hand rises to shoulder height and gathers into a loose hook — fingers together, wrist soft.',
        breath: 'Inhale as the hook forms',
      },
      {
        n: 3,
        title: 'Push the left palm',
        detail:
          'The left palm presses forward at chest height while the right hook stays open behind — a long, quiet line across the body.',
        breath: 'Exhale as the palm presses',
      },
      {
        n: 4,
        title: 'Hold the line',
        detail: 'Stay in the stance and feel the cross-body stretch, like a bow that has found its note.',
        breath: 'Hold softly, then release',
      },
      {
        n: 5,
        title: 'Release and settle',
        detail: 'Let the hook open, the hands relax to the sides, and the weight return to center.',
        breath: 'Exhale fully',
      },
    ],
    keyframes: [
      kf(3200, 'Settle and sink', 'exhale', p({}), 1),
      kf(
        5500,
        'Gather the hook',
        'inhale',
        p({ weight: -1, shoulderR: 95, elbowR: 70, shoulderL: 14, elbowL: 16 }),
        2,
      ),
      kf(
        6000,
        'Push the left palm',
        'exhale',
        p({ weight: -1, shoulderL: 76, elbowL: 10, shoulderR: 95, elbowR: 70 }),
        3,
      ),
      kf(
        2600,
        'Hold the line',
        'hold',
        p({ weight: -1, shoulderL: 76, elbowL: 10, shoulderR: 95, elbowR: 70 }),
        4,
      ),
      kf(5000, 'Release and settle', 'exhale', p({}), 5),
    ],
    tips: [
      'The hook is a loose beak, not a clenched fist.',
      'Imagine the spine turning like a slow door — the arms are mounted on it.',
      'Breathe into the stretch; it should feel open, never sharp.',
    ],
    commonMistakes: [
      'Raising the shoulders toward the ears in the held pose.',
      'Letting the front knee collapse inward — keep it tracking over the toes.',
    ],
    audio: '/audio/single-whip.mp3',
    script:
      'Now, Single Whip. Stand with your feet a little wider than your shoulders, and sink the hips gently, as if you were settling onto a low stool. Take a slow exhale. Rock your weight onto the left leg, and as you inhale, let your right hand rise to shoulder height and gather into a loose hook — the fingers together, the wrist soft, like a gentle beak. Then, as you exhale, press your left palm forward at chest height, while the right hook stays open behind you. Feel the long, quiet line across your body — like a bow that has finally found its note. Hold the shape, and hold the breath softly. The spine turns like a slow door; the arms are simply mounted on it. Then release: let the hook open, the hands fall to your sides, and the weight return to center. This is a simplified relaxation practice, not a substitute for instruction from a certified Tai Chi teacher. Sink, press, and hold — then let it go. When you are ready, begin again.',
  },
  {
    slug: 'golden-rooster-stands',
    name: 'Golden Rooster Stands on One Leg',
    nameZh: '金鸡独立',
    pinyin: 'Jīn Jī Dú Lì',
    difficulty: 'moderate',
    minutes: 7,
    summary:
      'Stand on one leg like a golden rooster greeting the sunrise — a joyful balance pose that gathers the energy of the whole practice.',
    benefits: [
      'Builds balance and focus',
      'Strengthens the standing leg and ankle',
      'Lifts the mood with an upward, open shape',
    ],
    breathNote: 'Inhale as the knee lifts and the arm rises; exhale as you lower.',
    steps: [
      {
        n: 1,
        title: 'Settle',
        detail: 'Stand tall, feet together or hip-width, arms soft at your sides.',
        breath: 'Exhale and ground',
      },
      {
        n: 2,
        title: 'Rise onto the right leg',
        detail:
          'Shift all your weight onto the right leg. Let the left knee float up in front of you, foot relaxed.',
        breath: 'Inhale as the knee rises',
      },
      {
        n: 3,
        title: 'Lift the wing',
        detail:
          'The right hand rises overhead, palm up, while the left hand presses gently down beside the hip.',
        breath: 'Continue the inhale; stay soft',
      },
      {
        n: 4,
        title: 'Hold the rooster',
        detail: 'Balance for a few slow breaths — like a rooster greeting the sunrise, bright and still.',
        breath: 'Breathe gently while balancing',
      },
      {
        n: 5,
        title: 'Lower and settle',
        detail: 'Lower the left foot, bring the hands down, and return to standing tall.',
        breath: 'Exhale as you lower',
      },
    ],
    keyframes: [
      kf(3200, 'Settle', 'exhale', p({}), 1),
      kf(
        5000,
        'Rise onto the right leg',
        'inhale',
        p({ weight: 1, hipL: 58, kneeL: -22, shoulderL: 18, shoulderR: 20 }),
        2,
      ),
      kf(
        5500,
        'Lift the wing',
        'inhale',
        p({ weight: 1, hipL: 58, kneeL: -52, shoulderR: 135, elbowR: 8, shoulderL: 14, elbowL: 14 }),
        3,
      ),
      kf(
        3200,
        'Hold the rooster',
        'hold',
        p({ weight: 1, hipL: 58, kneeL: -52, shoulderR: 135, elbowR: 8, shoulderL: 14, elbowL: 14 }),
        4,
      ),
      kf(5200, 'Lower and settle', 'exhale', p({}), 5),
    ],
    tips: [
      'Fix your gaze on a soft point in front of you — balance follows the eyes.',
      'If the foot wobbles, hover it near the standing leg like a stork.',
      'Keep the standing knee soft; a locked knee wobbles more, not less.',
    ],
    commonMistakes: [
      'Hunching the shoulders while balancing — keep the chest open.',
      'Holding the breath — a moving breath steadies the pose.',
    ],
    audio: '/audio/golden-rooster-stands.mp3',
    script:
      'Now, Golden Rooster Stands on One Leg. Stand tall with your feet together or hip-width apart, and take a slow exhale. Shift all your weight onto your right leg, and as you inhale, let your left knee float up in front of you, with the foot soft and relaxed. As the knee rises, let your right hand lift overhead, palm facing the sky, while your left hand presses gently down beside your hip — a golden rooster greeting the sunrise. Fix your gaze on a soft point in front of you; balance follows the eyes. Hold the pose for a few slow breaths, and keep breathing gently the whole time. If you wobble, that is perfectly fine — let the foot hover near the standing leg like a stork, and keep the chest open. Then, as you exhale, lower the foot, bring the hands down, and return to standing tall. This is a simplified relaxation practice, not a substitute for instruction from a certified Tai Chi teacher. Bright and still, like the rooster. When you are ready, you may try the other leg.',
  },
  {
    slug: 'closing-form',
    name: 'Closing Form',
    nameZh: '收势',
    pinyin: 'Shōu Shì',
    difficulty: 'gentle',
    minutes: 5,
    summary:
      'Bring the practice home. The arms rise once more, cross gently, and sink — a final long exhale that lets the whole session settle.',
    benefits: [
      'Signals the body that practice is over',
      'Lets the breath return to normal gently',
      'Ends on a note of stillness and calm',
    ],
    breathNote: 'Inhale as the arms rise; exhale long and slowly as they sink.',
    steps: [
      {
        n: 1,
        title: 'Stand in stillness',
        detail: 'Feet shoulder-width, arms hanging, eyes soft. Notice how the body feels after practicing.',
        breath: 'Take a full, easy breath',
      },
      {
        n: 2,
        title: 'Arms rise to the chest',
        detail: 'Float both hands up to chest height, palms facing down, as if lifting the last of the tide.',
        breath: 'Inhale slowly',
      },
      {
        n: 3,
        title: 'Cross the wrists gently',
        detail: 'Let the wrists cross softly in front of the chest, like a quiet bow.',
        breath: 'Hold softly for a moment',
      },
      {
        n: 4,
        title: 'Press down slowly',
        detail:
          'Turn the palms down and let the hands sink slowly, all the way to the sides, as the breath drains out.',
        breath: 'Exhale long, slow, and complete',
      },
      {
        n: 5,
        title: 'Rest in stillness',
        detail: 'Stand quietly for three breaths. Carry the calm with you as you step back into your day.',
        breath: 'Breathe naturally',
      },
    ],
    keyframes: [
      kf(3200, 'Stand in stillness', 'inhale', p({}), 1),
      kf(
        6000,
        'Arms rise to the chest',
        'inhale',
        p({ shoulderL: 56, shoulderR: 56, elbowL: 18, elbowR: 18 }),
        2,
      ),
      kf(
        3600,
        'Cross the wrists gently',
        'hold',
        p({ shoulderL: 46, shoulderR: 46, elbowL: 46, elbowR: 46 }),
        3,
      ),
      kf(7000, 'Press down slowly', 'exhale', p({ shoulderL: 10, shoulderR: 10, elbowL: 12, elbowR: 12 }), 4),
      kf(4200, 'Rest in stillness', 'rest', p({}), 5),
    ],
    tips: [
      'Make the final exhale the longest breath of the session.',
      'Notice the weight settling through the feet — let the day soften too.',
      'A moment of stillness after practice is part of the practice.',
    ],
    commonMistakes: [
      'Rushing the last press-down — this exhale is the point of the whole form.',
      'Walking away immediately — give yourself three quiet breaths first.',
    ],
    audio: '/audio/closing-form.mp3',
    script:
      'And now, the Closing Form. Stand with your feet shoulder-width apart, arms hanging, eyes soft. Notice how the body feels after your practice. Take one full, easy breath. Then, as you inhale, float both hands up to chest height, palms facing down, as if lifting the last of the tide. Let the wrists cross softly in front of your chest, like a quiet bow — and hold there for a gentle moment. Then turn the palms down, and as you exhale, let the hands sink slowly, all the way to your sides, with the longest, slowest, most complete breath of the session. Stand quietly for three breaths. Feel the weight settling through your feet. Carry the calm with you as you step back into your day. Inhale as the arms rise, exhale as they sink — that is the whole of it. This is a simplified relaxation practice, not a substitute for instruction from a certified Tai Chi teacher. Thank you for practicing. The sand remembers every footprint — and so does your body.',
  },
];

export { LESSONS };
export const LESSON_SLUGS: readonly string[] = LESSONS.map((l) => l.slug);

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getNextLesson(slug: string): Lesson | undefined {
  const i = LESSONS.findIndex((l) => l.slug === slug);
  if (i === -1) return undefined;
  return LESSONS[i + 1];
}

/** AUDIO_MANIFEST mirrors public/audio/*.mp3 so integrity checks can be automated. */
export const AUDIO_MANIFEST: readonly string[] = LESSONS.filter((l) => l.audio !== null).map(
  (l) => l.audio as string,
);
