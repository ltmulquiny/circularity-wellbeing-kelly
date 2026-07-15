import { getCuriosityCardForDate } from './curiosity.js';
import { CATEGORY_LABELS } from './curiosity-content.js';
import { todayKey, getAllDays, getAllCuriosityLogs } from './db.js';

function parseDateKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatDateLabel(dateKey) {
  return parseDateKey(dateKey).toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export async function renderCuriosityArchive(main) {
  const now = new Date();
  const todayK = todayKey(now);
  const [allDays, logs] = await Promise.all([getAllDays(), getAllCuriosityLogs()]);
  const readDates = new Set(logs.filter((l) => l.read).map((l) => l.date));

  // Any date the app has a day-record for (i.e. was used that day), plus
  // today, most recent first. The card itself is always re-derivable from
  // the date, so only read-state needs to be looked up.
  const dateKeys = Array.from(new Set([todayK, ...allDays.map((d) => d.date)])).sort((a, b) => (a < b ? 1 : -1));

  main.innerHTML = `
    <div class="immersive-content">
    <div class="screen">
      <div class="journal-section-title">Curiosity archive</div>
      <p class="muted-note" style="margin:0;">One short read a day — never part of the loop, just here if you want to look back.</p>
      <div class="archive-list" id="curiosity-list">
        ${dateKeys
          .map((dateKey) => {
            const card = getCuriosityCardForDate(parseDateKey(dateKey));
            const read = readDates.has(dateKey);
            return `
          <div class="archive-row" data-date="${dateKey}">
            <div class="archive-row-head">
              <span class="archive-date">${formatDateLabel(dateKey)}</span>
              <span class="archive-theme">${CATEGORY_LABELS[card.category]}${read ? '' : ' · unread'}</span>
            </div>
            <div class="archive-body">
              <div class="archive-entry-title">${card.title}</div>
              <div class="archive-answer">${card.body}</div>
            </div>
          </div>`;
          })
          .join('')}
      </div>
    </div>
    </div>
    <div class="back-bar">
      <button class="back-bar-btn" id="curiosity-archive-back">Back to Today</button>
    </div>`;

  document.getElementById('curiosity-archive-back').addEventListener('click', () => {
    location.hash = '#/today';
  });

  main.querySelectorAll('#curiosity-list .archive-row-head').forEach((head) => {
    head.addEventListener('click', () => {
      head.closest('.archive-row').classList.toggle('expanded');
    });
  });
}
