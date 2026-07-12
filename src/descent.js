import { getThemeForDate, getWindDownScript } from './content.js';
import { getJournalEntry, setPillar, todayKey, markBreatheProtocol } from './db.js';
import { entryCardHTML, wireEntryCard } from './journal.js';

export async function renderDescentStep1(main) {
  const now = new Date();
  const dateKey = todayKey(now);
  const { theme } = getThemeForDate(now);
  const entry = await getJournalEntry(dateKey, 'evening');

  main.innerHTML = `
    <div class="immersive-topbar">
      <button class="exit-btn" id="descent-exit" aria-label="Close">&times;</button>
    </div>
    <div class="descent-step1">
      <h2 class="descent-title">Evening Descent</h2>
      ${entryCardHTML('evening', entry, theme)}
      <button class="cta-button" id="begin-wind-down">Begin wind down</button>
    </div>`;

  wireEntryCard(main, 'evening', entry, dateKey, theme, () => renderDescentStep1(main));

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

let activeTimer = null;

export function stopWindDown() {
  if (activeTimer) {
    clearTimeout(activeTimer);
    activeTimer = null;
  }
}

export async function renderDescentPlayer(main) {
  stopWindDown();

  const now = new Date();
  const dateKey = todayKey(now);
  const script = getWindDownScript(now);
  const sequence = buildSequence(script);
  let creditGranted = false;

  main.innerHTML = `
    <div class="wind-down" id="wind-down-root">
      <div class="immersive-topbar" style="padding:0; justify-content:flex-end; width:100%;">
        <button class="exit-btn" id="descent-player-exit" aria-label="Close" style="opacity:0.5;">&times;</button>
      </div>
      <div class="phase-bars" id="phase-bars">
        ${PHASE_ORDER.map((p) => `<div class="phase-bar" data-phase="${p}"></div>`).join('')}
      </div>
      <div class="breath-stage">
        <div class="breath-circle-wrap" id="breath-circle-wrap" style="display:none;">
          <div class="breath-circle"></div>
        </div>
        <p class="wind-down-line" id="wind-down-line"></p>
      </div>
      <div style="height:24px;"></div>
    </div>`;

  document.getElementById('descent-player-exit').addEventListener('click', () => {
    location.hash = '#/breathe';
  });

  const root = document.getElementById('wind-down-root');
  const lineEl = document.getElementById('wind-down-line');
  const circleWrap = document.getElementById('breath-circle-wrap');
  const bars = Array.from(document.querySelectorAll('.phase-bar'));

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

    lineEl.style.animation = 'none';
    void lineEl.offsetHeight;
    lineEl.style.animation = '';
    lineEl.textContent = step.text;

    if (step.phase === 'settle' && !creditGranted) {
      creditGranted = true;
      await setPillar(dateKey, 'breathe', true);
      await markBreatheProtocol(dateKey, 'descent');
    }

    if (step.duration) {
      activeTimer = setTimeout(() => showStep(index + 1), step.duration);
    }
  }

  showStep(0);
}
