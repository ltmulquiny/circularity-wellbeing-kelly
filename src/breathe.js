const PROTOCOLS = [
  {
    id: 'reset',
    name: 'Reset',
    desc: 'Physiological sigh, 60 sec. The daily minimum.',
    route: '#/reset',
  },
  {
    id: 'steady',
    name: 'Steady',
    desc: 'Box breathing, 4 min.',
    route: '#/steady',
  },
  {
    id: 'sit',
    name: 'Sit',
    desc: 'Plain mindfulness timer, 2–10 min.',
    route: '#/sit',
  },
  {
    id: 'descent',
    name: 'Evening Descent',
    desc: 'Evening journal, then a guided wind-down into sleep.',
    route: '#/descent',
  },
];

export async function renderBreatheScreen(main) {
  main.innerHTML = `
    <div class="screen">
      <div class="journal-section-title">Breathe</div>
      <div class="protocol-list">
        ${PROTOCOLS.map(
          (p) => `
          <div class="protocol-card" data-protocol="${p.id}">
            <div>
              <div class="protocol-name">${p.name}</div>
              <div class="protocol-desc">${p.desc}</div>
            </div>
            <span class="protocol-tag">Open</span>
          </div>`
        ).join('')}
      </div>
    </div>`;

  main.querySelectorAll('.protocol-card').forEach((card) => {
    const protocol = PROTOCOLS.find((p) => p.id === card.dataset.protocol);
    card.addEventListener('click', () => {
      location.hash = protocol.route;
    });
  });
}
