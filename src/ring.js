// Loop ring: 4 segments (journal, nourish, move, breathe). Purple = mind
// pillars (journal, breathe). Teal = body pillars (nourish, move).

const ORDER = ['journal', 'nourish', 'move', 'breathe'];
const PILLAR_VAR = {
  journal: 'var(--purple)',
  breathe: 'var(--purple)',
  nourish: 'var(--teal)',
  move: 'var(--teal)',
};

const R = 72;
const CX = 90;
const CY = 90;
const CIRC = 2 * Math.PI * R;
const GAP_DEG = 7;
const SEG_DEG = 90 - GAP_DEG;
const SEG_LEN = CIRC * (SEG_DEG / 360);

export function renderRing(pillars) {
  const arcs = ORDER.map((name, i) => {
    const rotate = -90 + i * 90 + GAP_DEG / 2;
    const done = Boolean(pillars[name]);
    const color = done ? PILLAR_VAR[name] : 'var(--ring-track)';
    return `<circle
      cx="${CX}" cy="${CY}" r="${R}"
      fill="none"
      stroke="${color}"
      stroke-width="14"
      stroke-linecap="round"
      stroke-dasharray="${SEG_LEN} ${CIRC}"
      transform="rotate(${rotate} ${CX} ${CY})"
    />`;
  }).join('');

  return `<svg viewBox="0 0 180 180">${arcs}</svg>`;
}

export function countClosed(pillars) {
  return ORDER.filter((name) => Boolean(pillars[name])).length;
}

export const PILLAR_ORDER = ORDER;
