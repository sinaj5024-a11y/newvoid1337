/* VoidWare presentation — HUD combat scene and in-world visual features scene */
'use strict';

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ---------------- item / armor icons ---------------- */
function itemSvg(name) {
  switch (name) {
    case 'sword':
      return `<svg viewBox="0 0 24 24"><path d="M20 3l1.5 1.5-9.6 9.6-1.5-1.5z" fill="#dfe8f5"/><path d="M20 3l1.5 1.5-1.2.4-1-.7z" fill="#9fb3cc"/><path d="M6.3 11.6l6.1 6.1-1.7 1.7-6.1-6.1z" fill="#8a6d3b"/><path d="M4 19.6l1.8-1.8 1.4 1.4-1.8 1.8z" fill="#4a3a58"/></svg>`;
    case 'pickaxe':
      return `<svg viewBox="0 0 24 24"><path d="M4 7c5-3.4 11-3.4 16 0l-1.8 2.6C14 7.8 10 7.8 5.8 9.6z" fill="#c9d4e6"/><path d="M4 7l1.8 2.6-1 1.2C4.2 9.6 4 8.4 4 7z" fill="#8f9bb0"/><rect x="11.4" y="7.5" width="2.4" height="14" rx="1" transform="rotate(-36 12.6 14.5)" fill="#8a6d3b"/></svg>`;
    case 'gapple':
      return `<svg viewBox="0 0 24 24"><circle cx="12" cy="13.8" r="7.4" fill="#ffd24a"/><circle cx="9.6" cy="11.6" r="2.2" fill="#fff2b0" opacity=".75"/><path d="M12 6.6c0-2 1.4-3.1 3-3.2" stroke="#6b4a2b" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M13 6.4c1.8-1.1 3.8-1 5 .1-1.1 1.9-3.1 2.3-5 1z" fill="#63d06a"/></svg>`;
    case 'pearl':
      return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.2" fill="#1f8f8a"/><circle cx="9.4" cy="9.4" r="2.6" fill="#7ff0e6" opacity=".8"/><circle cx="14.4" cy="14.8" r="3" fill="#0f5f66" opacity=".6"/></svg>`;
    case 'totem':
      return `<svg viewBox="0 0 24 24"><rect x="9" y="4" width="6" height="6" rx="1.5" fill="#f5c84a"/><rect x="6" y="9" width="12" height="4" rx="1.5" fill="#f5c84a"/><rect x="10" y="12" width="4" height="8" rx="1" fill="#e3b23c"/><circle cx="10.2" cy="6.8" r=".9" fill="#2a2118"/><circle cx="13.8" cy="6.8" r=".9" fill="#2a2118"/></svg>`;
    case 'obsidian':
      return `<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2" fill="#221a3a"/><rect x="7" y="7" width="4.5" height="4.5" fill="#4b3a80"/><rect x="13" y="13" width="3.5" height="3.5" fill="#372a5e"/><rect x="14" y="7" width="2.5" height="2.5" fill="#3d2f6b"/></svg>`;
    case 'potion':
      return `<svg viewBox="0 0 24 24"><path d="M9 4h6v3l3 6a6 6 0 1 1-12 0l3-6z" fill="#d94c7e"/><rect x="8" y="2.8" width="8" height="2.4" rx="1" fill="#c9d4e6"/><circle cx="10" cy="14" r="1.4" fill="#fff" opacity=".5"/></svg>`;
    case 'echest':
      return `<svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="11" rx="1.5" fill="#155e63"/><path d="M4 8l4-4h8l4 4z" fill="#1c7c82"/><rect x="10.5" y="11" width="3" height="4" rx="1" fill="#9ff0ec"/></svg>`;
    case 'blocks':
      return `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1.5" fill="#8a8d96"/><path d="M4 4h16v5H4z" fill="#9da0a9"/><rect x="7" y="7" width="3" height="3" fill="#70747d"/><rect x="13" y="12" width="4" height="3" fill="#70747d"/></svg>`;
    default:
      return '';
  }
}
function armorSvg(name) {
  switch (name) {
    case 'helmet':
      return `<svg viewBox="0 0 24 24"><path d="M5 13a7 7 0 0 1 14 0v5h-4v-3h-6v3H5z" fill="#9fb4d6"/><path d="M9 5.5h6v2H9z" fill="#c7d8f2"/></svg>`;
    case 'chest':
      return `<svg viewBox="0 0 24 24"><path d="M7 4h10l3 4-3 2v9H7v-9L4 8z" fill="#9fb4d6"/><path d="M10 4h4v3h-4z" fill="#63748f"/></svg>`;
    case 'legs':
      return `<svg viewBox="0 0 24 24"><path d="M7 4h10v6l-2 10h-3l-1-8-1 8H7L5 10z" fill="#9fb4d6"/></svg>`;
    case 'boots':
      return `<svg viewBox="0 0 24 24"><path d="M7 4h4v9l5 2v4H6V4z" fill="#9fb4d6"/><path d="M13 15h6v4h-6z" fill="#63748f"/></svg>`;
    case 'sword':
      return `<svg viewBox="0 0 24 24"><path d="M19 4l1.5 1.5-8.4 8.4-1.5-1.5z" fill="#c9f0ff"/><path d="M8.5 12.2l3.3 3.3-1.6 1.6-3.3-3.3z" fill="#f5c84a"/></svg>`;
    default:
      return '';
  }
}

/* =========================================================
   4. HUD + combat scene
   ========================================================= */
const hudScene = new Scene('scene-hud', 'HUD и бой', 15);
const hudCanvas = $('#hud-canvas');
const hudCtx = hudCanvas.getContext('2d');
const hudLayer = $('#hud-layer');
const hudFxHost = $('#hud-fx');

const hudStaticHTML = `
  <div class="hud-player" id="hud-player">
    <div class="p-head"></div><div class="p-arm l"></div><div class="p-arm r"></div>
    <div class="p-body"></div><div class="p-leg l"></div><div class="p-leg r"></div><div class="p-sword"></div>
  </div>
  <div class="jump-ring" id="hud-jump-ring"></div>
  <div class="esp-box" id="esp-box">
    <div class="esp-corner tl"></div><div class="esp-corner tr"></div><div class="esp-corner bl"></div><div class="esp-corner br"></div>
    <div class="esp-bar"><i id="esp-hp-fill"></i></div>
    <div class="esp-name">TechnoSword<span id="esp-hp-text">20.0 HP</span></div>
    <div class="esp-dist">3.4m</div>
  </div>
  <div class="target-orbit" style="left:963px;top:486px">
    <div class="target-ring"></div><div class="target-ring r2"></div><div class="target-ring r3"></div><div class="target-ring r4"></div>
  </div>
  <div class="hit-wave" id="hud-hit-wave"></div>
  <div class="fp-sword" id="hud-fp-sword">
    <div class="blade"></div><div class="hilt"></div><div class="guard"></div><div class="pommel"></div>
  </div>
  <div class="hit-marker" id="hud-hit-marker"></div>
  <div class="crosshair-dot" style="position:absolute;left:800px;top:450px;width:0;height:0;z-index:7"></div>`;
hudCanvas.insertAdjacentHTML('afterend', hudStaticHTML);

hudScene.host.insertAdjacentHTML('beforeend', cardAnnoHTML(
  '04 · HUD & COMBAT',
  'HUD и <span class="grad">бой</span>',
  'HUD выглядит как часть игры: компактные стеклянные панели, аккуратные акценты и живая реакция на каждое попадание.',
  [
    ['Watermark', 'Ник, FPS, пинг, время, координаты, TPS и BPS в двух компактных стеклянных плашках.'],
    ['Цель и ESP', 'Target HUD с бронёй и здоровьем, EntityEsp-уголки, TargetESP Deadheads и JumpCircles.'],
    ['Удар', 'Свинг, HitMarker, HitEffect-волна, частицы и урон обновляют здоровье цели в реальном времени.'],
    ['Hotbar и Armor HUD', 'Кастомный хотбар с прочностью, количеством предметов, выбором слота и Armor HUD над ним.'],
    ['Виджеты', 'Keybinds, Potions и Notifications — элементы HUD можно двигать и настраивать под себя.']
  ]
));

function hudLayerHTML() {
  const slots = [
    ['sword', '', 100, true], ['pickaxe', '', 78, false], ['gapple', '32', 0, false], ['pearl', '16', 0, false],
    ['obsidian', '48', 0, false], ['totem', '1', 0, false], ['echest', '2', 0, false], ['potion', '3', 0, false], ['blocks', '64', 0, false]
  ].map(([name, cnt, dur, sel]) => `<div class="hud-slot${sel ? ' sel' : ''}">${itemSvg(name)}${cnt ? `<span class="cnt">${cnt}</span>` : ''}${dur ? `<span class="dur"><i style="width:${dur}%"></i></span>` : ''}</div>`).join('');
  const armor = [['helmet', 86, '#5cec98'], ['chest', 72, '#a8e06a'], ['legs', 91, '#5cec98'], ['boots', 64, '#e0c45a']]
    .map(([n, w, c]) => `<div class="acell">${armorSvg(n)}<span class="dur"><i style="width:${w}%;background:${c}"></i></span></div>`).join('');
  return `
  <div class="hud-watermark">
    <div class="hud-pill"><img class="wm-logo" src="assets/logo.png" alt=""><span class="wm-nick">apopovskiy</span><span class="hud-dot"></span>
      <span class="hud-stat">${ic('boxes', 10)}<b>138</b> FPS</span><span class="hud-sep"></span>
      <span class="hud-stat">${ic('scan_heart', 10)}<b>18</b> мс</span><span class="hud-sep"></span>
      <span class="hud-stat">${ic('eye', 10)}<b>20:14</b></span>
    </div>
    <div class="hud-pill">${ic('move_3d', 10)}<span class="hud-stat">X <b>124</b> · Y <b>64</b> · Z <b>-318</b></span><span class="hud-sep"></span>
      <span class="hud-stat">TPS <b>20.0</b></span><span class="hud-sep"></span><span class="hud-stat">${ic('chevrons', 9)} BPS <b>0.0</b></span>
    </div>
  </div>
  <div class="hud-side-card hud-pot">
    <div class="htitle">${ic('scan_heart', 10)} Эффекты</div>
    <div class="hrow"><span class="pdot" style="background:#5a9cf2;color:#5a9cf2"></span>Скорость II<span class="ptime">2:14</span></div>
    <div class="hrow"><span class="pdot" style="background:#e05555;color:#e05555"></span>Сила II<span class="ptime">1:47</span></div>
    <div class="hrow"><span class="pdot" style="background:#f5a54a;color:#f5a54a"></span>Огнестойкость<span class="ptime">0:38</span></div>
  </div>
  <div class="hud-target hud-deco">
    <div class="th"><div class="thead"></div><div class="tname">TechnoSword</div><div class="thp"><b id="hud-hp-text">20.0</b> / 20</div></div>
    <div class="tbar"><i id="hud-hp-bar"></i></div>
    <div class="tequip">
      <div class="teq">${armorSvg('helmet')}</div><div class="teq">${armorSvg('chest')}</div>
      <div class="teq">${armorSvg('legs')}</div><div class="teq">${armorSvg('boots')}</div>
      <div class="teq hand">${armorSvg('sword')}</div>
    </div>
  </div>
  <div class="hud-side-card hud-keys">
    <div class="htitle">${ic('keyboard', 10)} Горячие клавиши</div>
    <div class="hrow"><b>Aura</b><span class="keycap">R</span></div>
    <div class="hrow"><b>Velocity</b><span class="keycap">V</span></div>
    <div class="hrow"><b>Trails</b><span class="keycap">T</span></div>
    <div class="hrow"><b>TargetESP</b><span class="keycap">G</span></div>
  </div>
  <div class="hud-notifs">
    <div class="hud-toast"><div class="tico">${ic('swords', 9)}</div><div><b>Aura включена</b><span>Цель: TechnoSword · 3.4 блока</span></div></div>
  </div>
  <div class="hud-armor">${armor}</div>
  <div class="hud-hotbar-wrap">
    <div class="hud-offhand">${itemSvg('totem')}</div>
    <div class="hud-hotbar">${slots}<div class="hud-xp"><i></i></div><div class="hud-lvl">27</div></div>
  </div>`;
}

const hudClouds = [
  { x: 120, y: 92, w: 150 }, { x: 460, y: 60, w: 210 }, { x: 820, y: 130, w: 170 },
  { x: 1180, y: 76, w: 190 }, { x: 1480, y: 140, w: 130 }
];
function drawHudScene(t) {
  const c = hudCtx, W = 1600, H = 900;
  c.clearRect(0, 0, W, H);
  const sky = c.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#17233d');
  sky.addColorStop(0.42, '#31456c');
  sky.addColorStop(0.72, '#6d6f93');
  sky.addColorStop(0.9, '#c98d78');
  sky.addColorStop(1, '#e8ae86');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, 600);

  // sun + glow
  const pulse = 0.5 + 0.5 * Math.sin(t * 1.4);
  const glow = c.createRadialGradient(1130, 520, 10, 1130, 520, 300);
  glow.addColorStop(0, `rgba(255, 210, 160, ${0.55 + pulse * 0.06})`);
  glow.addColorStop(0.4, 'rgba(255, 170, 120, 0.18)');
  glow.addColorStop(1, 'rgba(255, 170, 120, 0)');
  c.fillStyle = glow;
  c.fillRect(780, 180, 700, 440);
  c.fillStyle = '#fff1d8';
  c.beginPath(); c.arc(1130, 520, 62, 0, Math.PI * 2); c.fill();

  // clouds (blocky)
  c.fillStyle = 'rgba(255, 238, 228, 0.16)';
  hudClouds.forEach(cl => {
    const x = ((cl.x + t * 5.5) % 1800) - 120;
    c.fillRect(x, cl.y, cl.w, 22);
    c.fillRect(x + 26, cl.y - 16, cl.w * 0.5, 16);
    c.fillRect(x + cl.w - 44, cl.y - 10, cl.w * 0.32, 10);
  });

  // far mountains
  c.fillStyle = '#34446a';
  c.beginPath();
  c.moveTo(0, 580); c.lineTo(0, 470); c.lineTo(160, 392); c.lineTo(300, 468); c.lineTo(470, 360); c.lineTo(640, 470);
  c.lineTo(800, 420); c.lineTo(980, 500); c.lineTo(1180, 430); c.lineTo(1380, 500); c.lineTo(1520, 440); c.lineTo(1600, 480);
  c.lineTo(1600, 600); c.lineTo(0, 600); c.closePath(); c.fill();
  c.fillStyle = '#25335a';
  c.beginPath();
  c.moveTo(0, 600); c.lineTo(0, 520); c.lineTo(210, 470); c.lineTo(380, 540); c.lineTo(560, 490); c.lineTo(740, 560);
  c.lineTo(930, 520); c.lineTo(1120, 575); c.lineTo(1320, 520); c.lineTo(1500, 565); c.lineTo(1600, 540); c.lineTo(1600, 620); c.lineTo(0, 620);
  c.closePath(); c.fill();

  // ground
  const ground = c.createLinearGradient(0, 560, 0, H);
  ground.addColorStop(0, '#477a52');
  ground.addColorStop(0.35, '#356143');
  ground.addColorStop(1, '#1d3a2a');
  c.fillStyle = ground;
  c.fillRect(0, 566, W, H - 566);

  // perspective terraces
  const bands = [[566, 584], [584, 610], [610, 648], [648, 700], [700, 770], [770, 860], [860, 940]];
  bands.forEach(([a, b], i) => {
    c.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.055)';
    c.fillRect(0, a, W, b - a);
  });
  c.strokeStyle = 'rgba(255,255,255,0.045)';
  c.lineWidth = 1.5;
  for (let i = -8; i <= 8; i++) {
    c.beginPath();
    c.moveTo(800 + i * 78, 566);
    c.lineTo(800 + i * 330, 900);
    c.stroke();
  }
  // grass tufts
  const tufts = [[100, 690], [280, 760], [430, 640], [610, 830], [1220, 700], [1400, 800], [1510, 650], [240, 860], [1360, 880]];
  c.fillStyle = 'rgba(120, 200, 130, 0.35)';
  tufts.forEach(([x, y]) => { c.fillRect(x, y, 3, 12); c.fillRect(x + 6, y - 4, 3, 16); c.fillRect(x - 6, y + 2, 3, 10); });

  // blocky trees
  function tree(x, base, scale, dark) {
    c.fillStyle = dark ? '#3a2c22' : '#4c3729';
    c.fillRect(x - 8 * scale, base - 96 * scale, 16 * scale, 96 * scale);
    c.fillStyle = dark ? '#234433' : '#2c563d';
    c.fillRect(x - 44 * scale, base - 168 * scale, 88 * scale, 42 * scale);
    c.fillRect(x - 34 * scale, base - 202 * scale, 68 * scale, 38 * scale);
    c.fillRect(x - 22 * scale, base - 230 * scale, 44 * scale, 30 * scale);
    c.fillStyle = 'rgba(140, 210, 150, 0.16)';
    c.fillRect(x - 44 * scale, base - 168 * scale, 88 * scale, 10 * scale);
    c.fillRect(x - 34 * scale, base - 202 * scale, 68 * scale, 9 * scale);
  }
  tree(96, 590, 1.15, true);
  tree(1500, 600, 1.3, true);
  tree(330, 560, 0.72, true);

  // vignette
  const vg = c.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 980);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.42)');
  c.fillStyle = vg;
  c.fillRect(0, 0, W, H);
}

function hudUpdateHp(hp) {
  const hpEl = $('#hud-hp-text');
  const bar = $('#hud-hp-bar');
  const espFill = $('#esp-hp-fill');
  const espText = $('#esp-hp-text');
  if (hpEl) hpEl.textContent = hp.toFixed(1);
  if (bar) {
    bar.style.width = (hp / 20 * 100) + '%';
    bar.style.background = hp <= 10 ? 'linear-gradient(90deg, #f25a6d, #f5a54a)' : 'linear-gradient(90deg, #5a9cf2, #6ae0b0)';
  }
  if (espFill) {
    espFill.style.height = (hp / 20 * 100) + '%';
    espFill.style.background = hp <= 10 ? 'linear-gradient(180deg, #f5a54a, #f25a6d)' : 'linear-gradient(180deg, #5cec98, #b6f06a)';
  }
  if (espText) espText.textContent = hp.toFixed(1) + ' HP';
}
function hudSwing(cls) {
  const sw = $('#hud-fp-sword');
  if (!sw) return;
  sw.classList.remove('swing1', 'swing2');
  void sw.offsetWidth;
  sw.classList.add(cls);
  window.setTimeout(() => sw.classList.remove(cls), 460);
}
function hudParticles(x, y) {
  const host = hudFxHost;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('span');
    p.className = 'hit-particle';
    const ang = Math.random() * Math.PI * 2;
    const dist = 50 + Math.random() * 170;
    const colors = ['#7fd0ff', '#ffffff', '#ffd38a', '#5a9cf2', '#b39dff'];
    p.style.left = (x + (Math.random() - 0.5) * 60) + 'px';
    p.style.top = (y + (Math.random() - 0.5) * 60) + 'px';
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(0) + 'px');
    p.style.setProperty('--dy', (Math.sin(ang) * dist - 40).toFixed(0) + 'px');
    p.style.animationDelay = (Math.random() * 0.06).toFixed(2) + 's';
    host.appendChild(p);
    window.setTimeout(() => p.remove(), 850);
  }
}
function hudHit(damage, hp) {
  const pl = $('#hud-player');
  if (pl) {
    pl.classList.remove('flash');
    void pl.offsetWidth;
    pl.classList.add('flash');
    window.setTimeout(() => pl.classList.remove('flash'), 160);
  }
  const hm = $('#hud-hit-marker');
  if (hm) {
    hm.classList.remove('show');
    void hm.offsetWidth;
    hm.classList.add('show');
  }
  const wave = $('#hud-hit-wave');
  if (wave) {
    wave.classList.remove('go');
    void wave.offsetWidth;
    wave.classList.add('go');
  }
  hudParticles(960, 470);
  const dmg = document.createElement('div');
  dmg.className = 'dmg-num';
  dmg.textContent = damage.toFixed(1);
  dmg.style.left = (940 + Math.random() * 40) + 'px';
  dmg.style.top = '400px';
  hudFxHost.appendChild(dmg);
  void dmg.offsetWidth;
  dmg.classList.add('go');
  window.setTimeout(() => dmg.remove(), 900);
  hudUpdateHp(hp);
}
function hudPushToast(title, sub) {
  const wrap = $('.hud-notifs', hudLayer);
  if (!wrap) return;
  const toast = document.createElement('div');
  toast.className = 'hud-toast';
  toast.innerHTML = `<div class="tico">${ic('sparkles', 9)}</div><div><b>${title}</b><span>${sub}</span></div>`;
  wrap.insertBefore(toast, wrap.firstChild);
}

hudScene.enterFn = () => {
  hudLayer.innerHTML = hudLayerHTML();
  hudFxHost.innerHTML = '';
  hudUpdateHp(20);
  hudScene.setBullet(0);
  const pl = $('#hud-player'); if (pl) pl.classList.remove('flash');
  const ring = $('#hud-jump-ring'); if (ring) ring.style.display = '';
};
hudScene.frameFn = (local) => { drawHudScene(local); };
hudScene.bullet(0, 0);
addCallout(hudScene, '', 'Watermark · FPS, пинг, координаты', 880, 96, 0.5, 4.0);
addCallout(hudScene, '', 'Target HUD · цель Aura', 206, 300, 1.4, 4.6);
addCallout(hudScene, '', 'EntityESP · углы, HP-бар, дистанция', 650, 330, 2.4, 8.2);
addCallout(hudScene, '', 'TargetESP · Deadheads', 900, 212, 3.2, 8.2);
addCallout(hudScene, '', 'JumpCircles', 1098, 668, 4.1, 7.4);
addCallout(hudScene, '', 'HitEffect · HitParticles · HitMarker', 610, 600, 5.12, 8.0);
hudScene.bullet(3.0, 1);
hudScene.add(5.0, () => { hudSwing('swing1'); });
hudScene.add(5.14, (l, imm) => { if (!imm) hudHit(5.5, 14.5); else hudUpdateHp(14.5); });
hudScene.add(8.2, () => { hudSwing('swing2'); });
hudScene.add(8.34, (l, imm) => { if (!imm) hudHit(6.0, 8.5); else hudUpdateHp(8.5); });
hudScene.bullet(6.4, 2);
hudScene.bullet(9.4, 3);
hudScene.add(9.5, (l, imm) => { hudPushToast('HitEffect', 'Попадание · 6.0 урона'); });
addCallout(hudScene, '', 'Hotbar + Armor HUD', 1035, 792, 9.6, 13.0);
hudScene.bullet(12.4, 4);
hudScene.add(12.6, (l, imm) => { hudPushToast('Trails включён', 'Клавиша T · шлейф частиц'); });
addCallout(hudScene, '', 'Keybinds · Potions · Notifications', 206, 470, 12.7, 14.9);

/* =========================================================
   5. World visuals scene
   ========================================================= */
const worldScene = new Scene('scene-world', 'Визуал в мире', 12.5);
const worldCanvas = $('#world-canvas');
const worldCtx = worldCanvas.getContext('2d');
const worldOverlays = $('#world-overlays');
worldScene.host.insertAdjacentHTML('beforeend', cardAnnoHTML(
  '05 · WORLD VISUALS',
  'Визуал <span class="grad">в мире</span>',
  '36 визуальных модулей: погода и шейдеры, 3D-подсветка, шлейфы частиц и живые эффекты вокруг игрока.',
  [
    ['Погода и мокрый мир', 'Дождь, мокрые поверхности, лужи, круги от капель, отражения и SkyRibbons — объёмные ленты сияния.'],
    ['Trails и JumpCircles', 'Спиральный шлейф частиц за игроком и расходящиеся кольца в точках прыжка.'],
    ['3D-подсветка', 'ChinaHat с искрами, ItemBeam над выпавшими предметами и BlockOutline вокруг блока под прицелом.'],
    ['WorldParticles', 'Живые частицы мира: светлячки, угольки и пыль, которые двигаются вместе с ветром.']
  ]
));
const worldLabels = [
  ['sky', 'SkyRibbons · сияние', 406, 92, true],
  ['trails', 'Trails · шлейф частиц', 320, 520, true],
  ['weather', 'Weather · дождь и лужи', 900, 92, true],
  ['chinahat', 'ChinaHat', 1050, 500, true],
  ['itemb', 'ItemBeam', 556, 476, true],
  ['block', 'BlockOutline', 1100, 790, true],
  ['jump', 'JumpCircles', 760, 700, true],
  ['wp', 'WorldParticles', 150, 148, true]
];
worldOverlays.innerHTML = worldLabels.map(([id, text, x, y, dim]) =>
  `<div class="wlabel${dim ? ' dim' : ''}" data-wl="${id}" style="left:${x}px;top:${y}px">${text}</div>`).join('');
worldScene.host.insertAdjacentHTML('beforeend', `<div class="world-note">VoidWare · визуальные модули · Minecraft 26.2</div>`);

const wStars = (() => { const r = seeded(1337); return Array.from({ length: 130 }, () => ({ x: r() * 1600, y: r() * 520, s: 0.6 + r() * 1.8, p: r() * 6.28 })); })();
const wDrops = (() => { const r = seeded(4242); return Array.from({ length: 150 }, () => ({ x: r() * 1800 - 100, y: r() * 900, len: 14 + r() * 22, sp: 520 + r() * 420, w: r() * 6.28 })); })();
const wMotes = (() => { const r = seeded(777); return Array.from({ length: 26 }, () => ({ x: r() * 1600, y: r() * 900, s: 1.2 + r() * 2.4, p: r() * 6.28, c: r() > 0.5 ? '255,214,130' : '120,220,255' })); })();
const wRipples = (() => { const r = seeded(909); return Array.from({ length: 9 }, () => ({ x: 180 + r() * 1240, y: 640 + r() * 220, p: r() * 2.4 })); })();

function drawCharacter(c, x, baseY, accent, rim) {
  c.save();
  c.fillStyle = 'rgba(0,0,0,0.32)';
  c.beginPath(); c.ellipse(x, baseY + 4, 36, 10, 0, 0, Math.PI * 2); c.fill();
  // legs
  c.fillStyle = '#172033';
  c.fillRect(x - 22, baseY - 62, 19, 62);
  c.fillRect(x + 3, baseY - 62, 19, 62);
  // body
  c.fillStyle = '#1d2942';
  c.fillRect(x - 26, baseY - 124, 52, 66);
  // arms
  c.fillStyle = '#22304c';
  c.fillRect(x - 38, baseY - 122, 12, 64);
  c.fillRect(x + 26, baseY - 122, 12, 64);
  // head
  c.fillStyle = '#2b3550';
  c.fillRect(x - 18, baseY - 164, 36, 36);
  c.fillStyle = '#10192b';
  c.fillRect(x - 18, baseY - 164, 36, 10);
  // rim light
  c.strokeStyle = rim;
  c.lineWidth = 2;
  c.shadowColor = accent;
  c.shadowBlur = 14;
  c.strokeRect(x - 18.5, baseY - 164.5, 37, 37);
  c.strokeRect(x - 26.5, baseY - 124.5, 53, 67);
  c.restore();
}

function drawWorldScene(t) {
  const c = worldCtx, W = 1600, H = 900;
  c.clearRect(0, 0, W, H);
  c.save();
  const sky = c.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#050816');
  sky.addColorStop(0.5, '#0b1430');
  sky.addColorStop(0.85, '#16254a');
  sky.addColorStop(1, '#1b2c52');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, 600);

  // stars
  wStars.forEach(st => {
    const a = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.6 + st.p));
    c.fillStyle = `rgba(200, 225, 255, ${a})`;
    c.fillRect(st.x, st.y, st.s, st.s);
  });

  // moon
  const mx = 1010, my = 128;
  const mg = c.createRadialGradient(mx, my, 6, mx, my, 170);
  mg.addColorStop(0, 'rgba(190, 215, 255, 0.35)');
  mg.addColorStop(0.45, 'rgba(140, 175, 255, 0.12)');
  mg.addColorStop(1, 'rgba(140, 175, 255, 0)');
  c.fillStyle = mg;
  c.fillRect(mx - 180, my - 180, 360, 360);
  c.fillStyle = '#e6eeff';
  c.beginPath(); c.arc(mx, my, 46, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(160, 180, 220, 0.35)';
  c.beginPath(); c.arc(mx - 14, my - 10, 9, 0, Math.PI * 2); c.arc(mx + 16, my + 12, 12, 0, Math.PI * 2); c.arc(mx + 6, my - 22, 5, 0, Math.PI * 2); c.fill();

  // aurora ribbons
  c.save();
  c.globalCompositeOperation = 'lighter';
  const ribbons = [
    { col: '75, 227, 193', y: 96, amp: 44, h: 190, f: 0.006, sp: 0.32, off: 1.7 },
    { col: '143, 123, 255', y: 132, amp: 52, h: 215, f: 0.0045, sp: 0.24, off: 4.1 },
    { col: '75, 180, 255', y: 160, amp: 36, h: 170, f: 0.0075, sp: 0.38, off: 2.6 }
  ];
  ribbons.forEach((rb, idx) => {
    for (let pass = 0; pass < 2; pass++) {
      const grow = pass * 26;
      c.beginPath();
      for (let x = -20; x <= W + 20; x += 16) {
        const y = rb.y + grow + rb.amp * Math.sin(x * rb.f + t * rb.sp + rb.off) + 20 * Math.sin(x * rb.f * 2.1 - t * rb.sp * 0.7);
        if (x === -20) c.moveTo(x, y); else c.lineTo(x, y);
      }
      for (let x = W + 20; x >= -20; x -= 16) {
        const y = rb.y + rb.h * 0.6 + grow + rb.amp * Math.sin(x * rb.f + t * rb.sp + rb.off + 0.5) + 24 * Math.sin(x * rb.f * 1.6 + t * 0.2);
        c.lineTo(x, y);
      }
      c.closePath();
      const g = c.createLinearGradient(0, rb.y - 30, 0, rb.y + rb.h + grow);
      g.addColorStop(0, `rgba(${rb.col}, 0)`);
      g.addColorStop(0.28, `rgba(${rb.col}, ${0.26 - pass * 0.1})`);
      g.addColorStop(0.68, `rgba(${rb.col}, ${0.12 - pass * 0.05})`);
      g.addColorStop(1, `rgba(${rb.col}, 0)`);
      c.fillStyle = g;
      c.fill();
    }
    // bright core line
    c.beginPath();
    for (let x = -20; x <= W + 20; x += 16) {
      const y = rb.y + 34 * Math.sin(x * rb.f + t * rb.sp + rb.off);
      if (x === -20) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.strokeStyle = `rgba(${rb.col}, 0.35)`;
    c.lineWidth = 2;
    c.shadowColor = `rgb(${rb.col})`;
    c.shadowBlur = 16;
    c.stroke();
    c.shadowBlur = 0;
  });
  c.restore();

  // mountains
  c.fillStyle = '#0b1226';
  c.beginPath();
  c.moveTo(0, 600); c.lineTo(0, 500); c.lineTo(150, 420); c.lineTo(330, 508); c.lineTo(520, 430); c.lineTo(700, 520);
  c.lineTo(900, 462); c.lineTo(1100, 528); c.lineTo(1330, 450); c.lineTo(1500, 515); c.lineTo(1600, 480); c.lineTo(1600, 600); c.lineTo(0, 600);
  c.closePath(); c.fill();
  c.fillStyle = '#080d1c';
  c.beginPath();
  c.moveTo(0, 600); c.lineTo(0, 548); c.lineTo(220, 510); c.lineTo(400, 560); c.lineTo(600, 520); c.lineTo(840, 580);
  c.lineTo(1080, 535); c.lineTo(1300, 580); c.lineTo(1520, 530); c.lineTo(1600, 552); c.lineTo(1600, 620); c.lineTo(0, 620);
  c.closePath(); c.fill();

  // ground (wet world)
  const gr = c.createLinearGradient(0, 570, 0, H);
  gr.addColorStop(0, '#0e1f2c');
  gr.addColorStop(0.4, '#0a1722');
  gr.addColorStop(1, '#060e17');
  c.fillStyle = gr;
  c.fillRect(0, 570, W, H - 570);

  // wet reflections of aurora
  c.save();
  c.globalCompositeOperation = 'lighter';
  ribbons.forEach((rb, idx) => {
    const x0 = 200 + idx * 420;
    const g = c.createLinearGradient(0, 580, 0, 860);
    g.addColorStop(0, `rgba(${rb.col}, 0.11)`);
    g.addColorStop(0.5, `rgba(${rb.col}, 0.05)`);
    g.addColorStop(1, `rgba(${rb.col}, 0)`);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x0 - 180, 570);
    c.lineTo(x0 + 240, 570);
    c.lineTo(x0 + 360, 900);
    c.lineTo(x0 - 300, 900);
    c.closePath();
    c.fill();
  });
  // puddles
  const puddles = [[320, 700, 190, 34], [830, 800, 240, 40], [1330, 690, 170, 30], [590, 640, 120, 22]];
  puddles.forEach(([px, py, rx, ry], i) => {
    const pg = c.createRadialGradient(px, py, 4, px, py, rx);
    pg.addColorStop(0, 'rgba(90, 160, 255, 0.22)');
    pg.addColorStop(0.7, 'rgba(60, 120, 220, 0.12)');
    pg.addColorStop(1, 'rgba(40, 80, 150, 0)');
    c.fillStyle = pg;
    c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(150, 200, 255, 0.16)';
    c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(px, py, rx * 0.86, ry * 0.82, 0, 0, Math.PI * 2); c.stroke();
  });
  // ripple rings on puddles
  wRipples.forEach(rp => {
    const cycle = ((t + rp.p) % 2.4) / 2.4;
    const a = (1 - cycle) * 0.42;
    const rx = 8 + cycle * 48;
    c.strokeStyle = `rgba(160, 210, 255, ${a})`;
    c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(rp.x, rp.y, rx, rx * 0.32, 0, 0, Math.PI * 2); c.stroke();
    const cycle2 = ((t + rp.p + 1.2) % 2.4) / 2.4;
    c.strokeStyle = `rgba(160, 210, 255, ${(1 - cycle2) * 0.28})`;
    c.beginPath(); c.ellipse(rp.x, rp.y, 8 + cycle2 * 48, (8 + cycle2 * 48) * 0.32, 0, 0, Math.PI * 2); c.stroke();
  });
  c.restore();

  // rain
  c.save();
  c.strokeStyle = 'rgba(175, 210, 255, 0.26)';
  c.lineWidth = 1.4;
  wDrops.forEach(d => {
    const y = ((d.y + t * d.sp) % 1000) - 60;
    const x = ((d.x - t * 90) % 1800 + 1800) % 1800 - 100;
    c.globalAlpha = 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(d.w + t));
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x - d.len * 0.24, y + d.len);
    c.stroke();
  });
  c.restore();

  // ITEM BEAM (placed in ground, x=500)
  const bx = 500, by = 690;
  c.save();
  c.globalCompositeOperation = 'lighter';
  const beam = c.createLinearGradient(0, 340, 0, by);
  beam.addColorStop(0, 'rgba(90, 190, 255, 0)');
  beam.addColorStop(0.4, 'rgba(110, 205, 255, 0.35)');
  beam.addColorStop(1, 'rgba(190, 235, 255, 0.85)');
  c.fillStyle = beam;
  c.shadowColor = '#4bb4ff';
  c.shadowBlur = 26;
  c.fillRect(bx - 7, 340, 14, by - 340);
  c.fillStyle = 'rgba(160, 220, 255, 0.16)';
  c.fillRect(bx - 20, 380, 40, by - 380);
  c.restore();
  // ground ring + item
  [1, 0.7].forEach((sc, i) => {
    c.strokeStyle = `rgba(110, 205, 255, ${0.7 - i * 0.25})`;
    c.lineWidth = 2.5 - i;
    c.shadowColor = '#4bb4ff'; c.shadowBlur = 16;
    c.beginPath(); c.ellipse(bx, by, 42 * sc + Math.sin(t * 2) * 3, 13 * sc, 0, 0, Math.PI * 2); c.stroke();
  });
  c.shadowBlur = 0;
  c.fillStyle = '#d9b25a'; c.fillRect(bx - 6, by - 24, 12, 12);
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.9 + i * 0.2) % 1;
    c.fillStyle = `rgba(190, 235, 255, ${(1 - ph) * 0.9})`;
    c.fillRect(bx - 14 + Math.sin(ph * 6 + i) * 12, by - 10 - ph * 150, 2.5, 2.5);
  }

  // TRAIL + player A
  const paX = 640, baseY = 742;
  c.save();
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 130; i++) {
    const s = i / 130;
    const phase = t * 2.4 + s * 15;
    const px = 372 + s * 252 + Math.cos(phase * 0.6) * 10;
    const py = 690 + Math.sin(s * 5 + t * 0.6) * 14 + Math.sin(phase) * (10 + 14 * (1 - s));
    const r = (1.2 + 2.6 * (1 - s)) * (0.75 + 0.25 * Math.sin(phase * 1.7));
    const col = s > 0.5 ? '255, 101, 200' : '119, 101, 255';
    c.fillStyle = `rgba(${col}, ${0.35 + 0.55 * s})`;
    c.shadowColor = `rgb(${col})`;
    c.shadowBlur = 12;
    c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill();
  }
  c.restore();
  drawCharacter(c, paX, baseY, '#7765ff', 'rgba(180, 160, 255, 0.75)');

  // player B + ChinaHat
  const pbX = 990;
  drawCharacter(c, pbX, 742, '#5ae0ff', 'rgba(140, 225, 255, 0.8)');
  c.save();
  c.globalCompositeOperation = 'lighter';
  const hatBaseY = 578;
  const hat = c.createLinearGradient(0, hatBaseY - 68, 0, hatBaseY + 6);
  hat.addColorStop(0, 'rgba(120, 240, 255, 0.75)');
  hat.addColorStop(0.55, 'rgba(90, 170, 255, 0.42)');
  hat.addColorStop(1, 'rgba(143, 123, 255, 0.12)');
  c.fillStyle = hat;
  c.shadowColor = '#5ae0ff'; c.shadowBlur = 22;
  c.beginPath();
  c.moveTo(pbX + Math.sin(t * 1.5) * 3, hatBaseY - 78);
  c.lineTo(pbX + 44, hatBaseY);
  c.quadraticCurveTo(pbX, hatBaseY + 14, pbX - 44, hatBaseY);
  c.closePath(); c.fill();
  c.strokeStyle = 'rgba(170, 240, 255, 0.7)'; c.lineWidth = 1.5;
  c.beginPath(); c.ellipse(pbX, hatBaseY, 44, 8, 0, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.55 + i / 8) % 1;
    const ang = i * 0.8 + t * 0.7;
    const sx = pbX + Math.cos(ang) * (20 + 34 * ph);
    const sy = hatBaseY - 12 - ph * 86 + Math.sin(ang * 2) * 6;
    c.fillStyle = `rgba(220, 250, 255, ${(1 - ph) * 0.95})`;
    c.shadowColor = '#8fe8ff'; c.shadowBlur = 10;
    c.fillRect(sx, sy, 2.6, 2.6);
  }
  c.restore();

  // BLOCK OUTLINE cube
  const drawBlock = () => {
    const bx0 = 1206, by0 = 676, sz = 58;
    c.save();
    c.fillStyle = 'rgba(75, 180, 255, 0.12)';
    c.strokeStyle = 'rgba(120, 210, 255, 0.95)';
    c.lineWidth = 2.4;
    c.shadowColor = '#4bb4ff'; c.shadowBlur = 18;
    c.beginPath();
    c.rect(bx0 - sz / 2, by0 - sz, sz, sz);
    c.fill(); c.stroke();
    // top face
    c.beginPath();
    c.moveTo(bx0 - sz / 2, by0 - sz); c.lineTo(bx0 - sz / 2 + 18, by0 - sz - 18);
    c.lineTo(bx0 + sz / 2 + 18, by0 - sz - 18); c.lineTo(bx0 + sz / 2, by0 - sz);
    c.closePath(); c.fill(); c.stroke();
    // side face
    c.beginPath();
    c.moveTo(bx0 + sz / 2, by0 - sz); c.lineTo(bx0 + sz / 2 + 18, by0 - sz - 18);
    c.lineTo(bx0 + sz / 2 + 18, by0 - 18); c.lineTo(bx0 + sz / 2, by0);
    c.closePath(); c.fill(); c.stroke();
    // scan line
    const scan = ((t * 0.7) % 1) * sz;
    c.strokeStyle = 'rgba(220, 245, 255, 0.6)';
    c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(bx0 - sz / 2 + 3, by0 - scan); c.lineTo(bx0 + sz / 2 - 3, by0 - scan); c.stroke();
    c.restore();
  };
  drawBlock();

  // JUMP CIRCLES
  c.save();
  c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 3; k++) {
    const ph = ((t * 0.62 + k * 0.33) % 1);
    const rx = 20 + ph * 96;
    c.strokeStyle = `rgba(160, 128, 255, ${(1 - ph) * 0.85})`;
    c.lineWidth = 2.5 - ph * 1.2;
    c.shadowColor = '#7765ff'; c.shadowBlur = 16;
    c.beginPath(); c.ellipse(812, 748, rx, rx * 0.3, 0, 0, Math.PI * 2); c.stroke();
  }
  c.restore();

  // WORLD PARTICLES (fireflies)
  c.save();
  c.globalCompositeOperation = 'lighter';
  wMotes.forEach(m => {
    const x = (m.x + Math.sin(t * 0.5 + m.p) * 50 + t * 8) % 1600;
    const y = (m.y + Math.cos(t * 0.42 + m.p * 1.4) * 34 + 900) % 900;
    const a = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.8 + m.p));
    c.fillStyle = `rgba(${m.c}, ${a})`;
    c.shadowColor = `rgb(${m.c})`; c.shadowBlur = 12;
    c.beginPath(); c.arc(x, y, m.s, 0, Math.PI * 2); c.fill();
  });
  c.restore();

  // vignette
  const vg = c.createRadialGradient(W / 2, H / 2, 380, W / 2, H / 2, 1000);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.5)');
  c.fillStyle = vg;
  c.fillRect(0, 0, W, H);
  c.restore();
}

function worldLabel(id) { return worldOverlays.querySelector(`[data-wl="${id}"]`); }
function showLabel(scene, id, tIn, tOut) {
  const el = worldLabel(id);
  if (!el) return;
  scene.add(tIn, () => el.classList.add('show'));
  scene.add(tOut, () => el.classList.remove('show'));
}

worldScene.enterFn = () => {
  $$('.wlabel', worldOverlays).forEach(el => el.classList.remove('show'));
  worldScene.setBullet(0);
};
worldScene.frameFn = (local) => { drawWorldScene(local); };
worldScene.bullet(0, 0);
showLabel(worldScene, 'weather', 0.4, 7.6);
showLabel(worldScene, 'sky', 1.0, 4.6);
worldScene.bullet(3.0, 1);
showLabel(worldScene, 'trails', 3.1, 6.8);
showLabel(worldScene, 'jump', 4.0, 8.2);
worldScene.bullet(6.2, 2);
showLabel(worldScene, 'itemb', 5.3, 9.4);
showLabel(worldScene, 'chinahat', 6.3, 9.9);
showLabel(worldScene, 'block', 7.1, 11.0);
worldScene.bullet(9.4, 3);
showLabel(worldScene, 'wp', 9.5, 12.4);
