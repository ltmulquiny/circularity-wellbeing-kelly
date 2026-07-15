import { getThemeForDate } from './content.js';
import { setPillar, todayKey, markBreatheProtocol } from './db.js';
import { startWakeSession, endWakeSession } from './wake-lock.js';
import { startAmbient, stopAmbient } from './ambient.js';
import { speakLine, cancelSpeech, isVoiceSupported } from './voice.js';

let activeTimer = null;

export function stopProtocolTimer() {
  if (activeTimer) {
    clearInterval(activeTimer);
    clearTimeout(activeTimer);
    activeTimer = null;
  }
  stopAmbient();
  cancelSpeech();
}

function playBell() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 528;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 2.3);
    osc.onended = () => ctx.close();
  } catch (e) {
    // Web Audio unavailable — skip silently, visuals still carry the cue.
  }
}

function bottomCloseHTML() {
  return `
    <div class="bottom-close-wrap">
      <button class="exit-btn" id="protocol-exit" aria-label="Close">&times;</button>
    </div>`;
}

function wireExitToBreathe() {
  const btn = document.getElementById('protocol-exit');
  if (btn) btn.addEventListener('click', () => { location.hash = '#/breathe'; });
}

function completeScreenHTML(title, message) {
  return `
    <div class="protocol-player centered">
      <div class="protocol-complete">
        <h2 class="descent-title">${title}</h2>
        <p class="protocol-sub" style="margin-top:0;">${message}</p>
        <button class="cta-button" id="protocol-done-exit">Back to Breathe</button>
      </div>
    </div>`;
}

function wireDoneExit() {
  document.getElementById('protocol-done-exit').addEventListener('click', () => {
    location.hash = '#/breathe';
  });
}

// ---------- Reset: physiological sigh, 60s ----------

const RESET_CYCLE_MS = 8000;
const RESET_TOTAL_MS = 60000;

function resetLabel(cyclePos) {
  if (cyclePos < 2000) return 'Breathe in';
  if (cyclePos < 3000) return 'Sip in again';
  return 'Let it all out, slowly';
}

export async function renderResetPlayer(main) {
  stopProtocolTimer();
  startWakeSession();
  main.innerHTML = `
    <div class="protocol-player">
      <div class="protocol-progress-track"><div class="protocol-progress-fill" id="protocol-progress"></div></div>
      <div class="protocol-stage">
        <div class="reset-circle-wrap"><div class="reset-circle"></div></div>
        <div class="protocol-label" id="protocol-label">Breathe in</div>
      </div>
      ${bottomCloseHTML()}
    </div>`;
  wireExitToBreathe();

  const labelEl = document.getElementById('protocol-label');
  const progressEl = document.getElementById('protocol-progress');
  const start = Date.now();
  const dateKey = todayKey();
  let lastLabel = '';
  let credited = false;

  activeTimer = setInterval(async () => {
    const elapsed = Date.now() - start;
    progressEl.style.width = `${Math.min(100, (elapsed / RESET_TOTAL_MS) * 100)}%`;

    const label = resetLabel(elapsed % RESET_CYCLE_MS);
    if (label !== lastLabel) {
      labelEl.textContent = label;
      lastLabel = label;
    }

    if (elapsed >= RESET_TOTAL_MS) {
      stopProtocolTimer();
      endWakeSession();
      if (!credited) {
        credited = true;
        await setPillar(dateKey, 'breathe', true);
        await markBreatheProtocol(dateKey, 'reset');
      }
      main.innerHTML = completeScreenHTML('Reset complete', 'One minute, well spent.');
      wireDoneExit();
    }
  }, 200);
}

// ---------- Steady: box breathing (classic 4-4-4-4 or coherent 5.5/5.5) ----------

const STEADY_PATTERNS = {
  classic: { label: 'Classic (4-4-4-4)', cycleMs: 16000, labels: ['Breathe in', 'Hold', 'Breathe out', 'Hold'] },
  coherent: { label: 'Coherent (5.5 / 5.5)', cycleMs: 11000, labels: ['Breathe in', 'Breathe out'] },
};
const ROUND_PRESETS = [4, 6, 8];
const DEFAULT_ROUNDS = 6;

export async function renderSteadySetup(main) {
  stopProtocolTimer();
  let pattern = 'classic';
  let rounds = DEFAULT_ROUNDS;
  let customMode = false;

  function draw() {
    main.innerHTML = `
      <div class="protocol-player centered">
        <div class="protocol-stage">
          <h2 class="descent-title">Steady</h2>
          <div class="duration-chips" id="pattern-chips">
            ${Object.entries(STEADY_PATTERNS)
              .map(([key, p]) => `<button class="duration-chip ${pattern === key ? 'selected' : ''}" data-pattern="${key}">${p.label}</button>`)
              .join('')}
          </div>
          <div class="duration-chips" id="rounds-chips">
            ${ROUND_PRESETS.map(
              (r) => `<button class="duration-chip ${!customMode && rounds === r ? 'selected' : ''}" data-rounds="${r}">${r} rounds</button>`
            ).join('')}
            <button class="duration-chip ${customMode ? 'selected' : ''}" data-rounds="custom">Custom</button>
          </div>
          ${
            customMode
              ? `<div class="rounds-stepper">
                  <button class="rounds-stepper-btn" id="rounds-minus" aria-label="Fewer rounds">−</button>
                  <span class="rounds-stepper-value" id="rounds-value">${rounds}</span>
                  <button class="rounds-stepper-btn" id="rounds-plus" aria-label="More rounds">+</button>
                </div>`
              : ''
          }
          <button class="cta-button" id="steady-begin" style="max-width:220px;">Begin</button>
        </div>
        ${bottomCloseHTML()}
      </div>`;
    wireExitToBreathe();

    main.querySelectorAll('[data-pattern]').forEach((chip) => {
      chip.addEventListener('click', () => {
        pattern = chip.dataset.pattern;
        draw();
      });
    });

    main.querySelectorAll('[data-rounds]').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.dataset.rounds === 'custom') {
          customMode = true;
          rounds = rounds || 10;
        } else {
          customMode = false;
          rounds = Number(chip.dataset.rounds);
        }
        draw();
      });
    });

    if (customMode) {
      document.getElementById('rounds-minus').addEventListener('click', () => {
        rounds = Math.max(2, rounds - 1);
        document.getElementById('rounds-value').textContent = rounds;
      });
      document.getElementById('rounds-plus').addEventListener('click', () => {
        rounds = Math.min(30, rounds + 1);
        document.getElementById('rounds-value').textContent = rounds;
      });
    }

    document.getElementById('steady-begin').addEventListener('click', () => {
      renderSteadyPlayer(main, pattern, rounds);
    });
  }

  draw();
}

async function renderSteadyPlayer(main, patternKey, rounds) {
  stopProtocolTimer();
  startWakeSession();
  const pattern = STEADY_PATTERNS[patternKey];
  const totalMs = pattern.cycleMs * rounds;
  const phaseMs = pattern.cycleMs / pattern.labels.length;
  const visualHTML =
    patternKey === 'classic'
      ? `<div class="box-wrap"><div class="box-outline"></div><div class="box-dot"></div></div>`
      : `<div class="coherent-circle-wrap"><div class="coherent-circle"></div></div>`;

  main.innerHTML = `
    <div class="protocol-player">
      <div class="protocol-progress-track"><div class="protocol-progress-fill" id="protocol-progress"></div></div>
      <div class="protocol-stage">
        ${visualHTML}
        <div class="protocol-label" id="protocol-label">${pattern.labels[0]}</div>
      </div>
      ${bottomCloseHTML()}
    </div>`;
  wireExitToBreathe();

  const labelEl = document.getElementById('protocol-label');
  const progressEl = document.getElementById('protocol-progress');
  const start = Date.now();
  const dateKey = todayKey();
  let lastLabel = '';
  let credited = false;

  activeTimer = setInterval(async () => {
    const elapsed = Date.now() - start;
    progressEl.style.width = `${Math.min(100, (elapsed / totalMs) * 100)}%`;

    const phaseIdx = Math.min(pattern.labels.length - 1, Math.floor((elapsed % pattern.cycleMs) / phaseMs));
    const label = pattern.labels[phaseIdx];
    if (label !== lastLabel) {
      labelEl.textContent = label;
      lastLabel = label;
    }

    if (elapsed >= totalMs) {
      stopProtocolTimer();
      endWakeSession();
      if (!credited) {
        credited = true;
        await setPillar(dateKey, 'breathe', true);
        await markBreatheProtocol(dateKey, 'steady');
      }
      main.innerHTML = completeScreenHTML('Steady complete', `${rounds} rounds of even breath.`);
      wireDoneExit();
    }
  }, 200);
}

// ---------- Sit: guided meditation (default) or silent timer ----------

const SIT_DURATIONS = [3, 5, 10];

export async function renderSitSetup(main) {
  stopProtocolTimer();
  let selectedMin = 5;
  let mode = 'guided';

  main.innerHTML = `
    <div class="protocol-player centered">
      <div class="protocol-stage">
        <h2 class="descent-title">Sit</h2>
        <div class="duration-chips" id="duration-chips">
          ${SIT_DURATIONS.map(
            (m) => `<button class="duration-chip ${m === selectedMin ? 'selected' : ''}" data-min="${m}">${m} min</button>`
          ).join('')}
        </div>
        <div class="duration-chips" id="mode-chips">
          <button class="duration-chip selected" data-mode="guided">Guided</button>
          <button class="duration-chip" data-mode="silent">Silent timer</button>
        </div>
        <button class="cta-button" id="sit-begin" style="max-width:220px;">Begin</button>
      </div>
      ${bottomCloseHTML()}
    </div>`;
  wireExitToBreathe();

  const chipsEl = document.getElementById('duration-chips');
  chipsEl.querySelectorAll('.duration-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedMin = Number(chip.dataset.min);
      chipsEl
        .querySelectorAll('.duration-chip')
        .forEach((c) => c.classList.toggle('selected', Number(c.dataset.min) === selectedMin));
    });
  });

  const modeChipsEl = document.getElementById('mode-chips');
  modeChipsEl.querySelectorAll('.duration-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      mode = chip.dataset.mode;
      modeChipsEl.querySelectorAll('.duration-chip').forEach((c) => c.classList.toggle('selected', c.dataset.mode === mode));
    });
  });

  document.getElementById('sit-begin').addEventListener('click', () => {
    if (mode === 'silent') {
      renderSitSilentPlayer(main, selectedMin);
    } else {
      renderSitGuidedPlayer(main, selectedMin);
    }
  });
}

async function renderSitSilentPlayer(main, minutes) {
  stopProtocolTimer();
  startWakeSession();
  const now = new Date();
  const { quote } = getThemeForDate(now);
  const totalMs = minutes * 60 * 1000;
  const dateKey = todayKey(now);

  main.innerHTML = `
    <div class="protocol-player">
      <div class="protocol-progress-track"><div class="protocol-progress-fill" id="protocol-progress"></div></div>
      <div class="protocol-stage">
        <p class="sit-quote" id="sit-quote">${quote.line}</p>
        <div class="sit-dot"></div>
      </div>
      ${bottomCloseHTML()}
    </div>`;
  wireExitToBreathe();

  playBell();
  setTimeout(() => {
    const q = document.getElementById('sit-quote');
    if (q) q.style.visibility = 'hidden';
  }, 4000);

  const progressEl = document.getElementById('protocol-progress');
  const start = Date.now();
  let credited = false;

  activeTimer = setInterval(async () => {
    const elapsed = Date.now() - start;
    progressEl.style.width = `${Math.min(100, (elapsed / totalMs) * 100)}%`;

    if (elapsed >= totalMs) {
      stopProtocolTimer();
      endWakeSession();
      if (!credited) {
        credited = true;
        await setPillar(dateKey, 'breathe', true);
        await markBreatheProtocol(dateKey, 'sit');
      }
      playBell();
      main.innerHTML = completeScreenHTML('Sit complete', 'Silence, well kept.');
      wireDoneExit();
    }
  }, 200);
}

function pickSitQuotes(theme, count) {
  const pool = theme.quotes.map((q) => q.line);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

function quoteCountForMinutes(minutes) {
  if (minutes <= 3) return 3;
  if (minutes <= 5) return 4;
  return 6;
}

async function renderSitGuidedPlayer(main, minutes) {
  stopProtocolTimer();
  startWakeSession();
  const now = new Date();
  const { theme } = getThemeForDate(now);
  const dateKey = todayKey(now);
  const totalMs = minutes * 60 * 1000;
  const introMs = 5000;
  const quotes = pickSitQuotes(theme, quoteCountForMinutes(minutes));
  const perQuoteMs = Math.max(9000, (totalMs - introMs) / quotes.length);

  const sequence = [{ type: 'intro', text: '', duration: introMs }];
  quotes.forEach((line) => sequence.push({ type: 'quote', text: line, duration: perQuoteMs }));
  sequence.push({ type: 'silence', text: '', duration: null });

  main.innerHTML = `
    <div class="protocol-player" id="sit-guided-root">
      <div class="protocol-progress-track"><div class="protocol-progress-fill" id="protocol-progress"></div></div>
      <div class="protocol-stage">
        <p class="sit-quote" id="sit-guided-line" style="min-height:3.5em;"></p>
        <div class="sit-dot"></div>
      </div>
      ${bottomCloseHTML()}
    </div>`;
  wireExitToBreathe();

  startAmbient();

  const progressEl = document.getElementById('protocol-progress');
  const lineEl = document.getElementById('sit-guided-line');
  const dateKey2 = dateKey;
  let credited = false;
  let cumulativeMs = 0;
  const start = Date.now();

  async function showStep(index) {
    if (index >= sequence.length) return;
    const step = sequence[index];

    lineEl.textContent = step.text;
    if (step.type === 'quote' && isVoiceSupported()) {
      speakLine(step.text);
    }

    if (step.type === 'silence' && !credited) {
      credited = true;
      await setPillar(dateKey2, 'breathe', true);
      await markBreatheProtocol(dateKey2, 'sit');
    }

    if (step.duration) {
      activeTimer = setTimeout(() => {
        cumulativeMs += step.duration;
        const elapsed = Date.now() - start;
        progressEl.style.width = `${Math.min(100, (elapsed / totalMs) * 100)}%`;
        showStep(index + 1);
      }, step.duration);
    } else {
      progressEl.style.width = '100%';
    }
  }

  showStep(0);
}
