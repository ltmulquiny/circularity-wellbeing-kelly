import { getThemeForDate, getWindDownScript } from './content.js';
import { getJournalEntry, setPillar, todayKey, markBreatheProtocol } from './db.js';
import { entryCardHTML, wireEntryCard } from './journal.js';
import { startWakeSession } from './wake-lock.js';
import { startAmbient, stopAmbient } from './ambient.js';
import { speakLine, cancelSpeech, isVoiceSupported } from './voice.js';

// Shared with the player screen — set on Step 1, read when the player starts.
let windDownMode = 'voice';

export async function renderDescentStep1(main) {
  const now = new Date();
  const dateKey = todayKey(now);
  const { theme } = getThemeForDate(now);
  const entry = await getJournalEntry(dateKey, 'evening');

  main.innerHTML = `
    <div class="descent-step1">
      <h2 class="descent-title">Evening Descent</h2>
      ${entryCardHTML('evening', entry, theme)}
      <div class="duration-chips" id="wind-down-mode-chips" style="justify-content:flex-start;">
        <button class="duration-chip ${windDownMode === 'voice' ? 'selected' : ''}" data-mode="voice">Voice-guided</button>
        <button class="duration-chip ${windDownMode === 'silent' ? 'selected' : ''}" data-mode="silent">Silent, on-screen</button>
      </div>
      <button class="cta-button" id="begin-wind-down">Begin wind down</button>
    </div>
    <div class="back-bar">
      <button class="back-bar-btn" id="descent-exit">Back to Breathe</button>
    </div>`;

  wireEntryCard(main, 'evening', entry, dateKey, theme, () => renderDescentStep1(main));

  const modeChipsEl = document.getElementById('wind-down-mode-chips');
  modeChipsEl.querySelectorAll('[data-mode]').forEach((chip) => {
    chip.addEventListener('click', () => {
      windDownMode = chip.dataset.mode;
      modeChipsEl.querySelectorAll('[data-mode]').forEach((c) => c.classList.toggle('selected', c.dataset.mode === windDownMode));
    });
  });

  document.getElementById('descent-exit').addEventListener('click', () => {
    location.hash = '#/breathe';
  });
  document.getElementById('begin-wind-down').addEventListener('click', () => {
    location.hash = '#/descent-player';
  });
}

function buildSequence(script) {
  const seq = [];
  script.closing.forEach((text) => seq.push({ phase: 'reflection', text, duration: 7000 }));
  script.breath.forEach((text) => seq.push({ phase: 'breath', text, duration: 24000 }));
  script.settle.forEach((text) => seq.push({ phase: 'settle', text, duration: 26000 }));
  seq.push({ phase: 'settle', text: '', duration: null });
  return seq;
}

const PHASE_ORDER = ['reflection', 'breath', 'settle'];
const MAX_DIM = 0.88;

let activeTimer = null;

export function stopWindDown() {
  if (activeTimer) {
    clearTimeout(activeTimer);
    activeTimer = null;
  }
  stopAmbient();
  cancelSpeech();
  clearMediaSession();
}

function setMediaSession() {
  if (!('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: 'Evening Wind Down',
      artist: 'Circularity Wellbeing',
    });
    navigator.mediaSession.playbackState = 'playing';
  } catch (e) {
    // MediaSession unsupported or MediaMetadata unavailable — safe to skip.
  }
}

function clearMediaSession() {
  if (!('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.playbackState = 'none';
  } catch (e) {
    // ignore
  }
}

export async function renderDescentPlayer(main) {
  stopWindDown();
  startWakeSession();

  const now = new Date();
  const dateKey = todayKey(now);
  const script = getWindDownScript(now);
  const sequence = buildSequence(script);
  const voiceMode = windDownMode === 'voice' && isVoiceSupported();
  const totalMs = sequence.reduce((sum, s) => sum + (s.duration || 0), 0);
  let creditGranted = false;
  let elapsedMs = 0;

  main.innerHTML = `
    <div class="wind-down" id="wind-down-root">
      <div class="phase-bars" id="phase-bars">
        ${PHASE_ORDER.map((p) => `<div class="phase-bar" data-phase="${p}"></div>`).join('')}
      </div>
      <div class="breath-stage">
        <div class="breath-circle-wrap" id="breath-circle-wrap" style="display:none;">
          <div class="breath-circle"></div>
        </div>
        <p class="wind-down-line" id="wind-down-line"></p>
      </div>
      <div class="bottom-close-wrap">
        <button class="exit-btn" id="descent-player-exit" aria-label="Close" style="opacity:0.6;">&times;</button>
      </div>
    </div>`;

  document.getElementById('descent-player-exit').addEventListener('click', () => {
    location.hash = '#/breathe';
  });

  const root = document.getElementById('wind-down-root');
  const lineEl = document.getElementById('wind-down-line');
  const circleWrap = document.getElementById('breath-circle-wrap');
  const bars = Array.from(document.querySelectorAll('.phase-bar'));

  if (voiceMode) {
    startAmbient();
    setMediaSession();
  }

  function updateBars(phase) {
    const phaseIdx = PHASE_ORDER.indexOf(phase);
    bars.forEach((bar, i) => {
      bar.classList.remove('active', 'passed');
      if (i < phaseIdx) bar.classList.add('passed');
      else if (i === phaseIdx) bar.classList.add('active');
    });
  }

  async function showStep(index) {
    if (index >= sequence.length) return;
    const step = sequence[index];

    updateBars(step.phase);
    circleWrap.style.display = step.phase === 'breath' ? 'flex' : 'none';
    root.classList.toggle('settle', step.phase === 'settle');

    const dimFrac = totalMs ? Math.min(1, elapsedMs / totalMs) : 0;
    root.style.setProperty('--dim', String(dimFrac * MAX_DIM));

    lineEl.style.animation = 'none';
    void lineEl.offsetHeight;
    lineEl.style.animation = '';
    lineEl.textContent = step.text;

    if (voiceMode && step.text) {
      speakLine(step.text);
    }

    if (step.phase === 'settle' && !creditGranted) {
      creditGranted = true;
      await setPillar(dateKey, 'breathe', true);
      await markBreatheProtocol(dateKey, 'descent');
    }

    if (step.duration) {
      activeTimer = setTimeout(() => {
        elapsedMs += step.duration;
        showStep(index + 1);
      }, step.duration);
    } else {
      root.style.setProperty('--dim', String(MAX_DIM));
    }
  }

  showStep(0);
}
