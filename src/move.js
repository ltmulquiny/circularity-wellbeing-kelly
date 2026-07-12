import { LADDERS, MOVEMENT_ORDER, GYM_CARDS, GYM_ORDER } from './move-content.js';
import {
  todayKey,
  setPillar,
  getMoveLevels,
  adjustMoveLevel,
  getMoveLog,
  saveMoveLog,
  getAllMoveLogs,
} from './db.js';

function mondayOfWeek(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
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

  main.innerHTML = `
    <div class="screen">
      <div class="journal-section-title">Move</div>

      <div class="protocol-card" data-route="#/circuit">
        <div>
          <div class="protocol-name">Circuit</div>
          <div class="protocol-desc">${log.type === 'circuit' ? 'Done today' : 'Six fundamentals, ~10 min'}</div>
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

export async function renderCircuitScreen(main) {
  const now = new Date();
  const dateKey = todayKey(now);
  const [levels, log] = await Promise.all([getMoveLevels(), getMoveLog(dateKey)]);
  const alreadyDone = log.type === 'circuit';

  main.innerHTML = `
    <div class="screen">
      <div class="journal-section-title">Circuit</div>
      <div class="rhythm-list">
        ${MOVEMENT_ORDER.map((m) => {
          const ladder = LADDERS[m];
          const level = ladder.levels[levels[m] || 0];
          return `
          <div class="entry-card" style="padding:14px 16px;">
            <div class="entry-header" style="margin-bottom:0;">
              <span class="entry-title">${ladder.label}</span>
              <span class="entry-status">Level ${(levels[m] || 0) + 1}</span>
            </div>
            <div class="protocol-desc">${level.name} — ${level.target}</div>
          </div>`;
        }).join('')}
      </div>
      <button class="cta-button" id="complete-circuit" ${alreadyDone ? 'disabled' : ''}>
        ${alreadyDone ? 'Done today' : 'Complete circuit'}
      </button>
    </div>`;

  const btn = document.getElementById('complete-circuit');
  if (!alreadyDone) {
    btn.addEventListener('click', async () => {
      await saveMoveLog({ date: dateKey, type: 'circuit', gymCard: null, feedback: null });
      await setPillar(dateKey, 'move', true);

      if (Math.random() < 1 / 3) {
        renderFeedbackPrompt(main);
      } else {
        location.hash = '#/move';
      }
    });
  }
}

function renderFeedbackPrompt(main) {
  const movement = MOVEMENT_ORDER[Math.floor(Math.random() * MOVEMENT_ORDER.length)];
  const ladder = LADDERS[movement];

  main.innerHTML = `
    <div class="screen">
      <div class="journal-section-title">Quick check</div>
      <div class="entry-card">
        <p class="prompt-label" style="margin:0;">How did today’s ${ladder.label.toLowerCase()} work feel?</p>
        <div class="duration-chips" style="justify-content:flex-start;">
          <button class="duration-chip" data-rating="easy">Too easy</button>
          <button class="duration-chip" data-rating="right">Just right</button>
          <button class="duration-chip" data-rating="hard">Too hard</button>
        </div>
      </div>
    </div>`;

  main.querySelectorAll('[data-rating]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const rating = btn.dataset.rating;
      const maxIndex = ladder.levels.length - 1;
      if (rating === 'easy') await adjustMoveLevel(movement, 1, maxIndex);
      if (rating === 'hard') await adjustMoveLevel(movement, -1, maxIndex);
      location.hash = '#/move';
    });
  });
}

export async function renderGymCardScreen(main, cardId) {
  const now = new Date();
  const dateKey = todayKey(now);
  const card = GYM_CARDS[cardId];
  const log = await getMoveLog(dateKey);
  const alreadyDone = log.type === 'gym' && log.gymCard === cardId;

  main.innerHTML = `
    <div class="screen">
      <div class="journal-section-title">${card.label}</div>
      <div class="rhythm-list">
        ${card.exercises
          .map(
            (ex) => `
          <div class="entry-card" style="padding:14px 16px;">
            <div class="entry-header" style="margin-bottom:0;">
              <span class="entry-title">${ex.name}</span>
              <span class="entry-status">${ex.target}</span>
            </div>
          </div>`
          )
          .join('')}
      </div>
      <button class="cta-button" id="complete-gym" ${alreadyDone ? 'disabled' : ''}>
        ${alreadyDone ? 'Done today' : `Mark ${card.label} session done`}
      </button>
    </div>`;

  const btn = document.getElementById('complete-gym');
  if (!alreadyDone) {
    btn.addEventListener('click', async () => {
      await saveMoveLog({ date: dateKey, type: 'gym', gymCard: cardId, feedback: null });
      await setPillar(dateKey, 'move', true);
      location.hash = '#/move';
    });
  }
}
