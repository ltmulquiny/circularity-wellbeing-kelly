import { getThemeForDate } from './content.js';
import { getDay, todayKey, setSleep, setWakeEvent, getAppearanceSettings, getCuriosityLog, markCuriosityRead } from './db.js';
import { applyTheme } from './theme.js';
import { renderRing, countClosed, PILLAR_ORDER } from './ring.js';
import { ICONS } from './icons.js';
import { renderJournalScreen } from './journal.js';
import { renderBreatheScreen } from './breathe.js';
import { renderDescentStep1, renderDescentPlayer, stopWindDown } from './descent.js';
import { renderResetPlayer, renderSteadySetup, renderSitSetup, stopProtocolTimer } from './breathe-protocols.js';
import { renderMoveScreen, renderCircuitScreen, renderGymCardScreen } from './move.js';
import { renderNourishScreen, renderShoppingListScreen } from './nourish.js';
import { renderProgressScreen } from './progress.js';
import { endWakeSession } from './wake-lock.js';
import { getCuriosityCardForDate } from './curiosity.js';
import { CATEGORY_LABELS } from './curiosity-content.js';
import { renderCuriosityArchive } from './curiosity-archive.js';

const SLEEP_OPTIONS = [
  { value: 'through', label: 'Slept through' },
  { value: 'brief', label: 'Woke briefly' },
  { value: 'struggled', label: 'Woke, struggled' },
];

const WAKE_TIME_OPTIONS = [
  { value: 'before-midnight', label: 'Before midnight' },
  { value: '12-3am', label: '12–3am' },
  { value: '3-5am', label: '3–5am' },
  { value: 'after-5am', label: 'After 5am' },
];

const WAKE_DURATION_OPTIONS = [
  { value: 'under-5', label: '< 5 min' },
  { value: '5-15', label: '5–15 min' },
  { value: '15-30', label: '15–30 min' },
  { value: 'over-30', label: '30+ min' },
];

const NAV = [
  { route: 'today', label: 'Today', icon: ICONS.today },
  { route: 'journal', label: 'Journal', icon: ICONS.journal },
  { route: 'nourish', label: 'Nourish', icon: ICONS.nourish },
  { route: 'move', label: 'Move', icon: ICONS.move },
  { route: 'breathe', label: 'Breathe', icon: ICONS.breathe },
];

// Every screen deeper than the five main tabs is immersive: header and
// bottom-nav hide, and the screen supplies its own explicit Back/Close
// control at the bottom (back-bar or bottom-close-wrap).
const IMMERSIVE_ROUTES = [
  'descent',
  'descent-player',
  'reset',
  'steady',
  'sit',
  'circuit',
  'gym-push',
  'gym-pull',
  'gym-legs',
  'shopping-list',
  'progress',
  'curiosity-archive',
];
const ALL_ROUTES = [...NAV.map((n) => n.route), ...IMMERSIVE_ROUTES];
const appEl = document.getElementById('app');

const PILLAR_META = {
  journal: {
    name: 'Journal',
    pending: 'Tap to write this morning’s reflection.',
  },
  nourish: {
    name: 'Nourish',
    pending: 'Tap for today’s meals and evening check-in.',
  },
  move: {
    name: 'Move',
    pending: 'Tap to do today’s circuit or gym session.',
  },
  breathe: {
    name: 'Breathe',
    pending: 'Tap to breathe with intention.',
  },
};

const main = document.getElementById('main');
const navEl = document.getElementById('bottom-nav');

const progressLink = document.getElementById('progress-link');
progressLink.innerHTML = ICONS.progress;
progressLink.addEventListener('click', () => {
  location.hash = '#/progress';
});

function currentRoute() {
  const hash = location.hash.replace('#/', '').trim();
  return ALL_ROUTES.includes(hash) ? hash : 'today';
}

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });
}

function renderNav(active) {
  navEl.innerHTML = NAV.map(
    (n) => `
    <button class="nav-item ${n.route === active ? 'active' : ''}" data-route="${n.route}">
      ${n.icon}
      <span>${n.label}</span>
    </button>`
  ).join('');

  navEl.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      location.hash = `#/${btn.dataset.route}`;
    });
  });
}

async function renderToday() {
  const now = new Date();
  const dateKey = todayKey(now);
  const day = await getDay(dateKey);
  const { theme, quote } = getThemeForDate(now);
  const closed = countClosed(day.pillars);

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = todayKey(yesterday);
  const yesterdayDay = await getDay(yesterdayKey);
  const showSleepCard = yesterdayDay.sleep === null;

  const curiosityCard = getCuriosityCardForDate(now);
  const curiosityLog = await getCuriosityLog(dateKey);

  main.innerHTML = `
    <div class="screen">
      ${
        showSleepCard
          ? `
      <div class="sleep-card" id="sleep-card">
        <div class="sleep-question">How did you sleep last night?</div>
        <div class="sleep-options">
          ${SLEEP_OPTIONS.map((o) => `<button class="duration-chip" data-sleep="${o.value}">${o.label}</button>`).join('')}
        </div>
      </div>`
          : ''
      }

      <div class="date-row">
        <span class="date">${formatDate(now)}</span>
        <span class="theme-pill">${theme.name}</span>
      </div>

      <div class="quote-card" id="quote-card">
        <p class="quote-line">${quote.line}</p>
        <p class="quote-reflection">${quote.reflection}</p>
        <p class="quote-hint">Tap to ${'expand'}</p>
      </div>

      <div class="ring-wrap">
        <div class="ring-svg-box">
          ${renderRing(day.pillars)}
          <div class="ring-count">
            <strong>${closed}</strong>
            <span>of 4 closed</span>
          </div>
        </div>
      </div>

      <div class="rhythm-list">
        ${PILLAR_ORDER.map((name) => {
          const meta = PILLAR_META[name];
          const doneAt = day.pillars[name];
          return `
          <div class="rhythm-item ${name} ${doneAt ? 'done' : ''}" data-pillar="${name}">
            <span class="rhythm-check">${ICONS.check}</span>
            <div class="rhythm-body">
              <div class="rhythm-name">${meta.name}</div>
              <div class="rhythm-context">${doneAt ? `${name === 'journal' ? 'Morning entry saved' : name === 'breathe' ? 'Breathed' : 'Done'} at ${formatTime(doneAt)}` : meta.pending}</div>
            </div>
          </div>`;
        }).join('')}
      </div>

      <div class="journal-section-title">Something to sit with</div>
      <div class="quote-card" id="curiosity-card">
        <span class="theme-pill" style="margin-bottom:8px;">${CATEGORY_LABELS[curiosityCard.category]}</span>
        <p class="quote-line">${curiosityCard.title}</p>
        <p class="quote-reflection">${curiosityCard.body}</p>
        <p class="quote-hint">${curiosityLog.read ? 'Read · tap to open again' : 'Tap to read · 1–2 min'}</p>
      </div>
      <button class="recipe-btn" id="curiosity-archive-link" style="margin-top:8px;">Browse past cards</button>
    </div>
  `;

  const quoteCard = document.getElementById('quote-card');
  quoteCard.addEventListener('click', () => {
    quoteCard.classList.toggle('expanded');
    const hint = quoteCard.querySelector('.quote-hint');
    hint.textContent = quoteCard.classList.contains('expanded') ? 'Tap to collapse' : 'Tap to expand';
  });

  const curiosityCardEl = document.getElementById('curiosity-card');
  curiosityCardEl.addEventListener('click', async () => {
    curiosityCardEl.classList.toggle('expanded');
    if (curiosityCardEl.classList.contains('expanded') && !curiosityLog.read) {
      await markCuriosityRead(dateKey);
      curiosityLog.read = true;
    }
    const hint = curiosityCardEl.querySelector('.quote-hint');
    hint.textContent = curiosityCardEl.classList.contains('expanded')
      ? 'Tap to collapse'
      : 'Read · tap to open again';
  });

  document.getElementById('curiosity-archive-link').addEventListener('click', () => {
    location.hash = '#/curiosity-archive';
  });

  main.querySelectorAll('.rhythm-item').forEach((item) => {
    item.addEventListener('click', () => {
      location.hash = `#/${item.dataset.pillar}`;
    });
  });

  if (showSleepCard) {
    main.querySelectorAll('[data-sleep]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.dataset.sleep;
        await setSleep(yesterdayKey, value);
        if (value === 'through') {
          renderToday();
        } else {
          renderWakeFollowUp(yesterdayKey);
        }
      });
    });
  }
}

function renderWakeFollowUp(yesterdayKey) {
  const card = document.getElementById('sleep-card');
  if (!card) return;

  const selectedTimes = new Set();
  let selectedDuration = null;

  card.innerHTML = `
    <div class="sleep-question">When did you wake? (pick any)</div>
    <div class="sleep-options" id="wake-time-chips">
      ${WAKE_TIME_OPTIONS.map((o) => `<button class="duration-chip" data-wake-time="${o.value}">${o.label}</button>`).join('')}
    </div>
    <div class="sleep-question" style="margin-top:14px;">About how long were you awake?</div>
    <div class="sleep-options" id="wake-duration-chips">
      ${WAKE_DURATION_OPTIONS.map((o) => `<button class="duration-chip" data-wake-duration="${o.value}">${o.label}</button>`).join('')}
    </div>
    <textarea class="prompt-input" id="wake-note" rows="2" placeholder="Anything else worth noting? (optional)" style="margin-top:12px;"></textarea>
    <button class="cta-button" id="wake-save" style="margin-top:12px;">Save</button>
  `;

  card.querySelectorAll('[data-wake-time]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const value = chip.dataset.wakeTime;
      if (selectedTimes.has(value)) {
        selectedTimes.delete(value);
        chip.classList.remove('selected');
      } else {
        selectedTimes.add(value);
        chip.classList.add('selected');
      }
    });
  });

  card.querySelectorAll('[data-wake-duration]').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedDuration = chip.dataset.wakeDuration;
      card.querySelectorAll('[data-wake-duration]').forEach((c) => c.classList.toggle('selected', c === chip));
    });
  });

  document.getElementById('wake-save').addEventListener('click', async () => {
    await setWakeEvent(yesterdayKey, {
      approxTime: Array.from(selectedTimes),
      duration: selectedDuration,
      note: document.getElementById('wake-note').value.trim(),
    });
    renderToday();
  });
}

function renderStub(route) {
  const nav = NAV.find((n) => n.route === route);
  main.innerHTML = `
    <div class="screen">
      <div class="stub">
        <h2>${nav.label}</h2>
        <p>This part of the loop is on its way. For now, mark ${nav.label.toLowerCase()} done from the Today screen.</p>
      </div>
    </div>
  `;
}

async function render() {
  const route = currentRoute();

  stopWindDown();
  stopProtocolTimer();
  endWakeSession();
  appEl.classList.toggle('immersive', IMMERSIVE_ROUTES.includes(route));

  if (!IMMERSIVE_ROUTES.includes(route)) renderNav(route);

  if (route === 'today') {
    await renderToday();
  } else if (route === 'journal') {
    await renderJournalScreen(main);
  } else if (route === 'breathe') {
    await renderBreatheScreen(main);
  } else if (route === 'nourish') {
    await renderNourishScreen(main);
  } else if (route === 'shopping-list') {
    await renderShoppingListScreen(main);
  } else if (route === 'move') {
    await renderMoveScreen(main);
  } else if (route === 'circuit') {
    await renderCircuitScreen(main);
  } else if (route === 'gym-push') {
    await renderGymCardScreen(main, 'push');
  } else if (route === 'gym-pull') {
    await renderGymCardScreen(main, 'pull');
  } else if (route === 'gym-legs') {
    await renderGymCardScreen(main, 'legs');
  } else if (route === 'descent') {
    await renderDescentStep1(main);
  } else if (route === 'descent-player') {
    await renderDescentPlayer(main);
  } else if (route === 'reset') {
    await renderResetPlayer(main);
  } else if (route === 'steady') {
    await renderSteadySetup(main);
  } else if (route === 'sit') {
    await renderSitSetup(main);
  } else if (route === 'progress') {
    await renderProgressScreen(main);
  } else if (route === 'curiosity-archive') {
    await renderCuriosityArchive(main);
  } else {
    renderStub(route);
  }
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
if (document.readyState !== 'loading') render();

getAppearanceSettings().then((settings) => applyTheme(settings.theme));

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
