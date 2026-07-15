// Minimal promise wrapper around IndexedDB. One store: "days", keyed by
// date string (YYYY-MM-DD, local time). Each record holds pillar completion
// state for that day, extensible by later slices (journal entries, meals,
// training, sleep, etc).

const DB_NAME = 'circularity-wellbeing-kelly';
const DB_VERSION = 6;
const STORE_DAYS = 'days';
const STORE_JOURNAL = 'journal';
const STORE_PHOTOS = 'photos';
const STORE_MOVE_META = 'moveMeta';
const STORE_MOVE_LOG = 'moveLog';
const STORE_SETTINGS = 'settings';
const STORE_PLANS = 'plans';
const STORE_NOURISH_CHECKIN = 'nourishCheckin';
const STORE_BREATHE_LOG = 'breatheLog';
const STORE_CURIOSITY_LOG = 'curiosityLog';

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_DAYS)) {
        db.createObjectStore(STORE_DAYS, { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains(STORE_JOURNAL)) {
        const store = db.createObjectStore(STORE_JOURNAL, { keyPath: 'id' });
        store.createIndex('date', 'date', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
        db.createObjectStore(STORE_PHOTOS, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(STORE_MOVE_META)) {
        db.createObjectStore(STORE_MOVE_META, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_MOVE_LOG)) {
        db.createObjectStore(STORE_MOVE_LOG, { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains(STORE_SETTINGS)) {
        db.createObjectStore(STORE_SETTINGS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_PLANS)) {
        db.createObjectStore(STORE_PLANS, { keyPath: 'weekStart' });
      }
      if (!db.objectStoreNames.contains(STORE_NOURISH_CHECKIN)) {
        db.createObjectStore(STORE_NOURISH_CHECKIN, { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains(STORE_BREATHE_LOG)) {
        db.createObjectStore(STORE_BREATHE_LOG, { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains(STORE_CURIOSITY_LOG)) {
        db.createObjectStore(STORE_CURIOSITY_LOG, { keyPath: 'date' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

function tx(storeName, mode) {
  return openDB().then((db) => db.transaction(storeName, mode).objectStore(storeName));
}

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function emptyDay(dateKey) {
  return {
    date: dateKey,
    pillars: {
      journal: null,
      nourish: null,
      move: null,
      breathe: null,
    },
    sleep: null,
    wakeEvent: null,
  };
}

export async function getDay(dateKey) {
  const store = await tx(STORE_DAYS, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(dateKey);
    req.onsuccess = () => {
      const day = req.result || emptyDay(dateKey);
      if (day.sleep === undefined) day.sleep = null;
      if (day.wakeEvent === undefined) day.wakeEvent = null;
      resolve(day);
    };
    req.onerror = () => reject(req.error);
  });
}

export async function setSleep(dateKey, value) {
  const day = await getDay(dateKey);
  day.sleep = value;
  if (value === 'through') day.wakeEvent = null;
  return putDay(day);
}

export async function setWakeEvent(dateKey, wakeEvent) {
  const day = await getDay(dateKey);
  day.wakeEvent = wakeEvent;
  return putDay(day);
}

export async function putDay(day) {
  const store = await tx(STORE_DAYS, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(day);
    req.onsuccess = () => resolve(day);
    req.onerror = () => reject(req.error);
  });
}

export async function setPillar(dateKey, pillarName, done) {
  const day = await getDay(dateKey);
  day.pillars[pillarName] = done ? new Date().toISOString() : null;
  return putDay(day);
}

export async function getAllDays() {
  const store = await tx(STORE_DAYS, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function journalId(dateKey, period) {
  return `${dateKey}:${period}`;
}

function emptyJournalEntry(dateKey, period) {
  return {
    id: journalId(dateKey, period),
    date: dateKey,
    period,
    mode: 'type',
    prompts: {},
    freeText: '',
    photoId: null,
    updatedAt: null,
  };
}

export async function getJournalEntry(dateKey, period) {
  const store = await tx(STORE_JOURNAL, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(journalId(dateKey, period));
    req.onsuccess = () => resolve(req.result || emptyJournalEntry(dateKey, period));
    req.onerror = () => reject(req.error);
  });
}

export async function saveJournalEntry(entry) {
  entry.updatedAt = new Date().toISOString();
  const store = await tx(STORE_JOURNAL, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(entry);
    req.onsuccess = () => resolve(entry);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllJournalEntries() {
  const store = await tx(STORE_JOURNAL, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

export async function savePhoto(blob) {
  const store = await tx(STORE_PHOTOS, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.add({ blob, createdAt: new Date().toISOString() });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function getPhoto(photoId) {
  const store = await tx(STORE_PHOTOS, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(photoId);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllPhotos() {
  const store = await tx(STORE_PHOTOS, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

const MOVE_LEVELS_ID = 'levels';
const MOVE_MOVEMENTS = ['push', 'pull', 'squat', 'hinge', 'core', 'hang'];

function emptyMoveLevels() {
  const levels = { id: MOVE_LEVELS_ID, counts: {} };
  MOVE_MOVEMENTS.forEach((m) => {
    levels[m] = 0;
    levels.counts[m] = 0;
  });
  return levels;
}

// Defensive normalize: older records may predate the `counts` field
// (completions at the current level, used to trigger the "step up?" prompt).
function normalizeMoveLevels(levels) {
  if (!levels) return emptyMoveLevels();
  if (!levels.counts) levels.counts = {};
  MOVE_MOVEMENTS.forEach((m) => {
    if (typeof levels[m] !== 'number') levels[m] = 0;
    if (typeof levels.counts[m] !== 'number') levels.counts[m] = 0;
  });
  return levels;
}

export async function getMoveLevels() {
  const store = await tx(STORE_MOVE_META, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(MOVE_LEVELS_ID);
    req.onsuccess = () => resolve(normalizeMoveLevels(req.result));
    req.onerror = () => reject(req.error);
  });
}

export async function adjustMoveLevel(movement, delta, maxIndex) {
  const levels = await getMoveLevels();
  const current = levels[movement] || 0;
  levels[movement] = Math.max(0, Math.min(maxIndex, current + delta));
  levels.counts[movement] = 0;
  const store = await tx(STORE_MOVE_META, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(levels);
    req.onsuccess = () => resolve(levels);
    req.onerror = () => reject(req.error);
  });
}

export async function incrementMoveCounts(movements) {
  const levels = await getMoveLevels();
  (movements || MOVE_MOVEMENTS).forEach((m) => {
    if (!MOVE_MOVEMENTS.includes(m)) return;
    levels.counts[m] = (levels.counts[m] || 0) + 1;
  });
  const store = await tx(STORE_MOVE_META, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(levels);
    req.onsuccess = () => resolve(levels);
    req.onerror = () => reject(req.error);
  });
}

export async function resetMoveCount(movement) {
  const levels = await getMoveLevels();
  levels.counts[movement] = 0;
  const store = await tx(STORE_MOVE_META, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(levels);
    req.onsuccess = () => resolve(levels);
    req.onerror = () => reject(req.error);
  });
}

function emptyMoveLog(dateKey) {
  return { date: dateKey, type: null, gymCard: null, feedback: null, tickedExercises: {}, extras: '', updatedAt: null };
}

// Defensive normalize: older records predate tickedExercises/extras.
function normalizeMoveLog(log, dateKey) {
  if (!log) return emptyMoveLog(dateKey);
  if (!log.tickedExercises) log.tickedExercises = {};
  if (typeof log.extras !== 'string') log.extras = '';
  return log;
}

export async function getMoveLog(dateKey) {
  const store = await tx(STORE_MOVE_LOG, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(dateKey);
    req.onsuccess = () => resolve(normalizeMoveLog(req.result, dateKey));
    req.onerror = () => reject(req.error);
  });
}

export async function saveMoveLog(log) {
  log.updatedAt = new Date().toISOString();
  const store = await tx(STORE_MOVE_LOG, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(log);
    req.onsuccess = () => resolve(log);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllMoveLogs() {
  const store = await tx(STORE_MOVE_LOG, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

const NOURISH_SETTINGS_ID = 'nourish';

function emptyNourishSettings() {
  return { id: NOURISH_SETTINGS_ID, planDay: 6, flareMode: false }; // 6 = Saturday
}

export async function getNourishSettings() {
  const store = await tx(STORE_SETTINGS, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(NOURISH_SETTINGS_ID);
    req.onsuccess = () => resolve(req.result || emptyNourishSettings());
    req.onerror = () => reject(req.error);
  });
}

const APPEARANCE_SETTINGS_ID = 'appearance';

function emptyAppearanceSettings() {
  return { id: APPEARANCE_SETTINGS_ID, theme: 'system' }; // 'system' | 'light' | 'dark'
}

export async function getAppearanceSettings() {
  const store = await tx(STORE_SETTINGS, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(APPEARANCE_SETTINGS_ID);
    req.onsuccess = () => resolve(req.result || emptyAppearanceSettings());
    req.onerror = () => reject(req.error);
  });
}

export async function saveAppearanceSettings(settings) {
  const store = await tx(STORE_SETTINGS, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(settings);
    req.onsuccess = () => resolve(settings);
    req.onerror = () => reject(req.error);
  });
}

export async function saveNourishSettings(settings) {
  const store = await tx(STORE_SETTINGS, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(settings);
    req.onsuccess = () => resolve(settings);
    req.onerror = () => reject(req.error);
  });
}

export async function getPlan(weekStartKey) {
  const store = await tx(STORE_PLANS, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(weekStartKey);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

export async function savePlan(plan) {
  const store = await tx(STORE_PLANS, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(plan);
    req.onsuccess = () => resolve(plan);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllPlans() {
  const store = await tx(STORE_PLANS, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function emptyMealLog() {
  return { ateAsPlanned: true, note: '' };
}

function emptyNourishCheckin(dateKey) {
  return {
    date: dateKey,
    checkpoints: { wholeFoods: null, proteinEachMeal: null, microbiome: null },
    signals: { energy: null, gut: null, mentalClarity: null },
    meals: { breakfast: emptyMealLog(), lunch: emptyMealLog(), dinner: emptyMealLog() },
    updatedAt: null,
  };
}

// Defensive normalize: older records predate per-meal actual-vs-planned logging.
function normalizeNourishCheckin(checkin, dateKey) {
  if (!checkin) return emptyNourishCheckin(dateKey);
  if (!checkin.meals) checkin.meals = {};
  ['breakfast', 'lunch', 'dinner'].forEach((slot) => {
    if (!checkin.meals[slot]) checkin.meals[slot] = emptyMealLog();
  });
  return checkin;
}

export async function getNourishCheckin(dateKey) {
  const store = await tx(STORE_NOURISH_CHECKIN, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(dateKey);
    req.onsuccess = () => resolve(normalizeNourishCheckin(req.result, dateKey));
    req.onerror = () => reject(req.error);
  });
}

export async function saveNourishCheckin(checkin) {
  checkin.updatedAt = new Date().toISOString();
  const store = await tx(STORE_NOURISH_CHECKIN, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(checkin);
    req.onsuccess = () => resolve(checkin);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllNourishCheckins() {
  const store = await tx(STORE_NOURISH_CHECKIN, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function emptyBreatheLog(dateKey) {
  return { date: dateKey, protocols: { reset: false, steady: false, sit: false, descent: false } };
}

export async function getBreatheLog(dateKey) {
  const store = await tx(STORE_BREATHE_LOG, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(dateKey);
    req.onsuccess = () => resolve(req.result || emptyBreatheLog(dateKey));
    req.onerror = () => reject(req.error);
  });
}

export async function markBreatheProtocol(dateKey, protocolName) {
  const log = await getBreatheLog(dateKey);
  log.protocols[protocolName] = true;
  const store = await tx(STORE_BREATHE_LOG, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(log);
    req.onsuccess = () => resolve(log);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllBreatheLogs() {
  const store = await tx(STORE_BREATHE_LOG, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

// Curiosity cards are explicitly outside the loop — this log only tracks
// read-state for the archive, never touches `pillars`.
function emptyCuriosityLog(dateKey) {
  return { date: dateKey, read: false, readAt: null };
}

export async function getCuriosityLog(dateKey) {
  const store = await tx(STORE_CURIOSITY_LOG, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.get(dateKey);
    req.onsuccess = () => resolve(req.result || emptyCuriosityLog(dateKey));
    req.onerror = () => reject(req.error);
  });
}

export async function markCuriosityRead(dateKey) {
  const log = await getCuriosityLog(dateKey);
  if (log.read) return log;
  log.read = true;
  log.readAt = new Date().toISOString();
  const store = await tx(STORE_CURIOSITY_LOG, 'readwrite');
  return new Promise((resolve, reject) => {
    const req = store.put(log);
    req.onsuccess = () => resolve(log);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllCuriosityLogs() {
  const store = await tx(STORE_CURIOSITY_LOG, 'readonly');
  return new Promise((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function dataUrlToBlob(dataUrl) {
  const res = await fetch(dataUrl);
  return res.blob();
}

export async function exportAllData() {
  const [
    days,
    journalEntries,
    photos,
    moveLevels,
    moveLogs,
    nourishSettings,
    appearanceSettings,
    plans,
    nourishCheckins,
    breatheLogs,
    curiosityLogs,
  ] = await Promise.all([
    getAllDays(),
    getAllJournalEntries(),
    getAllPhotos(),
    getMoveLevels(),
    getAllMoveLogs(),
    getNourishSettings(),
    getAppearanceSettings(),
    getAllPlans(),
    getAllNourishCheckins(),
    getAllBreatheLogs(),
    getAllCuriosityLogs(),
  ]);

  const photosSerialized = await Promise.all(
    photos.map(async (p) => ({ id: p.id, createdAt: p.createdAt, dataUrl: await blobToDataUrl(p.blob) }))
  );

  return {
    app: 'circularity-wellbeing',
    exportedAt: new Date().toISOString(),
    version: DB_VERSION,
    days,
    journalEntries,
    photos: photosSerialized,
    moveLevels,
    moveLogs,
    nourishSettings,
    appearanceSettings,
    plans,
    nourishCheckins,
    breatheLogs,
    curiosityLogs,
  };
}

async function putAll(storeName, items) {
  if (!Array.isArray(items) || !items.length) return;
  const store = await tx(storeName, 'readwrite');
  await Promise.all(
    items.map(
      (item) =>
        new Promise((resolve, reject) => {
          const req = store.put(item);
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        })
    )
  );
}

async function putOne(storeName, item) {
  if (!item) return;
  const store = await tx(storeName, 'readwrite');
  await new Promise((resolve, reject) => {
    const req = store.put(item);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function importAllData(payload) {
  if (!payload || !Array.isArray(payload.days)) {
    throw new Error('Invalid backup file');
  }

  await putAll(STORE_DAYS, payload.days);
  await putAll(STORE_JOURNAL, payload.journalEntries);
  await putAll(STORE_MOVE_LOG, payload.moveLogs);
  await putAll(STORE_PLANS, payload.plans);
  await putAll(STORE_NOURISH_CHECKIN, payload.nourishCheckins);
  await putAll(STORE_BREATHE_LOG, payload.breatheLogs);
  await putAll(STORE_CURIOSITY_LOG, payload.curiosityLogs);
  await putOne(STORE_MOVE_META, payload.moveLevels);
  await putOne(STORE_SETTINGS, payload.nourishSettings);
  await putOne(STORE_SETTINGS, payload.appearanceSettings);

  if (Array.isArray(payload.photos) && payload.photos.length) {
    const records = await Promise.all(
      payload.photos.map(async (p) => ({ id: p.id, blob: await dataUrlToBlob(p.dataUrl), createdAt: p.createdAt }))
    );
    await putAll(STORE_PHOTOS, records);
  }
}
