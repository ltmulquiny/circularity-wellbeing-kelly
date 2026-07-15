// Daily curiosity cards: short, original 1-2 minute reads. Explicitly not
// part of the loop — no ring credit, no streak, no pressure. One card
// surfaces per day, weighted toward the week's Stoic theme when a matching
// card exists, otherwise drawn from the general pool.

export const CATEGORY_LABELS = {
  stoic: 'Stoic Depth',
  microbiome: 'Microbiome & Nutrition',
  breath: 'Breath & Nervous System',
  movement: 'Movement & Longevity',
  sleep: 'Sleep Science',
};

export const CURIOSITY_CARDS = [
  // ---- Stoic depth, one per weekly theme ----
  {
    id: 'stoic-dichotomy',
    category: 'stoic',
    themeId: 'dichotomy-of-control',
    title: 'The Oldest Filter',
    body: 'Epictetus opened his handbook with a single sort: some things are up to us, some are not. Our judgments, choices, and effort belong to us. Our body, reputation, and other people’s opinions do not — even when they feel like ours. This isn’t resignation. It’s a filter that saves enormous energy. Most daily suffering comes from treating an "not up to us" thing as though it were "up to us" — demanding a delayed flight leave on time, a stranger think well of us, yesterday go differently. The Stoics weren’t telling you to stop caring. They were telling you where to aim your caring so it actually pays off. Try the filter on one frustration today: sort it into "mine to work on" or "not mine to hold," and notice which pile does more of the gripping.',
  },
  {
    id: 'stoic-amor-fati',
    category: 'stoic',
    themeId: 'amor-fati',
    title: 'Loving It Anyway',
    body: 'Nietzsche borrowed the phrase, but the Stoics lived it first: amor fati, love of fate. Not "this is fine" through gritted teeth — an actual reframe, where what happened becomes raw material rather than an insult. Marcus Aurelius wrote that the impediment to action advances action; what stands in the way becomes the way. This isn’t about pretending hard things are good. It’s about refusing to spend twice: once on the event, again on wishing it were otherwise. The wishing changes nothing about what already happened, and it taxes the energy you need to meet it well. A rough day, a cancelled plan, a wrong turn — each is simply the shape today decided to take. Your only real choice is how you meet that shape, not whether you get a different one.',
  },
  {
    id: 'stoic-voluntary-discomfort',
    category: 'stoic',
    themeId: 'voluntary-discomfort',
    title: 'Practicing the Bad Case',
    body: 'Seneca sometimes ate the plainest food and wore the roughest clothes, on purpose, while wealthy. Not for punishment — for rehearsal. "Is this the condition that I feared?" he’d ask, and usually the answer was: this is bearable. Voluntary discomfort — a cold shower, a skipped meal, a night on the floor — works like a vaccine for anxiety about loss. You can’t actually know your baseline of resilience until you test it somewhere safe. The people who panic hardest when comfort disappears are often the ones who never once chose to go without. This doesn’t mean seeking out suffering for its own sake. It means occasionally choosing the harder, plainer option when nothing is at stake, so the muscle is warm the day something actually is.',
  },
  {
    id: 'stoic-obstacle',
    category: 'stoic',
    themeId: 'the-obstacle-is-the-way',
    title: 'The Obstacle Is the Way',
    body: 'A blocked path, reframed by a Stoic, isn’t only a problem — it’s information about where your effort is actually needed. Marcus Aurelius kept returning to this: the impediment to action advances action. What stands in the way becomes the way. This isn’t optimism dressed up in philosophy. It’s a practical habit of asking a different question when you hit resistance. Instead of "why is this happening to me," ask "what does this particular obstacle make possible that an easy path wouldn’t have." A cancelled meeting frees an hour. A difficult conversation forces clarity you’d have avoided otherwise. A physical setback teaches you what your baseline recovery actually requires. None of this erases the difficulty. It just refuses to let the difficulty be pure loss — insisting, instead, that it’s also raw material.',
  },
  {
    id: 'stoic-view-from-above',
    category: 'stoic',
    themeId: 'the-view-from-above',
    title: 'Zooming Out on Purpose',
    body: 'Marcus Aurelius practiced a mental exercise the Stoics called the "view from above": picture your current worry from the height of a bird, then a mountain, then orbit. Watch the argument, the deadline, the traffic shrink against the scale of a whole life, a whole planet, a whole span of history. It’s not meant to make your problem feel small and therefore unworthy of care — it’s meant to restore proportion. Anxiety often comes from a kind of tunnel vision, where the thing in front of you fills the entire frame. Zooming out doesn’t solve the problem. It just reminds you that you are a person with a whole life happening, not a single crisis with a person attached to it. Try it for ten seconds the next time something feels unbearably large: zoom out until it fits back into proportion.',
  },
  {
    id: 'stoic-memento-mori',
    category: 'stoic',
    themeId: 'memento-mori',
    title: 'Remember You Will Die',
    body: 'Roman generals, at the height of a triumph parade, reportedly had a slave whisper "memento mori" — remember you will die — so success wouldn’t curdle into delusion. The Stoics turned this into a daily practice, not a morbid one: contemplating mortality to sharpen the present rather than to despair over it. If your time is finite and its ending unscheduled, the question "is this worth my hours" gets a lot more useful. Most of what fills a day — a grudge held two extra hours, a scroll session that leaves nothing behind — doesn’t survive that question well. This isn’t a call to constant urgency or achievement. It’s a call to notice, occasionally and deliberately, that the ordinary evening in front of you is not guaranteed, which tends to make it feel less ordinary.',
  },
  {
    id: 'stoic-virtue',
    category: 'stoic',
    themeId: 'virtue-as-the-only-good',
    title: 'The One Thing That’s Always Yours',
    body: 'The Stoics held an unusually strict position: wealth, health, and reputation are "preferred" but not actually good — only virtue, acting well, is good in the full sense. Everything else is negotiable currency; virtue is the one holding that never depreciates in a way that touches who you are. This sounds austere until you notice what it buys you: a foundation that market crashes, diagnoses, and other people’s opinions can’t reach. You can lose your job and still have acted with integrity today. You can be misunderstood and still have told the truth. The practical version isn’t asceticism — it’s a tie-breaker. When priorities conflict and you’re not sure what to protect, protect the part that’s about how you’re showing up, not the part that’s about what you’re getting. That part is the one that’s actually yours to keep.',
  },

  // ---- Microbiome & nutrition ----
  {
    id: 'gut-diversity',
    category: 'microbiome',
    title: 'Diversity, Not Perfection',
    body: 'Your gut hosts an estimated 38 trillion microbial cells — roughly matching your own cell count — and the single best predictor of a healthy microbiome isn’t any one "superfood." It’s diversity. Studies tracking hundreds of people found that eating 30-plus different plant species a week (counting herbs, spices, and legumes, not just vegetables) correlated more strongly with a diverse, resilient gut than any specific diet label. Each plant type feeds slightly different bacterial species, and a more diverse colony tends to be more stable under stress — a bad week of eating knocks it down less, and it recovers faster. This reframes "eat healthy" away from finding the one right food and toward variety as the actual goal. A rotating mix of beans, whole grains, vegetables, nuts, and fermented foods does more for your gut than any single ingredient ever could, however impressive its marketing.',
  },
  {
    id: 'fiber-fermentation',
    category: 'microbiome',
    title: 'What Fiber Actually Does',
    body: 'Fiber doesn’t get digested by you — it gets digested by them. Your gut bacteria ferment fiber into short-chain fatty acids, and one of those, butyrate, is the primary fuel source for the cells lining your colon. Low-fiber diets starve that lining, thinning the mucus layer that normally keeps gut contents separated from your immune system. This is part of why fiber intake correlates with lower inflammation markers well beyond the gut itself — a starved gut lining is a leakier one. Most people eating a typical Western diet get roughly half the fiber their gut bacteria are built to expect. The fix isn’t exotic: oats, lentils, berries, and vegetables with their skins on all count. Since fermentation happens gradually over hours, spreading fiber-rich foods across the day — rather than one large serving — tends to be gentler and more effective than a single big dose.',
  },
  {
    id: 'gut-brain-axis',
    category: 'microbiome',
    title: 'The Gut Writes Back',
    body: 'The vagus nerve carries signals both ways between gut and brain, and the traffic is heavier from gut to brain than the reverse — roughly 80–90% of vagal fibers carry information upward. Gut bacteria produce a meaningful share of the body’s serotonin (mostly acting locally, not directly in the brain, but influencing the signals that do reach it) along with other neuroactive compounds. This is part of the biological basis for what used to sound like folk wisdom: a "gut feeling," butterflies before a hard conversation, appetite loss under stress. The relationship also runs the other way — chronic stress measurably changes gut bacterial composition within days. None of this means mood problems are "just" a gut issue, but it does mean gut health is a legitimate lever for it, not a wellness-industry stretch. Feeding the microbiome well is, in a small but real way, also feeding your nervous system.',
  },
  {
    id: 'fermented-foods',
    category: 'microbiome',
    title: 'Fermentation, Rediscovered',
    body: 'A 2021 Stanford study put fermented foods — yogurt, kefir, kimchi, sauerkraut, kombucha — head to head against a high-fiber diet over ten weeks. The high-fiber group saw little change in gut diversity (fiber alone, without an already-diverse colony to ferment it, has less to work with than expected). The fermented-food group saw measurably increased microbial diversity and a drop in several inflammatory markers, in as little as a few weeks. The likely mechanism: fermented foods deliver live, functioning bacterial strains directly, rather than asking an already-narrow colony to diversify on its own. This doesn’t make fiber pointless — long-term, diverse fiber intake still matters — but it does suggest fermented foods aren’t just a trendy garnish. A small daily serving, a spoon of kimchi or a cup of live-culture yogurt, is one of the more evidence-backed low-effort additions available.',
  },

  // ---- Breath & nervous system ----
  {
    id: 'vagus-exhale',
    category: 'breath',
    title: 'Why the Exhale Calms You',
    body: 'Breathe in, and your heart rate ticks up slightly. Breathe out, and it ticks back down. This is respiratory sinus arrhythmia — a real, measurable link between your breath and your heart rate, mediated by the vagus nerve. A slow, extended exhale amplifies that calming dip, which is the physiological reason "just breathe" isn’t empty advice. Techniques built around a long exhale — a 4-count in, 6-to-8-count out — aren’t placebo; they mechanically shift you from sympathetic (fight-or-flight) dominance toward parasympathetic (rest-and-digest) activity within a couple of breaths. The effect is fast because the vagus nerve responds in real time, not over weeks. This is also why a sigh — two inhales followed by one long exhale — has become a studied technique for rapid stress reduction: it maximizes the exhale-driven calming signal in a single cycle, which is about as fast as biology allows.',
  },
  {
    id: 'nasal-breathing',
    category: 'breath',
    title: 'The Case for Nose Breathing',
    body: 'Breathing through your nose does more than filter dust. Nasal passages produce nitric oxide, which gets carried into the lungs and helps dilate blood vessels there, improving oxygen uptake compared to mouth breathing at rest. Nasal breathing also naturally slows and deepens each breath — it’s harder to over-breathe through a narrower passage — which keeps carbon dioxide levels more stable. That matters more than it sounds: your urge to breathe is triggered mainly by rising CO2, not falling oxygen, and chronically low CO2 from habitual over-breathing (common with mouth breathing) can leave you feeling breathless even with plenty of oxygen available. Athletes and sleep researchers have both taken interest in nasal breathing for these reasons — better oxygen exchange during exercise, and quieter, more stable breathing during sleep, where mouth breathing correlates with more fragmented rest. A simple daily habit: whenever you notice mouth breathing at rest, close your lips and let the nose take over.',
  },
  {
    id: 'breath-rate-hrv',
    category: 'breath',
    title: 'Slow Breathing and Heart Rate Variability',
    body: 'Heart rate variability — the tiny fluctuations in time between heartbeats — is one of the more reliable proxies researchers use for nervous system flexibility. Higher HRV generally tracks with better stress resilience and recovery; it means your system can shift states efficiently rather than getting stuck in overdrive. One of the most consistent ways to raise HRV in the short term is remarkably simple: breathe at roughly six breaths per minute. That pace — about a 5-second inhale, 5-second exhale — happens to closely match a resonance frequency where the breath-driven heart rate oscillation and the body’s natural blood pressure oscillation sync up and amplify each other. This is the actual mechanism behind "coherent breathing" practices, not just a nice round number. Five or ten minutes of paced breathing at this rate, done regularly, has shown measurable effects on baseline HRV over weeks — a rare case where a free, five-minute habit has real data behind it.',
  },

  // ---- Movement & longevity ----
  {
    id: 'zone2-training',
    category: 'movement',
    title: 'The Unglamorous Zone That Builds Engines',
    body: 'Elite endurance athletes spend roughly 80% of their training time at a pace that feels almost too easy — conversational, sustainable for an hour or more, often called "Zone 2." It’s counterintuitive: shouldn’t harder training build more fitness faster? The physiology says otherwise. Zone 2 intensity specifically trains your mitochondria to burn fat efficiently and clear lactate, building the aerobic base that higher-intensity work later draws on. Skip it and train mostly hard, and you build anaerobic capacity without the aerobic foundation underneath it — a car with a powerful engine and a small fuel tank. For everyday fitness, this translates to a simple, sustainable habit: most of your cardio, most weeks, should feel easy enough to hold a conversation. The occasional hard effort still matters, but it works better layered on top of a well-built aerobic base than instead of one.',
  },
  {
    id: 'grip-strength',
    category: 'movement',
    title: 'What Grip Strength Actually Predicts',
    body: 'Grip strength looks like a narrow, almost trivial measurement — how hard can you squeeze a dynamometer. But large longitudinal studies have repeatedly found it to be one of the stronger single predictors of all-cause mortality and disability risk in older adults, often outperforming blood pressure as a screening signal. It’s not that grip strength itself is protective; it’s a proxy for overall muscle mass, neuromuscular function, and general physical resilience, all of which decline together with age (a process called sarcopenia when it becomes clinically significant). The practical takeaway isn’t "train your grip" in isolation — it’s that resistance training broadly, which happens to also maintain grip strength, is protecting something with real stakes: your ability to carry groceries, get up off the floor, and recover from a fall without it becoming a cascading health event. Grip strength is the easy-to-measure tip of a much larger, much more important iceberg.',
  },
  {
    id: 'movement-snacking',
    category: 'movement',
    title: 'Movement Snacks',
    body: 'A study following desk workers found that breaking up sitting time with brief movement — two to five minutes of walking or bodyweight exercise every 30 minutes — improved blood sugar regulation and reduced post-meal glucose spikes more than a single 30-minute workout done separately from an otherwise sedentary day. The mechanism is straightforward: muscle contraction pulls glucose out of the bloodstream directly, independent of insulin, and this effect fades within roughly half an hour of stillness. A long workout followed by eight sedentary hours doesn’t get to use that mechanism nearly as often. This is the research case for "movement snacks" — short, frequent bouts of activity scattered through the day, rather than all your movement banked into one session. It doesn’t replace structured exercise, which builds strength and cardiovascular capacity that snacking alone can’t. But as a complement, especially on desk-bound days, a few minutes of movement every half hour is a genuinely evidence-backed habit, not just a productivity app gimmick.',
  },

  // ---- Sleep science ----
  {
    id: 'sleep-consolidation',
    category: 'sleep',
    title: 'Why Consistent Timing Matters More Than Total Hours',
    body: 'Two people can each sleep 7.5 hours and have very different sleep quality, depending on how consistent their timing is. Circadian research shows your body clock relies on regular cues — light exposure, meal timing, and especially sleep/wake timing — to keep hormone release, core temperature, and sleep-stage architecture synced to a 24-hour rhythm. Irregular bedtimes, even with the same total sleep duration, have been linked in several studies to worse metabolic markers and mood outcomes than a fixed schedule with slightly less sleep. This is sometimes called "social jet lag" — the mismatch between your body clock and your actual wake-up time, especially pronounced when weekday and weekend schedules diverge sharply. The practical implication: a consistent wake time, held even on weekends, does more for sleep quality than chasing an extra hour on an irregular schedule. Your body clock cares less about the number on the clock and more about whether that number stays the same.',
  },
  {
    id: 'sleep-memory',
    category: 'sleep',
    title: 'Sleep Is When Learning Gets Filed',
    body: 'Memory formation isn’t finished when you stop studying or practicing — a significant part of it happens overnight. During deep (slow-wave) sleep, the hippocampus appears to replay the day’s new information in compressed bursts, gradually transferring it into longer-term cortical storage — a process researchers call systems consolidation. Sleep-deprivation studies show this isn’t a minor effect: people who learn a skill and then get a full night of sleep measurably outperform people who learn the same skill and stay awake the same number of hours, even with identical practice time. REM sleep, meanwhile, appears more involved in emotional processing and creative recombination — untangling emotionally charged memories and finding non-obvious connections between ideas, which is part of why "sleep on it" is genuinely good advice for both a hard decision and a hard problem. Skipping sleep after learning something doesn’t just leave you tired — it leaves the learning itself less finished.',
  },
  {
    id: 'sleep-temperature',
    category: 'sleep',
    title: 'The Cooling Signal',
    body: 'Roughly two hours before your natural sleep time, your core body temperature begins a gradual drop — and that drop is one of the body’s primary internal signals that it’s time to sleep, closely tied to melatonin release. This is part of why a warm bath or shower before bed reliably helps people fall asleep faster: the warm water draws blood to the skin’s surface, and the subsequent heat loss as you cool down afterward accelerates that natural temperature drop rather than fighting it. It also explains why a too-warm bedroom is such a common, underrated cause of poor sleep — a room that’s too hot fights the exact signal your body is trying to send itself. Sleep researchers generally point to a bedroom temperature around 65°F (18°C) as close to ideal for most people, cooler than most bedrooms actually run. If sleep onset is a struggle, temperature is one of the more overlooked variables worth adjusting before reaching for anything else.',
  },
];
