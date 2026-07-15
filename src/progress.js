import { MEAL_TEMPLATES } from './nourish-content.js';
import {
  todayKey,
  getAllDays,
  getAllBreatheLogs,
  getAllPlans,
  getAllNourishCheckins,
  exportAllData,
  importAllData,
  getAppearanceSettings,
  saveAppearanceSettings,
} from './db.js';
import { applyTheme } from './theme.js';

const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'Follow system' },
];

function isClosed(pillars) {
  return Boolean(pillars.journal && pillars.nourish && pillars.move && pillars.breathe);
}

function mondayOf(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

export function computeStats(allDays, now = new Date()) {
  const byDate = new Map(allDays.map((d) => [d.date, d]));

  let closedLast30 = 0;
  for (let i = 0; i < 30; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const rec = byDate.get(todayKey(d));
    if (rec && isClosed(rec.pillars)) closedLast30++;
  }

  const monday = mondayOf(now);
  let loopsThisWeek = 0;
  for (let d = new Date(monday); d <= now; d.setDate(d.getDate() + 1)) {
    const rec = byDate.get(todayKey(d));
    if (rec && isClosed(rec.pillars)) loopsThisWeek++;
  }

  const dates = allDays.map((d) => d.date).sort();
  let longestRun = 0;
  if (dates.length) {
    const earliest = new Date(`${dates[0]}T00:00:00`);
    let current = 0;
    for (let d = new Date(earliest); d <= now; d.setDate(d.getDate() + 1)) {
      const rec = byDate.get(todayKey(d));
      if (rec && isClosed(rec.pillars)) {
        current++;
        longestRun = Math.max(longestRun, current);
      } else {
        current = 0;
      }
    }
  }

  return { closedLast30, loopsThisWeek, longestRun };
}

export function dotGridHTML(allDays, now = new Date()) {
  const byDate = new Map(allDays.map((d) => [d.date, d]));
  const dots = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = todayKey(d);
    const rec = byDate.get(key);
    const closed = Boolean(rec && isClosed(rec.pillars));
    dots.push(`<div class="dot ${closed ? 'filled' : ''}" title="${key}"></div>`);
  }
  return `<div class="dot-grid">${dots.join('')}</div>`;
}

export function computeSleepPattern(allDays, breatheLogs) {
  const logByDate = new Map(breatheLogs.map((l) => [l.date, l]));
  let withDescentThrough = 0;
  let withDescentTotal = 0;
  let withoutDescentThrough = 0;
  let withoutDescentTotal = 0;

  allDays.forEach((day) => {
    if (!day.sleep) return;
    const log = logByDate.get(day.date);
    const didDescent = Boolean(log && log.protocols.descent);
    if (didDescent) {
      withDescentTotal++;
      if (day.sleep === 'through') withDescentThrough++;
    } else {
      withoutDescentTotal++;
      if (day.sleep === 'through') withoutDescentThrough++;
    }
  });

  if (withDescentTotal < 3 || withoutDescentTotal < 3) {
    return 'Not enough nights logged yet to see a sleep pattern. Keep answering the morning check and doing the wind-down.';
  }

  const withPct = Math.round((withDescentThrough / withDescentTotal) * 100);
  const withoutPct = Math.round((withoutDescentThrough / withoutDescentTotal) * 100);
  const diff = withPct - withoutPct;

  if (diff > 10) {
    return `You slept through more often on nights you did the wind-down (${withPct}% vs ${withoutPct}%).`;
  }
  if (diff < -10) {
    return `Sleep looks a little better on nights without the wind-down so far (${withoutPct}% vs ${withPct}%) — a small sample, worth watching.`;
  }
  return `Sleep looks about the same either way so far (${withPct}% vs ${withoutPct}% through the night).`;
}

const WAKE_TIME_LABELS = {
  'before-midnight': 'Before midnight',
  '12-3am': '12–3am',
  '3-5am': '3–5am',
  'after-5am': 'After 5am',
};
const WAKE_TIME_ORDER = ['before-midnight', '12-3am', '3-5am', 'after-5am'];

export function computeWakeTimeDistribution(allDays) {
  const counts = { 'before-midnight': 0, '12-3am': 0, '3-5am': 0, 'after-5am': 0 };
  let totalEvents = 0;

  allDays.forEach((day) => {
    const times = day.wakeEvent && Array.isArray(day.wakeEvent.approxTime) ? day.wakeEvent.approxTime : [];
    times.forEach((t) => {
      if (counts[t] !== undefined) {
        counts[t]++;
        totalEvents++;
      }
    });
  });

  if (totalEvents < 3) {
    return { totalEvents, rows: [], sentence: 'Not enough wake-up detail logged yet to see a pattern. Answer the "when did you wake?" chips on the mornings it applies.' };
  }

  const rows = WAKE_TIME_ORDER.map((key) => ({
    label: WAKE_TIME_LABELS[key],
    count: counts[key],
    pct: Math.round((counts[key] / totalEvents) * 100),
  }));

  const top = rows.reduce((a, b) => (b.count > a.count ? b : a), rows[0]);
  const sentence = top.count
    ? `Most of your logged wake-ups fall ${top.label.toLowerCase()} (${top.pct}% of ${totalEvents} logged).`
    : 'Not enough wake-up detail logged yet to see a pattern.';

  return { totalEvents, rows, sentence };
}

export function computeFoodPatterns(plans, checkins, templates = MEAL_TEMPLATES) {
  const mealsByDate = new Map();
  plans.forEach((plan) => {
    plan.days.forEach((day) => {
      mealsByDate.set(day.date, [day.breakfast, day.lunch, day.dinner]);
    });
  });

  const scoreByDate = new Map();
  checkins.forEach((c) => {
    const vals = [c.signals.energy, c.signals.gut, c.signals.mentalClarity].filter(
      (v) => v !== null && v !== undefined
    );
    if (vals.length) {
      scoreByDate.set(c.date, vals.reduce((a, b) => a + b, 0) / vals.length);
    }
  });

  const templateScores = new Map();
  let totalScoreSum = 0;
  let totalScoreCount = 0;

  scoreByDate.forEach((score, date) => {
    const meals = mealsByDate.get(date);
    if (!meals) return;
    totalScoreSum += score;
    totalScoreCount++;
    meals.forEach((id) => {
      if (!templateScores.has(id)) templateScores.set(id, []);
      templateScores.get(id).push(score);
    });
  });

  if (totalScoreCount < 3) {
    return {
      greenIds: new Set(),
      watchIds: new Set(),
      sentence: 'Not enough evening check-ins yet to spot food patterns. Keep logging and a green list will build here.',
    };
  }

  const baseline = totalScoreSum / totalScoreCount;
  const diffs = [];
  templateScores.forEach((scores, id) => {
    if (scores.length < 2) return;
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    diffs.push({ id, diff: avg - baseline });
  });

  const green = diffs.filter((d) => d.diff >= 0.4).sort((a, b) => b.diff - a.diff).slice(0, 3);
  const watch = diffs.filter((d) => d.diff <= -0.4).sort((a, b) => a.diff - b.diff).slice(0, 3);

  const nameOf = (id) => {
    const t = templates.find((tpl) => tpl.id === id);
    return t ? t.name : id;
  };

  let sentence;
  if (!green.length && !watch.length) {
    sentence = 'No strong patterns yet — your signals look fairly steady across meals so far.';
  } else {
    const parts = [];
    if (green.length) {
      parts.push(`${green.map((g) => nameOf(g.id)).join(', ')} tend${green.length === 1 ? 's' : ''} to show up on your better days.`);
    }
    if (watch.length) {
      parts.push(`${watch.map((w) => nameOf(w.id)).join(', ')} tend${watch.length === 1 ? 's' : ''} to show up on your harder days.`);
    }
    sentence = parts.join(' ');
  }

  return {
    greenIds: new Set(green.map((g) => g.id)),
    watchIds: new Set(watch.map((w) => w.id)),
    sentence,
  };
}

export function computeDeviationPattern(checkins) {
  let deviationTotal = 0;
  let deviationScoreSum = 0;
  let plannedTotal = 0;
  let plannedScoreSum = 0;

  checkins.forEach((c) => {
    const vals = [c.signals.energy, c.signals.gut, c.signals.mentalClarity].filter(
      (v) => v !== null && v !== undefined
    );
    if (!vals.length) return;
    const score = vals.reduce((a, b) => a + b, 0) / vals.length;
    const meals = c.meals || {};
    const anyDeviation = ['breakfast', 'lunch', 'dinner'].some((slot) => meals[slot] && meals[slot].ateAsPlanned === false);
    if (anyDeviation) {
      deviationTotal++;
      deviationScoreSum += score;
    } else {
      plannedTotal++;
      plannedScoreSum += score;
    }
  });

  if (deviationTotal < 3 || plannedTotal < 3) {
    return 'Not enough evening check-ins with meal logging yet to compare planned vs. off-plan days.';
  }

  const deviationAvg = deviationScoreSum / deviationTotal;
  const plannedAvg = plannedScoreSum / plannedTotal;
  const diff = plannedAvg - deviationAvg;

  if (diff > 0.4) {
    return `Your signals average higher on days you stuck to the plan (${plannedAvg.toFixed(1)} vs ${deviationAvg.toFixed(1)} off-plan).`;
  }
  if (diff < -0.4) {
    return `Your signals look about the same or a little better on days you strayed from the plan (${deviationAvg.toFixed(1)} vs ${plannedAvg.toFixed(1)}) — worth noticing what you swapped in.`;
  }
  return `Sticking to the plan or not doesn't seem to move your signals much either way so far (${plannedAvg.toFixed(1)} vs ${deviationAvg.toFixed(1)}).`;
}

export async function getGreenWatchIds() {
  const [plans, checkins] = await Promise.all([getAllPlans(), getAllNourishCheckins()]);
  return computeFoodPatterns(plans, checkins, MEAL_TEMPLATES);
}

export async function renderProgressScreen(main) {
  const [allDays, breatheLogs, plans, checkins, appearance] = await Promise.all([
    getAllDays(),
    getAllBreatheLogs(),
    getAllPlans(),
    getAllNourishCheckins(),
    getAppearanceSettings(),
  ]);
  const now = new Date();
  const stats = computeStats(allDays, now);
  const sleepSentence = computeSleepPattern(allDays, breatheLogs);
  const food = computeFoodPatterns(plans, checkins, MEAL_TEMPLATES);
  const deviationSentence = computeDeviationPattern(checkins);
  const wakeDist = computeWakeTimeDistribution(allDays);

  main.innerHTML = `
    <div class="immersive-content">
    <div class="screen">
      <div class="journal-section-title">Progress</div>

      <div class="stat-row">
        <div class="stat-tile"><strong>${stats.closedLast30}</strong><span>days closed, last 30</span></div>
        <div class="stat-tile"><strong>${stats.loopsThisWeek}</strong><span>loops this week</span></div>
        <div class="stat-tile"><strong>${stats.longestRun}</strong><span>longest run</span></div>
      </div>

      <div class="journal-section-title">Last 30 days</div>
      ${dotGridHTML(allDays, now)}

      <div class="entry-card">
        <div class="entry-title" style="margin-bottom:8px;">Sleep pattern</div>
        <p class="muted-note" style="margin:0;">${sleepSentence}</p>
        <p class="muted-note" style="margin:10px 0 ${wakeDist.rows.length ? '10px' : '0'};">${wakeDist.sentence}</p>
        ${
          wakeDist.rows.length
            ? wakeDist.rows
                .map(
                  (r) => `
          <div class="wake-dist-row">
            <span class="wake-dist-label">${r.label}</span>
            <div class="wake-dist-track"><div class="wake-dist-fill" style="width:${r.pct}%;"></div></div>
            <span class="wake-dist-count">${r.count}</span>
          </div>`
                )
                .join('')
            : ''
        }
      </div>

      <div class="entry-card">
        <div class="entry-title" style="margin-bottom:8px;">Green list</div>
        <p class="muted-note" style="margin:0;">${food.sentence}</p>
      </div>

      <div class="entry-card">
        <div class="entry-title" style="margin-bottom:8px;">Planned vs. off-plan</div>
        <p class="muted-note" style="margin:0;">${deviationSentence}</p>
      </div>

      <div class="journal-section-title">Appearance</div>
      <div class="entry-card">
        <div class="duration-chips" id="theme-chips" style="justify-content:flex-start;">
          ${THEME_OPTIONS.map(
            (o) => `<button class="duration-chip ${appearance.theme === o.value ? 'selected' : ''}" data-theme-choice="${o.value}">${o.label}</button>`
          ).join('')}
        </div>
      </div>

      <div class="journal-section-title">Backup</div>
      <div class="entry-card">
        <p class="muted-note" style="margin:0 0 12px;">Everything lives only on this device. Export a backup file now and then, and keep it somewhere safe.</p>
        <div class="backup-actions">
          <button class="cta-button" id="export-btn" style="width:auto; flex:1;">Export backup</button>
          <button class="cta-button" id="import-btn" style="width:auto; flex:1; background:var(--surface); color:var(--text); border:1px solid var(--border);">Import backup</button>
        </div>
        <input type="file" id="import-file" accept="application/json" hidden />
        <div id="backup-status" class="muted-note" style="margin-top:10px;"></div>
      </div>
    </div>
    </div>
    <div class="back-bar">
      <button class="back-bar-btn" id="progress-exit">Back to Today</button>
    </div>`;

  document.getElementById('progress-exit').addEventListener('click', () => {
    location.hash = '#/today';
  });

  document.getElementById('theme-chips').querySelectorAll('[data-theme-choice]').forEach((chip) => {
    chip.addEventListener('click', async () => {
      const theme = chip.dataset.themeChoice;
      appearance.theme = theme;
      await saveAppearanceSettings(appearance);
      applyTheme(theme);
      document
        .getElementById('theme-chips')
        .querySelectorAll('[data-theme-choice]')
        .forEach((c) => c.classList.toggle('selected', c.dataset.themeChoice === theme));
    });
  });

  wireBackup(main);
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function wireBackup(main) {
  const statusEl = document.getElementById('backup-status');

  document.getElementById('export-btn').addEventListener('click', async () => {
    statusEl.textContent = 'Preparing export…';
    try {
      const data = await exportAllData();
      const filename = `circularity-backup-${todayKey()}.json`;
      downloadJSON(data, filename);
      statusEl.textContent = `Exported ${filename}.`;
    } catch (err) {
      statusEl.textContent = 'Export failed. Please try again.';
    }
  });

  const fileInput = document.getElementById('import-file');
  document.getElementById('import-btn').addEventListener('click', () => {
    fileInput.click();
  });

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    if (!file) return;

    statusEl.textContent = 'Reading backup file…';
    let payload;
    try {
      const text = await file.text();
      payload = JSON.parse(text);
    } catch (err) {
      statusEl.textContent = 'That file could not be read as a backup.';
      return;
    }

    if (!payload || !Array.isArray(payload.days)) {
      statusEl.textContent = 'That file does not look like a Circularity backup.';
      return;
    }

    statusEl.innerHTML = '';
    const confirmWrap = document.createElement('div');
    confirmWrap.className = 'duration-chips';
    confirmWrap.style.justifyContent = 'flex-start';
    confirmWrap.innerHTML = `
      <span class="muted-note" style="width:100%; margin:0 0 6px;">Import will overwrite matching local records with this backup (from ${payload.exportedAt ? new Date(payload.exportedAt).toLocaleString() : 'an unknown date'}). Continue?</span>
      <button class="duration-chip" id="import-confirm">Import</button>
      <button class="duration-chip" id="import-cancel">Cancel</button>`;
    statusEl.appendChild(confirmWrap);

    document.getElementById('import-cancel').addEventListener('click', () => {
      statusEl.textContent = '';
    });
    document.getElementById('import-confirm').addEventListener('click', async () => {
      statusEl.textContent = 'Importing…';
      try {
        await importAllData(payload);
        statusEl.textContent = 'Backup imported. Reloading…';
        setTimeout(() => location.reload(), 800);
      } catch (err) {
        statusEl.textContent = 'Import failed. Your existing data has not been changed.';
      }
    });
  });
}
