/* VoidWare presentation — cosmetics page, scripts page and finale scenes */
'use strict';

/* =========================================================
   6. Cosmetics page
   ========================================================= */
const cosScene = new Scene('scene-cosmetics', 'Косметика', 15);
const cosHost = document.createElement('div');
cosHost.className = 'gui-host';
cosHost.style.transform = 'translate(10px, 80px) scale(0.9)';
cosScene.host.appendChild(cosHost);

const COS_ITEMS = {
  wings: [
    { id: 25, name: 'Vulcano Wings' }, { id: 61, name: 'Angel Wings' }, { id: 62, name: 'Baby Dragon Wings' },
    { id: 63, name: 'Dragon Wings Blue' }, { id: 65, name: 'Easter Wings' }, { id: 82, name: 'fluger_Wings' },
    { id: 86, name: 'Trident Wings' }, { id: 91, name: 'wota_Wings' }, { id: 99, name: 'Rocker Wings' },
    { id: 123, name: 'Dark Wings' }, { id: 124, name: 'Ghoul Wings' }, { id: 136, name: 'Wings' }
  ],
  hats: [
    { id: 48, name: 'Armadillo Hat' }, { id: 49, name: 'Camel Hat' }, { id: 50, name: 'Chicken Hat' },
    { id: 53, name: 'Frog Hat' }, { id: 57, name: 'Sheep Hat' }, { id: 80, name: 'Fluger Hat' },
    { id: 88, name: 'Penguin Hat' }, { id: 92, name: 'Bear Hat' }, { id: 96, name: 'Pulse Frog Hat' },
    { id: 97, name: 'Leaf Hat' }, { id: 98, name: 'Nimb' }
  ],
  body: [
    { id: 36, name: 'Backpack 1' }, { id: 37, name: 'Backpack 2' }, { id: 39, name: 'Backpack 3' },
    { id: 95, name: 'Frog Backpack' }, { id: 137, name: 'Katana Back' }
  ]
};
const COS_PREFIX = { wings: 'w', hats: 'h', body: 'b' };
const COS_RAIL = [
  { id: 'skins', label: 'Скины', count: 10 }, { id: 'swords', label: 'Мечи', count: 17 },
  { id: 'hats', label: 'Шапки', count: 11 }, { id: 'apples', label: 'Яблоки', count: 10 },
  { id: 'pearls', label: 'Жемчуг', count: 10 }, { id: 'totems', label: 'Тотемы', count: 10 },
  { id: 'capes', label: 'Плащи', count: 3 }, { id: 'clocks', label: 'Часы', count: 6 },
  { sep: true }, { id: 'wings', label: 'Крылья', count: 12 }, { id: 'body', label: 'Тело', count: 5 }
];
const COS_SEC_CAT = { wings: 'wings', hats: 'hats', body: 'body' };
const COS_CAT_SEC = { wings: 'wings', hats: 'hats', body: 'body' };
const COS_EQ_LABEL = { wings: 'Крылья', hats: 'Головной убор', body: 'Спина' };
const COS_EQ_COLOR = { wings: '#159af2', hats: '#f5c84a', body: '#9b7bff' };

cosHost.innerHTML = `<div class="vw-panel">
  ${sidebarHTML(null, 'cosmetics')}
  <div class="cos-content">
    <div class="cos-rail">
      <div class="cos-rail-head"><span>РАЗДЕЛЫ</span><span>10</span></div>
      ${COS_RAIL.map(r => r.sep ? `<div class="cos-rail-sep"></div>` : `<div class="cos-rail-row" data-sec="${r.id}"><span class="rdot"></span><span>${r.label}</span><span class="cnt">${r.count}</span></div>`).join('')}
    </div>
    <div class="cos-gridbox"><div class="cos-grid"></div></div>
    <div class="cos-preview">
      <div class="cos-pv-head">
        <div><h3>Предпросмотр</h3><p>Видно только тебе · клик — надеть</p></div>
        <button class="cos-emo-btn" tabindex="-1">${ic('gamepad_2', 12)} Эмоции</button>
      </div>
      <div class="cos-stage">
        <div class="cos-pedestal"></div>
        <div class="hero"><div class="hero-spin">
          <img class="hero-wings" src="assets/cosmetics/w_61.png" alt="">
          <div class="hero-body"><div class="h-head"></div><div class="h-torso"></div><div class="h-arm l"></div><div class="h-arm r"></div><div class="h-leg l"></div><div class="h-leg r"></div></div>
          <img class="hero-back" src="assets/cosmetics/b_137.png" alt="">
          <img class="hero-halo" src="assets/cosmetics/h_98.png" alt="">
        </div></div>
        <div class="cos-hint">${ic('move_3d', 10)} Тяни — вращать · Колесо — масштаб</div>
      </div>
      <div class="cos-equip-card">
        <div class="cos-equip-title">НАДЕТО</div>
        <div class="cos-eq-row"><span class="eqdot" style="background:#7c4dff"></span><span class="eql">Скин</span><span class="eqv">Void Oni</span></div>
        <div class="cos-eq-row" data-eq="wings"><span class="eqdot" style="background:${COS_EQ_COLOR.wings}"></span><span class="eql">Крылья</span><span class="eqv"></span></div>
        <div class="cos-eq-row" data-eq="hats"><span class="eqdot" style="background:${COS_EQ_COLOR.hats}"></span><span class="eql">Головной убор</span><span class="eqv"></span></div>
        <div class="cos-eq-row" data-eq="body"><span class="eqdot" style="background:${COS_EQ_COLOR.body}"></span><span class="eql">Спина</span><span class="eqv"></span></div>
      </div>
      <div class="cos-controls">
        <button class="cos-ctl-btn" data-ctl="clear" tabindex="-1">Снять всё</button>
        <button class="cos-ctl-btn" data-ctl="reset" tabindex="-1">Сброс вида</button>
      </div>
    </div>
  </div>
</div>`;
cosScene.host.insertAdjacentHTML('beforeend', annoHTML(
  '06 · КОСМЕТИКА',
  'Косметика <span class="grad">3D</span>',
  'Крылья, шапки, рюкзаки и катаны за спиной. Выбирайте раздел, примеряйте на 3D-персонажа и надевайте в один клик.',
  [
    ['Крылья', '12 вариантов: Vulcano, Angel, Dark, Ghoul, Dragon Wings и другие. Клик — примерить, повторный клик — надеть.'],
    ['Шапки', '11 головных уборов: Frog Hat, Penguin Hat, Nimb, Crown-серия и забавные звериные шапки.'],
    ['Тело', '5 предметов за спиной: три рюкзака, Frog Backpack и Katana Back.'],
    ['Просмотр и сброс', 'Сцена масштабируется по клику, «Снять всё» убирает весь образ, «Сброс вида» возвращает камеру.']
  ],
  ['Крылья', 'Шапки', 'Тело', '3D-просмотр']
));
positionPill($('.vw-sidebar', cosHost));

const cosState = { section: 'wings', preview: null, equipped: { wings: 61, hats: null, body: null }, scroll: 0 };
const cosGridbox = $('.cos-gridbox', cosHost);
const cosGrid = $('.cos-grid', cosHost);
const cosRail = $('.cos-rail', cosHost);
const cosStage = $('.cos-stage', cosHost);
const cosHeroWings = $('.hero-wings', cosHost);
const cosHeroBack = $('.hero-back', cosHost);
const cosHeroHalo = $('.hero-halo', cosHost);

function cosItemName(cat, id) {
  if (!id) return '—';
  const it = (COS_ITEMS[cat] || []).find(x => x.id === id);
  return it ? it.name : String(id);
}
function cosBuildGrid() {
  const list = COS_ITEMS[cosState.section] || [];
  const pre = COS_PREFIX[cosState.section];
  cosGrid.innerHTML = list.map(it => `<div class="cos-card" data-item="${it.id}">
    <div class="cos-img"><img src="assets/cosmetics/${pre}_${it.id}.png" alt="" draggable="false"></div>
    <span class="cos-pill pv">Просмотр</span><span class="cos-pill eq">Надето</span>
    <div class="cos-name">${it.name}</div><div class="cos-sub">${COS_EQ_LABEL[cosState.section]} · id ${it.id}</div>
  </div>`).join('');
}
function cosScroll(y, immediate) {
  cosState.scroll = y;
  if (immediate) cosGrid.style.transition = 'none';
  cosGrid.style.transform = `translateY(${-y}px)`;
  if (immediate) { void cosGrid.offsetWidth; cosGrid.style.transition = ''; }
}
function cosUpdateCards() {
  const cat = COS_SEC_CAT[cosState.section];
  $$('.cos-card', cosGrid).forEach(el => {
    const id = Number(el.dataset.item);
    el.classList.toggle('equipped', cosState.equipped[cat] === id);
    el.classList.toggle('previewed', cosState.preview === id);
  });
}
function cosUpdateHero(swap) {
  const sec = COS_SEC_CAT[cosState.section];
  const pick = (cat) => (sec === cat && cosState.preview ? cosState.preview : cosState.equipped[cat]);
  const w = pick('wings'), h = pick('hats'), b = pick('body');
  const wSrc = w ? `assets/cosmetics/w_${w}.png` : '';
  const changed = cosHeroWings.getAttribute('src') !== wSrc;
  cosHeroWings.style.display = w ? '' : 'none';
  if (w) cosHeroWings.setAttribute('src', wSrc);
  if (changed && w && swap) {
    cosHeroWings.classList.remove('swap');
    void cosHeroWings.offsetWidth;
    cosHeroWings.classList.add('swap');
  }
  cosHeroHalo.classList.toggle('on', !!h);
  if (h) cosHeroHalo.setAttribute('src', `assets/cosmetics/h_${h}.png`);
  cosHeroBack.classList.toggle('on', !!b);
  if (b) cosHeroBack.setAttribute('src', `assets/cosmetics/b_${b}.png`);
}
function cosUpdateEquip() {
  ['wings', 'hats', 'body'].forEach(cat => {
    const val = $('.eqv', cosHost.querySelector(`.cos-eq-row[data-eq="${cat}"]`));
    if (val) val.textContent = cosItemName(cat, cosState.equipped[cat]);
  });
}
function cosSetSection(id) {
  cosState.section = id;
  cosState.preview = null;
  $$('.cos-rail-row', cosRail).forEach(r => r.classList.toggle('sel', r.dataset.sec === id));
  cosBuildGrid();
  cosScroll(0, true);
  cosUpdateCards();
  cosUpdateHero(false);
}
function cosPreview(id) {
  cosState.preview = id;
  cosUpdateCards();
  cosUpdateHero(true);
}
function cosEquip(id) {
  const cat = COS_SEC_CAT[cosState.section];
  if (!cat) return;
  cosState.equipped[cat] = id;
  cosState.preview = null;
  cosUpdateCards();
  cosUpdateHero(true);
  cosUpdateEquip();
}
function cosZoom(on) { cosStage.classList.toggle('zoomed', on); }
function cosClear() {
  cosState.equipped.wings = null;
  cosState.equipped.hats = null;
  cosState.equipped.body = null;
  cosState.preview = null;
  cosUpdateCards();
  cosUpdateHero(true);
  cosUpdateEquip();
}

cosScene.enterFn = () => {
  cosState.equipped = { wings: 61, hats: null, body: null };
  cosState.preview = null;
  cosState.scroll = 0;
  cosZoom(false);
  cosSetSection('wings');
  cosUpdateEquip();
  cosScene.setBullet(0);
};
cosScene.bullet(0, 0);
cosScene.at(1.0, () => cosGrid.querySelector('[data-item="25"]'), 0.5, 0.32, 0.55);
cosScene.click(1.7, () => cosPreview(25));
cosScene.click(2.7, () => cosEquip(25));
cosScene.bullet(3.5, 1);
cosScene.at(3.65, () => cosGridbox, 0.5, 0.5, 0.5);
cosScene.click(4.05, (imm) => cosScroll(600, imm));
cosScene.at(4.6, () => cosRail.querySelector('[data-sec="hats"]'), 0.45, 0.5, 0.5);
cosScene.click(5.05, () => cosSetSection('hats'));
cosScene.at(5.65, () => cosGrid.querySelector('[data-item="53"]'), 0.5, 0.32, 0.5);
cosScene.click(6.05, () => cosPreview(53));
cosScene.click(6.5, () => cosEquip(53));
cosScene.at(6.85, () => cosGridbox, 0.5, 0.5, 0.45);
cosScene.click(7.1, (imm) => cosScroll(600, imm));
cosScene.at(7.35, () => cosGrid.querySelector('[data-item="98"]'), 0.5, 0.4, 0.5);
cosScene.click(7.75, () => cosPreview(98));
cosScene.click(8.2, () => cosEquip(98));
cosScene.bullet(8.55, 2);
cosScene.at(8.7, () => cosRail.querySelector('[data-sec="body"]'), 0.45, 0.5, 0.5);
cosScene.click(9.1, () => cosSetSection('body'));
cosScene.at(9.35, () => cosGrid.querySelector('[data-item="137"]'), 0.5, 0.32, 0.5);
cosScene.click(9.75, () => cosPreview(137));
cosScene.click(10.25, () => cosEquip(137));
cosScene.bullet(10.75, 3);
cosScene.at(11.05, () => cosStage, 0.5, 0.55, 0.5);
cosScene.click(11.55, () => cosZoom(true));
cosScene.at(12.25, () => cosHost.querySelector('.cos-emo-btn'), 0.5, 0.5, 0.45);
cosScene.at(12.95, () => cosHost.querySelector('[data-ctl="clear"]'), 0.5, 0.5, 0.45);
cosScene.click(13.45, () => cosClear());
cosScene.at(14.1, () => cosHost.querySelector('.cos-preview'), 0.4, 0.3, 0.4);

/* =========================================================
   7. Scripts page
   ========================================================= */
const scScene = new Scene('scene-scripts', 'Скрипты', 8.8);
const scHost = document.createElement('div');
scHost.className = 'gui-host';
scHost.style.transform = 'translate(10px, 80px) scale(0.9)';
scScene.host.appendChild(scHost);

const SCRIPTS = [
  { id: 'soulesp', name: 'Soul ESP', icon: 'eye', on: true, count: 10,
    desc: 'Подсвечивает игроков и мобов сквозь стены: уголки, трассеры, полосы здоровья и дистанция.',
    settings: [
      { key: 'enabled', type: 'toggle', label: 'Включен', value: true },
      { key: 'accent', type: 'swatch', label: 'Акцент' },
      { key: 'range', type: 'slider', label: 'Дальность', value: 48, min: 8, max: 128, step: 2, fmt: v => v.toFixed(1) + ' блоков' },
      { key: 'targets', type: 'slider', label: 'Макс. целей', value: 16, min: 1, max: 40, step: 1, fmt: v => Math.round(v) + ' целей' },
      { key: 'corners', type: 'slider', label: 'Размер уголков', value: 10, min: 4, max: 24, step: 1, fmt: v => v.toFixed(1) },
      { key: 'players', type: 'toggle', label: 'Игроки', value: true },
      { key: 'mobs', type: 'toggle', label: 'Мобы', value: true },
      { key: 'tracers', type: 'toggle', label: 'Трассеры', value: true },
      { key: 'bars', type: 'toggle', label: 'Полосы здоровья', value: true },
      { key: 'distance', type: 'toggle', label: 'Дистанция', value: true }
    ] },
  { id: 'orbit', name: 'Orbit Rings', icon: 'rotate_ccw', on: false, count: 4,
    desc: 'Рисует неоновые кольца, которые вращаются вокруг игрока.',
    settings: [
      { key: 'enabled', type: 'toggle', label: 'Включен', value: false },
      { key: 'color', type: 'swatch', label: 'Цвет' },
      { key: 'radius', type: 'slider', label: 'Радиус', value: 6, min: 2, max: 12, step: 0.5, fmt: v => v.toFixed(1) + ' блоков' },
      { key: 'speed', type: 'slider', label: 'Скорость', value: 1, min: 0.2, max: 3, step: 0.1, fmt: v => v.toFixed(1) + 'x' }
    ] },
  { id: 'aurora', name: 'Aurora Crown', icon: 'sparkles', on: true, count: 6,
    desc: 'Северное сияние над головой игрока с плавной палитрой.', settings: [] },
  { id: 'radar', name: 'Tactical Radar', icon: 'scan_heart', on: true, count: 5,
    desc: 'Компактный радар ближайших игроков и мобов.', settings: [] },
  { id: 'star', name: 'Star Trail', icon: 'sparkles', on: false, count: 6,
    desc: 'Звёздный шлейф за спиной при движении.', settings: [] },
  { id: 'cross', name: 'Hyper Crosshair', icon: 'option', on: false, count: 5,
    desc: 'Кастомный прицел с реакцией на попадания.', settings: [] }
];
const scState = { selected: 'soulesp', running: {}, settings: [], scroll: 0, range: 48, tracers: true };

scHost.innerHTML = `<div class="vw-panel">
  ${sidebarHTML(null, 'scripts')}
  <div class="sc-content">
    <div class="sc-card sc-list">
      <div class="sc-list-head"><span class="h">Скрипты</span><span class="sc-badge">6</span>
        <button class="sc-iconbtn" tabindex="-1">${ic('plus', 13)}</button>
        <button class="sc-iconbtn accent" tabindex="-1">${ic('rotate_ccw', 13)}</button>
      </div>
      <div class="sc-list-body"></div>
    </div>
    <div class="sc-card sc-detail">
      <div class="sc-detail-icon"></div>
      <div class="sc-detail-info"><div class="sc-detail-title"></div><div class="sc-detail-sub"></div></div>
      <div class="sc-btns"><button class="sc-btn primary" id="sc-toggle-btn" tabindex="-1">Остановить</button></div>
    </div>
    <div class="sc-card sc-settings">
      <div class="sc-set-head"><span class="h"></span><span class="sc-badge"></span></div>
      <div class="sc-set-view"><div class="sc-set-list"></div></div>
      <div class="sc-scrollbar"><i></i></div>
    </div>
    <div class="sc-card sc-console">
      <div class="sc-con-head"><span class="h">Консоль</span>
        <span class="sc-chip on">Все</span><span class="sc-chip">Предупреждения</span><span class="sc-chip">Ошибки</span><span class="sc-chip">Этот скрипт</span>
      </div>
      <div class="sc-con-body"></div>
    </div>
  </div>
</div>`;
scScene.host.insertAdjacentHTML('beforeend', annoHTML(
  '07 · СКРИПТЫ',
  'Kotlin-<span class="grad">скрипты</span>',
  'Скрипты живут прямо в ClickGUI: список, собственные настройки и консоль с логами — всё на одном экране.',
  [
    ['Список и запуск', 'Soul ESP, Orbit Rings, Aurora Crown и другие — статус, переключатель и выбор активного скрипта.'],
    ['Настройки скрипта', 'У каждого скрипта свои опции: ползунки, переключатели и палитра — значения применяются сразу.'],
    ['Консоль', 'Компиляция, запуск, предупреждения и ошибки с фильтрами по типу и по активному скрипту.']
  ],
  ['Kotlin', 'Настройки', 'Консоль', '15 примеров']
));
positionPill($('.vw-sidebar', scHost));

const scListBody = $('.sc-list-body', scHost);
const scDetailIcon = $('.sc-detail-icon', scHost);
const scDetailTitle = $('.sc-detail-title', scHost);
const scDetailSub = $('.sc-detail-sub', scHost);
const scToggleBtn = $('#sc-toggle-btn');
const scSetHead = $('.sc-set-head', scHost);
const scSetView = $('.sc-set-view', scHost);
const scSetList = $('.sc-set-list', scHost);
const scScrollbar = $('.sc-scrollbar', scHost);
const scConBody = $('.sc-con-body', scHost);

function scScript(id) { return SCRIPTS.find(s => s.id === id); }
function scStatusText(s) {
  if (!scState.running[s.id]) return 'Остановлен';
  return 'Работает · ' + (s.settings.length || s.count) + ' настроек';
}
function scRenderRows() {
  scListBody.innerHTML = SCRIPTS.map(s => {
    const run = !!scState.running[s.id];
    const sel = scState.selected === s.id;
    return `<div class="sc-row${sel ? ' sel' : ''}" data-script="${s.id}">
      <div class="sc-tile ${run ? 'run' : 'stop'}${run && sel ? ' pulse' : ''}">${ic(s.icon, 14)}</div>
      <div class="sc-row-info"><div class="sc-row-title">${s.name}</div><div class="sc-row-status ${run ? 'run' : ''}">${scStatusText(s)}</div></div>
      <div class="sw${run ? ' on' : ''}"></div>
    </div>`;
  }).join('');
}
function scRenderDetail() {
  const s = scScript(scState.selected);
  const run = !!scState.running[s.id];
  scDetailIcon.className = 'sc-detail-icon' + (run ? '' : ' stop');
  scDetailIcon.innerHTML = ic(s.icon, 18);
  scDetailTitle.textContent = s.name;
  scDetailSub.textContent = s.desc;
  scToggleBtn.className = 'sc-btn ' + (run ? 'danger' : 'primary');
  scToggleBtn.innerHTML = (run ? 'Остановить<span class="armbar"></span>' : 'Запустить');
}
function scSettingRowHTML(st) {
  if (st.type === 'toggle') return `<div class="sc-srow" data-set="${st.key}"><span class="l">${st.label}</span><div class="sw${st.value ? ' on' : ''}"></div></div>`;
  if (st.type === 'swatch') return `<div class="sc-srow" data-set="${st.key}"><span class="l">${st.label}</span><div class="sc-swatches"><span class="sc-swatch big" style="background:#7c4dff"></span><span class="sc-swatch" style="background:#159af2"></span><span class="sc-swatch" style="background:#5cec98"></span></div></div>`;
  const pct = (st.value - st.min) / (st.max - st.min) * 100;
  return `<div class="sc-srow" data-set="${st.key}"><span class="l">${st.label}</span><div class="sc-slider"><span class="v">${st.fmt(st.value)}</span><div class="st"><div class="rail"></div><div class="fill" style="width:${pct}%"></div><div class="knob" style="left:${pct}%"></div></div></div></div>`;
}
function scMaxScroll() { return Math.max(0, scState.settings.length * 38 - 190); }
function scApplyScroll(immediate) {
  const max = scMaxScroll();
  const top = $('.h', scSetHead);
  if (immediate) scSetList.style.transition = 'none';
  scSetList.style.transform = `translateY(${-scState.scroll}px)`;
  scScrollbar.style.display = max > 0 ? '' : 'none';
  if (max > 0) $('i', scScrollbar).style.transform = `translateY(${(scState.scroll / max) * 100}px)`;
  if (immediate) { void scSetList.offsetWidth; scSetList.style.transition = ''; }
}
function scRenderSettings() {
  const s = scScript(scState.selected);
  $('.h', scSetHead).textContent = 'Настройки · ' + s.name;
  $('.sc-badge', scSetHead).textContent = String(scState.settings.length);
  scSetList.innerHTML = scState.settings.map(scSettingRowHTML).join('');
  scApplyScroll(true);
}
function scRenderConsole() {
  scConBody.innerHTML = '';
  scLog('Soul ESP', 'Компиляция завершена за 38 мс');
  scLog('Soul ESP', 'Скрипт запущен · 10 настроек загружено');
  scLog('Aurora Crown', 'Предупреждение: шейдерная лента заменена на плоскую — профиль WebGL2 недоступен', 'warn');
}
function scLog(tag, msg, kind = '') {
  const el = document.createElement('div');
  el.className = 'sc-entry' + (kind ? ' ' + kind : '');
  el.innerHTML = `<span class="sc-tag">${tag}</span><span class="sc-msg">${msg}</span>`;
  scConBody.appendChild(el);
}
function scSelect(id) {
  scState.selected = id;
  const s = scScript(id);
  scState.settings = s.settings.map(x => ({ ...x }));
  scState.scroll = 0;
  scRenderRows();
  scRenderDetail();
  scRenderSettings();
}
function scRefreshRow(id) {
  const row = scListBody.querySelector(`[data-script="${id}"]`);
  const s = scScript(id);
  if (!row) return;
  const run = !!scState.running[id];
  const sel = scState.selected === id;
  row.classList.toggle('sel', sel);
  const tile = $('.sc-tile', row);
  tile.className = 'sc-tile ' + (run ? 'run' : 'stop') + (run && sel ? ' pulse' : '');
  $('.sc-row-status', row).className = 'sc-row-status' + (run ? ' run' : '');
  $('.sc-row-status', row).textContent = scStatusText(s);
  $('.sw', row).classList.toggle('on', run);
}
function scSetSetting(key, value) {
  const st = scState.settings.find(x => x.key === key);
  if (!st) return;
  st.value = value;
  const row = scSetList.querySelector(`[data-set="${key}"]`);
  if (!row) return;
  if (st.type === 'slider') {
    const pct = (value - st.min) / (st.max - st.min) * 100;
    $('.v', row).textContent = st.fmt(value);
    $('.fill', row).style.width = pct + '%';
    $('.knob', row).style.left = pct + '%';
  } else if (st.type === 'toggle') {
    $('.sw', row).classList.toggle('on', !!value);
  }
}
function scClickToggleBtn(immediate) {
  const s = scScript(scState.selected);
  if (s.id !== 'soulesp') return;
  if (scState.running.soulesp) {
    scState.running.soulesp = false;
    scRefreshRow('soulesp');
    scRenderDetail();
    scLog('Soul ESP', 'Скрипт остановлен пользователем');
  } else {
    scState.running.soulesp = true;
    scRefreshRow('soulesp');
    scRenderDetail();
    scLog('Soul ESP', 'Компиляция завершена за 34 мс');
    scLog('Soul ESP', 'Скрипт запущен · 10 настроек загружено');
  }
}
function scScrollSettings(offset, immediate) {
  scState.scroll = clamp(offset, 0, scMaxScroll());
  scApplyScroll(immediate);
}
function scSetCursorOnSlider(key, pct) {
  const row = scSetList.querySelector(`[data-set="${key}"]`);
  if (!row) return;
  const tr = $('.st', row).getBoundingClientRect();
  const sr = stage.getBoundingClientRect();
  cursor.tween = null;
  cursor.x = (tr.left - sr.left) / sr.width * 1600 + (tr.width / sr.width * 1600) * pct;
  cursor.y = (tr.top - sr.top) / sr.height * 900 + (tr.height / sr.height * 900) * 0.5;
}

scScene.enterFn = () => {
  scState.running = {};
  SCRIPTS.forEach(s => { scState.running[s.id] = !!s.on; });
  scState.selected = 'soulesp';
  scState.settings = [];
  scState.scroll = 0;
  scRenderConsole();
  scSelect('soulesp');
  scScene.setBullet(0);
};
scScene.bullet(0, 0);
scScene.at(0.55, () => scListBody.querySelector('[data-script="orbit"]'), 0.55, 0.5, 0.45);
scScene.click(1.05, () => scSelect('orbit'));
scScene.at(1.75, () => scListBody.querySelector('[data-script="soulesp"]'), 0.55, 0.5, 0.45);
scScene.click(2.3, () => scSelect('soulesp'));
scScene.bullet(2.55, 1);
scScene.at(2.75, () => {
  const row = scSetList.querySelector('[data-set="range"]');
  return row ? $('.st', row) : null;
}, 0.33, 0.5, 0.45);
scScene.click(3.15, () => { cursor.tween = null; });
scScene.sweep(3.15, 3.95, (k) => {
  const st = scState.settings.find(x => x.key === 'range');
  if (!st) return;
  const raw = lerp(48, 74, k);
  const val = Math.round(raw / st.step) * st.step;
  scState.range = val;
  scSetSetting('range', val);
  if (cursor.visible) scSetCursorOnSlider('range', (st.value - st.min) / (st.max - st.min));
});
scScene.add(3.96, (local) => {
  const st = scState.settings.find(x => x.key === 'range');
  if (!st) return;
  const cur = Math.round(lerp(48, 74, clamp((local - 3.15) / 0.8, 0, 1)) / st.step) * st.step;
  scState.range = cur;
  if (scState.selected === 'soulesp') scLog('Soul ESP', `Дальность изменена: ${st.fmt(cur)}`);
});
scScene.at(4.2, () => $('.sc-settings', scHost), 0.5, 0.4, 0.4);
scScene.click(4.6, (imm) => scScrollSettings(190, imm));
scScene.bullet(5.0, 2);
scScene.at(5.15, () => {
  const row = scSetList.querySelector('[data-set="tracers"]');
  return row ? $('.sw', row) : null;
}, 0.5, 0.5, 0.45);
scScene.click(5.6, () => {
  scState.tracers = false;
  scSetSetting('tracers', false);
  scLog('Soul ESP', 'Трассеры выключены');
});
scScene.at(6.25, () => scToggleBtn, 0.5, 0.5, 0.45);
scScene.click(6.85, (imm) => scClickToggleBtn(imm));
scScene.at(7.2, () => scToggleBtn, 0.5, 0.5, 0.35);
scScene.click(7.55, (imm) => scClickToggleBtn(imm));
scScene.at(8.0, () => $('.sc-console', scHost), 0.5, 0.5, 0.45);

/* =========================================================
   8. Finale
   ========================================================= */
const finaleScene = new Scene('scene-finale', 'VoidWare', 8);
const FIN_CARDS = [
  ['sliders', '130', 'функций в 6 категориях', 'Combat, Movement, Visual, Player, Misc и PVE — живой поиск и настройки в карточках.'],
  ['swords', '12', 'режимов ротации Aura', 'Smooth, SpookyTime, FunSky, Droid, Neuro, HVH, Snap, Shard и другие.'],
  ['sparkles', '16', 'режимов Target ESP', 'Deadheads, кристаллы, орбиты и умные криты в реальном времени.'],
  ['scan_heart', '10', 'виджетов HUD', 'Watermark, Target HUD, Hotbar, Armor HUD, Keybinds и Potions.'],
  ['gift', '40+', 'предметов косметики', 'Крылья, шапки, рюкзаки и катана — 3D-просмотр и примерка.'],
  ['scripts', '15', 'примеров скриптов', 'Kotlin-скрипты с настройками и консолью прямо в ClickGUI.'],
  ['brain', 'PVE', 'автоматизация', 'AutoTotem, AutoCrystal, авто-еда и другие помощники.'],
  ['eye', 'WEATHER', 'погода и шейдеры', 'Мокрый мир, лужи, отражения, SkyRibbons и объёмные эффекты.']
];
finaleScene.host.innerHTML = `<div class="fin-wrap">
  <div class="fin-head"><img class="fin-logo" src="assets/logo.png" alt=""><div class="fin-title">VoidWare</div></div>
  <div class="fin-sub">Minecraft <b>26.2</b> · Fabric · <b>130 функций</b> · <b>voidware.ru</b></div>
  <div class="fin-grid">
    ${FIN_CARDS.map(([ico, num, name, desc], i) => `<div class="fin-card" style="animation-delay:${(0.12 + i * 0.09).toFixed(2)}s">
      <div class="fc-ico">${ic(ico, 19)}</div>
      <div class="fc-num">${num}</div>
      <div class="fc-name">${name}</div>
      <div class="fc-desc">${desc}</div>
    </div>`).join('')}
  </div>
  <div class="fin-foot"><span>voidware.ru</span><span class="dot"></span><span>ClickGUI · HUD · Визуал · Косметика · Скрипты</span></div>
  <div class="fin-replay">Пробел — смотреть заново</div>
  <div class="fin-ai">Презентация создана ИИ · реальный вид клиента, визуалов и функций может отличаться от показанного</div>
</div>`;
finaleScene.enterFn = () => {
  $$('.fin-card', finaleScene.host).forEach(el => {
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  });
};
