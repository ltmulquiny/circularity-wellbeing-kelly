import { getThemeForDate } from './content.js';
import { getDay, todayKey, setSleep } from './db.js';
import { renderRing, countClosed, PILLAR_ORDER } from './ring.js';
import { ICONS } from './icons.js';
import { renderJournalScreen } from './journal.js';
import { renderBreatheScreen } from './breathe.js';
import { renderDescentStep1, renderDescentPlayer, stopWindDown } from './descent.js';
import { renderResetPlayer, renderSteadyPlayer, renderSitSetup, stopProtocolTimer } from './breathe-protocols.js';
import { renderMoveScreen, renderCircuitScreen, renderGymCardScreen } from './move.js';
import { renderNourishScreen, renderShoppingListScreen } from './nourish.js';
import { renderProgressScreen } from './progress.js';

const SLEEP_OPTIONS = [
  { value: 'through', label: 'Slept through' },
  { value: 'brief', label: 'Woke briefly' },
  { value: 'struggled', label: 'Woke, struggled' },
];

const NAV = [
  { route: 'today', label: 'Today', icon: ICONS.today },
  { route: 'journal', label: 'Journal', icon: ICONS.journal },
  { route: 'nourish', label: 'Nourish', icon: ICONS.nourish },
  { route: 'move', label: 'Move', icon: ICONS.move },
  { route: 'breathe', label: 'Breathe', icon: ICONS.breathe },
];

const IMMERSIVE_ROUTES = ['descent', 'descent-player', 'reset', 'steady', 'sit'];
const MOVE_SUB_ROUTES = ['circuit', 'gym-push', 'gym-pull', 'gym-legs'];
const NOURISH_SUB_ROUTES = ['shopping-list'];
const NAV_PARENT = {
  circuit: 'move',
  'gym-push': 'move',
  'gym-pull': 'move',
  'gym-legs': 'move',
  'shopping-list': 'nourish',
};
const ALL_ROUTES = [...NAV.map((n) => n.route), ...IMMERSIVE_ROUTES, ...MOVE_SUB_ROUTES, ...NOURISH_SUB_ROUTES, 'progress'];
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
    </div>
  `;

  const quoteCard = document.getElementById('quote-card');
  quoteCard.addEventListener('click', () => {
    quoteCard.classList.toggle('expanded');
    const hint = quoteCard.querySelector('.quote-hint');
    hint.textContent = quoteCard.classList.contains('expanded') ? 'Tap to collapse' : 'Tap to expand';
  });

  main.querySelectorAll('.rhythm-item').forEach((item) => {
    item.addEventListener('click', () => {
      location.hash = `#/${item.dataset.pillar}`;
    });
  });

  if (showSleepCard) {
    main.querySelectorAll('[data-sleep]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await setSleep(yesterdayKey, btn.dataset.sleep);
        renderToday();
      });
    });
  }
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
  appEl.classList.toggle('immersive', IMMERSIVE_ROUTES.includes(route));

  if (!IMMERSIVE_ROUTES.includes(route)) renderNav(NAV_PARENT[route] || route);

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
    await renderSteadyPlayer(main);
  } else if (route === 'sit') {
    await renderSitSetup(main);
  } else if (route === 'progress') {
    await renderProgressScreen(main);
  } else {
    renderStub(route);
  }
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
if (document.readyState !== 'loading') render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
