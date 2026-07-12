import { getThemeForDate } from './content.js';
import { setPillar, todayKey, markBreatheProtocol } from './db.js';

let activeTimer = null;

export function stopProtocolTimer() {
  if (activeTimer) {
    clearInterval(activeTimer);
    activeTimer = null;
  }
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

function topbarHTML() {
  return `
    <div class="immersive-topbar" style="padding:16px 0 0; width:100%;">
      <button class="exit-btn" id="protocol-exit">&times;</button>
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
  main.innerHTML = `
    <div class="protocol-player">
      ${topbarHTML()}
      <div class="protocol-progress-track"><div class="protocol-progress-fill" id="protocol-progress"></div></div>
      <div class="protocol-stage">
        <div class="reset-circle-wrap"><div class="reset-circle"></div></div>
        <div class="protocol-label" id="protocol-label">Breathe in</div>
      </div>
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

// ---------- Steady: box breathing 4-4-4-4 ----------

const STEADY_CYCLE_MS = 16000;
const STEADY_TOTAL_MS = 4 * 60 * 1000;
const STEADY_LABELS = ['Breathe in', 'Hold', 'Breathe out', 'Hold'];

export async function renderSteadyPlayer(main) {
  stopProtocolTimer();
  main.innerHTML = `
    <div class="protocol-player">
      ${topbarHTML()}
      <div class="protocol-progress-track"><div class="protocol-progress-fill" id="protocol-progress"></div></div>
      <div class="protocol-stage">
        <div class="box-wrap">
          <div class="box-outline"></div>
          <div class="box-dot"></div>
        </div>
        <div class="protocol-label" id="protocol-label">Breathe in</div>
      </div>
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
    progressEl.style.width = `${Math.min(100, (elapsed / STEADY_TOTAL_MS) * 100)}%`;

    const phaseIdx = Math.min(3, Math.floor((elapsed % STEADY_CYCLE_MS) / 4000));
    const label = STEADY_LABELS[phaseIdx];
    if (label !== lastLabel) {
      labelEl.textContent = label;
      lastLabel = label;
    }

    if (elapsed >= STEADY_TOTAL_MS) {
      stopProtocolTimer();
      if (!credited) {
        credited = true;
        await setPillar(dateKey, 'breathe', true);
        await markBreatheProtocol(dateKey, 'steady');
      }
      main.innerHTML = completeScreenHTML('Steady complete', 'Four minutes of even breath.');
      wireDoneExit();
    }
  }, 200);
}

// ---------- Sit: plain mindfulness timer, 2-10 min ----------

const SIT_DURATIONS = [2, 5, 10];

export async function renderSitSetup(main) {
  stopProtocolTimer();
  let selected = 5;

  main.innerHTML = `
    <div class="protocol-player centered">
      ${topbarHTML()}
      <div class="protocol-stage">
        <h2 class="descent-title">Sit</h2>
        <div class="duration-chips" id="duration-chips">
          ${SIT_DURATIONS.map(
            (m) => `<button class="duration-chip ${m === selected ? 'selected' : ''}" data-min="${m}">${m} min</button>`
          ).join('')}
        </div>
        <button class="cta-button" id="sit-begin" style="max-width:220px;">Begin</button>
      </div>
    </div>`;
  wireExitToBreathe();

  const chipsEl = document.getElementById('duration-chips');
  chipsEl.querySelectorAll('.duration-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selected = Number(chip.dataset.min);
      chipsEl
        .querySelectorAll('.duration-chip')
        .forEach((c) => c.classList.toggle('selected', Number(c.dataset.min) === selected));
    });
  });

  document.getElementById('sit-begin').addEventListener('click', () => {
    renderSitPlayer(main, selected);
  });
}

async function renderSitPlayer(main, minutes) {
  stopProtocolTimer();
  const now = new Date();
  const { quote } = getThemeForDate(now);
  const totalMs = minutes * 60 * 1000;
  const dateKey = todayKey(now);

  main.innerHTML = `
    <div class="protocol-player">
      ${topbarHTML()}
      <div class="protocol-progress-track"><div class="protocol-progress-fill" id="protocol-progress"></div></div>
      <div class="protocol-stage">
        <p class="sit-quote" id="sit-quote">${quote.line}</p>
        <div class="sit-dot"></div>
      </div>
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
