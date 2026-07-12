// Calisthenics progression ladders: 6 fundamentals x 5 levels each.
// Gym cards: 3 static push/pull/legs sessions, deliberately unchanging.

export const LADDERS = {
  push: {
    label: 'Push',
    levels: [
      { name: 'Wall push-up', target: '3 × 12–15' },
      { name: 'Incline push-up', target: '3 × 10–12' },
      { name: 'Push-up', target: '3 × 8–12' },
      { name: 'Decline push-up', target: '3 × 8–10' },
      { name: 'Archer push-up', target: '3 × 5–8 per side' },
    ],
  },
  pull: {
    label: 'Pull',
    levels: [
      { name: 'Scapular pulls', target: '3 × 10' },
      { name: 'Inverted row', target: '3 × 8–12' },
      { name: 'Negative pull-up', target: '3 × 5 (slow)' },
      { name: 'Pull-up', target: '3 × 5–8' },
      { name: 'Archer pull-up', target: '3 × 3–5 per side' },
    ],
  },
  squat: {
    label: 'Squat',
    levels: [
      { name: 'Chair-assisted squat', target: '3 × 12–15' },
      { name: 'Bodyweight squat', target: '3 × 15–20' },
      { name: 'Split squat', target: '3 × 10 per leg' },
      { name: 'Bulgarian split squat', target: '3 × 8 per leg' },
      { name: 'Pistol squat (assisted)', target: '3 × 5 per leg' },
    ],
  },
  hinge: {
    label: 'Hinge',
    levels: [
      { name: 'Glute bridge', target: '3 × 15' },
      { name: 'Single-leg glute bridge', target: '3 × 10 per leg' },
      { name: 'Bodyweight good-morning', target: '3 × 12' },
      { name: 'Single-leg RDL', target: '3 × 8 per leg' },
      { name: 'Nordic curl negative', target: '3 × 5' },
    ],
  },
  core: {
    label: 'Core',
    levels: [
      { name: 'Dead bug', target: '3 × 10 per side' },
      { name: 'Plank', target: '3 × 30–45s' },
      { name: 'Hollow body hold', target: '3 × 20–30s' },
      { name: 'L-sit tuck', target: '3 × 15–20s' },
      { name: 'L-sit', target: '3 × 10–15s' },
    ],
  },
  hang: {
    label: 'Hang',
    levels: [
      { name: 'Dead hang', target: '3 × 15–20s' },
      { name: 'Dead hang (longer)', target: '3 × 30–45s' },
      { name: 'Active hang', target: '3 × 20–30s' },
      { name: 'Single-arm assisted hang', target: '3 × 10s per side' },
      { name: 'Single-arm hang', target: '3 × 5s per side' },
    ],
  },
};

export const MOVEMENT_ORDER = ['push', 'pull', 'squat', 'hinge', 'core', 'hang'];

export const GYM_CARDS = {
  push: {
    label: 'Push',
    exercises: [
      { name: 'Barbell Bench Press', target: '4 × 6–8' },
      { name: 'Overhead Press', target: '3 × 8–10' },
      { name: 'Incline Dumbbell Press', target: '3 × 10–12' },
      { name: 'Lateral Raise', target: '3 × 12–15' },
      { name: 'Triceps Pushdown', target: '3 × 10–12' },
      { name: 'Dips', target: '3 × AMRAP' },
    ],
  },
  pull: {
    label: 'Pull',
    exercises: [
      { name: 'Deadlift', target: '3 × 5' },
      { name: 'Pull-up', target: '4 × AMRAP' },
      { name: 'Barbell Row', target: '3 × 8–10' },
      { name: 'Lat Pulldown', target: '3 × 10–12' },
      { name: 'Face Pull', target: '3 × 15' },
      { name: 'Barbell Curl', target: '3 × 10–12' },
    ],
  },
  legs: {
    label: 'Legs',
    exercises: [
      { name: 'Back Squat', target: '4 × 6–8' },
      { name: 'Romanian Deadlift', target: '3 × 8–10' },
      { name: 'Leg Press', target: '3 × 10–12' },
      { name: 'Walking Lunge', target: '3 × 10 per leg' },
      { name: 'Leg Curl', target: '3 × 12' },
      { name: 'Calf Raise', target: '4 × 15' },
    ],
  },
};

export const GYM_ORDER = ['push', 'pull', 'legs'];
