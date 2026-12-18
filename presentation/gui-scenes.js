/* VoidWare presentation — intro, ClickGUI and Aura settings scenes */
'use strict';

/* ---------------- 1. Intro ---------------- */
const introScene = new Scene('scene-intro', 'VoidWare', 5.5);
introScene.enterFn = () => {
  let stars = '';
  for (let i = 0; i < 70; i++) {
    const x = (i * 197.3) % 1600;
    const y = (i * 83.7) % 620;
    const s = 1 + ((i * 7) % 3);
    const delay = ((i * 13) % 40) / 10;
    stars += `<span class="intro-star" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;width:${s}px;height:${s}px;animation-delay:${delay}s"></span>`;
  }
  const chips = [
    ['sliders', 'ClickGUI'], ['scan_heart', 'HUD'], ['eye', 'Визуал и шейдеры'],
    ['gift', 'Косметика 3D'], ['scripts', 'Kotlin-скрипты']
  ].map(([i, t]) => `<div class="intro-chip">${ic(i, 15)}<span>${t}</span></div>`).join('');
  introScene.host.innerHTML = `
    <div class="intro-bg">
      <div class="intro-stars">${stars}</div>
      <div class="intro-grid"></div>
    </div>
    <div class="intro-center">
      <div class="intro-logo"><div class="ring"></div><div class="ring r2"></div><img class="intro-logo-img" src="assets/logo.png" alt=""></div>
      <h1 class="intro-title">VoidWare</h1>
      <div class="intro-tag">Minecraft <b>26.2</b> · Fabric · <b>130 функций</b> в одном клиенте</div>
      <div class="intro-chips">${chips}</div>
    </div>
    <div class="intro-foot">
      <div class="intro-foot-row"><span>voidware.ru</span><span>·</span><span>Короткая экскурсия</span></div>
      <div class="intro-ai">Презентация создана ИИ · реальный вид клиента, визуалов и функций может отличаться от показанного</div>
    </div>`;
};

/* ---------------- 2. ClickGUI modules ---------------- */
const guiScene = new Scene('scene-gui', 'ClickGUI · Модули', 12.5);
const guiHost = document.createElement('div');
guiHost.className = 'gui-host';
guiHost.style.transform = 'translate(34px, 106px) scale(0.85)';
guiScene.host.appendChild(guiHost);
const guiCtrl = new GuiController(guiHost, { category: 'combat' });
guiScene.host.insertAdjacentHTML('beforeend', annoHTML(
  '02 · ClickGUI',
  'Модули <span class="grad">в один клик</span>',
  'Вся логика чита разложена по карточкам: включайте функции, крутите ползунки и ищите нужное без лишних окон.',
  [
    ['130 функций в 6 категориях', 'Combat, Movement, Visual, Player, Misc и PVE. Включение — один клик, счётчик сразу обновляется.'],
    ['Поиск по всем модулям', 'Введите «esp» — и найдёте TargetESP и EntityEsp с описанием и категорией, даже находясь в другой категории.'],
    ['Карточки и категории', 'Плавная смена разделов, а ключевые настройки — слайдеры, списки и переключатели — прямо в карточке.'],
    ['Всё под рукой', 'Иконка команды на карточке — быстрые действия, «×» закрывает меню. Размер панели — 1224×780 px.']
  ],
  ['130 функций', '6 категорий', 'Живой поиск', 'Настройки в карточках']
) + `<div class="scene-caption">VoidWare · ClickGUI · 1224 × 780</div>`);

guiScene.enterFn = () => {
  guiCtrl.reset();
  guiScene.setBullet(0);
};
guiScene.bullet(0, 0);
guiScene.at(0.8, () => guiCtrl.cardEl('criticals').querySelector('.mcard-ctl .sw'), 0.5, 0.5, 0.65);
guiScene.click(1.5, (imm) => guiCtrl.toggleCard('criticals', imm));
guiScene.bullet(2.5, 1);
guiScene.at(2.3, () => guiCtrl.searchEl, 0.35, 0.5, 0.6);
guiScene.click(3.0, (imm) => { if (!imm) guiCtrl.setFocus(true); });
guiScene.add(3.15, (l, imm) => guiCtrl.setQuery('e'));
guiScene.add(3.3, (l, imm) => guiCtrl.setQuery('es'));
guiScene.add(3.45, (l, imm) => guiCtrl.setQuery('esp'));
guiScene.at(4.05, () => guiCtrl.searchResultEl('targetesp') || guiCtrl.popEl, 0.45, 0.5, 0.55);
guiScene.at(4.75, () => guiCtrl.clrEl, 0.5, 0.5, 0.5);
guiScene.click(5.15, () => guiCtrl.setQuery(''));
guiScene.at(5.35, () => guiCtrl.sidebar.querySelector('.nav-item.cat[data-cat="visual"]'), 0.55, 0.5, 0.55);
guiScene.bullet(5.7, 2);
guiScene.click(6.0, (imm) => guiCtrl.setCategory('visual', imm));
guiScene.at(6.95, () => {
  const card = guiCtrl.cardEl('jumpcircles');
  return card ? card.querySelector('.mcard-ctl .sw') : null;
}, 0.5, 0.5, 0.6);
guiScene.click(7.65, (imm) => guiCtrl.toggleCard('jumpcircles', imm));
guiScene.at(8.3, () => guiCtrl.cardEl('trails'), 0.45, 0.3, 0.6);
guiScene.bullet(9.0, 3);
guiScene.at(9.15, () => guiCtrl.cardEl('targetesp'), 0.55, 0.28, 0.6);
guiScene.at(9.85, () => guiCtrl.cardEl('entityesp').querySelector('.card-action'), 0.5, 0.5, 0.55);
guiScene.at(10.5, () => guiCtrl.panel.querySelector('.vw-close'), 0.5, 0.5, 0.55);

/* ---------------- 3. Aura settings close-up ---------------- */
const auraScene = new Scene('scene-aura', 'Aura · Настройки', 13.6);
const auraHost = document.createElement('div');
auraHost.className = 'gui-host aura-host';
auraHost.style.transform = 'translate(-199px, -35px) scale(1.28)';
auraScene.host.appendChild(auraHost);
const auraCtrl = new GuiController(auraHost, { category: 'combat' });
auraScene.host.insertAdjacentHTML('beforeend', annoHTML(
  '03 · Aura',
  'Настройки <span class="grad">Aura</span>',
  'Главный боевой модуль. Каждая опция применяется сразу — от режима ротации до правил работы со щитом.',
  [
    ['12 режимов ротации', 'Smooth, SpookyTime, FunSky, Reallyworld, Droid, TriggerBot, PhotoGraf, Pattern, Neuro, HVH, Snap и Shard.'],
    ['Дальность и наведение', 'Attack Range — 2.5–6.0 блоков, Aim Range — до 10. Значения меняются перетаскиванием ползунка.'],
    ['Криты и щиты', 'Only Criticals, Smart Criticals, No Wall Hit, Ray Check, Break Shield и Release Shield.'],
    ['Цели и движение', 'Priority, Targets, Checks (включая TPSSync) и Move Correction: Free / Focused / Full Target.'],
    ['Neuro', 'Выбираете «Нейро» — прямо в карточке появляется поле Neuro Model для своей модели.']
  ],
  ['12 режимов', '14 настроек', 'Neuro', 'Умные криты']
) + `<div class="aura-overlay-note">${ic('sliders', 13)}&nbsp; Aura · карточка модуля · <b>все 14 настроек</b></div>`);

function auraRow(label) { return () => auraCtrl.rowElByLabel('aura', label); }
function auraRowData(label) { return auraCtrl.mod('aura').rows.find(r => r.label === label); }
function toggleAuraRow(label, immediate) {
  const mod = auraCtrl.mod('aura');
  const idx = mod.rows.findIndex(r => r.label === label);
  const row = mod.rows[idx];
  const card = auraCtrl.cardEl('aura');
  const rowEl = card.querySelector(`[data-row="${idx}"]`);
  if (!row || !rowEl) return;
  row.value = !row.value;
  rowEl.querySelector('.sw').classList.toggle('on', row.value);
  if (!immediate) {
    card.classList.remove('pulse');
    void card.offsetWidth;
    card.classList.add('pulse');
  }
}
const ATTACK_PCT_FROM = pctOf(auraRowData('Дальность атаки'), 3.0);
const ATTACK_PCT_TO = 0.44;

auraScene.enterFn = () => {
  auraCtrl.reset();
  auraScene.setBullet(0);
};
auraScene.bullet(0, 0);
auraScene.at(0.8, () => auraCtrl.rowElByLabel('aura', 'Режим ротации').querySelector('.dropctl'), 0.5, 0.5, 0.6);
auraScene.click(1.45, () => auraCtrl.openDropdown('aura', 0));
auraScene.at(2.1, () => auraCtrl.dropdownItems()[4], 0.42, 0.5, 0.5);
auraScene.click(2.7, (imm) => auraCtrl.pickDropdown(4, imm));
auraScene.bullet(3.25, 1);
auraScene.at(3.35, () => {
  const row = auraCtrl.rowElByLabel('aura', 'Дальность атаки');
  return row ? row.querySelector('.strack') : null;
}, 0.18, 0.55, 0.5);
auraScene.click(3.9, () => { cursor.tween = null; });
auraScene.sweep(3.9, 4.9, (k) => {
  const mod = auraCtrl.mod('aura');
  const row = mod.rows.find(r => r.label === 'Дальность атаки');
  const rowEl = auraCtrl.rowElByLabel('aura', 'Дальность атаки');
  if (!row || !rowEl) return;
  const pct = lerp(ATTACK_PCT_FROM, ATTACK_PCT_TO, k);
  row.value = valueFromPct(row, pct);
  syncSliderDOM(row, rowEl);
  if (cursor.visible) {
    const sr = stage.getBoundingClientRect();
    const r = rowEl.querySelector('.strack').getBoundingClientRect();
    const fx = (7.7 + pct * 99) / 114.4;
    cursor.tween = null;
    cursor.x = (r.left - sr.left) / sr.width * 1600 + (r.width / sr.width * 1600) * fx;
    cursor.y = (r.top - sr.top) / sr.height * 900 + (r.height / sr.height * 900) * 0.55;
  }
});
auraScene.bullet(5.5, 2);
auraScene.at(5.25, () => {
  const row = auraCtrl.rowElByLabel('aura', 'Умные критические удары');
  return row ? row.querySelector('.sw') : null;
}, 0.5, 0.5, 0.55);
auraScene.click(5.95, (imm) => toggleAuraRow('Умные критические удары', imm));
auraScene.at(6.7, () => {
  const row = auraCtrl.rowElByLabel('aura', 'Не бить сквозь стены');
  return row ? row.querySelector('.sw') : null;
}, 0.5, 0.5, 0.55);
auraScene.at(7.35, () => {
  const row = auraCtrl.rowElByLabel('aura', 'Проверка лучей');
  return row ? row.querySelector('.sw') : null;
}, 0.5, 0.5, 0.5);
auraScene.click(7.95, (imm) => toggleAuraRow('Проверка лучей', imm));
auraScene.bullet(8.65, 3);
auraScene.at(8.75, () => {
  const row = auraCtrl.rowElByLabel('aura', 'Ломать щит');
  return row ? row.querySelector('.sw') : null;
}, 0.5, 0.5, 0.55);
auraScene.at(9.5, () => auraCtrl.rowElByLabel('aura', 'Коррекция движения').querySelector('.dropctl'), 0.5, 0.5, 0.55);
auraScene.at(10.15, () => auraCtrl.rowElByLabel('aura', 'Режим ротации').querySelector('.dropctl'), 0.5, 0.5, 0.5);
auraScene.bullet(10.45, 4);
auraScene.click(10.7, () => auraCtrl.openDropdown('aura', 0));
auraScene.at(11.15, () => auraCtrl.openPop ? auraCtrl.openPop.el : null, 0.5, 0.5, 0.45);
auraScene.sweep(11.25, 12.0, (k) => {
  const max = auraCtrl.dropdownMaxScroll();
  auraCtrl.scrollDropdown(max * k);
});
auraScene.at(12.15, () => auraCtrl.openPop ? auraCtrl.dropdownItems()[8] : null, 0.45, 0.5, 0.5);
auraScene.click(12.8, (imm) => auraCtrl.pickDropdown(8, imm));
auraScene.at(13.05, () => {
  const row = auraCtrl.rowElByLabel('aura', 'Neuro Model');
  return row ? row.querySelector('.dropctl') : null;
}, 0.5, 0.5, 0.45);
