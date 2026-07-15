import { MEAL_TEMPLATES, BUSY_SNACKS, DIVERTICULITIS_INFO } from './nourish-content.js';
import {
  todayKey,
  setPillar,
  getNourishSettings,
  saveNourishSettings,
  getPlan,
  savePlan,
  getNourishCheckin,
  saveNourishCheckin,
} from './db.js';
import { getGreenWatchIds } from './progress.js';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_ABBR = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MEAL_SLOTS = ['breakfast', 'lunch', 'dinner'];
const MEAL_LABEL = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' };

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function templateById(id) {
  return MEAL_TEMPLATES.find((t) => t.id === id);
}

function poolFor(mealType, gentle) {
  const filtered = MEAL_TEMPLATES.filter((t) => t.mealType === mealType && (!gentle || t.gentle));
  return filtered.length ? filtered : MEAL_TEMPLATES.filter((t) => t.mealType === mealType);
}

function weightedShuffle(pool, greenIds) {
  const weighted = [];
  pool.forEach((t) => {
    const weight = greenIds && greenIds.has(t.id) ? 3 : 1;
    for (let i = 0; i < weight; i++) weighted.push(t);
  });
  return weighted.sort(() => Math.random() - 0.5);
}

function pickRandom(pool, excludeIds, greenIds) {
  const filtered = pool.filter((t) => !excludeIds.includes(t.id));
  const from = filtered.length ? filtered : pool;
  const shuffled = weightedShuffle(from, greenIds);
  return shuffled[0];
}

function dateAtOffset(weekStartDate, offset) {
  const d = new Date(weekStartDate);
  d.setDate(d.getDate() + offset);
  return d;
}

export function planWeekStartDate(date, planDay) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diff = (d.getDay() - planDay + 7) % 7;
  d.setDate(d.getDate() - diff);
  return d;
}

function generatePlan(weekStartDate, flareMode, greenIds) {
  const days = [];
  const usedThisWeek = { breakfast: [], lunch: [], dinner: [] };
  for (let i = 0; i < 7; i++) {
    const date = todayKey(dateAtOffset(weekStartDate, i));
    const day = { date };
    MEAL_SLOTS.forEach((slot) => {
      const pick = pickRandom(poolFor(slot, flareMode), usedThisWeek[slot], greenIds);
      day[slot] = pick.id;
      usedThisWeek[slot].push(pick.id);
    });
    days.push(day);
  }
  return { weekStart: todayKey(weekStartDate), days, flareMode, shoppingChecked: {} };
}

export async function getOrCreatePlan(date, forceRegenerate = false) {
  const settings = await getNourishSettings();
  const weekStartDate = planWeekStartDate(date, settings.planDay);
  const weekStartKey = todayKey(weekStartDate);
  let plan = forceRegenerate ? null : await getPlan(weekStartKey);
  if (!plan) {
    const { greenIds } = await getGreenWatchIds();
    plan = generatePlan(weekStartDate, settings.flareMode, greenIds);
    await savePlan(plan);
  }
  return { plan, settings };
}

async function getAlternates(mealType, currentId, flareMode, count) {
  const { greenIds } = await getGreenWatchIds();
  const pool = poolFor(mealType, flareMode).filter((t) => t.id !== currentId);
  const shuffled = weightedShuffle(pool, greenIds);
  const seen = new Set();
  const result = [];
  for (const t of shuffled) {
    if (seen.has(t.id)) continue;
    seen.add(t.id);
    result.push(t);
    if (result.length >= count) break;
  }
  return result;
}

function mealCardHTML(slot, templateId, swappable, alternates) {
  const t = templateById(templateId);
  return `
    <div class="meal-card" data-slot="${slot}">
      <div class="meal-header">
        <div>
          <div class="meal-slot-label">${MEAL_LABEL[slot]}</div>
          <div class="meal-name">${t.name}</div>
        </div>
        <div style="display:flex; gap:6px;">
          <button class="recipe-btn" data-recipe="${slot}">Recipe</button>
          ${swappable ? `<button class="swap-btn" data-swap="${slot}" aria-label="Swap">⇄</button>` : ''}
        </div>
      </div>
      <div class="meal-framework">${t.protein} · ${t.plants} · ${t.fibre} · ${t.carbs}</div>
      <div class="meal-recipe-detail" id="recipe-${slot}" style="display:none;">
        <div class="recipe-time">⏱ ${t.time}</div>
        <ul class="recipe-ingredients">
          ${t.ingredients.map((ing) => `<li><span>${ing.name}</span><span class="ing-amount">${ing.amount}</span></li>`).join('')}
        </ul>
        <ol class="recipe-steps">
          ${t.steps.map((s) => `<li>${s}</li>`).join('')}
        </ol>
      </div>
      <div class="meal-alternates" id="alt-${slot}" style="display:none;">
        ${(alternates || [])
          .map((alt) => `<button class="duration-chip" data-pick="${slot}:${alt.id}">${alt.name}</button>`)
          .join('')}
      </div>
    </div>`;
}

function futureDayRow(day) {
  const date = new Date(day.date + 'T00:00:00');
  const label = `${DAY_ABBR[date.getDay()]} ${date.getDate()} ${date.toLocaleDateString(undefined, { month: 'short' })}`;
  const names = MEAL_SLOTS.map((s) => templateById(day[s]).name).join(', ');
  return `
    <div class="future-day-row">
      <span class="future-day-date">${label}</span>
      <span class="future-day-meals">${names}</span>
    </div>`;
}

function shoppingItemCount(plan) {
  const seen = new Set();
  plan.days.forEach((day) => {
    MEAL_SLOTS.forEach((slot) => {
      templateById(day[slot]).ingredients.forEach((ing) => seen.add(`${ing.section}:${ing.name}`));
    });
  });
  BUSY_SNACKS.forEach((s) => seen.add(`${s.section}:${s.name}`));
  return seen.size;
}

function ratingDotsHTML(key, value) {
  return `
    <div class="rating-dots" data-signal="${key}">
      ${[1, 2, 3, 4, 5].map((n) => `<button class="rating-dot ${value >= n ? 'filled' : ''}" data-value="${n}"></button>`).join('')}
    </div>`;
}

export async function renderNourishScreen(main) {
  const now = new Date();
  const dateKey = todayKey(now);
  const { plan, settings } = await getOrCreatePlan(now);
  const checkin = await getNourishCheckin(dateKey);

  const todayIdx = plan.days.findIndex((d) => d.date === dateKey);
  const todayPlan = plan.days[todayIdx];
  const futureDays = plan.days.filter((d) => d.date !== dateKey);
  const itemCount = shoppingItemCount(plan);

  main.innerHTML = `
    <div class="screen">
      <div class="date-row">
        <div class="journal-section-title" style="margin:0;">Nourish</div>
        <button class="flare-toggle ${settings.flareMode ? 'active' : ''}" id="flare-toggle">
          ${settings.flareMode ? 'Flare mode: On' : 'Flare mode: Off'}
        </button>
      </div>

      <div class="ref-card" id="ref-card">
        <div class="ref-card-head">Diverticulitis reference</div>
        <div class="ref-card-body" id="ref-card-body" style="display:none;">
          <p><strong>Remission:</strong> ${DIVERTICULITIS_INFO.remission}</p>
          <p><strong>Flare:</strong> ${DIVERTICULITIS_INFO.flare}</p>
          <p class="muted-note" style="margin-top:0;">${DIVERTICULITIS_INFO.disclaimer}</p>
        </div>
      </div>

      <div class="plan-day-row">
        Plan day: <button class="plan-day-btn" id="plan-day-btn">${DAY_NAMES[settings.planDay]}</button>
      </div>

      <div class="journal-section-title">Today</div>
      ${MEAL_SLOTS.map((slot) => mealCardHTML(slot, todayPlan[slot], true, [])).join('')}

      <div class="entry-card">
        <div class="entry-title" style="margin-bottom:8px;">Busy snacks</div>
        <div class="meal-framework">${BUSY_SNACKS.map((s) => s.name).join(' · ')}</div>
      </div>

      <button class="cta-button" id="shopping-list-btn">Shopping list (${itemCount} items)</button>

      <div class="journal-section-title">This week</div>
      <div class="future-day-list">
        ${futureDays.map(futureDayRow).join('')}
      </div>

      <div class="entry-card" id="checkin-card">
        <div class="entry-title" style="margin-bottom:8px;">Evening check-in</div>

        <div class="entry-title" style="margin-bottom:4px; font-size:13px;">Today's meals</div>
        ${MEAL_SLOTS.map((slot) => {
          const t = templateById(todayPlan[slot]);
          const meal = checkin.meals[slot];
          return `
          <div class="meal-log-row" data-meal-slot="${slot}">
            <div class="meal-log-head">
              <span class="meal-log-name">${MEAL_LABEL[slot]}: ${t.name}</span>
            </div>
            <div class="duration-chips" style="justify-content:flex-start;">
              <button class="duration-chip ${meal.ateAsPlanned ? 'selected' : ''}" data-meal-choice="${slot}:planned">Ate as planned</button>
              <button class="duration-chip ${!meal.ateAsPlanned ? 'selected' : ''}" data-meal-choice="${slot}:different">Ate something else</button>
            </div>
            <textarea class="prompt-input meal-note" data-meal-note="${slot}" rows="2" placeholder="What did you have instead?" style="display:${meal.ateAsPlanned ? 'none' : 'block'};">${escapeHtml(meal.note || '')}</textarea>
          </div>`;
        }).join('')}

        <div class="duration-chips" style="justify-content:flex-start; flex-wrap:wrap; margin-top:6px;">
          <button class="duration-chip ${checkin.checkpoints.wholeFoods ? 'selected' : ''}" data-checkpoint="wholeFoods">Mostly whole foods</button>
          <button class="duration-chip ${checkin.checkpoints.proteinEachMeal ? 'selected' : ''}" data-checkpoint="proteinEachMeal">Protein each meal</button>
          <button class="duration-chip ${checkin.checkpoints.microbiome ? 'selected' : ''}" data-checkpoint="microbiome">Fed the microbiome</button>
        </div>
        <div class="signal-row"><span class="signal-label">Energy</span>${ratingDotsHTML('energy', checkin.signals.energy)}</div>
        <div class="signal-row"><span class="signal-label">Gut</span>${ratingDotsHTML('gut', checkin.signals.gut)}</div>
        <div class="signal-row"><span class="signal-label">Mental clarity</span>${ratingDotsHTML('mentalClarity', checkin.signals.mentalClarity)}</div>
      </div>
    </div>`;

  wireNourishScreen(main, plan, settings, checkin, dateKey);
}

function wireNourishScreen(main, plan, settings, checkin, dateKey) {
  document.getElementById('ref-card').addEventListener('click', () => {
    const body = document.getElementById('ref-card-body');
    body.style.display = body.style.display === 'none' ? 'block' : 'none';
  });

  document.getElementById('flare-toggle').addEventListener('click', async () => {
    settings.flareMode = !settings.flareMode;
    await saveNourishSettings(settings);
    const weekStartDate = planWeekStartDate(new Date(), settings.planDay);
    const { greenIds } = await getGreenWatchIds();
    const regenerated = generatePlan(weekStartDate, settings.flareMode, greenIds);
    await savePlan(regenerated);
    renderNourishScreen(main);
  });

  document.getElementById('plan-day-btn').addEventListener('click', () => {
    renderPlanDayPicker(main, settings);
  });

  document.getElementById('shopping-list-btn').addEventListener('click', () => {
    location.hash = '#/shopping-list';
  });

  main.querySelectorAll('[data-recipe]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = btn.dataset.recipe;
      const detail = document.getElementById(`recipe-${slot}`);
      const isOpen = detail.style.display !== 'none';
      detail.style.display = isOpen ? 'none' : 'flex';
      btn.textContent = isOpen ? 'Recipe' : 'Hide recipe';
    });
  });

  main.querySelectorAll('.swap-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const slot = btn.dataset.swap;
      const altBox = document.getElementById(`alt-${slot}`);
      const isOpen = altBox.style.display !== 'none';
      main.querySelectorAll('.meal-alternates').forEach((el) => (el.style.display = 'none'));
      if (isOpen) return;
      const todayPlan = plan.days.find((d) => d.date === dateKey);
      const alternates = await getAlternates(slot, todayPlan[slot], settings.flareMode, 3);
      altBox.innerHTML = alternates
        .map((alt) => `<button class="duration-chip" data-pick="${slot}:${alt.id}">${alt.name}</button>`)
        .join('');
      altBox.style.display = 'flex';
      altBox.querySelectorAll('[data-pick]').forEach((pickBtn) => {
        pickBtn.addEventListener('click', async () => {
          const [pickSlot, templateId] = pickBtn.dataset.pick.split(':');
          const day = plan.days.find((d) => d.date === dateKey);
          day[pickSlot] = templateId;
          await savePlan(plan);
          renderNourishScreen(main);
        });
      });
    });
  });

  main.querySelectorAll('[data-meal-choice]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const [slot, choice] = btn.dataset.mealChoice.split(':');
      const ateAsPlanned = choice === 'planned';
      checkin.meals[slot].ateAsPlanned = ateAsPlanned;
      await saveNourishCheckin(checkin);
      const row = main.querySelector(`.meal-log-row[data-meal-slot="${slot}"]`);
      row.querySelectorAll('[data-meal-choice]').forEach((b) => {
        b.classList.toggle('selected', b.dataset.mealChoice === `${slot}:${choice}`);
      });
      row.querySelector('.meal-note').style.display = ateAsPlanned ? 'none' : 'block';
    });
  });

  main.querySelectorAll('[data-meal-note]').forEach((textarea) => {
    let saveTimer = null;
    textarea.addEventListener('input', () => {
      clearTimeout(saveTimer);
      const slot = textarea.dataset.mealNote;
      checkin.meals[slot].note = textarea.value;
      saveTimer = setTimeout(() => saveNourishCheckin(checkin), 400);
    });
  });

  main.querySelectorAll('[data-checkpoint]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const key = btn.dataset.checkpoint;
      checkin.checkpoints[key] = !checkin.checkpoints[key];
      btn.classList.toggle('selected', checkin.checkpoints[key]);
      await saveNourishCheckin(checkin);
      await syncNourishPillar(dateKey, checkin);
    });
  });

  main.querySelectorAll('.rating-dots').forEach((group) => {
    group.querySelectorAll('.rating-dot').forEach((dot) => {
      dot.addEventListener('click', async () => {
        const key = group.dataset.signal;
        const value = Number(dot.dataset.value);
        checkin.signals[key] = checkin.signals[key] === value ? null : value;
        group.querySelectorAll('.rating-dot').forEach((d, i) => {
          d.classList.toggle('filled', checkin.signals[key] >= i + 1);
        });
        await saveNourishCheckin(checkin);
        await syncNourishPillar(dateKey, checkin);
      });
    });
  });
}

async function syncNourishPillar(dateKey, checkin) {
  const answered =
    checkin.checkpoints.wholeFoods !== null ||
    checkin.checkpoints.proteinEachMeal !== null ||
    checkin.checkpoints.microbiome !== null ||
    checkin.signals.energy !== null ||
    checkin.signals.gut !== null ||
    checkin.signals.mentalClarity !== null;
  await setPillar(dateKey, 'nourish', answered);
}

function renderPlanDayPicker(main, settings) {
  main.innerHTML = `
    <div class="screen">
      <div class="journal-section-title">Plan day</div>
      <p class="muted-note" style="margin:0;">The day each week a new plan is proposed.</p>
      <div class="rhythm-list">
        ${DAY_NAMES.map(
          (name, idx) => `
          <div class="protocol-card" data-day="${idx}">
            <div class="protocol-name">${name}</div>
            ${idx === settings.planDay ? '<span class="protocol-tag">Current</span>' : ''}
          </div>`
        ).join('')}
      </div>
    </div>
    <div class="back-bar">
      <button class="back-bar-btn" id="plan-day-back">Back</button>
    </div>`;

  document.getElementById('plan-day-back').addEventListener('click', () => {
    renderNourishScreen(main);
  });

  main.querySelectorAll('[data-day]').forEach((card) => {
    card.addEventListener('click', async () => {
      settings.planDay = Number(card.dataset.day);
      await saveNourishSettings(settings);
      renderNourishScreen(main);
    });
  });
}

export async function renderShoppingListScreen(main) {
  const now = new Date();
  const { plan } = await getOrCreatePlan(now);

  const bySection = {};
  function addItem(name, section) {
    if (!bySection[section]) bySection[section] = new Map();
    bySection[section].set(name, true);
  }
  plan.days.forEach((day) => {
    MEAL_SLOTS.forEach((slot) => {
      templateById(day[slot]).ingredients.forEach((ing) => addItem(ing.name, ing.section));
    });
  });
  BUSY_SNACKS.forEach((s) => addItem(s.name, s.section));

  const sections = Object.keys(bySection).sort();
  const checked = plan.shoppingChecked || {};

  main.innerHTML = `
    <div class="immersive-content">
    <div class="screen">
      <div class="journal-section-title">Shopping list</div>
      ${sections
        .map(
          (section) => `
        <div class="entry-card">
          <div class="entry-title" style="margin-bottom:8px;">${section}</div>
          <div class="shopping-items">
            ${Array.from(bySection[section].keys())
              .map((name) => {
                const key = `${section}:${name}`;
                return `
                <label class="shopping-item">
                  <input type="checkbox" data-item="${key}" ${checked[key] ? 'checked' : ''} />
                  <span>${name}</span>
                </label>`;
              })
              .join('')}
          </div>
        </div>`
        )
        .join('')}
    </div>
    </div>
    <div class="back-bar">
      <button class="back-bar-btn" id="shopping-back">Back to Nourish</button>
    </div>`;

  document.getElementById('shopping-back').addEventListener('click', () => {
    location.hash = '#/nourish';
  });

  main.querySelectorAll('[data-item]').forEach((input) => {
    input.addEventListener('change', async () => {
      plan.shoppingChecked = plan.shoppingChecked || {};
      plan.shoppingChecked[input.dataset.item] = input.checked;
      await savePlan(plan);
    });
  });
}
