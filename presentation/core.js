/* VoidWare presentation — core utilities, ClickGUI model and timeline engine */
'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;

const ic = (name, size = 18) => `<span class="ico ico-${name}" style="width:${size}px;height:${size}px"></span>`;

/* ---------------- stage scaling ---------------- */
const stage = $('#stage');
const view = { scale: 1, ox: 0, oy: 0 };
function layoutStage() {
  const vw = window.innerWidth;
  const vh = Math.max(200, window.innerHeight - 64);
  const s = Math.min(vw / 1600, vh / 900);
  view.scale = s;
  view.ox = (vw - 1600 * s) / 2;
  view.oy = (vh - 900 * s) / 2;
  stage.style.left = '0px';
  stage.style.top = '0px';
  stage.style.transform = `translate(${view.ox}px, ${view.oy}px) scale(${s})`;
}
window.addEventListener('resize', layoutStage);
layoutStage();

/* ---------------- fake cursor ---------------- */
const cursorEl = $('#cursor');
const rippleEl = $('#click-ripple');
const cursor = { x: 800, y: 450, visible: false, tween: null };
const HOVER_SEL = '.nav-item,.mcard,.sw,.dropctl,.strack,.dd-item,.sp-item,.vw-search,.clr,.cos-card,.cos-rail-row,.sc-row,.sc-iconbtn,.sc-chip,.sc-btn,.cos-ctl-btn,.cos-emo-btn,.sc-srow,.sc-swatch,.pbtn';
let hoverEl = null;

function cursorShow(x = 800, y = 450) {
  cursor.x = x; cursor.y = y; cursor.visible = true; cursor.tween = null;
  cursorEl.classList.add('on');
}
function cursorHide() {
  cursor.visible = false; cursor.tween = null;
  cursorEl.classList.remove('on', 'press');
  clearHover();
}
function clearHover() {
  if (hoverEl) { hoverEl.classList.remove('sim-hover'); hoverEl = null; }
}
function resolveEl(target) {
  if (!target) return null;
  if (typeof target === 'function') return target();
  if (typeof target === 'string') return document.querySelector(target);
  return target;
}
function cursorMove(target, fx = 0.55, fy = 0.55, dur = 0.55, immediate = false) {
  const el = resolveEl(target);
  if (!el) return;
  const sr = stage.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  if (!r.width && !r.height) return;
  if (!cursor.visible) { cursor.visible = true; cursorEl.classList.add('on'); }
  const tx = (r.left - sr.left) / sr.width * 1600 + (r.width / sr.width * 1600) * fx;
  const ty = (r.top - sr.top) / sr.height * 900 + (r.height / sr.height * 900) * fy;
  if (immediate) {
    cursor.x = tx; cursor.y = ty; cursor.tween = null;
  } else {
    const d = Math.max(0.12, dur);
    cursor.tween = { fx: cursor.x, fy: cursor.y, tx, ty, t0: time, t1: time + d };
  }
}
function updateCursor(now) {
  if (cursor.tween) {
    const tw = cursor.tween;
    const k = clamp((now - tw.t0) / (tw.t1 - tw.t0), 0, 1);
    const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    cursor.x = lerp(tw.fx, tw.tx, e);
    cursor.y = lerp(tw.fy, tw.ty, e);
    if (k >= 1) cursor.tween = null;
  }
  if (!cursor.visible) return;
  cursorEl.style.transform = `translate(${cursor.x - 3}px, ${cursor.y - 2}px)`;
  updateHover();
}
function updateHover() {
  const sr = stage.getBoundingClientRect();
  const cx = sr.left + cursor.x * (sr.width / 1600);
  const cy = sr.top + cursor.y * (sr.height / 900);
  const raw = document.elementFromPoint(cx, cy);
  let h = raw && raw.closest ? raw.closest(HOVER_SEL) : null;
  if (h && !h.closest('.scene.active')) h = null;
  if (h !== hoverEl) {
    if (hoverEl) hoverEl.classList.remove('sim-hover');
    hoverEl = h;
    if (h) h.classList.add('sim-hover');
  }
}
function clickFx() {
  rippleEl.style.left = cursor.x + 'px';
  rippleEl.style.top = cursor.y + 'px';
  rippleEl.classList.remove('go');
  void rippleEl.offsetWidth;
  rippleEl.classList.add('go');
  cursorEl.classList.add('press');
  window.setTimeout(() => cursorEl.classList.remove('press'), 110);
}

/* ---------------- sidebar ---------------- */
const CATS = [
  { id: 'combat', label: 'Бой', icon: 'swords' },
  { id: 'movement', label: 'Движение', icon: 'person' },
  { id: 'visual', label: 'Визуал', icon: 'eye' },
  { id: 'player', label: 'Игрок', icon: 'user' },
  { id: 'misc', label: 'Разное', icon: 'boxes' },
  { id: 'pve', label: 'ПВЕ', icon: 'brain' }
];
const PAGES = [
  { id: 'settings', label: 'Настройки', icon: 'settings' },
  { id: 'configs', label: 'Конфиги', icon: 'document' },
  { id: 'friends', label: 'Друзья', icon: 'friends' },
  { id: 'accounts', label: 'Аккаунты', icon: 'profile_add' },
  { id: 'scripts', label: 'Скрипты', icon: 'scripts' },
  { id: 'appearance', label: 'Оформление', icon: 'sparkles' },
  { id: 'cosmetics', label: 'Косметика', icon: 'gift' },
  { id: 'emotions', label: 'Эмоции', icon: 'gamepad_2' }
];
function sidebarHTML(activeCat, activePage) {
  const cats = CATS.map(c => `<div class="nav-item cat${c.id === activeCat ? ' active' : ''}" data-cat="${c.id}">${ic(c.icon, 19)}<span>${c.label}</span></div>`).join('');
  const pages = PAGES.map(p => `<div class="nav-item page${p.id === activePage ? ' active' : ''}" data-page="${p.id}">${ic(p.icon, 19)}<span>${p.label}</span></div>`).join('');
  return `<aside class="vw-sidebar">
    <div class="brand"><img class="brand-logo" src="assets/logo.png" alt=""><span class="t">VoidWare</span></div>
    <div class="side-label modules">Модули</div>
    <nav class="side-nav cats">${cats}</nav>
    <div class="side-label workspace">Клиент</div>
    <nav class="side-nav pages">${pages}</nav>
    <div class="nav-pill"></div>
    <div class="profile"><img src="assets/menu/header/dev.png" alt=""><div><div class="nick">apopovskiy</div><div class="site">voidware.ru</div></div></div>
  </aside>`;
}
function positionPill(sidebar) {
  const pill = $('.nav-pill', sidebar);
  const active = $('.nav-item.active', sidebar);
  if (!pill || !active) return;
  const sr = sidebar.getBoundingClientRect();
  const ar = active.getBoundingClientRect();
  if (!sr.height) return;
  pill.style.transition = 'none';
  pill.style.top = ((ar.top - sr.top) * (sidebar.offsetHeight / sr.height)) + 'px';
  void pill.offsetWidth;
  pill.style.transition = '';
}

/* ---------------- module data ---------------- */
const MODULES = {
  combat: [
    {
      id: 'aura', col: 0, name: 'Aura', on: true,
      desc: 'Автоматически атакует сущностей вокруг вас.',
      rows: [
        { type: 'dropdown', label: 'Режим ротации', value: 'Smooth', display: 'Плавный', rotation: true,
          options: [
            { raw: 'Smooth', label: 'Плавный' }, { raw: 'SpookyTime', label: 'SpookyTime' }, { raw: 'FunSky', label: 'FunSky' },
            { raw: 'Reallyworld', label: 'Reallyworld' }, { raw: 'Droid', label: 'Дроид' }, { raw: 'TriggerBot', label: 'Триггербот' },
            { raw: 'PhotoGraf', label: 'PhotoGraf' }, { raw: 'Pattern', label: 'Паттерн' }, { raw: 'Neuro', label: 'Нейро' },
            { raw: 'HVH', label: 'HVH' }, { raw: 'Snap', label: 'Резкий' }, { raw: 'Shard', label: 'Осколок' }
          ] },
        { type: 'text', label: 'Neuro Model', value: '', when: 'Neuro', placeholder: 'model.onnx' },
        { type: 'multi', label: 'Проверки', value: 'Отключать при смерти' },
        { type: 'multi', label: 'Цели', value: 'Игроки, Без брони' },
        { type: 'dropdown', label: 'Приоритет цели', value: 'All', display: 'Все параметры' },
        { type: 'slider', label: 'Дальность атаки', value: 3.0, min: 2.5, max: 6.0, step: 0.1, suffix: ' блоков' },
        { type: 'slider', label: 'Дальность наведения', value: 1.5, min: 0.0, max: 10.0, step: 0.1, suffix: ' блоков' },
        { type: 'toggle', label: 'Только критические удары', value: true },
        { type: 'toggle', label: 'Умные критические удары', value: false },
        { type: 'toggle', label: 'Не бить сквозь стены', value: false },
        { type: 'toggle', label: 'Проверка лучей', value: false },
        { type: 'dropdown', label: 'Коррекция движения', value: 'Free', display: 'Свободный' },
        { type: 'toggle', label: 'Ломать щит', value: true },
        { type: 'toggle', label: 'Опускать щит перед ударом', value: true }
      ]
    },
    {
      id: 'criticals', col: 0, name: 'Criticals', on: false,
      desc: 'Критические удары на уровне пакетов.',
      rows: [
        { type: 'dropdown', label: 'Режим', value: 'UpdatedNCP', display: 'UpdatedNCP' }
      ]
    },
    {
      id: 'velocity', col: 0, name: 'Velocity', on: true,
      desc: 'Убирает отбрасывание от ударов.',
      rows: []
    },
    {
      id: 'targetstrafe', col: 1, name: 'TargetStrafe', on: true,
      desc: 'Кружит вокруг цели, не давая ей уйти.',
      rows: [
        { type: 'dropdown', label: 'Режим', value: 'HVH', display: 'HVH' },
        { type: 'slider', label: 'Дистанция', value: 3.0, min: 0.0, max: 10.0, step: 0.5, suffix: 'm' },
        { type: 'slider', label: 'Скорость', value: 2.0, min: 1.0, max: 20.0, step: 0.5, suffix: 'x' },
        { type: 'toggle', label: 'Автопрыжок', value: true }
      ]
    },
    {
      id: 'aimassist', col: 1, name: 'AimAssist', on: false,
      desc: 'Плавно наводит прицел на хитбокс цели.',
      rows: [
        { type: 'multi', label: 'Цели', value: 'Монстры, Броня' },
        { type: 'slider', label: 'Скорость наведения', value: 60.0, min: 1.0, max: 100.0, step: 1.0, suffix: '' },
        { type: 'slider', label: 'Дальность', value: 4.0, min: 1.0, max: 6.0, step: 0.1, suffix: ' m' }
      ]
    },
    {
      id: 'autoclicker', col: 1, name: 'AutoClicker', on: true,
      desc: 'Автоматические клики с выбранным CPS.',
      rows: [
        { type: 'toggle', label: 'Левая кнопка мыши', value: true },
        { type: 'dropdown', label: 'Режим', value: 'Normal', display: 'Обычный' },
        { type: 'slider', label: 'Кликов/с', value: 12.0, min: 1.0, max: 20.0, step: 1.0, suffix: '' }
      ]
    },
    {
      id: 'triggerbot', col: 1, name: 'TriggerBot', on: true,
      desc: 'Атакует сущность, на которую вы смотрите.',
      rows: [
        { type: 'multi', label: 'Цели', value: 'Игроки, Без брони' },
        { type: 'toggle', label: 'Только критические удары', value: true }
      ]
    },
    {
      id: 'crystalaura', col: 2, name: 'CrystalAura', on: true,
      desc: 'Автоматическая расстановка и взрыв кристаллов Края.',
      rows: [
        { type: 'dropdown', label: 'Режим ротации', value: 'Smooth', display: 'Плавный' },
        { type: 'slider', label: 'Дальность цели', value: 8.0, min: 1.0, max: 15.0, step: 0.5, suffix: ' блоков' },
        { type: 'slider', label: 'Дальность установки', value: 5.0, min: 1.0, max: 8.0, step: 0.5, suffix: ' блоков' },
        { type: 'slider', label: 'Минимальный урон', value: 6.0, min: 1.0, max: 20.0, step: 0.5, suffix: ' HP' },
        { type: 'toggle', label: 'Автопереключение', value: true }
      ]
    },
    {
      id: 'backtrack', col: 2, name: 'Backtrack', on: false,
      desc: 'Задерживает пакеты движения сущностей, чтобы бить по их прошлым позициям.',
      rows: [
        { type: 'slider', label: 'Задержка', value: 150.0, min: 50.0, max: 500.0, step: 10.0, suffix: ' мс' },
        { type: 'slider', label: 'Время жизни', value: 400.0, min: 100.0, max: 1000.0, step: 50.0, suffix: ' мс' },
        { type: 'toggle', label: 'Призрак истории', value: true }
      ]
    },
    {
      id: 'hitboxes', col: 2, name: 'HitBoxes', on: true,
      desc: 'Расширяет хитбоксы сущностей вокруг для более лёгких попаданий.',
      rows: [
        { type: 'slider', label: 'Размер', value: 3.0, min: 1.0, max: 10.0, step: 0.5, suffix: '' },
        { type: 'toggle', label: 'Использовать с Aura', value: false }
      ]
    },
    {
      id: 'bowaimbot', col: 2, name: 'BowAimbot', on: false,
      desc: 'Предсказывает движение цели и баллистику стрел.',
      rows: [
        { type: 'slider', label: 'Дальность', value: 50.0, min: 5.0, max: 100.0, step: 5.0, suffix: ' блоков' }
      ]
    }
  ],
  visual: [
    {
      id: 'targetesp', col: 0, name: 'TargetESP', on: true,
      desc: 'Подсвечивает текущую цель боя.',
      rows: [
        { type: 'dropdown', label: 'Подсветка цели', value: 'Deadheads', display: 'Deadheads' },
        { type: 'dropdown', label: 'Режим цвета', value: 'Sync', display: 'Цвет темы' },
        { type: 'slider', label: 'Количество кристаллов', value: 14.0, min: 6.0, max: 16.0, step: 1.0, suffix: '' },
        { type: 'slider', label: 'Размер кристаллов', value: 1.0, min: 0.6, max: 1.6, step: 0.05, suffix: 'x' },
        { type: 'slider', label: 'Движение кристаллов', value: 1.0, min: 0.2, max: 2.0, step: 0.05, suffix: 'x' }
      ]
    },
    {
      id: 'entityesp', col: 0, name: 'EntityEsp', on: true,
      desc: 'Рамки, полосы здоровья и дистанция для сущностей.',
      rows: [
        { type: 'multi', label: 'Сущности', value: 'Игроки' },
        { type: 'dropdown', label: 'Режим рамки', value: 'Corners', display: 'Углы' },
        { type: 'toggle', label: 'Рамка', value: true },
        { type: 'toggle', label: 'Полоса здоровья', value: true },
        { type: 'toggle', label: 'Дистанция', value: true }
      ]
    },
    {
      id: 'nametags', col: 0, name: 'NameTags', on: true,
      desc: 'Стильные никнеймы над игроками.',
      rows: [
        { type: 'slider', label: 'Масштаб', value: 1.0, min: 0.95, max: 1.2, step: 0.01, suffix: 'x' },
        { type: 'toggle', label: 'Привилегия', value: true },
        { type: 'toggle', label: 'Здоровье', value: true }
      ]
    },
    {
      id: 'trails', col: 1, name: 'Trails', on: true,
      desc: 'Светящийся шлейф из частиц за игроком.',
      rows: [
        { type: 'slider', label: 'Время жизни', value: 1500.0, min: 200.0, max: 5000.0, step: 50.0, suffix: ' мс' },
        { type: 'slider', label: 'Толщина', value: 1.0, min: 0.1, max: 3.0, step: 0.05, suffix: 'x' },
        { type: 'slider', label: 'Плотность', value: 24.0, min: 2.0, max: 80.0, step: 1.0, suffix: ' /блок' },
        { type: 'toggle', label: 'Спираль', value: true },
        { type: 'toggle', label: 'Угольки', value: true }
      ]
    },
    {
      id: 'jumpcircles', col: 1, name: 'JumpCircles', on: false,
      desc: 'Расходящиеся кольца в местах прыжков.',
      rows: [
        { type: 'slider', label: 'Время жизни', value: 800.0, min: 200.0, max: 3000.0, step: 10.0, suffix: ' мс' },
        { type: 'slider', label: 'Радиус', value: 1.5, min: 0.5, max: 5.0, step: 0.1, suffix: ' блоков' },
        { type: 'toggle', label: 'Эффект волны', value: false },
        { type: 'toggle', label: 'Свечение', value: false }
      ]
    },
    {
      id: 'chinahat', col: 1, name: 'ChinaHat', on: true,
      desc: 'Голографическая шляпа-конус с искрами.',
      rows: [
        { type: 'slider', label: 'Размер', value: 1.0, min: 0.5, max: 2.0, step: 0.05, suffix: 'x' },
        { type: 'slider', label: 'Скорость', value: 1.0, min: 0.2, max: 3.0, step: 0.1, suffix: 'x' },
        { type: 'toggle', label: 'Искры', value: true }
      ]
    },
    {
      id: 'weather', col: 2, name: 'Weather', on: true,
      desc: 'Дождь, мокрые поверхности и отражения.',
      rows: [
        { type: 'dropdown', label: 'Режим погоды', value: 'Rain', display: 'Дождь' },
        { type: 'toggle', label: 'Мокрые поверхности', value: true },
        { type: 'toggle', label: 'Отражения', value: true },
        { type: 'toggle', label: 'Лужи', value: true },
        { type: 'toggle', label: 'Затемнение', value: true }
      ]
    },
    {
      id: 'chams', col: 2, name: 'Chams', on: false,
      desc: 'Шейдерная подсветка сущностей сквозь стены.',
      rows: [
        { type: 'dropdown', label: 'Режим', value: 'Shader', display: 'Шейдер' },
        { type: 'slider', label: 'Непрозрачность', value: 0.7, min: 0.1, max: 1.0, step: 0.05, suffix: '' },
        { type: 'toggle', label: 'Обводка', value: true }
      ]
    },
    {
      id: 'blockoutline', col: 2, name: 'BlockOutline', on: true,
      desc: 'Подсветка блока под прицелом.',
      rows: [
        { type: 'dropdown', label: 'Режим цвета', value: 'Sync', display: 'Цвет темы' },
        { type: 'slider', label: 'Размер', value: 1.0, min: 0.5, max: 2.0, step: 0.05, suffix: 'x' }
      ]
    },
    {
      id: 'itembeeam', col: 2, name: 'ItemBeam', on: true,
      desc: 'Луч света над выпавшими предметами.',
      rows: [
        { type: 'slider', label: 'Высота', value: 2.0, min: 0.5, max: 5.0, step: 0.1, suffix: 'x' },
        { type: 'slider', label: 'Яркость', value: 1.0, min: 0.2, max: 3.0, step: 0.05, suffix: 'x' }
      ]
    }
  ]
};

function formatSlider(row, value) {
  const decimals = row.step < 0.1 ? 2 : row.step < 1 ? 1 : 0;
  return Number(value).toFixed(decimals) + (row.suffix || '');
}
function pctOf(row, value) { return clamp((value - row.min) / (row.max - row.min), 0, 1); }
function valueFromPct(row, pct) {
  const raw = row.min + pct * (row.max - row.min);
  const steps = Math.round((raw - row.min) / row.step);
  return clamp(row.min + steps * row.step, row.min, row.max);
}
function rowHTML(row, idx, mod) {
  const label = `<span class="lab">${row.label}</span>`;
  switch (row.type) {
    case 'dropdown':
    case 'multi':
      return `<div class="mrow dropdown" data-row="${idx}">${label}<div class="dropctl"><span class="dv">${row.display || row.value || 'Нет'}</span>${ic('chevron_down', 11)}</div></div>`;
    case 'slider':
      return `<div class="mrow" data-row="${idx}">${label}<div class="slider-box"><span class="sval">${formatSlider(row, row.value)}</span><div class="strack"><div class="rail"><div class="fill"></div></div><div class="knob"></div></div></div></div>`;
    case 'toggle':
      return `<div class="mrow" data-row="${idx}">${label}<div class="sw${row.value ? ' on' : ''}"><i></i></div></div>`;
    case 'text':
      return `<div class="mrow" data-row="${idx}">${label}<div class="dropctl"><span class="dv" style="color:#8f8f96">${row.value || row.placeholder || 'Не задано'}</span></div></div>`;
    case 'color':
      return `<div class="mrow" data-row="${idx}">${label}<div class="sc-swatches"><span class="sc-swatch big" style="background:${row.color}"></span><span class="sval">${row.labelHex || ''}</span></div></div>`;
    default:
      return '';
  }
}
function cardHTML(mod) {
  const rows = mod.rows.map((r, i) => (r.when && mod.rows[0].value !== r.when) ? '' : rowHTML(r, i, mod)).join('');
  return `<div class="mcard${mod.on ? ' on' : ''}" data-card="${mod.id}">
    <div class="mcard-head">
      <div class="mcard-info"><div class="mcard-title">${mod.name}</div><div class="mcard-desc">${mod.desc}</div></div>
      <div class="mcard-ctl"><span class="card-action">${ic('command', 12)}</span><div class="sw${mod.on ? ' on' : ''}"><i></i></div></div>
    </div>
    ${rows}
  </div>`;
}
function syncSliderDOM(row, rowEl) {
  const pct = pctOf(row, row.value);
  const track = rowEl.querySelector('.strack');
  const minX = 7.7, maxX = 114.4 - 7.7;
  const x = minX + pct * (maxX - minX);
  track.querySelector('.fill').style.width = (x + 1) + 'px';
  track.querySelector('.knob').style.left = x + 'px';
  rowEl.querySelector('.sval').textContent = formatSlider(row, row.value);
}

class GuiController {
  constructor(host, opts = {}) {
    this.host = host;
    this.opts = opts;
    this.data = JSON.parse(JSON.stringify(opts.data || MODULES));
    this.cat = opts.category || 'combat';
    this.query = '';
    this.focus = false;
    this.openPop = null;
    host.classList.add('gui-host');
    host.innerHTML = `<div class="vw-panel">${sidebarHTML(this.cat, null)}
      <div class="vw-content">
        <div class="vw-toolbar">
          <div class="vw-title"></div>
          <div class="vw-summary"></div>
          <div class="vw-search">
            ${ic('search', 14)}
            <div class="inp"></div>
            <span class="caret" style="display:none"></span>
            <div class="clr">${ic('x', 11)}</div>
          </div>
          <button class="vw-close" tabindex="-1">${ic('x', 14)}</button>
          <div class="vw-search-pop"></div>
        </div>
        <div class="cards-viewport"><div class="cards"></div></div>
      </div>
    </div>`;
    this.panel = $('.vw-panel', host);
    this.sidebar = $('.vw-sidebar', host);
    this.titleEl = $('.vw-title', host);
    this.sumEl = $('.vw-summary', host);
    this.searchEl = $('.vw-search', host);
    this.inpEl = $('.vw-search .inp', host);
    this.caretEl = $('.vw-search .caret', host);
    this.clrEl = $('.vw-search .clr', host);
    this.popEl = $('.vw-search-pop', host);
    this.cardsEl = $('.cards', host);
    this.reset();
  }
  reset() {
    this.query = '';
    this.focus = false;
    this.openPop = null;
    this.data = JSON.parse(JSON.stringify(this.opts.data || MODULES));
    this.cat = this.opts.category || 'combat';
    this.syncSidebar();
    this.updateHeader();
    this.updateSearchUI();
    this.buildCards(false);
    requestAnimationFrame(() => positionPill(this.sidebar));
  }
  syncSidebar() {
    $$('.nav-item.cat', this.sidebar).forEach(el => el.classList.toggle('active', el.dataset.cat === this.cat));
    positionPill(this.sidebar);
  }
  updateHeader() {
    const list = this.data[this.cat] || [];
    const on = list.filter(m => m.on).length;
    const cat = CATS.find(c => c.id === this.cat);
    this.titleEl.textContent = cat ? cat.label : '';
    this.sumEl.textContent = `Включено ${on} из ${list.length}`;
  }
  buildCards(animate = true) {
    const list = this.data[this.cat] || [];
    const cols = [0, 1, 2].map(c => `<div class="card-col">${list.filter(m => m.col === c).map(cardHTML).join('')}</div>`).join('');
    this.cardsEl.innerHTML = cols;
    list.forEach(mod => this.syncCardSliders(mod));
    if (animate) {
      this.cardsEl.classList.remove('in');
      void this.cardsEl.offsetWidth;
      this.cardsEl.classList.add('in');
    }
    this.cardsEl.classList.remove('switch-out');
  }
  syncCardSliders(mod) {
    const card = this.cardEl(mod.id);
    if (!card) return;
    mod.rows.forEach((row, i) => {
      if (row.type === 'slider') {
        const rowEl = card.querySelector(`[data-row="${i}"]`);
        if (rowEl) syncSliderDOM(row, rowEl);
      }
    });
  }
  cardEl(id) { return this.cardsEl.querySelector(`[data-card="${id}"]`); }
  mod(id) {
    for (const key of Object.keys(this.data)) {
      const m = this.data[key].find(x => x.id === id);
      if (m) return m;
    }
    return null;
  }
  rowElByLabel(cardId, label) {
    const mod = this.mod(cardId);
    const card = this.cardEl(cardId);
    if (!mod || !card) return null;
    const idx = mod.rows.findIndex(r => r.label === label);
    if (idx < 0) return null;
    return card.querySelector(`[data-row="${idx}"]`);
  }
  toggleCard(id, immediate) {
    const mod = this.mod(id);
    const card = this.cardEl(id);
    if (!mod || !card) return;
    mod.on = !mod.on;
    card.classList.toggle('on', mod.on);
    $('.mcard-ctl .sw', card).classList.toggle('on', mod.on);
    if (!immediate) {
      card.classList.remove('pulse');
      void card.offsetWidth;
      card.classList.add('pulse');
    }
    this.updateHeader();
  }
  setCategory(id, immediate) {
    if (!this.data[id]) return;
    this.cat = id;
    this.query = '';
    this.focus = false;
    this.openPop = null;
    this.updateSearchUI();
    this.syncSidebar();
    this.updateHeader();
    if (immediate) {
      this.buildCards(false);
    } else {
      this.cardsEl.classList.add('switch-out');
      const apply = () => { this.buildCards(true); };
      window.setTimeout(apply, 140);
    }
  }
  setFocus(on) {
    this.focus = on;
    this.searchEl.classList.toggle('focus', on);
    this.updateSearchUI();
  }
  setQuery(q) {
    this.query = q;
    this.updateSearchUI();
  }
  updateSearchUI() {
    const q = this.query;
    const has = q.length > 0;
    this.inpEl.textContent = has ? q : 'Поиск модулей';
    this.inpEl.classList.toggle('empty', !has);
    this.clrEl.classList.toggle('show', has);
    this.caretEl.style.display = this.focus ? 'block' : 'none';
    if (has) {
      const needle = q.toLowerCase();
      const results = [];
      for (const catKey of Object.keys(this.data)) {
        for (const m of this.data[catKey]) {
          if (m.name.toLowerCase().includes(needle) || m.desc.toLowerCase().includes(needle) || m.id.includes(needle)) {
            results.push({ m, catKey });
          }
        }
      }
      if (results.length === 0) {
        this.popEl.innerHTML = `<div class="sp-item"><div class="tt" style="color:#8f8f96;font-weight:500">Ничего не найдено</div></div>`;
      } else {
        this.popEl.innerHTML = results.slice(0, 8).map(({ m, catKey }) => {
          const cat = CATS.find(c => c.id === catKey);
          return `<div class="sp-item" data-result="${m.id}"><div class="tile">${ic(cat ? cat.icon : 'boxes', 15)}</div><div><div class="tt">${m.name}</div><div class="ts">${cat ? cat.label : ''} · ${m.desc}</div></div></div>`;
        }).join('');
      }
      this.popEl.classList.add('open');
    } else {
      this.popEl.classList.remove('open');
    }
  }
  searchResultEl(id) { return this.popEl.querySelector(`[data-result="${id}"]`); }
  openDropdown(cardId, rowIndex, onPick) {
    this.closeDropdown();
    const mod = this.mod(cardId);
    const card = this.cardEl(cardId);
    const row = mod.rows[rowIndex];
    const rowEl = card.querySelector(`[data-row="${rowIndex}"]`);
    const ctl = rowEl.querySelector('.dropctl');
    if (!row.options) return;
    const pop = document.createElement('div');
    pop.className = 'dd-pop';
    pop.innerHTML = row.options.map((opt, i) => `<div class="dd-item${opt.raw === row.value ? ' sel' : ''}" data-opt="${i}"><span>${opt.label}</span><span class="tick">${ic('check', 12)}</span></div>`).join('');
    const tickCss = document.createElement('style');
    // tick uses a small inline SVG instead of mask class
    pop.querySelectorAll('.tick').forEach(t => { t.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>`; });
    card.appendChild(pop);
    const left = clamp(ctl.offsetLeft + ctl.offsetWidth - 144, 6, card.offsetWidth - 150);
    pop.style.left = left + 'px';
    pop.style.top = (rowEl.offsetTop + rowEl.offsetHeight + 4) + 'px';
    ctl.classList.add('open');
    card.classList.add('pop-open');
    void pop.offsetWidth;
    pop.classList.add('open');
    this.openPop = { cardId, rowIndex, el: pop, options: row.options, onPick: onPick || null };
  }
  closeDropdown() {
    if (!this.openPop) return;
    const { el, cardId } = this.openPop;
    const card = this.cardEl(cardId);
    el.classList.remove('open');
    const node = el;
    window.setTimeout(() => node.remove(), 180);
    if (card) {
      card.classList.remove('pop-open');
      const ctl = card.querySelector('.dropctl.open');
      if (ctl) ctl.classList.remove('open');
    }
    this.openPop = null;
  }
  dropdownItems() { return this.openPop ? $$('.dd-item', this.openPop.el) : []; }
  scrollDropdown(top) { if (this.openPop) this.openPop.el.scrollTop = Math.max(0, top); }
  dropdownMaxScroll() { return this.openPop ? Math.max(0, this.openPop.el.scrollHeight - this.openPop.el.clientHeight) : 0; }
  pickDropdown(index, immediate) {
    if (!this.openPop) return;
    const { cardId, rowIndex, options, onPick } = this.openPop;
    const mod = this.mod(cardId);
    const row = mod.rows[rowIndex];
    const opt = options[index];
    if (!opt) return;
    row.value = opt.raw;
    row.display = opt.label;
    this.closeDropdown();
    this.rebuildCard(cardId);
    if (onPick) onPick(opt, immediate);
  }
  rebuildCard(cardId) {
    const mod = this.mod(cardId);
    const card = this.cardEl(cardId);
    if (!mod || !card) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = cardHTML(mod);
    const fresh = tmp.firstElementChild;
    fresh.classList.add('pulse');
    card.replaceWith(fresh);
    this.syncCardSliders(mod);
  }
}

/* ---------------- scene framework ---------------- */
const SCENES = [];
class Scene {
  constructor(id, title, dur) {
    this.id = id;
    this.title = title;
    this.dur = dur;
    this.start = 0;
    this.host = document.getElementById(id);
    this.actions = [];
    this.sweeps = [];
    this.done = new Set();
    this.frameFn = null;
    this.enterFn = null;
    this.exitFn = null;
    this._lastCursor = null;
    SCENES.push(this);
  }
  add(t, fn) { this.actions.push({ t, fn }); this.actions.sort((a, b) => a.t - b.t); return this; }
  at(t, target, fx = 0.55, fy = 0.55, dur = 0.55) {
    return this.add(t, (local, immediate) => {
      cursorMove(target, fx, fy, dur, immediate);
      this._lastCursor = { target, fx, fy };
    });
  }
  click(t, fn) {
    return this.add(t, (local, immediate) => {
      if (!immediate) clickFx();
      if (fn) fn(immediate);
    });
  }
  sweep(t0, t1, fn) { this.sweeps.push({ t0, t1, fn }); return this; }
  bullet(t, idx) { return this.add(t, () => this.setBullet(idx)); }
  setBullet(idx) {
    const lis = $$('.anno-list li', this.host);
    lis.forEach((li, i) => li.classList.toggle('active', i === idx));
  }
  setAnnoKicker(text) {
    const k = $('.anno-kicker', this.host);
    if (k) k.innerHTML = text;
  }
  runSweeps(local) {
    for (const sw of this.sweeps) {
      if (local >= sw.t0) {
        const k = clamp((local - sw.t0) / (sw.t1 - sw.t0), 0, 1);
        sw.fn(k);
      }
    }
  }
  enter() {
    this.done.clear();
    cursorHide();
    if (this.enterFn) this.enterFn();
  }
  exit() {
    if (this.exitFn) this.exitFn();
  }
}
function annoHTML(kicker, title, sub, items, foot) {
  return `<div class="anno">
    <div class="anno-kicker">${kicker}</div>
    <h2>${title}</h2>
    <p class="anno-sub">${sub}</p>
    <ul class="anno-list">
      ${items.map((it, i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><div><b>${it[0]}</b><em>${it[1]}</em></div></li>`).join('')}
    </ul>
    ${foot ? `<div class="anno-foot">${foot.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
  </div>`;
}
function cardAnnoHTML(kicker, title, sub, items) {
  return `<div class="anno card-anno">
    <div class="anno-kicker">${kicker}</div>
    <h2>${title}</h2>
    <p class="anno-sub">${sub}</p>
    <ul class="anno-list">
      ${items.map((it, i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><div><b>${it[0]}</b><em>${it[1]}</em></div></li>`).join('')}
    </ul>
  </div>`;
}
function addCallout(scene, cls, text, x, y, tIn, tOut, dur = 0.4) {
  const el = document.createElement('div');
  el.className = 'callout-chip ' + cls;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.textContent = text;
  scene.host.appendChild(el);
  scene.add(tIn, () => el.classList.add('show'));
  scene.add(tOut, () => el.classList.remove('show'));
  return el;
}

/* ---------------- player / timeline ---------------- */
let time = 0;
let playing = true;
let lastTs = 0;
let currentScene = -1;
let TOTAL = 1;
const playerEls = {};
function fmtTime(s) {
  s = Math.max(0, Math.floor(s));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
function sceneIndexAt(t) {
  for (let i = 0; i < SCENES.length; i++) {
    if (t < SCENES[i].start + SCENES[i].dur - 1e-6) return i;
  }
  return SCENES.length - 1;
}
function switchScene(idx, seekMode) {
  if (currentScene === idx && seekMode) {
    // re-enter current scene on seek
  } else if (currentScene >= 0) {
    const old = SCENES[currentScene];
    old.exit();
    old.host.classList.remove('active', 'fade-in');
  }
  currentScene = idx;
  const sc = SCENES[idx];
  sc.host.classList.add('active');
  void sc.host.offsetWidth;
  sc.host.classList.add('fade-in');
  cursorHide();
  sc.enter();
  if (seekMode) {
    const local = time - sc.start;
    sc.actions.forEach((a, i) => { if (a.t <= local + 1e-6) { sc.done.add(i); a.fn(a.t, true); } });
    if (sc.frameFn) sc.frameFn(local, 0);
    sc.runSweeps(local);
    if (sc._lastCursor) cursorMove(sc._lastCursor.target, sc._lastCursor.fx, sc._lastCursor.fy, 0.2, true);
  }
}
function runNewActions(sc, local) {
  sc.actions.forEach((a, i) => {
    if (a.t <= local + 1e-6 && !sc.done.has(i)) {
      sc.done.add(i);
      a.fn(a.t, false);
    }
  });
}
function updatePlayerUI() {
  if (!playerEls.time) return;
  playerEls.chapter.textContent = SCENES[Math.max(0, currentScene)] ? SCENES[Math.max(0, currentScene)].title : 'VoidWare';
  playerEls.time.textContent = `${fmtTime(time)} / ${fmtTime(TOTAL)}`;
  const cur = Math.max(0, currentScene);
  playerEls.fills.forEach((fill, i) => {
    const sc = SCENES[i];
    const ratio = clamp((time - sc.start) / sc.dur, 0, 1);
    fill.style.width = (ratio * 100) + '%';
  });
  const ratio = clamp(time / TOTAL, 0, 1);
  const w = playerEls.timeline.clientWidth;
  playerEls.progress.style.left = (ratio * w) + 'px';
}
function setPlayIcon() {
  const ico = $('#btn-play .ico');
  ico.className = 'ico ' + (playing ? 'ico-pause' : 'ico-play');
  $('#btn-play').setAttribute('aria-label', playing ? 'Пауза' : 'Смотреть');
}
function togglePlay() {
  if (!playing && time >= TOTAL - 0.02) {
    seekTo(0);
    playing = true;
  } else {
    playing = !playing;
  }
  setPlayIcon();
}
function seekTo(t) {
  time = clamp(t, 0, TOTAL);
  if (time >= TOTAL) time = TOTAL - 0.001;
  const idx = sceneIndexAt(time);
  currentScene = Math.min(currentScene, SCENES.length - 1);
  if (idx !== currentScene) {
    switchScene(idx, true);
  } else {
    switchScene(idx, true);
  }
  setPlayIcon();
  updatePlayerUI();
}
function setupPlayer() {
  playerEls.chapter = $('#p-chapter');
  playerEls.time = $('#p-time');
  playerEls.timeline = $('#p-timeline');
  playerEls.progress = $('#p-progress');
  const segsWrap = $('#p-segments');
  segsWrap.innerHTML = '';
  let acc = 0;
  SCENES.forEach(sc => { sc.start = acc; acc += sc.dur; });
  TOTAL = acc;
  playerEls.fills = [];
  SCENES.forEach(sc => {
    const seg = document.createElement('div');
    seg.className = 'pseg';
    seg.style.width = `calc(${(sc.dur / TOTAL * 100).toFixed(3)}% - 4px)`;
    seg.title = `${sc.title} · ${fmtTime(sc.dur)}`;
    const fill = document.createElement('i');
    seg.appendChild(fill);
    segsWrap.appendChild(seg);
    playerEls.fills.push(fill);
  });
  $('#btn-play').addEventListener('click', togglePlay);
  $('#btn-restart').addEventListener('click', () => { seekTo(0); playing = true; setPlayIcon(); });
  $('#btn-full').addEventListener('click', toggleFullscreen);
  playerEls.timeline.addEventListener('click', (e) => {
    const r = playerEls.timeline.getBoundingClientRect();
    const ratio = clamp((e.clientX - r.left) / r.width, 0, 1);
    playing = true;
    seekTo(ratio * TOTAL);
  });
  stage.addEventListener('click', () => { togglePlay(); });
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    else if (e.code === 'KeyR') { seekTo(0); playing = true; setPlayIcon(); }
    else if (e.code === 'ArrowRight') { seekTo(time + 3); }
    else if (e.code === 'ArrowLeft') { seekTo(time - 3); }
    else if (e.code === 'KeyF') { toggleFullscreen(); e.preventDefault(); }
  });
  document.addEventListener('fullscreenchange', () => window.setTimeout(layoutStage, 60));
  setPlayIcon();
}
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    (document.documentElement.requestFullscreen ? document.documentElement.requestFullscreen() : Promise.resolve()).catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}
function tick(ts) {
  const dt = Math.min(0.1, Math.max(0, (ts - lastTs) / 1000 || 0));
  lastTs = ts;
  if (playing) {
    time += dt;
    if (time >= TOTAL) { time = TOTAL; playing = false; setPlayIcon(); }
  }
  if (SCENES.length) {
    const idx = sceneIndexAt(time);
    if (idx !== currentScene) switchScene(idx, false);
    const sc = SCENES[idx];
    const local = clamp(time - sc.start, 0, sc.dur);
    runNewActions(sc, local);
    if (sc.frameFn) sc.frameFn(local, dt);
    sc.runSweeps(local);
  }
  updateCursor(time);
  updatePlayerUI();
  requestAnimationFrame(tick);
}
function startApp() {
  setupPlayer();
  seekTo(0);
  playing = true;
  setPlayIcon();
  requestAnimationFrame(tick);
}
