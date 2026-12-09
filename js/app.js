const app = document.getElementById('app');
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const byId = id => PRODUCTS.find(p => p.id === id);
const fmt = n => n.toLocaleString('ru-RU') + ' сомони';
const clamp = (n, max) => (Number.isInteger(n) && n >= 0 && n < max ? n : 0);

/* ---------- Подборка (хранится в localStorage) ---------- */

const STORE_KEY = 'uyut-selection';
let selection = loadSelection();

function loadSelection() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY));
    return Array.isArray(raw) ? raw.filter(i => byId(i.id)) : [];
  } catch { return []; }
}
function saveSelection() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(selection)); } catch { /* приватный режим */ }
  updateBadge();
}
function updateBadge() {
  const n = selection.reduce((t, i) => t + i.q, 0);
  const badge = $('#badge');
  badge.textContent = n;
  badge.classList.toggle('on', n > 0);
}
function addItem(id, c = 0, s = 0, q = 1) {
  const found = selection.find(i => i.id === id && i.c === c && i.s === s);
  if (found) found.q += q; else selection.push({ id, c, s, q });
  saveSelection();
}
const itemPrice = i => byId(i.id).price + (byId(i.id).sizes ? byId(i.id).sizes[i.s].add : 0);
const total = items => items.reduce((t, i) => t + itemPrice(i) * i.q, 0);
function variantText(i) {
  const p = byId(i.id);
  return [p.colors[i.c].name, p.sizes ? p.sizes[i.s].label : null].filter(Boolean).join(', ');
}

// Подборка в ссылке: id.цвет.размер.кол-во, через "_"
const encode = items => items.map(i => [i.id, i.c, i.s, i.q].join('.')).join('_');
function decode(code) {
  return (code || '').split('_').map(part => {
    const [id, c, s, q] = part.split('.');
    const p = byId(id);
    if (!p) return null;
    return {
      id,
      c: clamp(+c, p.colors.length),
      s: clamp(+s, p.sizes ? p.sizes.length : 1),
      q: Math.min(99, Math.max(1, +q || 1)),
    };
  }).filter(Boolean);
}
const shareUrl = items => location.origin + location.pathname + '#/s/' + encode(items);

/* ---------- Общие элементы ---------- */

function toast(text, link) {
  const t = $('#toast');
  t.innerHTML = text + (link ? ` <a href="${link.href}">${link.text}</a>` : '');
  t.classList.add('on');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('on'), 3200);
}

function openModal(html) {
  closeModal();
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = `<div class="modal-back" data-close></div>
    <div class="modal-box" role="dialog" aria-modal="true">
      <button class="modal-x" data-close aria-label="Закрыть">×</button>${html}</div>`;
  document.body.append(m);
  document.body.classList.add('lock');
  requestAnimationFrame(() => m.classList.add('open'));
  return m;
}
function closeModal() {
  $$('.modal').forEach(m => m.remove());
  document.body.classList.remove('lock');
}

function qrSvg(text) {
  if (typeof qrcode !== 'function') return '';
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  return qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
}

function productCard(p, c = 0) {
  return `<article class="card" data-card="${p.id}">
    <div class="card-img">${svgFor(p, c)}</div>
    <div class="card-body">
      <span class="type">${p.type}</span>
      <a class="card-link" href="#/product/${p.id}?c=${c}">${p.name}</a>
      <span class="price">от ${fmt(p.price)}</span>
      <div class="dots">${p.colors.map((col, i) =>
        `<button class="dot ${i === c ? 'on' : ''}" style="--c:${col.hex}" data-dot="${i}" title="${col.name}" aria-label="${col.name}"></button>`).join('')}
      </div>
    </div>
  </article>`;
}

/* ---------- Главная ---------- */

let heroIdx = 0;
let heroBusy = false;
let slideIdx = 0;
let slideTimer;

function stageHTML(i) {
  const bolo = byId('bolo'), t = HERO_THEMES[i], col = bolo.colors[i];
  return `<div class="stage" style="--bg:${t.bg};--ink:${t.ink}">
    <div class="stage-word" aria-hidden="true">уют</div>
    ${svgFor(bolo, i, 'stage-sofa')}
    <div class="stage-foot">
      <div class="stage-caption"><b>Диван BOLO</b><span>${col.name} · от ${fmt(bolo.price)}</span></div>
      <div class="stage-actions">
        <a class="btn ghost" href="#/product/bolo?c=${i}">Подробнее</a>
        <button class="btn" data-add-hero>В подборку</button>
      </div>
    </div>
  </div>`;
}

function renderHome(to) {
  const bolo = byId('bolo');
  const example = [{ id: 'lira', c: 0, s: 0, q: 1 }, { id: 'kolo', c: 0, s: 0, q: 1 }, { id: 'sham', c: 0, s: 0, q: 1 }];
  const startCards = [
    { cat: 'sofa', title: 'Диваны', p: 'bolo', c: 2 },
    { cat: 'chair', title: 'Кресла и скамьи', p: 'lira', c: 0 },
    { cat: 'table', title: 'Столы', p: 'kolo', c: 1 },
    { cat: 'light', title: 'Свет', p: 'sham', c: 1 },
  ];
  const countIn = cat => PRODUCTS.filter(p => p.cat === cat).length;
  const plural = n => (n === 1 ? 'модель' : n < 5 ? 'модели' : 'моделей');

  app.innerHTML = `
  <section class="hero" id="hero">
    ${stageHTML(heroIdx)}
    <div class="hero-swatches" role="group" aria-label="Цвет дивана">
      ${bolo.colors.map((c, i) => `<button class="swatch ${i === heroIdx ? 'on' : ''}" data-swatch="${i}" aria-label="${c.name}">
        ${svgFor(bolo, i)}<span>${c.name}</span></button>`).join('')}
    </div>
  </section>

  <section class="wrap section" id="start">
    <div class="sec-head"><h2>С чего начнём?</h2><p>Выберите, что нужно в первую очередь, — остальное подберём под него.</p></div>
    <div class="start-grid">
      ${startCards.map(s => `<a class="start-card" href="#/catalog?cat=${s.cat}">
        <div class="start-img">${svgFor(byId(s.p), s.c)}</div>
        <div class="start-text"><b>${s.title}</b><span>${countIn(s.cat)} ${plural(countIn(s.cat))} →</span></div>
      </a>`).join('')}
    </div>
  </section>

  <section class="interiors" id="interiors">
    <div class="wrap">
      <div class="sec-head light"><h2>Готовые интерьеры</h2><p>Наборы, которые уже хорошо смотрятся вместе. Заберите целиком или по предметам.</p></div>
      <div class="slider">
        <div class="track">
          ${SETS.map(s => `<article class="slide">
            <svg class="scene" viewBox="0 0 1000 500" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${sceneFor(s)}</svg>
            <div class="slide-text">
              <div class="pills"><span>Набор</span><span>${s.items.length} предмета</span></div>
              <h3>${s.title}</h3>
              <p>${s.sub}</p>
              <button class="btn light" data-set="${s.id}">Посмотреть набор</button>
            </div>
          </article>`).join('')}
        </div>
        <button class="slide-nav prev" data-slide="-1" aria-label="Назад">‹</button>
        <button class="slide-nav next" data-slide="1" aria-label="Вперёд">›</button>
        <div class="slide-dots">${SETS.map((s, i) => `<button data-goto="${i}" aria-label="Слайд ${i + 1}"></button>`).join('')}</div>
      </div>
    </div>
  </section>

  <section class="wrap section" id="how">
    <div class="sec-head"><h2>Как заказать</h2><p>Без корзины и предоплаты: сначала уточняем, потом оформляем.</p></div>
    <ol class="steps">
      <li><span>1</span><b>Соберите подборку</b><p>Выберите цвета и размеры, добавьте всё, что нравится.</p></li>
      <li><span>2</span><b>Покажите семье</b><p>Отправьте ссылку или QR-код — подборка откроется на любом телефоне.</p></li>
      <li><span>3</span><b>Напишите в салон</b><p>Одна кнопка — и в WhatsApp уходит список с ценами. Менеджер уточнит наличие и доставку.</p></li>
    </ol>
  </section>

  <section class="family" id="family">
    <div class="wrap family-grid">
      <div>
        <h2>Покажите выбор семье</h2>
        <p>Соберите подборку, а потом отправьте ссылку или QR-код: дома откроют её на телефоне с ценами и цветами.</p>
        <div class="row">
          <a class="btn" href="#/catalog">Собрать подборку</a>
          <a class="text-link" href="#/s/${encode(example)}">Посмотреть пример</a>
        </div>
      </div>
      <div class="family-card">
        <ul>${example.map(i => `<li>${svgFor(byId(i.id), i.c, 'thumb')}<div><b>${byId(i.id).type} ${byId(i.id).name}</b><span>${variantText(i)}</span></div><em>${fmt(itemPrice(i))}</em></li>`).join('')}</ul>
        <div class="family-qr">${qrSvg(shareUrl(example))}<small>Сканируйте камерой</small></div>
        <div class="family-total"><span>Стоимость подборки</span><b>${fmt(total(example))}</b></div>
      </div>
    </div>
  </section>`;

  goToSlide(slideIdx, true);
  startSlider();
  if (to) {
    const target = document.getElementById(to);
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' }));
    history.replaceState(null, '', '#/');
  }
}

function recolorHero(i, btn) {
  if (i === heroIdx || heroBusy) return;
  const hero = $('#hero'), old = $('.stage', hero);
  const r = hero.getBoundingClientRect(), b = btn.getBoundingClientRect();
  const x = b.left + b.width / 2 - r.left, y = b.top + b.height / 2 - r.top;
  const holder = document.createElement('div');
  holder.innerHTML = stageHTML(i);
  const next = holder.firstElementChild;
  next.classList.add('incoming');
  next.style.clipPath = `circle(0px at ${x}px ${y}px)`;
  hero.insertBefore(next, $('.hero-swatches', hero));
  const radius = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
  heroBusy = true;
  heroIdx = i;
  $$('.swatch', hero).forEach((s, k) => s.classList.toggle('on', k === i));
  requestAnimationFrame(() => requestAnimationFrame(() => {
    next.style.clipPath = `circle(${radius}px at ${x}px ${y}px)`;
  }));
  const done = () => {
    if (!heroBusy) return;
    old.remove();
    next.classList.remove('incoming');
    next.style.clipPath = '';
    heroBusy = false;
  };
  next.addEventListener('transitionend', done, { once: true });
  setTimeout(done, 1100);
}

function goToSlide(i, instant) {
  const track = $('.track');
  if (!track) return;
  slideIdx = (i + SETS.length) % SETS.length;
  track.style.transition = instant ? 'none' : '';
  track.style.transform = `translateX(-${slideIdx * 100}%)`;
  $$('.slide-dots button').forEach((d, k) => d.classList.toggle('on', k === slideIdx));
}
function startSlider() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => {
    if (!$('.track')) return clearInterval(slideTimer);
    if (!document.hidden && !$('.modal')) goToSlide(slideIdx + 1);
  }, 6000);
}

function openSet(id) {
  const set = SETS.find(s => s.id === id);
  const items = set.items.map(([pid, c]) => ({ id: pid, c, s: 0, q: 1 }));
  const m = openModal(`
    <h3 class="modal-title">${set.modalTitle}</h3>
    <form class="set-form">
      ${items.map((i, k) => `<label class="set-row">
        <input type="checkbox" checked data-k="${k}">
        ${svgFor(byId(i.id), i.c, 'thumb')}
        <span><b>${byId(i.id).type} ${byId(i.id).name}</b><small>${variantText(i)}</small></span>
        <em>${fmt(itemPrice(i))}</em>
      </label>`).join('')}
      <div class="set-total"><span>Итого</span><b data-total>${fmt(total(items))}</b></div>
      <button class="btn wide" type="submit">Собрать подборку</button>
    </form>`);
  const form = $('form', m);
  const chosen = () => $$('input', form).filter(x => x.checked).map(x => items[+x.dataset.k]);
  form.addEventListener('change', () => {
    $('[data-total]', form).textContent = fmt(total(chosen()));
    $('button', form).disabled = chosen().length === 0;
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    chosen().forEach(i => addItem(i.id, i.c, i.s, 1));
    closeModal();
    toast('Набор добавлен в подборку.', { href: '#/selection', text: 'Открыть' });
  });
}

/* ---------- Каталог ---------- */

function renderCatalog(cat) {
  const list = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
  app.innerHTML = `<section class="wrap page">
    <nav class="crumbs"><a href="#/">Главная</a> / Каталог</nav>
    <h1 class="page-title">Каталог</h1>
    <p class="lead">Диваны, кресла, столы и свет — каждая модель в нескольких цветах.</p>
    <div class="filters">${CATEGORIES.map(c =>
      `<a class="chip ${c.id === cat ? 'on' : ''}" href="#/catalog${c.id === 'all' ? '' : '?cat=' + c.id}">${c.name}</a>`).join('')}</div>
    <p class="count">${list.length} ${list.length === 1 ? 'товар' : list.length < 5 ? 'товара' : 'товаров'}</p>
    <div class="grid">${list.map(p => productCard(p)).join('')}</div>
  </section>`;
}

/* ---------- Товар ---------- */

function renderProduct(id, query) {
  const p = byId(id);
  if (!p) return renderCatalog('all');
  let c = clamp(+query.get('c'), p.colors.length), s = 0;
  const related = PRODUCTS.filter(x => x.id !== p.id && x.cat !== p.cat).slice(0, 3);

  app.innerHTML = `<section class="wrap page">
    <nav class="crumbs"><a href="#/">Главная</a> / <a href="#/catalog">Каталог</a> / ${p.name}</nav>
    <div class="pgrid">
      <div class="pimg" id="pimg">${svgFor(p, c)}</div>
      <div class="pinfo">
        <span class="type">${p.type}</span>
        <h1>${p.name}</h1>
        <p class="pdesc">${p.desc}</p>
        <div class="opt">
          <span class="opt-label">${p.colorLabel}: <b id="cName">${p.colors[c].name}</b></span>
          <div class="chips" id="colors">${p.colors.map((col, i) =>
            `<button class="chip color ${i === c ? 'on' : ''}" data-c="${i}"><i style="--c:${col.hex}"></i>${col.name}</button>`).join('')}</div>
        </div>
        ${p.sizes ? `<div class="opt"><span class="opt-label">Размер</span>
          <div class="chips" id="sizes">${p.sizes.map((sz, i) =>
            `<button class="chip ${i === 0 ? 'on' : ''}" data-s="${i}">${sz.label}</button>`).join('')}</div></div>` : ''}
        <p class="dims">Габариты: ${p.dims}</p>
        <div class="pricebox">
          <span>Цена</span>
          <strong id="pPrice">${fmt(p.price)}</strong>
          <button class="btn light wide" id="addProduct">В подборку</button>
          <small>Наличие и доставку уточнит салон в WhatsApp. Оплата — только после подтверждения.</small>
        </div>
      </div>
    </div>
    <h2 class="sub-title">С этим сочетается</h2>
    <div class="grid">${related.map(x => productCard(x)).join('')}</div>
  </section>`;

  const update = () => {
    $('#pPrice').textContent = fmt(p.price + (p.sizes ? p.sizes[s].add : 0));
    $('#cName').textContent = p.colors[c].name;
  };
  $('#colors').addEventListener('click', e => {
    const b = e.target.closest('[data-c]');
    if (!b || +b.dataset.c === c) return;
    c = +b.dataset.c;
    $$('#colors .chip').forEach(x => x.classList.toggle('on', x === b));
    const box = $('#pimg');
    const holder = document.createElement('div');
    holder.innerHTML = svgFor(p, c, 'fade-in');
    const fresh = holder.firstElementChild;
    box.append(fresh);
    fresh.addEventListener('animationend', () => {
      $$('svg', box).forEach(x => x !== fresh && x.remove());
      fresh.classList.remove('fade-in');
    }, { once: true });
    history.replaceState(null, '', `#/product/${p.id}?c=${c}`);
    update();
  });
  const sizes = $('#sizes');
  if (sizes) sizes.addEventListener('click', e => {
    const b = e.target.closest('[data-s]');
    if (!b) return;
    s = +b.dataset.s;
    $$('#sizes .chip').forEach(x => x.classList.toggle('on', x === b));
    update();
  });
  $('#addProduct').addEventListener('click', () => {
    addItem(p.id, c, s, 1);
    toast(`${p.type} ${p.name} в подборке.`, { href: '#/selection', text: 'Открыть' });
  });
}

/* ---------- Подборка ---------- */

function selectionRows(items, editable) {
  return items.map((i, k) => {
    const p = byId(i.id);
    return `<li class="sel-row">
      <a href="#/product/${p.id}?c=${i.c}">${svgFor(p, i.c, 'thumb')}</a>
      <div class="sel-name"><b>${p.type} ${p.name}</b><span>${variantText(i)}</span></div>
      ${editable ? `<div class="stepper">
          <button data-act="dec" data-k="${k}" aria-label="Меньше">−</button><span>${i.q}</span>
          <button data-act="inc" data-k="${k}" aria-label="Больше">+</button></div>`
        : `<div class="stepper ro"><span>× ${i.q}</span></div>`}
      <div class="sel-price"><b>${fmt(itemPrice(i) * i.q)}</b>
        ${editable ? `<button class="text-link small" data-act="rm" data-k="${k}">Убрать</button>` : ''}</div>
    </li>`;
  }).join('');
}

function renderSelection() {
  if (!selection.length) {
    app.innerHTML = `<section class="wrap page empty">
      <nav class="crumbs"><a href="#/">Главная</a> / Подборка</nav>
      <h1 class="page-title">Ваша подборка</h1>
      <p class="lead">Пока пусто. Добавляйте понравившиеся вещи кнопкой «В подборку» — они сохранятся на этом устройстве.</p>
      <a class="btn" href="#/catalog">Перейти в каталог</a>
    </section>`;
    return;
  }
  app.innerHTML = `<section class="wrap page">
    <nav class="crumbs"><a href="#/">Главная</a> / Подборка</nav>
    <h1 class="page-title">Ваша подборка</h1>
    <p class="lead">Сохраните выбор, покажите семье и уточните наличие в салоне.</p>
    <div class="sel-grid">
      <ul class="sel-list" id="selList">${selectionRows(selection, true)}</ul>
      <aside class="sel-aside">
        <span>Стоимость подборки</span>
        <strong>${fmt(total(selection))}</strong>
        <small>Без доставки и сборки — их посчитает менеджер.</small>
        <button class="btn wide" data-request>Уточнить наличие</button>
        <button class="btn ghost wide" data-share>Забрать с собой</button>
        <button class="text-link small" data-clear>Очистить подборку</button>
      </aside>
    </div>
  </section>`;
}

function renderShared(code) {
  const items = decode(code);
  if (!items.length) return renderSelection();
  app.innerHTML = `<section class="wrap page">
    <nav class="crumbs"><a href="#/">Главная</a> / Подборка по ссылке</nav>
    <div class="banner">С вами поделились подборкой. Её можно сохранить себе и изменить.</div>
    <h1 class="page-title">Подборка</h1>
    <div class="sel-grid">
      <ul class="sel-list">${selectionRows(items, false)}</ul>
      <aside class="sel-aside">
        <span>Стоимость подборки</span>
        <strong>${fmt(total(items))}</strong>
        <button class="btn wide" data-save-shared="${code}">Сохранить в мою подборку</button>
        <a class="btn ghost wide" href="#/catalog">Смотреть каталог</a>
      </aside>
    </div>
  </section>`;
}

function openRequest() {
  const m = openModal(`
    <h3 class="modal-title">Запрос в салон</h3>
    <p class="modal-text">Откроем WhatsApp с готовым сообщением: список товаров, цвета, размеры и итог.</p>
    <label class="field"><span>Комментарий (необязательно)</span>
      <textarea rows="3" placeholder="Например: интересует доставка в субботу"></textarea></label>
    <button class="btn wide" data-wa>Открыть WhatsApp</button>`);
  $('[data-wa]', m).addEventListener('click', () => {
    const lines = selection.map((i, k) =>
      `${k + 1}. ${byId(i.id).type} ${byId(i.id).name} — ${variantText(i)} × ${i.q} — ${fmt(itemPrice(i) * i.q)}`);
    const note = $('textarea', m).value.trim();
    const msg = ['Здравствуйте! Хочу уточнить наличие:', ...lines,
      `Итого: ${fmt(total(selection))}`, `Подборка: ${shareUrl(selection)}`,
      note ? `Комментарий: ${note}` : ''].filter(Boolean).join('\n');
    window.open(`https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    closeModal();
  });
}

function openShare() {
  const url = shareUrl(selection);
  const m = openModal(`
    <h3 class="modal-title">Заберите подборку с собой</h3>
    <p class="modal-text">Отсканируйте QR-код телефоном — подборка откроется на нём. Или отправьте ссылку семье.</p>
    <div class="qr">${qrSvg(url) || '<p class="modal-text">QR-код не загрузился — используйте ссылку.</p>'}</div>
    <label class="field"><span>Ссылка на подборку</span><input readonly value="${url}"></label>
    <button class="btn wide" data-copy>Скопировать ссылку</button>`);
  $('[data-copy]', m).addEventListener('click', async e => {
    const input = $('input', m);
    try { await navigator.clipboard.writeText(url); }
    catch { input.select(); document.execCommand('copy'); }
    e.target.textContent = 'Ссылка скопирована';
  });
}

/* ---------- События ---------- */

document.addEventListener('click', e => {
  const t = e.target;
  const swatch = t.closest('[data-swatch]');
  if (swatch) return recolorHero(+swatch.dataset.swatch, swatch);
  if (t.closest('[data-add-hero]')) {
    addItem('bolo', heroIdx, 0, 1);
    return toast('Диван BOLO в подборке.', { href: '#/selection', text: 'Открыть' });
  }
  const setBtn = t.closest('[data-set]');
  if (setBtn) return openSet(setBtn.dataset.set);
  const slideBtn = t.closest('[data-slide]');
  if (slideBtn) { goToSlide(slideIdx + +slideBtn.dataset.slide); return startSlider(); }
  const dotGo = t.closest('[data-goto]');
  if (dotGo) { goToSlide(+dotGo.dataset.goto); return startSlider(); }

  const dot = t.closest('[data-dot]');
  if (dot) {
    const card = dot.closest('[data-card]'), p = byId(card.dataset.card), c = +dot.dataset.dot;
    $('.card-img', card).innerHTML = svgFor(p, c);
    $('.card-link', card).href = `#/product/${p.id}?c=${c}`;
    $$('.dot', card).forEach(d => d.classList.toggle('on', d === dot));
    return;
  }

  if (t.closest('[data-close]')) return closeModal();

  const act = t.closest('[data-act]');
  if (act) {
    const k = +act.dataset.k;
    if (act.dataset.act === 'inc') selection[k].q = Math.min(99, selection[k].q + 1);
    if (act.dataset.act === 'dec') selection[k].q > 1 ? selection[k].q-- : selection.splice(k, 1);
    if (act.dataset.act === 'rm') selection.splice(k, 1);
    saveSelection();
    return renderSelection();
  }
  if (t.closest('[data-request]')) return openRequest();
  if (t.closest('[data-share]')) return openShare();
  if (t.closest('[data-clear]')) {
    if (confirm('Очистить подборку?')) { selection = []; saveSelection(); renderSelection(); }
    return;
  }
  const save = t.closest('[data-save-shared]');
  if (save) {
    decode(save.dataset.saveShared).forEach(i => addItem(i.id, i.c, i.s, i.q));
    location.hash = '#/selection';
    return toast('Подборка сохранена на этом устройстве.');
  }

  // Ссылки на разделы главной, когда главная уже открыта
  const anchor = t.closest('a[href^="#/?to="]');
  if (anchor && $('#hero')) {
    e.preventDefault();
    const id = anchor.getAttribute('href').split('to=')[1];
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- Маршрутизация ---------- */

function route() {
  closeModal();
  const [path, qs] = (location.hash.slice(1) || '/').split('?');
  const query = new URLSearchParams(qs || '');
  const parts = path.split('/').filter(Boolean);
  const to = query.get('to');
  app.classList.remove('enter');
  void app.offsetWidth;
  app.classList.add('enter');

  if (!parts.length) renderHome(to);
  else if (parts[0] === 'catalog') renderCatalog(CATEGORIES.some(c => c.id === query.get('cat')) ? query.get('cat') : 'all');
  else if (parts[0] === 'product') renderProduct(parts[1], query);
  else if (parts[0] === 'selection') renderSelection();
  else if (parts[0] === 's') renderShared(parts[1]);
  else renderHome();

  document.body.classList.toggle('on-home', !parts.length);
  $$('.menu a').forEach(a => a.classList.toggle('on', parts[0] && a.getAttribute('href') === '#/' + parts[0]));
  if (!to) window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
updateBadge();
route();
