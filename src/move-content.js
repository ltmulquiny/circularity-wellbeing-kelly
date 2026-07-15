// Calisthenics progression ladders: 6 fundamentals x 5 levels each.
// Each level has two variants (A/B) — same difficulty, different exercise —
// so the daily circuit rotates for muscle variety across the week.
// Gym cards: 3 static push/pull/legs sessions, deliberately unchanging.

function v(name, target, cues) {
  return { name, target, cues };
}

export const LADDERS = {
  push: {
    label: 'Push',
    icon: 'push',
    levels: [
      {
        variants: [
          v('Wall push-up', '3 × 12–15', ['Hands shoulder-width on the wall', 'Body stays in one straight line']),
          v('Knee push-up', '3 × 10–12', ['Knees, hips, shoulders in a line', 'Lower until chest nears the floor']),
        ],
      },
      {
        variants: [
          v('Incline push-up', '3 × 10–12', ['Hands on a bench or step', 'Elbows ~45° from your torso']),
          v('Wide-hand incline push-up', '3 × 10–12', ['Hands wider than shoulders', 'Keep hips from sagging']),
        ],
      },
      {
        variants: [
          v('Push-up', '3 × 8–12', ['Straight line head to heels', 'Full lockout at the top']),
          v('Diamond push-up', '3 × 6–10', ['Hands together under chest', 'Elbows track close to the body']),
        ],
      },
      {
        variants: [
          v('Decline push-up', '3 × 8–10', ['Feet elevated on a bench', 'Control the descent, no bouncing']),
          v('Wide decline push-up', '3 × 8–10', ['Feet elevated, hands wide', 'Keep core braced throughout']),
        ],
      },
      {
        variants: [
          v('Archer push-up', '3 × 5–8 per side', ['One arm bends, one stays straight', 'Shift weight smoothly side to side']),
          v('Pseudo-planche push-up', '3 × 5–8', ['Hands by your hips, lean forward', 'Round shoulders slightly forward']),
        ],
      },
    ],
  },
  pull: {
    label: 'Pull',
    icon: 'pull',
    levels: [
      {
        variants: [
          v('Scapular pulls', '3 × 10', ['Hang and shrug shoulders down', 'No elbow bend — shoulders only']),
          v('Dead hang shrugs', '3 × 10', ['Relax fully, then pull shoulder blades down', 'Keep grip steady throughout']),
        ],
      },
      {
        variants: [
          v('Inverted row (steep)', '3 × 8–12', ['Body straight, chest to the bar', 'Squeeze shoulder blades together']),
          v('Wide-grip inverted row', '3 × 8–12', ['Hands wider than shoulders', 'Pull elbows down and back']),
        ],
      },
      {
        variants: [
          v('Negative pull-up', '3 × 5 (slow)', ['Jump or step to the top', 'Lower for a slow 4–5 count']),
          v('Negative chin-up', '3 × 5 (slow)', ['Palms facing you at the top', 'Lower under control, no dropping']),
        ],
      },
      {
        variants: [
          v('Pull-up', '3 × 5–8', ['Full hang to chin over the bar', 'Avoid kipping or swinging']),
          v('Chin-up', '3 × 5–8', ['Palms facing you, shoulder-width', 'Drive elbows down to rise']),
        ],
      },
      {
        variants: [
          v('Archer pull-up', '3 × 3–5 per side', ['One arm bends, one stays extended', 'Keep the torso from twisting']),
          v('Wide-grip pull-up', '3 × 5–8', ['Hands well outside shoulders', 'Chest leads on the way up']),
        ],
      },
    ],
  },
  squat: {
    label: 'Squat',
    icon: 'squat',
    levels: [
      {
        variants: [
          v('Chair-assisted squat', '3 × 12–15', ['Lightly touch the chair for balance', 'Knees track over your toes']),
          v('Wall sit', '3 × 20–30s', ['Back flat against the wall', 'Thighs roughly parallel to the floor']),
        ],
      },
      {
        variants: [
          v('Bodyweight squat', '3 × 15–20', ['Sit hips back and down', 'Chest stays tall throughout']),
          v('Sumo squat', '3 × 15–20', ['Feet wide, toes turned out', 'Knees track in line with toes']),
        ],
      },
      {
        variants: [
          v('Split squat', '3 × 10 per leg', ['Long stance, back heel lifted', 'Drop straight down, not forward']),
          v('Reverse lunge', '3 × 10 per leg', ['Step back, lower the back knee', 'Push through the front heel to rise']),
        ],
      },
      {
        variants: [
          v('Bulgarian split squat', '3 × 8 per leg', ['Rear foot elevated behind you', 'Front knee tracks over the foot']),
          v('Curtsy lunge', '3 × 8 per leg', ['Step back and across', 'Keep hips square to the front']),
        ],
      },
      {
        variants: [
          v('Pistol squat (assisted)', '3 × 5 per leg', ['Hold something light for balance', 'Other leg stays lifted, straight-ish']),
          v('Shrimp squat (assisted)', '3 × 5 per leg', ['Hold the rear foot behind you', 'Lower slow and controlled']),
        ],
      },
    ],
  },
  hinge: {
    label: 'Hinge',
    icon: 'hinge',
    levels: [
      {
        variants: [
          v('Glute bridge', '3 × 15', ['Push through your heels', 'Squeeze glutes at the top']),
          v('Frog pump', '3 × 15', ['Soles of the feet together', 'Small, controlled pulses at the top']),
        ],
      },
      {
        variants: [
          v('Single-leg glute bridge', '3 × 10 per leg', ['One foot planted, one lifted', 'Keep hips level, no rotating']),
          v('March glute bridge', '3 × 10 per leg', ['Hold the bridge, march knees up', 'Hips stay still as legs move']),
        ],
      },
      {
        variants: [
          v('Bodyweight good-morning', '3 × 12', ['Hinge at the hips, flat back', 'Slight knee bend, hips push back']),
          v('Hip hinge reach', '3 × 12', ['Reach hands toward your feet', 'Chest and hips move as one unit']),
        ],
      },
      {
        variants: [
          v('Single-leg RDL', '3 × 8 per leg', ['Hinge forward, back leg lifts', 'Hips stay square to the floor']),
          v('Single-leg good-morning', '3 × 8 per leg', ['Standing leg has a soft bend', 'Control the lowering phase']),
        ],
      },
      {
        variants: [
          v('Nordic curl negative', '3 × 5', ['Anchor ankles, kneel tall', 'Lower yourself forward, slow and braced']),
          v('Sliding leg curl', '3 × 8', ['Heels on a slide or towel', 'Curl heels in, driving hips up']),
        ],
      },
    ],
  },
  core: {
    label: 'Core',
    icon: 'core',
    levels: [
      {
        variants: [
          v('Dead bug', '3 × 10 per side', ['Low back stays pressed down', 'Opposite arm and leg move together']),
          v('Bird dog', '3 × 10 per side', ['Reach long, don’t arch the back', 'Move slow, pause at full extension']),
        ],
      },
      {
        variants: [
          v('Plank', '3 × 30–45s', ['Straight line, ribs pulled down', 'Squeeze glutes to stop sagging']),
          v('Side plank', '3 × 20–30s per side', ['Stack shoulders, hips, and feet', 'Lift hips as high as you can']),
        ],
      },
      {
        variants: [
          v('Hollow body hold', '3 × 20–30s', ['Low back pressed to the floor', 'Arms and legs long, ribs down']),
          v('Reverse crunch', '3 × 12', ['Curl hips off the floor', 'Control the lower, no swinging']),
        ],
      },
      {
        variants: [
          v('L-sit tuck', '3 × 15–20s', ['Knees to chest, hips lifted', 'Push down through straight arms']),
          v('V-up', '3 × 10', ['Reach hands to toes at the top', 'Keep the movement slow and controlled']),
        ],
      },
      {
        variants: [
          v('L-sit', '3 × 10–15s', ['Legs straight out in front', 'Shoulders down, away from ears']),
          v('Dragon flag negative', '3 × 5', ['Shoulders anchored, body rigid', 'Lower as slowly as you can control']),
        ],
      },
    ],
  },
  hang: {
    label: 'Hang',
    icon: 'hang',
    levels: [
      {
        variants: [
          v('Dead hang', '3 × 15–20s', ['Relax into a full hang', 'Shoulders can shrug up — that’s fine here']),
          v('Scapular hang', '3 × 15–20s', ['Pull shoulder blades down slightly', 'Keep arms straight throughout']),
        ],
      },
      {
        variants: [
          v('Dead hang (longer)', '3 × 30–45s', ['Steady grip, easy breathing', 'Reset your grip if it slips']),
          v('Active hang', '3 × 20–30s', ['Shoulders pulled down and back', 'Ribs stay pulled down, not flared']),
        ],
      },
      {
        variants: [
          v('Active hang', '3 × 20–30s', ['Shoulders engaged, not passive', 'Slight hollow body under you']),
          v('Shoulder taps hang', '3 × 10 taps', ['Tap one shoulder, then the other', 'Keep hips still while tapping']),
        ],
      },
      {
        variants: [
          v('Single-arm assisted hang', '3 × 10s per side', ['Other hand rests lightly nearby', 'Keep the hanging shoulder engaged']),
          v('Offset-grip hang', '3 × 15–20s per side', ['One hand higher than the other', 'Weight favors the lower arm']),
        ],
      },
      {
        variants: [
          v('Single-arm hang', '3 × 5s per side', ['Full weight on one arm', 'Brace your core to limit swinging']),
          v('One-arm pull attempt (negative)', '3 × 3 per side', ['Assist to the top, one arm leads down', 'Lower as slow as control allows']),
        ],
      },
    ],
  },
};

export const MOVEMENT_ORDER = ['push', 'pull', 'squat', 'hinge', 'core', 'hang'];

export const GYM_CARDS = {
  push: {
    label: 'Push',
    exercises: [
      { name: 'Barbell Bench Press', target: '4 × 6–8', icon: 'push', cues: ['Shoulder blades pinched and set', 'Bar path stays over the chest/shoulders'] },
      { name: 'Overhead Press', target: '3 × 8–10', icon: 'push', cues: ['Brace the core, glutes tight', 'Bar travels in a straight vertical line'] },
      { name: 'Incline Dumbbell Press', target: '3 × 10–12', icon: 'push', cues: ['Bench at ~30°', 'Control the dumbbells down, no bounce'] },
      { name: 'Lateral Raise', target: '3 × 12–15', icon: 'push', cues: ['Lead with the elbows, not the hands', 'Stop around shoulder height'] },
      { name: 'Triceps Pushdown', target: '3 × 10–12', icon: 'push', cues: ['Elbows pinned to your sides', 'Full extension without locking hard'] },
      { name: 'Dips', target: '3 × AMRAP', icon: 'push', cues: ['Slight forward lean for chest focus', 'Lower until a stretch, not pain'] },
    ],
  },
  pull: {
    label: 'Pull',
    exercises: [
      { name: 'Deadlift', target: '3 × 5', icon: 'hinge', cues: ['Bar close to the shins', 'Flat back, hips and chest rise together'] },
      { name: 'Pull-up', target: '4 × AMRAP', icon: 'pull', cues: ['Full hang to chin over the bar', 'Avoid kipping or swinging'] },
      { name: 'Barbell Row', target: '3 × 8–10', icon: 'pull', cues: ['Hinge forward, flat back', 'Pull to the lower ribs, elbows back'] },
      { name: 'Lat Pulldown', target: '3 × 10–12', icon: 'pull', cues: ['Lean back slightly, chest up', 'Pull to the upper chest, control the return'] },
      { name: 'Face Pull', target: '3 × 15', icon: 'pull', cues: ['Pull to eye level', 'Rotate hands so thumbs point back'] },
      { name: 'Barbell Curl', target: '3 × 10–12', icon: 'curl', cues: ['Elbows stay pinned at your sides', 'No swinging — control the lower']  },
    ],
  },
  legs: {
    label: 'Legs',
    exercises: [
      { name: 'Back Squat', target: '4 × 6–8', icon: 'squat', cues: ['Brace before descending', 'Knees track over your toes']  },
      { name: 'Romanian Deadlift', target: '3 × 8–10', icon: 'hinge', cues: ['Soft knees, hinge from the hips', 'Bar stays close to your legs']  },
      { name: 'Leg Press', target: '3 × 10–12', icon: 'squat', cues: ['Feet shoulder-width on the platform', 'Don’t let your lower back round off the pad']  },
      { name: 'Walking Lunge', target: '3 × 10 per leg', icon: 'squat', cues: ['Long stride, drop the back knee', 'Push through the front heel to step through']  },
      { name: 'Leg Curl', target: '3 × 12', icon: 'hinge', cues: ['Hips stay pressed down', 'Squeeze at the top, control the return']  },
      { name: 'Calf Raise', target: '4 × 15', icon: 'calf', cues: ['Rise onto the balls of your feet', 'Pause briefly at the top']  },
    ],
  },
};

export const GYM_ORDER = ['push', 'pull', 'legs'];
