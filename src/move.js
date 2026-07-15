import { LADDERS, MOVEMENT_ORDER, GYM_CARDS, GYM_ORDER } from './move-content.js';
import { POSES } from './exercise-icons.js';
import { ICONS } from './icons.js';
import {
  todayKey,
  setPillar,
  getMoveLevels,
  adjustMoveLevel,
  incrementMoveCounts,
  resetMoveCount,
  getMoveLog,
  saveMoveLog,
  getAllMoveLogs,
} from './db.js';
import { startWakeSession, endWakeSession } from './wake-lock.js';

const MAX_LEVEL_INDEX = 4; // 5 levels per ladder, 0-indexed
const STEP_UP_THRESHOLD = 3;

function mondayOfWeek(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

// Alternates which variant (A/B) shows each day, so the same fundamental
// gets a different but comparable exercise across the week.
function dayVariantIndex(date) {
  return date.getDate() % 2;
}

function levelVariant(movement, levelIndex, variantIdx) {
  const level = LADDERS[movement].levels[levelIndex];
  return level.variants[variantIdx % level.variants.length];
}

async function weekGymTicks(now) {
  const mondayKey = todayKey(mondayOfWeek(now));
  const todayK = todayKey(now);
  const logs = await getAllMoveLogs();
  const done = new Set(
    logs.filter((l) => l.type === 'gym' && l.date >= mondayKey && l.date <= todayK).map((l) => l.gymCard)
  );
  return done;
}

export async function renderMoveScreen(main) {
  const now = new Date();
  const dateKey = todayKey(now);
  const [log, ticks] = await Promise.all([getMoveLog(dateKey), weekGymTicks(now)]);
  const circuitTickCount = Object.values(log.tickedExercises || {}).filter(Boolean).length;

  main.innerHTML = `
    <div class="screen">
      <div class="journal-section-title">Move</div>

      <div class="protocol-card" data-route="#/circuit">
        <div>
          <div class="protocol-name">Circuit</div>
          <div class="protocol-desc">${
            log.type === 'circuit'
              ? `Done today${circuitTickCount < 6 ? ` (${circuitTickCount}/6)` : ''}`
              : 'Six fundamentals, ~10 min'
          }</div>
        </div>
        <span class="protocol-tag">${log.type === 'circuit' ? 'Done' : 'Open'}</span>
      </div>

      <div class="journal-section-title">Gym (3x per week)</div>
      <div class="week-ticks">
        ${GYM_ORDER.map((id) => `<div class="week-tick ${ticks.has(id) ? 'done' : ''}">${GYM_CARDS[id].label}</div>`).join('')}
      </div>
      <div class="protocol-list">
        ${GYM_ORDER.map((id) => {
          const doneToday = log.type === 'gym' && log.gymCard === id;
          return `
          <div class="protocol-card" data-route="#/gym-${id}">
            <div>
              <div class="protocol-name">${GYM_CARDS[id].label}</div>
              <div class="protocol-desc">${doneToday ? 'Done today' : `${GYM_CARDS[id].exercises.length} exercises, ~1 hr`}</div>
            </div>
            <span class="protocol-tag">${doneToday ? 'Done' : 'Open'}</span>
          </div>`;
        }).join('')}
      </div>
    </div>`;

  main.querySelectorAll('.protocol-card').forEach((card) => {
    card.addEventListener('click', () => {
      location.hash = card.dataset.route;
    });
  });
}

function exerciseRowHTML({ key, title, subtitle, ticked, icon, cues, extraControls }) {
  return `
    <div class="exercise-row ${ticked ? 'ticked' : ''}" data-key="${key}">
      <div class="exercise-row-head" data-expand="${key}">
        <span class="exercise-check ${ticked ? 'ticked' : ''}" data-tick="${key}">${ICONS.check}</span>
        <div class="exercise-row-body">
          <div class="exercise-name">${title}</div>
          <div class="exercise-target">${subtitle}</div>
        </div>
        <span class="exercise-chevron">▾</span>
      </div>
      <div class="exercise-detail">
        <div class="exercise-icon">${POSES[icon]}</div>
        <div style="flex:1;">
          <ul class="exercise-cues">${cues.map((c) => `<li>${c}</li>`).join('')}</ul>
          ${extraControls || ''}
        </div>
      </div>
    </div>`;
}

function wireExerciseRows(main, { onTick, onExpandOnly }) {
  main.querySelectorAll('[data-expand]').forEach((head) => {
    head.addEventListener('click', (e) => {
      if (e.target.closest('[data-tick]') || e.target.closest('[data-adjust]')) return;
      head.closest('.exercise-row').classList.toggle('expanded');
    });
  });
  if (onTick) {
    main.querySelectorAll('[data-tick]').forEach((check) => {
      check.addEventListener('click', (e) => {
        e.stopPropagation();
        onTick(check.dataset.tick);
      });
    });
  }
}

function completeLabel(tickedCount, total, alreadyDone) {
  if (alreadyDone) return 'Done today';
  if (tickedCount === 0) return 'Tick at least one exercise';
  if (tickedCount >= total) return 'Complete circuit';
  return `Finish early (${tickedCount}/${total} done)`;
}

export async function renderCircuitScreen(main) {
  startWakeSession();
  const now = new Date();
  const dateKey = todayKey(now);
  const variantIdx = dayVariantIndex(now);
  const [levels, log] = await Promise.all([getMoveLevels(), getMoveLog(dateKey)]);
  const alreadyDone = log.type === 'circuit';

  function draw() {
    const tickedCount = MOVEMENT_ORDER.filter((m) => log.tickedExercises[m]).length;
    main.innerHTML = `
      <div class="immersive-content">
      <div class="screen">
        <div class="journal-section-title">Circuit</div>
        <div class="rhythm-list" id="exercise-list">
          ${MOVEMENT_ORDER.map((m) => {
            const ladder = LADDERS[m];
            const levelIdx = levels[m] || 0;
            const exercise = levelVariant(m, levelIdx, variantIdx);
            const ticked = Boolean(log.tickedExercises[m]);
            const adjustControls = alreadyDone
              ? ''
              : `<div class="level-adjust">
                  <button class="level-adjust-btn" data-adjust="${m}" data-delta="-1" ${levelIdx <= 0 ? 'disabled' : ''}>− Easier</button>
                  <button class="level-adjust-btn" data-adjust="${m}" data-delta="1" ${levelIdx >= MAX_LEVEL_INDEX ? 'disabled' : ''}>+ Harder</button>
                </div>`;
            return exerciseRowHTML({
              key: m,
              title: `${ladder.label} — ${exercise.name}`,
              subtitle: `Level ${levelIdx + 1} of 5 · ${exercise.target}`,
              ticked,
              icon: ladder.icon,
              cues: exercise.cues,
              extraControls: adjustControls,
            });
          }).join('')}
        </div>

        <div class="free-text-block" style="margin-top:4px;">
          <label class="free-text-label">Anything extra?</label>
          <textarea class="prompt-input" id="extras-input" rows="2" placeholder="Optional notes…" ${alreadyDone ? 'disabled' : ''}>${log.extras || ''}</textarea>
        </div>

        <button class="cta-button" id="complete-circuit" ${alreadyDone || tickedCount === 0 ? 'disabled' : ''}>
          ${completeLabel(tickedCount, MOVEMENT_ORDER.length, alreadyDone)}
        </button>
      </div>
      </div>
      <div class="back-bar">
        <button class="back-bar-btn" id="move-back">Back to Move</button>
      </div>`;

    document.getElementById('move-back').addEventListener('click', () => {
      location.hash = '#/move';
    });

    wireExerciseRows(main, {
      onTick: alreadyDone
        ? null
        : (m) => {
            log.tickedExercises[m] = !log.tickedExercises[m];
            saveMoveLog(log);
            draw();
          },
    });

    if (!alreadyDone) {
      main.querySelectorAll('[data-adjust]').forEach((btn) => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          const m = btn.dataset.adjust;
          const delta = Number(btn.dataset.delta);
          await adjustMoveLevel(m, delta, MAX_LEVEL_INDEX);
          const fresh = await getMoveLevels();
          Object.assign(levels, fresh);
          draw();
        });
      });

      const extrasInput = document.getElementById('extras-input');
      let saveTimer = null;
      extrasInput.addEventListener('input', () => {
        clearTimeout(saveTimer);
        log.extras = extrasInput.value;
        saveTimer = setTimeout(() => saveMoveLog(log), 400);
      });

      const btn = document.getElementById('complete-circuit');
      btn.addEventListener('click', async () => {
        log.type = 'circuit';
        log.gymCard = null;
        await saveMoveLog(log);
        await setPillar(dateKey, 'move', true);
        endWakeSession();

        const tickedMovements = MOVEMENT_ORDER.filter((m) => log.tickedExercises[m]);
        const updatedLevels = await incrementMoveCounts(tickedMovements);
        const eligible = tickedMovements.find(
          (m) => (updatedLevels.counts[m] || 0) >= STEP_UP_THRESHOLD && (updatedLevels[m] || 0) < MAX_LEVEL_INDEX
        );

        if (eligible) {
          renderStepUpPrompt(main, eligible);
        } else {
          location.hash = '#/move';
        }
      });
    }
  }

  draw();
}

function renderStepUpPrompt(main, movement) {
  const ladder = LADDERS[movement];

  main.innerHTML = `
    <div class="immersive-content">
    <div class="screen">
      <div class="journal-section-title">Quick check</div>
      <div class="entry-card">
        <p class="prompt-label" style="margin:0;">You’ve done ${ladder.label.toLowerCase()} work at this level a few times now. Ready to step it up?</p>
        <div class="duration-chips" style="justify-content:flex-start;">
          <button class="duration-chip" data-answer="yes">Yes, step up</button>
          <button class="duration-chip" data-answer="no">Not yet</button>
        </div>
      </div>
    </div>
    </div>
    <div class="back-bar">
      <button class="back-bar-btn" id="move-back">Skip</button>
    </div>`;

  document.getElementById('move-back').addEventListener('click', () => {
    location.hash = '#/move';
  });

  main.querySelectorAll('[data-answer]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (btn.dataset.answer === 'yes') {
        await adjustMoveLevel(movement, 1, MAX_LEVEL_INDEX);
      } else {
        await resetMoveCount(movement);
      }
      location.hash = '#/move';
    });
  });
}

export async function renderGymCardScreen(main, cardId) {
  startWakeSession();
  const now = new Date();
  const dateKey = todayKey(now);
  const card = GYM_CARDS[cardId];
  const log = await getMoveLog(dateKey);
  const alreadyDone = log.type === 'gym' && log.gymCard === cardId;

  function draw() {
    const tickedCount = card.exercises.filter((_, i) => log.tickedExercises[`ex_${i}`]).length;
    main.innerHTML = `
      <div class="immersive-content">
      <div class="screen">
        <div class="journal-section-title">${card.label}</div>
        <div class="rhythm-list">
          ${card.exercises
            .map((ex, i) => {
              const key = `ex_${i}`;
              return exerciseRowHTML({
                key,
                title: ex.name,
                subtitle: ex.target,
                ticked: Boolean(log.tickedExercises[key]),
                icon: ex.icon,
                cues: ex.cues,
              });
            })
            .join('')}
        </div>

        <div class="free-text-block" style="margin-top:4px;">
          <label class="free-text-label">Anything extra?</label>
          <textarea class="prompt-input" id="extras-input" rows="2" placeholder="Optional notes…" ${alreadyDone ? 'disabled' : ''}>${log.extras || ''}</textarea>
        </div>

        <button class="cta-button" id="complete-gym" ${alreadyDone || tickedCount === 0 ? 'disabled' : ''}>
          ${completeLabel(tickedCount, card.exercises.length, alreadyDone)}
        </button>
      </div>
      </div>
      <div class="back-bar">
        <button class="back-bar-btn" id="move-back">Back to Move</button>
      </div>`;

    document.getElementById('move-back').addEventListener('click', () => {
      location.hash = '#/move';
    });

    wireExerciseRows(main, {
      onTick: alreadyDone
        ? null
        : (key) => {
            log.tickedExercises[key] = !log.tickedExercises[key];
            saveMoveLog(log);
            draw();
          },
    });

    if (!alreadyDone) {
      const extrasInput = document.getElementById('extras-input');
      let saveTimer = null;
      extrasInput.addEventListener('input', () => {
        clearTimeout(saveTimer);
        log.extras = extrasInput.value;
        saveTimer = setTimeout(() => saveMoveLog(log), 400);
      });

      const btn = document.getElementById('complete-gym');
      btn.addEventListener('click', async () => {
        log.type = 'gym';
        log.gymCard = cardId;
        await saveMoveLog(log);
        await setPillar(dateKey, 'move', true);
        endWakeSession();
        location.hash = '#/move';
      });
    }
  }

  draw();
}
