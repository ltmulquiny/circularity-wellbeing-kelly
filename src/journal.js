import { getThemeForDate } from './content.js';
import {
  setPillar,
  todayKey,
  getJournalEntry,
  saveJournalEntry,
  getAllJournalEntries,
  savePhoto,
  getPhoto,
  getAllMoveLogs,
} from './db.js';
import { GYM_CARDS, MOVEMENT_ORDER } from './move-content.js';
import { recognizeText, isOcrSupported } from './ocr.js';

const PRIMARY_PROMPT_KEY = { morning: 'reflection', evening: 'wentWell' };

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function parseDateKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

function formatDateLabel(dateKey) {
  return parseDateKey(dateKey).toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

function isMorningComplete(entry) {
  if (entry.mode === 'photo') return Boolean(entry.photoId);
  const reflection = (entry.prompts.reflection || '').trim();
  const intention = (entry.prompts.intention || '').trim();
  return Boolean(reflection || intention);
}

async function syncJournalPillar(dateKey) {
  const morning = await getJournalEntry(dateKey, 'morning');
  await setPillar(dateKey, 'journal', isMorningComplete(morning));
}

function promptBlockHTML(key, label, value, { themed = false, multiline = true } = {}) {
  return `
    <div class="prompt-block ${themed ? 'themed' : ''}">
      <label class="prompt-label">${escapeHtml(label)}</label>
      ${
        multiline
          ? `<textarea class="prompt-input" data-key="${key}" rows="2" placeholder="Write here…">${escapeHtml(value)}</textarea>`
          : `<input class="intention-input" data-key="${key}" type="text" value="${escapeHtml(value)}" placeholder="Today I intend to…" />`
      }
    </div>`;
}

function photoCaptureHTML(entry) {
  return `
    <div class="photo-capture">
      ${entry.photoId ? `<img class="photo-thumb" data-photo-img data-photo-id="${entry.photoId}" />` : ''}
      <label class="photo-btn">
        ${entry.photoId ? 'Retake photo' : 'Take a photo of your journal page'}
        <input type="file" accept="image/*" capture="environment" class="photo-input" hidden />
      </label>
      <div class="free-text-block" style="width:100%">
        <label class="free-text-label">Add a line (optional)</label>
        <input class="intention-input" data-key="__freeText" type="text" value="${escapeHtml(entry.freeText || '')}" placeholder="A quick caption…" />
      </div>
    </div>`;
}

function entryBodyHTML(period, entry, theme) {
  if (entry.mode === 'photo') {
    return photoCaptureHTML(entry);
  }

  let fields = '';
  if (period === 'morning') {
    fields =
      promptBlockHTML('reflection', theme.journal.morning, entry.prompts.reflection || '', { themed: true }) +
      promptBlockHTML('intention', 'One line of intention', entry.prompts.intention || '', { multiline: false });
  } else {
    fields =
      promptBlockHTML('wentWell', 'What did I do well today?', entry.prompts.wentWell || '') +
      promptBlockHTML('fellShort', 'Where did I fall short?', entry.prompts.fellShort || '') +
      promptBlockHTML('adversity', theme.journal.eveningThemed, entry.prompts.adversity || '', { themed: true });
  }

  const voiceHint =
    entry.mode === 'voice'
      ? `<div class="voice-hint">Tap into a field, then use your keyboard’s dictation button to speak your answer.</div>`
      : '';

  const freeText = `
    <div class="free-text-block">
      <label class="free-text-label">Anything else (optional)</label>
      <textarea class="prompt-input" data-key="__freeText" rows="2" placeholder="Optional notes…">${escapeHtml(entry.freeText || '')}</textarea>
    </div>`;

  return voiceHint + fields + freeText;
}

export function entryCardHTML(period, entry, theme) {
  const title = period === 'morning' ? 'Morning' : 'Evening';
  const status = entry.updatedAt ? `Saved ${formatTime(entry.updatedAt)}` : 'Not started';
  return `
    <div class="entry-card" data-period="${period}">
      <div class="entry-header">
        <span class="entry-title">${title}</span>
        <span class="entry-status">${status}</span>
      </div>
      <div class="mode-tabs">
        <button class="mode-tab ${entry.mode === 'type' ? 'active' : ''}" data-mode="type">Type</button>
        <button class="mode-tab ${entry.mode === 'voice' ? 'active' : ''}" data-mode="voice">Voice</button>
        <button class="mode-tab ${entry.mode === 'photo' ? 'active' : ''}" data-mode="photo">Photo</button>
      </div>
      <div class="entry-body">${entryBodyHTML(period, entry, theme)}</div>
    </div>`;
}

function trainingSectionHTML(moveLog) {
  if (!moveLog || !moveLog.type) return '';

  let summary;
  if (moveLog.type === 'circuit') {
    const tickedCount = MOVEMENT_ORDER.filter((m) => moveLog.tickedExercises && moveLog.tickedExercises[m]).length;
    summary = `Circuit — ${tickedCount}/${MOVEMENT_ORDER.length} done`;
  } else {
    const card = GYM_CARDS[moveLog.gymCard];
    if (!card) return '';
    const tickedCount = card.exercises.filter((_, i) => moveLog.tickedExercises && moveLog.tickedExercises[`ex_${i}`]).length;
    summary = `${card.label} — ${tickedCount}/${card.exercises.length} done`;
  }

  const extras =
    moveLog.extras && moveLog.extras.trim() ? `<div class="archive-answer">${escapeHtml(moveLog.extras)}</div>` : '';

  return `<div class="archive-entry-title">Training</div><div class="archive-answer">${summary}</div>${extras}`;
}

function archiveRowHTML(dateKey, entriesByPeriod, theme, moveLog) {
  const morning = entriesByPeriod.morning;
  const evening = entriesByPeriod.evening;

  const section = (entry, title) => {
    if (!entry) return '';
    if (entry.mode === 'photo' && entry.photoId) {
      return `
        <div class="archive-entry-title">${title}</div>
        <img class="photo-thumb" data-photo-img data-photo-id="${entry.photoId}" />
        ${entry.freeText ? `<div class="archive-answer">${escapeHtml(entry.freeText)}</div>` : ''}`;
    }
    const rows = Object.entries(entry.prompts || {})
      .filter(([, v]) => v && v.trim())
      .map(([, v]) => `<div class="archive-answer">${escapeHtml(v)}</div>`)
      .join('');
    const free = entry.freeText && entry.freeText.trim() ? `<div class="archive-answer">${escapeHtml(entry.freeText)}</div>` : '';
    if (!rows && !free) return '';
    return `<div class="archive-entry-title">${title}</div>${rows}${free}`;
  };

  const body = section(morning, 'Morning') + section(evening, 'Evening') + trainingSectionHTML(moveLog);

  return `
    <div class="archive-row" data-date="${dateKey}">
      <div class="archive-row-head">
        <span class="archive-date">${formatDateLabel(dateKey)}</span>
        <span class="archive-theme">${theme.name}</span>
      </div>
      <div class="archive-body">${body || '<div class="archive-answer">No entry text.</div>'}</div>
    </div>`;
}

export async function loadPhotoThumbs(root) {
  const imgs = root.querySelectorAll('img[data-photo-img]');
  for (const img of imgs) {
    const id = Number(img.dataset.photoId);
    const record = await getPhoto(id);
    if (record && record.blob) {
      img.src = URL.createObjectURL(record.blob);
    }
  }
}

export async function renderJournalScreen(main) {
  const now = new Date();
  const dateKey = todayKey(now);
  const { theme } = getThemeForDate(now);

  const [morning, evening, allEntries, allMoveLogs] = await Promise.all([
    getJournalEntry(dateKey, 'morning'),
    getJournalEntry(dateKey, 'evening'),
    getAllJournalEntries(),
    getAllMoveLogs(),
  ]);

  const pastByDate = {};
  for (const e of allEntries) {
    if (e.date === dateKey) continue;
    if (!pastByDate[e.date]) pastByDate[e.date] = {};
    pastByDate[e.date][e.period] = e;
  }
  const moveLogByDate = {};
  for (const l of allMoveLogs) {
    if (l.date === dateKey) continue;
    moveLogByDate[l.date] = l;
  }
  const pastDates = Array.from(new Set([...Object.keys(pastByDate), ...Object.keys(moveLogByDate)])).sort((a, b) =>
    a < b ? 1 : -1
  );

  main.innerHTML = `
    <div class="screen">
      <div class="journal-section-title">Today</div>
      ${entryCardHTML('morning', morning, theme)}
      ${entryCardHTML('evening', evening, theme)}

      <div class="archive-header">
        <div class="journal-section-title" style="margin:0;">Archive</div>
      </div>
      <div class="archive-list">
        ${
          pastDates.length
            ? pastDates
                .map((d) => archiveRowHTML(d, pastByDate[d] || {}, getThemeForDate(parseDateKey(d)).theme, moveLogByDate[d]))
                .join('')
            : '<div class="archive-empty">Past days will appear here once you have written a few entries.</div>'
        }
      </div>
    </div>`;

  wireEntryCard(main, 'morning', morning, dateKey, theme, () => renderJournalScreen(main));
  wireEntryCard(main, 'evening', evening, dateKey, theme, () => renderJournalScreen(main));
  wireArchive(main);
  loadPhotoThumbs(main);
}

export function wireEntryCard(root, period, entry, dateKey, theme, onStructuralChange) {
  const card = root.querySelector(`.entry-card[data-period="${period}"]`);
  if (!card) return;

  let saveTimer = null;
  const statusEl = card.querySelector('.entry-status');

  function queueSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      await saveJournalEntry(entry);
      if (period === 'morning') await syncJournalPillar(dateKey);
      if (statusEl) statusEl.textContent = `Saved ${formatTime(entry.updatedAt)}`;
    }, 400);
  }

  card.querySelectorAll('[data-key]').forEach((field) => {
    field.addEventListener('input', () => {
      const key = field.dataset.key;
      if (key === '__freeText') {
        entry.freeText = field.value;
      } else {
        entry.prompts[key] = field.value;
      }
      queueSave();
    });
  });

  card.querySelectorAll('.mode-tab').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (btn.dataset.mode === entry.mode) return;
      entry.mode = btn.dataset.mode;
      await saveJournalEntry(entry);
      if (period === 'morning') await syncJournalPillar(dateKey);
      onStructuralChange();
    });
  });

  const photoInput = card.querySelector('.photo-input');
  if (photoInput) {
    photoInput.addEventListener('change', async () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;
      renderPhotoChoice(card, file, entry, period, dateKey, onStructuralChange);
    });
  }
}

function photoChoiceHTML(previewUrl) {
  return `
    <div class="photo-choice">
      <img class="photo-thumb" src="${previewUrl}" />
      <p class="muted-note" style="margin:0;">What would you like to do with this photo?</p>
      <div class="duration-chips" style="justify-content:flex-start;">
        <button class="duration-chip" data-choice="photo-only">Keep photo only</button>
        ${isOcrSupported() ? '<button class="duration-chip" data-choice="text-only">Convert to text</button>' : ''}
        ${isOcrSupported() ? '<button class="duration-chip" data-choice="both">Keep both</button>' : ''}
      </div>
      <button class="recipe-btn" data-choice="cancel" style="align-self:flex-start;">Cancel</button>
    </div>`;
}

function renderPhotoChoice(card, file, entry, period, dateKey, onStructuralChange) {
  const body = card.querySelector('.entry-body');
  const previewUrl = URL.createObjectURL(file);
  body.innerHTML = photoChoiceHTML(previewUrl);

  body.querySelector('[data-choice="cancel"]').addEventListener('click', () => {
    URL.revokeObjectURL(previewUrl);
    onStructuralChange();
  });

  const photoOnlyBtn = body.querySelector('[data-choice="photo-only"]');
  if (photoOnlyBtn) {
    photoOnlyBtn.addEventListener('click', async () => {
      const photoId = await savePhoto(file);
      entry.photoId = photoId;
      await saveJournalEntry(entry);
      if (period === 'morning') await syncJournalPillar(dateKey);
      URL.revokeObjectURL(previewUrl);
      onStructuralChange();
    });
  }

  const textOnlyBtn = body.querySelector('[data-choice="text-only"]');
  if (textOnlyBtn) {
    textOnlyBtn.addEventListener('click', () => {
      runOcrAndReview(body, file, previewUrl, { keepPhoto: false }, entry, period, dateKey, onStructuralChange);
    });
  }

  const bothBtn = body.querySelector('[data-choice="both"]');
  if (bothBtn) {
    bothBtn.addEventListener('click', () => {
      runOcrAndReview(body, file, previewUrl, { keepPhoto: true }, entry, period, dateKey, onStructuralChange);
    });
  }
}

async function runOcrAndReview(body, file, previewUrl, { keepPhoto }, entry, period, dateKey, onStructuralChange) {
  body.innerHTML = `
    <div class="photo-choice">
      <img class="photo-thumb" src="${previewUrl}" />
      <p class="muted-note" id="ocr-status" style="margin:0;">Reading text from photo…</p>
    </div>`;
  const statusEl = body.querySelector('#ocr-status');

  let text = '';
  let failed = false;
  try {
    text = await recognizeText(file, (m) => {
      if (statusEl && m.status === 'recognizing text') {
        statusEl.textContent = `Reading text from photo… ${Math.round((m.progress || 0) * 100)}%`;
      }
    });
  } catch (e) {
    failed = true;
  }

  body.innerHTML = `
    <div class="photo-choice">
      <img class="photo-thumb" src="${previewUrl}" />
      ${failed ? '<p class="muted-note" style="margin:0;">Couldn’t read text from that photo. You can still edit this by hand, or go back and keep the photo only.</p>' : ''}
      <div class="free-text-block">
        <label class="free-text-label">Extracted text (edit as needed)</label>
        <textarea class="prompt-input" id="ocr-text" rows="5">${escapeHtml(text)}</textarea>
      </div>
      <div class="duration-chips" style="justify-content:flex-start;">
        <button class="cta-button" id="ocr-save" style="width:auto; flex:1;">Save</button>
        <button class="recipe-btn" id="ocr-cancel">Cancel</button>
      </div>
    </div>`;

  document.getElementById('ocr-cancel').addEventListener('click', () => {
    URL.revokeObjectURL(previewUrl);
    onStructuralChange();
  });

  document.getElementById('ocr-save').addEventListener('click', async () => {
    const finalText = document.getElementById('ocr-text').value.trim();
    if (keepPhoto) {
      const photoId = await savePhoto(file);
      entry.photoId = photoId;
      entry.mode = 'photo';
      entry.freeText = finalText;
    } else {
      entry.mode = 'type';
      entry.prompts[PRIMARY_PROMPT_KEY[period]] = finalText;
    }
    await saveJournalEntry(entry);
    if (period === 'morning') await syncJournalPillar(dateKey);
    URL.revokeObjectURL(previewUrl);
    onStructuralChange();
  });
}

function wireArchive(main) {
  main.querySelectorAll('.archive-row-head').forEach((head) => {
    head.addEventListener('click', () => {
      const row = head.closest('.archive-row');
      const wasExpanded = row.classList.contains('expanded');
      row.classList.toggle('expanded');
      if (!wasExpanded) loadPhotoThumbs(row);
    });
  });
}
