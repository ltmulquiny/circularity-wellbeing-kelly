// Stoic content: 7 weekly themes x 7 daily quotes, original phrasing.
// Cycle repeats; v1 reuses the same 7 lines per theme on repeat cycles.

export const THEMES = [
  {
    id: 'dichotomy-of-control',
    name: 'Dichotomy of Control',
    strapline: 'Sort what is yours from what is not.',
    journal: {
      morning: 'Name one thing today that is fully within your control.',
      eveningThemed: 'Where did something outside your control try to disturb you today, and how did you respond?',
    },
    closing: [
      'The day is finished. What was yours to do, you did.',
      'What wasn’t yours to control, let it go now.',
      'Nothing left to hold onto tonight.',
    ],
    quotes: [
      {
        line: 'Judge only what is yours to judge, and the rest loses its grip on you.',
        reflection: 'Your opinions, choices, and effort belong to you. The weather, other people’s moods, and yesterday’s mistakes don’t. Spend your attention on the first pile.',
      },
      {
        line: 'A thing can only disturb you if you hand it the power to.',
        reflection: 'Events are neutral until you assign them meaning. Notice the moment you assign it — that’s where your freedom lives.',
      },
      {
        line: 'Complain about what’s outside your control, and you’ve already lost twice.',
        reflection: 'Once for the event, once for the wasted energy resisting it. Redirect that energy toward your response instead.',
      },
      {
        line: 'You do not control the outcome. You control the aim.',
        reflection: 'Effort, honesty, and care are yours to give fully. What comes back is not yours to demand.',
      },
      {
        line: 'Release your grip on what was never yours to hold.',
        reflection: 'Other people’s choices, the past, tomorrow’s weather — none of it was ever in your hands. Holding tighter only tires you.',
      },
      {
        line: 'Freedom is not getting what you want. It is not needing what you can’t have.',
        reflection: 'Wanting less from the world outside your control leaves more room for wanting well from the world inside it.',
      },
      {
        line: 'Between the event and your reaction, there is a door. Walk through it slowly.',
        reflection: 'The pause before responding is the one part of the day that is entirely yours. Use it.',
      },
    ],
  },
  {
    id: 'amor-fati',
    name: 'Amor Fati',
    strapline: 'Love the whole of what happens, not just the parts you’d have chosen.',
    journal: {
      morning: 'What part of today, even if you didn’t choose it, can you choose to meet well?',
      eveningThemed: 'What happened today that you wouldn’t have chosen — where did adversity show up, and how did you meet it?',
    },
    closing: [
      'Today happened exactly as it happened.',
      'You didn’t have to love all of it. Only to have met it.',
      'Let it be enough.',
    ],
    quotes: [
      {
        line: 'Do not wish that things were different. Wish that you meet them well.',
        reflection: 'You can’t edit the day that already happened. You can still choose how you stand inside it.',
      },
      {
        line: 'What happens to you is raw material. What you make of it is the art.',
        reflection: 'The same event can become a wound you carry or a skill you build. The material doesn’t decide which — you do.',
      },
      {
        line: 'Say yes to this exact day, even the part you didn’t order.',
        reflection: 'Resisting what already happened is a fight you can’t win. Working with it is the only fight worth having.',
      },
      {
        line: 'The obstacle arrived on schedule. So did your capacity to meet it.',
        reflection: 'Difficulty and readiness tend to travel together, even when readiness is hard to feel in the moment.',
      },
      {
        line: 'Nothing has gone wrong. Something has simply happened.',
        reflection: '“Wrong” is a story you add afterward. Try setting the story down and looking at the bare event again.',
      },
      {
        line: 'Love the whole of it — not the parts you’d have chosen, all of it.',
        reflection: 'A life edited down to only the comfortable parts isn’t a fuller life. It’s a smaller one.',
      },
      {
        line: 'This, too, is something to work with, not something to escape.',
        reflection: 'Escape spends energy avoiding. Working with it spends the same energy building something.',
      },
    ],
  },
  {
    id: 'voluntary-discomfort',
    name: 'Voluntary Discomfort',
    strapline: 'Practice hardship on purpose, so it can’t surprise you.',
    journal: {
      morning: 'What small discomfort could you choose on purpose today?',
      eveningThemed: 'Where did adversity show up today, and did meeting it on purpose — or by surprise — change how you handled it?',
    },
    closing: [
      'Whatever was hard today already made you a little more ready.',
      'You don’t need to carry it any further tonight.',
      'Rest is also part of the practice.',
    ],
    quotes: [
      {
        line: 'Choose the harder seat sometimes, so the hard days don’t choose you.',
        reflection: 'A little deliberate discomfort — cold water, an early start, a plain meal — keeps your baseline for coping wide.',
      },
      {
        line: 'Comfort, unpracticed against, becomes the thing you fear losing most.',
        reflection: 'The tighter you cling to ease, the more even small setbacks feel like disasters. Loosen the grip on purpose.',
      },
      {
        line: 'Rehearse the loss before it arrives, and it arrives smaller.',
        reflection: 'This isn’t pessimism. It’s taking the edge off surprise so you can act instead of freeze.',
      },
      {
        line: 'What you can live without, you no longer fear losing.',
        reflection: 'Try a day with one fewer comfort. Notice how little actually changes in you.',
      },
      {
        line: 'The body that has been mildly cold is not afraid of a draft.',
        reflection: 'Small, chosen hardships build a kind of confidence that easy days never can.',
      },
      {
        line: 'Ease is a fine reward. It is a poor teacher.',
        reflection: 'Growth tends to live just on the far side of comfortable. Visit that edge on purpose sometimes.',
      },
      {
        line: 'Train for the winter in summer, and winter loses its power over you.',
        reflection: 'The best time to build resilience is before you need it, not during the emergency.',
      },
    ],
  },
  {
    id: 'the-obstacle-is-the-way',
    name: 'The Obstacle Is the Way',
    strapline: 'What blocks the path can become the path.',
    journal: {
      morning: 'What obstacle are you facing right now that might actually be pointing you somewhere useful?',
      eveningThemed: 'Where did an obstacle show up today, and what did it force you to find in yourself?',
    },
    closing: [
      'Whatever stood in your way today, you’re still standing.',
      'The path continues tomorrow. Tonight, it ends here.',
      'Set the obstacle down.',
    ],
    quotes: [
      {
        line: 'The blocked path is not the end of the road. It is a different road.',
        reflection: 'When the direct route closes, look for what the obstacle is actually offering instead of only what it took.',
      },
      {
        line: 'Turn the obstacle over. There is usually a handle on the other side.',
        reflection: 'Most problems have an angle that makes them liftable. Keep turning it until you find that angle.',
      },
      {
        line: 'What stands in the way becomes the way.',
        reflection: 'The obstacle isn’t separate from your progress. Often, working through it is the progress.',
      },
      {
        line: 'A fire consumes fuel and grows brighter for it. Be like the fire.',
        reflection: 'Difficulty can be treated as fuel rather than damage — something the effort burns and grows from.',
      },
      {
        line: 'The obstacle tests the plan. It rarely ends it.',
        reflection: 'Most setbacks call for a revision, not a surrender. Revise, then continue.',
      },
      {
        line: 'You were not promised an easy path. You were promised the capacity to walk hard ones.',
        reflection: 'The capacity was built for exactly this kind of day. Trust it a little more than the difficulty.',
      },
      {
        line: 'Every obstacle is an instructor that skips the introductions.',
        reflection: 'The lesson is rarely gentle at first contact. Stay long enough to hear what it’s teaching.',
      },
    ],
  },
  {
    id: 'the-view-from-above',
    name: 'The View from Above',
    strapline: 'Zoom out until today’s weight finds its true size.',
    journal: {
      morning: 'Zoom out for a moment — what matters today when you look at it from a year from now?',
      eveningThemed: 'Where did adversity show up today, and how did it look once you stepped back from it?',
    },
    closing: [
      'From far enough away, today is a single, small point of light.',
      'Let the distance in.',
      'It was smaller than it felt.',
    ],
    quotes: [
      {
        line: 'Rise above the moment and look down at it. Most days shrink from up there.',
        reflection: 'Picture today from far enough away — a year, a decade, a life. Scale usually does more good than reasoning.',
      },
      {
        line: 'The whole earth is a single point. Your worry occupies a smaller point still.',
        reflection: 'This isn’t about making your problems small and unimportant. It’s about seeing them at their real size.',
      },
      {
        line: 'From high enough, the argument you’re replaying looks like weather passing over a map.',
        reflection: 'Distance doesn’t erase the event. It just strips away the part of it that was never real — the story you kept adding.',
      },
      {
        line: 'Every rushed morning has happened to every person who ever lived. You are in good company.',
        reflection: 'Zooming out in time works as well as zooming out in space. You are one point in a very long, very crowded line.',
      },
      {
        line: 'Seen from the mountain, the anthill’s argument is just movement.',
        reflection: 'Close up, disputes feel enormous. From a small distance, most of them are just two people moving in slightly different directions.',
      },
      {
        line: 'Widen the frame until the crisis fits inside a single afternoon.',
        reflection: 'Ask what this will matter in a week, a year, ten years. Let the honest answer resize the feeling.',
      },
      {
        line: 'The view from above costs nothing and returns your sense of scale.',
        reflection: 'It’s a free tool, always available, that mostly just requires remembering to use it.',
      },
    ],
  },
  {
    id: 'memento-mori',
    name: 'Memento Mori',
    strapline: 'Remember the ending, and the middle gets clearer.',
    journal: {
      morning: 'If today were numbered, what would you make sure to do in it?',
      eveningThemed: 'Where did adversity show up today, and how did remembering the time you have change how you met it?',
    },
    closing: [
      'One more of the numbered days, spent.',
      'Let tonight be complete in itself.',
      'Tomorrow is not owed. Rest anyway.',
    ],
    quotes: [
      {
        line: 'You could leave this life right now. Let that set the terms for how you spend the next hour.',
        reflection: 'Not morbid — clarifying. Time’s limit is what makes any of it worth paying attention to.',
      },
      {
        line: 'The days are not unlimited. Spend today like it’s one of the numbered ones, because it is.',
        reflection: 'Scarcity is what gives a resource value. Time is the scarcest one you hold.',
      },
      {
        line: 'You do not have a spare life waiting once this one is used carefully enough.',
        reflection: 'The current one is the only draft. That’s worth remembering before postponing something that matters.',
      },
      {
        line: 'Death is not waiting at the end of the road. It walks beside you the whole way.',
        reflection: 'Keeping it in view isn’t fear. It’s what keeps trivial things from crowding out real ones.',
      },
      {
        line: 'Ask what you would do today if you knew the number of days left. Then do more of that.',
        reflection: 'You don’t need the actual number to benefit from the question.',
      },
      {
        line: 'What you keep putting off assumes a tomorrow that was never guaranteed to you.',
        reflection: 'The guarantee was never there. Acting today doesn’t require it to be.',
      },
      {
        line: 'A short life, well used, is longer than a long one wasted.',
        reflection: 'Length is not the only measure. Attention and use are the other half of the equation.',
      },
    ],
  },
  {
    id: 'virtue-as-the-only-good',
    name: 'Virtue as the Only Good',
    strapline: 'Character is the one thing that’s always fully yours.',
    journal: {
      morning: 'What would ‘acting well’ look like in the hardest part of today?',
      eveningThemed: 'Where did adversity show up today, and did your response reflect the person you want to be?',
    },
    closing: [
      'However today went, you can let the outcome rest.',
      'What mattered was how you met it, and that’s already done.',
      'Let the rest go quiet.',
    ],
    quotes: [
      {
        line: 'Wealth, praise, and comfort are welcome guests. They are not the point of the house.',
        reflection: 'Enjoy what comes without needing it to stay. Build the house around something sturdier than guests.',
      },
      {
        line: 'A good act is complete the moment it’s done, whether or not anyone saw it.',
        reflection: 'Outcomes and applause are extras. The doing of the thing well is where the actual value sits.',
      },
      {
        line: 'You cannot always choose what happens. You can always choose to act well inside it.',
        reflection: 'This is the one door that never locks, no matter how bad the room around it gets.',
      },
      {
        line: 'Character is the only possession that survives every kind of loss.',
        reflection: 'Money, status, and health can all be taken by circumstance. How you meet that taking cannot be.',
      },
      {
        line: 'Do the right thing quietly. Let the wrong things stay loud without you.',
        reflection: 'Virtue rarely needs an audience to be worth doing. Often it works better without one.',
      },
      {
        line: 'Ask not what the day gives you, but what kind of person you’ll be inside it.',
        reflection: 'The day’s content is mostly out of your hands. Who you are while it happens is not.',
      },
      {
        line: 'Everything else is negotiable. Acting well is not up for trade.',
        reflection: 'When priorities conflict, this is the tie-breaker that keeps the rest in proportion.',
      },
    ],
  },
];

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
// Epoch: a Monday, used as week 0 / day 0 reference for the cycle.
const EPOCH = Date.UTC(2024, 0, 1); // 2024-01-01 is a Monday

function dayIndexUTC(date) {
  const d = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor((d - EPOCH) / (24 * 60 * 60 * 1000));
}

export function getThemeForDate(date = new Date()) {
  const dayIdx = dayIndexUTC(date);
  const weekIdx = Math.floor(dayIdx / 7);
  const theme = THEMES[((weekIdx % THEMES.length) + THEMES.length) % THEMES.length];
  const quoteIdx = ((dayIdx % 7) + 7) % 7;
  return {
    theme,
    quote: theme.quotes[quoteIdx],
    weekIdx,
    dayIdx,
  };
}

// Wind-down scripts: extended-exhale breathwork lines + body-settling lines.
// Several variants so the ritual doesn't feel identical every night; the
// closing reflection (phase 1) still comes from the week's theme above.
const WIND_DOWN_SCRIPTS = [
  {
    breath: [
      'Let your exhale run longer than your inhale.',
      'In through the nose. Out slowly, longer than feels necessary.',
      'There’s nowhere to be but here, breathing.',
      'Each breath a little slower than the last.',
    ],
    settle: [
      'Let your jaw unclench.',
      'Let your shoulders drop away from your ears.',
      'Let your hands go heavy.',
      'Let your legs go heavy.',
      'Let the mattress hold all of your weight.',
      'Nothing left to do tonight.',
    ],
  },
  {
    breath: [
      'Breathe in gently. Let the exhale empty you out.',
      'No need to rush the breath. It already knows the way.',
      'Follow the air out further than usual.',
      'Slower now. And slower still.',
    ],
    settle: [
      'Soften the space between your eyebrows.',
      'Let your chest rise and fall on its own.',
      'Let your breathing get quiet.',
      'Let your thoughts get quiet too.',
      'You don’t have to follow them anywhere.',
      'Just this. Just now.',
    ],
  },
  {
    breath: [
      'Long inhale. Longer exhale.',
      'Let your body know it’s safe to slow down.',
      'The out-breath is where the rest lives.',
      'Keep letting it out, a little past comfortable.',
    ],
    settle: [
      'Feel the weight of your body where you’re lying.',
      'Let your feet go still.',
      'Let your hands uncurl.',
      'Let your breathing find its own quiet rhythm.',
      'There’s no next thing tonight.',
      'Only this, and then sleep.',
    ],
  },
];

export function getWindDownScript(date = new Date()) {
  const { theme, dayIdx } = getThemeForDate(date);
  const variant = WIND_DOWN_SCRIPTS[((dayIdx % WIND_DOWN_SCRIPTS.length) + WIND_DOWN_SCRIPTS.length) % WIND_DOWN_SCRIPTS.length];
  return {
    closing: theme.closing,
    breath: variant.breath,
    settle: variant.settle,
  };
}
