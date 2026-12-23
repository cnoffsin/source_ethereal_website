/* ============================================================
   Source Ethereal — Interactive Bridge & Star Chart Script
   ============================================================ */

(() => {
  /* 1. Subtle Animated Starfield Background */
  const starCanvas = document.getElementById('starfield');
  if (starCanvas) {
    const ctx = starCanvas.getContext('2d');
    const stars = [];
    const STAR_COUNT = 120;

    function resizeStars() {
      starCanvas.width = window.innerWidth;
      starCanvas.height = window.innerHeight;
    }

    function initStars() {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * starCanvas.width,
          y: Math.random() * starCanvas.height,
          r: Math.random() * 1.4 + 0.4,
          alpha: Math.random() * 0.65 + 0.2,
          speed: Math.random() * 0.008 + 0.003,
          phase: Math.random() * Math.PI * 2,
          tint: Math.random() > 0.85 ? '#38f2ff' : Math.random() > 0.9 ? '#ffb833' : '#dbe8ff'
        });
      }
    }

    function drawStars(t) {
      ctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
      for (const s of stars) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawStars);
    }

    resizeStars();
    initStars();
    window.addEventListener('resize', () => {
      resizeStars();
      initStars();
    });
    requestAnimationFrame(drawStars);
  }

  /* 2. Hero Main Viewscreen Channel Switcher */
  const scenes = {
    ship: {
      src: 'assets/hero-ship.webp',
      alt: 'Retro mosaic artwork of a deep space vessel flying through starfields',
      code: 'CH-01 // DEEP SPACE',
      caption: 'Deep-space vessel approaching orbital docking lanes'
    },
    station: {
      src: 'assets/scene-station.webp',
      alt: 'Retro mosaic artwork of a domed orbital space station with monorail and planet overhead',
      code: 'CH-02 // ORBITAL HUB',
      caption: 'Domed colony station with orbital transit and docking bays'
    },
    belt: {
      src: 'assets/scene-belt.webp',
      alt: 'Retro mosaic artwork of a starship navigating through a dense asteroid belt',
      code: 'CH-03 // ASTEROID BELT',
      caption: 'Prospecting run through the Ceres & Pallas asteroid belt'
    },
    colony: {
      src: 'assets/scene-colony.webp',
      alt: 'Retro mosaic artwork of a futuristic colony city beneath alien moons',
      code: 'CH-04 // FRONTIER COLONY',
      caption: 'Planetary skyline and surface transit network at dusk'
    }
  };

  const viewImg = document.getElementById('viewscreen-img');
  const viewCode = document.getElementById('viewscreen-code');
  const viewCaption = document.getElementById('viewscreen-caption');
  const channelBtns = document.querySelectorAll('.channel-btn');

  channelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.scene;
      const scene = scenes[key];
      if (!scene || !viewImg) return;

      channelBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      viewImg.style.opacity = '0.35';
      setTimeout(() => {
        viewImg.src = scene.src;
        viewImg.alt = scene.alt;
        viewCode.textContent = scene.code;
        viewCaption.textContent = scene.caption;
        viewImg.style.opacity = '1';
      }, 110);
    });
  });

  /* 3. Interactive IRC NPC Comms Preview */
  const commsLog = document.getElementById('comms-log');
  const cmdButtons = document.querySelectorAll('.cmd-btn');
  let questAccepted = false;

  const commsResponses = {
    quests: () => [
      { type: 'npc', nick: 'commander-vale', text: 'Available missions:' },
      { type: 'npc', nick: 'commander-vale', text: '  - First Contact (Earth -> Titania)' },
      { type: 'npc', nick: 'commander-vale', text: 'Say a mission name to begin.' }
    ],
    'First Contact': () => [
      { type: 'npc', nick: 'commander-vale', text: '=== First Contact ===' },
      { type: 'npc', nick: 'commander-vale', text: "Captain, we've detected an unknown vessel approaching our sector near Titania. Be cautious—this could be first contact with a new civilization." },
      { type: 'npc', nick: 'commander-vale', text: 'Choices: [1a] Check it out right away | [1b] Ask what sensors picked up' }
    ],
    '1a': () => {
      questAccepted = true;
      return [
        { type: 'npc', nick: 'commander-vale', text: 'Excellent, Captain. Set course for Titania (476, -822). If they are hostile, do not engage—report back immediately.' },
        { type: 'system', text: '* Quest Flag Set: [quest_accepted, obj_1_active] -> Next speaker: Zenithian Captain Kaelvor' }
      ];
    },
    '1b': () => [
      { type: 'npc', nick: 'commander-vale', text: 'Our sensors detected a standard subspace signature—matches nothing in the Solar Alliance database. It is headed straight for Titania.' }
    ],
    status: () => {
      if (questAccepted) {
        return [
          { type: 'npc', nick: 'commander-vale', text: 'Active quest: First Contact | Objectives: (1) Travel to Titania [ACTIVE], (2) Scan Zenithian Scout [PENDING].' }
        ];
      }
      return [
        { type: 'npc', nick: 'commander-vale', text: 'No active quest logged in IRCv3 metadata yet. Try saying "quests" or "First Contact".' }
      ];
    }
  };

  function appendLog(entry) {
    if (!commsLog) return;
    const div = document.createElement('div');
    div.className = `log-line ${entry.type}`;
    if (entry.nick) {
      const span = document.createElement('span');
      span.className = 'nick';
      span.textContent = `<${entry.nick}> `;
      div.appendChild(span);
      div.appendChild(document.createTextNode(entry.text));
    } else {
      div.textContent = entry.text;
    }
    commsLog.appendChild(div);
    commsLog.scrollTop = commsLog.scrollHeight;
  }

  cmdButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd;
      appendLog({ type: 'player', nick: 'Captain', text: `commander-vale: ${cmd}` });
      const handler = commsResponses[cmd];
      if (handler) {
        handler().forEach((line) => appendLog(line));
      }
    });
  });

  /* 4. Interactive Star Chart (Real coordinates from world/planets.yaml) */
  const celestialBodies = [
    { name: 'Sun', x: -2370, y: 1, type: 'star', group: 'planet', note: 'Central star of the Sol system at the outer chart anchor.' },
    { name: 'Earth', x: 1, y: 1, type: 'planet', group: 'planet', note: 'Homeworld & central hub of the Solar Alliance. Starting point for First Contact and The Planet Strappers (Jarviston & Spaceport).' },
    { name: 'Mercury', x: 951, y: 1, type: 'planet', group: 'planet', note: 'Innermost rocky world orbiting close to the core sector lanes.' },
    { name: 'Venus', x: 252, y: -434, type: 'planet', group: 'planet', note: 'Host of the Solar Exposition & Exposition Plaza—where Space Pirates begins.' },
    { name: 'Mars', x: -1186, y: 2058, type: 'planet', group: 'planet', note: 'Red planet with dockable Cantina, Market, and Olympus Colony.' },
    { name: 'Jupiter', x: -245, y: -1393, type: 'planet', group: 'planet', note: 'Gas giant anchoring the outer patrol routes.' },
    { name: 'Saturn', x: 493, y: 1839, type: 'planet', group: 'planet', note: 'Ringed giant along the deep-system trade corridor.' },
    { name: 'Uranus', x: 246, y: -1390, type: 'planet', group: 'planet', note: 'Ice giant near the Titania orbital sector.' },
    { name: 'Neptune', x: 1084, y: -908, type: 'planet', group: 'planet', note: 'Distant outer giant on the edge of patrolled space.' },
    { name: 'Pluto', x: -1928, y: -1400, type: 'dwarf_planet', group: 'planet', note: 'Frontier dwarf planet featuring a dockable Cantina and Market.' },

    { name: 'Moon', x: 2370, y: 1, type: 'satellite', group: 'minor', note: 'Earth’s moon, home to Luna City and Serenitatis Base.' },
    { name: 'Titania', x: 476, y: -822, type: 'satellite', group: 'minor', note: 'Key waypoint in the First Contact mission with the Zenithian Collective.' },
    { name: 'Ganymede', x: 712, y: 1232, type: 'satellite', group: 'minor', note: 'Major Jovian moon and site of the Ganymede Colony siege.' },
    { name: 'Titan', x: -1896, y: 1, type: 'satellite', group: 'minor', note: 'Hazy Saturnian moon in the western sector.' },
    { name: 'Europa', x: -945, y: -1637, type: 'satellite', group: 'minor', note: 'Icy Jovian moon tracked by deep-space navigation.' },
    { name: 'Ceres', x: 1893, y: 1, type: 'asteroid', group: 'minor', note: 'Asteroid belt dwarf world near the Prison Asteroid.' },
    { name: 'Pallas', x: -490, y: -1831, type: 'asteroid', group: 'minor', note: 'Home to the rugged prospector settlement of Pallastown.' },
    { name: 'Vesta', x: -1828, y: -489, type: 'asteroid', group: 'minor', note: 'Mineral-rich asteroid belt body.' },
    { name: 'Halley', x: 247, y: 427, type: 'comet', group: 'minor', note: 'Famous periodic comet crossing the inner sector.' },
    { name: 'Comet Hale-Bopp', x: -1651, y: 955, type: 'comet', group: 'minor', note: 'Long-period icy wanderer glowing in the outer sector.' },
    { name: 'Comet NEOWISE', x: 1193, y: 2066, type: 'comet', group: 'minor', note: 'Bright comet streaking near the Mars-Saturn arc.' },

    { name: 'Serenitatis Base', x: 2350, y: -50, type: 'station', group: 'hub', note: 'Lunar transit station where Planet Strappers crews prepare for the Belt.' },
    { name: 'Olympus Colony', x: -1150, y: 2100, type: 'colony', group: 'hub', note: 'Major Martian colony settlement.' },
    { name: 'Pallastown', x: -520, y: -1850, type: 'colony', group: 'hub', note: 'Lawless asteroid-belt boomtown in The Planet Strappers.' },
    { name: 'Ganymede Colony', x: 740, y: 1250, type: 'colony', group: 'hub', note: 'Solar Alliance colony defended during the Space Pirates finale.' },
    { name: 'Prison Asteroid', x: 1950, y: 100, type: 'station', group: 'hub', note: 'High-security orbital detention rock near Ceres.' },
    { name: 'Pirate Ship Avenger', x: 1700, y: 400, type: 'ship', group: 'hub', note: 'Notorious space pirate vessel prowling the Asteroid Belt.' },
    { name: 'ISS', x: 493, y: -1834, type: 'satellite', group: 'hub', note: 'Historic orbital research station.' },
    { name: 'James Webb', x: -1087, y: 914, type: 'satellite', group: 'hub', note: 'Deep-space infrared observatory beacon.' }
  ];

  const mapCanvas = document.getElementById('starmap-canvas');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const bodyNameEl = document.getElementById('body-name');
  const bodyTypeEl = document.getElementById('body-type');
  const bodyXEl = document.getElementById('body-x');
  const bodyYEl = document.getElementById('body-y');
  const bodyNoteEl = document.getElementById('body-note');

  let activeFilter = 'all';
  let selectedBody = celestialBodies[1]; // Earth
  let hoveredBody = null;

  function toCanvasCoords(body, w, h) {
    const pad = 42;
    const maxCoord = 2550;
    const cx = w / 2 + (body.x / maxCoord) * (w / 2 - pad);
    const cy = h / 2 - (body.y / maxCoord) * (h / 2 - pad);
    return { cx, cy };
  }

  function bodyColor(body) {
    if (body.type === 'star') return '#ffd24d';
    if (body.group === 'planet') return '#38f2ff';
    if (body.group === 'hub') return '#2ee68a';
    return '#c59bff';
  }

  function bodyRadius(body) {
    if (body.type === 'star') return 8;
    if (body.type === 'planet') return 5.5;
    if (body.group === 'hub') return 4.5;
    return 3.8;
  }

  function visibleBodies() {
    if (activeFilter === 'all') return celestialBodies;
    return celestialBodies.filter((b) => b.group === activeFilter);
  }

  function updateReadout(body) {
    if (!body) return;
    bodyNameEl.textContent = body.name;
    bodyTypeEl.textContent = body.type.replace('_', ' ').toUpperCase();
    bodyXEl.textContent = String(body.x);
    bodyYEl.textContent = String(body.y);
    bodyNoteEl.textContent = body.note;
  }

  function drawStarMap() {
    if (!mapCanvas) return;
    const ctx = mapCanvas.getContext('2d');
    const w = mapCanvas.width;
    const h = mapCanvas.height;

    ctx.fillStyle = '#020511';
    ctx.fillRect(0, 0, w, h);

    // Radar concentric rings & crosshairs
    ctx.strokeStyle = 'rgba(56, 242, 255, 0.11)';
    ctx.lineWidth = 1;
    const cx0 = w / 2;
    const cy0 = h / 2;

    [0.25, 0.5, 0.75, 0.96].forEach((scale) => {
      ctx.beginPath();
      ctx.ellipse(cx0, cy0, (w / 2 - 36) * scale, (h / 2 - 36) * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.moveTo(cx0, 16);
    ctx.lineTo(cx0, h - 16);
    ctx.moveTo(16, cy0);
    ctx.lineTo(w - 16, cy0);
    ctx.stroke();

    const list = visibleBodies();
    const labelTargets = new Set(['Sun', 'Earth', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Pluto', 'Titania', 'Ganymede', 'Pallastown', 'Moon', 'Pirate Ship Avenger']);

    for (const body of list) {
      const { cx, cy } = toCanvasCoords(body, w, h);
      const color = bodyColor(body);
      const r = bodyRadius(body);
      const isSelected = selectedBody && selectedBody.name === body.name;
      const isHovered = hoveredBody && hoveredBody.name === body.name;

      if (isSelected || isHovered) {
        ctx.beginPath();
        ctx.arc(cx, cy, r + 7, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected ? '#ffb833' : 'rgba(56, 242, 255, 0.65)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = body.type === 'star' || isSelected ? 14 : 6;
      ctx.fill();
      ctx.shadowBlur = 0;

      if (labelTargets.has(body.name) || isSelected || isHovered || activeFilter !== 'all') {
        ctx.font = `${isSelected || isHovered ? '700' : '400'} 11px "JetBrains Mono", Consolas, monospace`;
        ctx.fillStyle = isSelected ? '#ffb833' : '#cfe2ff';
        ctx.fillText(body.name, cx + r + 5, cy + 4);
      }
    }
  }

  function findBodyAtEvent(e) {
    const rect = mapCanvas.getBoundingClientRect();
    const scaleX = mapCanvas.width / rect.width;
    const scaleY = mapCanvas.height / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;

    let closest = null;
    let bestDist = 20;
    for (const body of visibleBodies()) {
      const { cx, cy } = toCanvasCoords(body, mapCanvas.width, mapCanvas.height);
      const d = Math.hypot(mx - cx, my - cy);
      if (d < bestDist) {
        bestDist = d;
        closest = body;
      }
    }
    return closest;
  }

  if (mapCanvas) {
    mapCanvas.addEventListener('mousemove', (e) => {
      const hit = findBodyAtEvent(e);
      if (hit !== hoveredBody) {
        hoveredBody = hit;
        drawStarMap();
      }
    });

    mapCanvas.addEventListener('click', (e) => {
      const hit = findBodyAtEvent(e);
      if (hit) {
        selectedBody = hit;
        updateReadout(hit);
        drawStarMap();
      }
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        drawStarMap();
      });
    });

    updateReadout(selectedBody);
    drawStarMap();
  }

  /* 5. Quick Start Mode Tabs & Clipboard Copy */
  const launchModes = {
    arcade: {
      code: `pip install -r requirements.txt\npython main.py`,
      hint: 'Launches the full Python Arcade desktop window with login screen, navigation map, comms, engineering, and Battle Bridge.'
    },
    tui: {
      code: `pip install -r requirements.txt\npython tui_main.py`,
      hint: 'Launches the Textual Terminal User Interface (TUI) edition—full navigation, quests, IRC comms, and combat right in your terminal.'
    },
    offline: {
      code: `pip install -r requirements.txt\npython main.py --offline`,
      hint: 'Skips IRC server login and drops you straight into offline solar system exploration mode.'
    }
  };

  const modeTabs = document.querySelectorAll('.mode-tab');
  const launchCodeEl = document.getElementById('launch-code');
  const modeHintEl = document.getElementById('mode-hint');
  const copyBtn = document.getElementById('copy-cmd-btn');

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = launchModes[tab.dataset.mode];
      if (!mode) return;
      modeTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      launchCodeEl.textContent = mode.code;
      modeHintEl.textContent = mode.hint;
    });
  });

  if (copyBtn && launchCodeEl) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(launchCodeEl.textContent);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 1500);
      } catch {
        copyBtn.textContent = 'Select & Copy';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 1500);
      }
    });
  }
})();
