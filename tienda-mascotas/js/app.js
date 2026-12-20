{
const $ = s => document.querySelector(s);
const byId = id => PRODUCTS.find(p => p.id === id);
const fmt = new Intl.NumberFormat(STORE.locale, { style: 'currency', currency: STORE.currency });
const money = cents => fmt.format(cents / 100);
const units = n => `${n} ${n === 1 ? 'producto' : 'productos'}`;
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// --- Datos guardados en el navegador ---
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* sin almacenamiento: solo dura esta visita */ }
};

const cart = new Map();
// Se descarta lo que ya no exista o supere las existencias actuales.
for (const [id, n] of Object.entries(load('mi-primer-pets-cart', {}))) {
  const qty = Math.min(Math.floor(Number(n)) || 0, byId(id)?.stock ?? 0);
  if (qty > 0) cart.set(id, qty);
}
const storedFavs = load('mi-primer-pets-favs', []);
const favs = new Set(Array.isArray(storedFavs) ? storedFavs.filter(byId) : []);
const filter = { animal: '', type: '', q: '', sort: '', favs: false };

// --- Catálogo ---
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.5 2.5 12 2.5 8.3A5 5 0 0 1 12 6.2 5 5 0 0 1 21.5 8.3C21.5 12 19 15.5 12 20.5Z"/></svg>';
const addBtn = p => p.stock
  ? `<button class="btn dark" type="button" data-add="${p.id}" aria-label="Agregar ${p.name}">Agregar</button>`
  : '<button class="btn line" type="button" disabled>Agotado</button>';

function visible() {
  const words = plain(filter.q).split(/\s+/).filter(Boolean);
  const list = PRODUCTS.filter(p => {
    const hay = plain([p.name, p.text, ANIMALS[p.animal], TYPES[p.type]].join(' '));
    return (!filter.animal || p.animal === filter.animal) && (!filter.type || p.type === filter.type)
      && (!filter.favs || favs.has(p.id)) && words.every(w => hay.includes(w));
  });
  if (filter.sort === 'asc') list.sort((a, b) => a.price - b.price);
  if (filter.sort === 'desc') list.sort((a, b) => b.price - a.price);
  if (filter.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
  return list;
}

function drawGrid() {
  const list = visible();
  $('#grid').innerHTML = list.map(p => `<article class="card">
    <button class="pic" type="button" data-detail="${p.id}" aria-label="Ver detalles de ${p.name}">${art(p)}</button>
    <button class="fav" type="button" data-fav="${p.id}" aria-pressed="${favs.has(p.id)}" aria-label="Favorito: ${p.name}">${heart}</button>
    <div><h3>${p.name}</h3><p>${p.text}</p></div>
    <div class="buy"><span class="price">${money(p.price)}</span>${addBtn(p)}</div>
  </article>`).join('');
  $('#result').textContent = units(list.length);
  $('#none').hidden = list.length > 0;
  document.querySelectorAll('#animals button').forEach(b => b.setAttribute('aria-pressed', b.dataset.animal === filter.animal));
  $('#only-favs').setAttribute('aria-pressed', filter.favs);
}

// --- Carrito ---
function totals(way = 'home') {
  let sub = 0, count = 0;
  for (const [id, n] of cart) { sub += byId(id).price * n; count += n; }
  const ship = way === 'store' || !count || sub >= STORE.freeFrom ? 0 : STORE.shipping;
  return { sub, count, ship, total: sub + ship };
}
const sumHtml = t => `<dl class="sum"><dt>Subtotal</dt><dd>${money(t.sub)}</dd>
  <dt>Entrega</dt><dd>${t.ship ? money(t.ship) : 'Gratis'}</dd>
  <dt class="total">Total</dt><dd class="total">${money(t.total)}</dd></dl>`;

function drawCart() {
  const t = totals(), left = STORE.freeFrom - t.sub;
  $('#cart-count').textContent = t.count;
  $('#open-cart').setAttribute('aria-label', `Carrito, ${units(t.count)}`);
  $('#cart-items').innerHTML = [...cart].map(([id, n]) => {
    const p = byId(id);
    return `<div class="item">${art(p)}<div><strong>${p.name}</strong><div class="qty">
      <button type="button" data-step="-1" data-id="${id}" aria-label="Quitar una unidad de ${p.name}">−</button><span>${n}</span>
      <button type="button" data-step="1" data-id="${id}" aria-label="Agregar una unidad de ${p.name}" ${n >= p.stock ? 'disabled' : ''}>+</button>
      <button class="link" type="button" data-remove="${id}" aria-label="Eliminar ${p.name}">Eliminar</button></div></div>
      <strong>${money(p.price * n)}</strong></div>`;
  }).join('') || '<div class="empty"><p>Tu carrito está vacío.</p><button class="btn dark" type="button" data-close>Ver productos</button></div>';
  $('#cart-foot').innerHTML = t.count ? `<p class="ship">${left > 0 ? `Te faltan ${money(left)} para el envío gratis` : 'Tienes envío gratis'}</p>
    <div class="bar"><i style="width:${Math.min(100, t.sub / STORE.freeFrom * 100)}%"></i></div>${sumHtml(t)}
    <button class="btn pet wide" type="button" id="go-checkout">Finalizar pedido</button>` : '';
}

function setQty(id, n) {
  n = Math.min(n, byId(id).stock);
  if (n > 0) cart.set(id, n); else cart.delete(id);
  save('mi-primer-pets-cart', Object.fromEntries(cart));
  drawCart();
}

let toastTimer;
function toast(text) {
  $('#toast').textContent = text;
  $('#toast').classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('on'), 2200);
}

function showDetail(p) {
  $('#detail-body').innerHTML = `<div class="dhead"><h2 id="detail-title">${p.name}</h2><button class="x" type="button" data-close aria-label="Cerrar">×</button></div>
    <div class="art">${art(p)}</div><p>${p.text}</p><ul>${p.info.map(i => `<li>${i}</li>`).join('')}</ul>
    <p>${p.stock ? `Existencias: ${p.stock}` : 'Sin existencias por ahora'}</p>
    <div class="buy"><span class="price">${money(p.price)}</span>${addBtn(p)}</div>`;
  $('#detail').showModal();
}

// --- Pedido ---
const form = $('#order');
function drawOrder() {
  const home = form.elements.way.value === 'home';
  $('#address-row').hidden = !home;
  $('#address').disabled = !home;
  $('#order-sum').innerHTML = sumHtml(totals(form.elements.way.value));
}
form.addEventListener('change', drawOrder);
form.addEventListener('submit', e => {
  e.preventDefault();
  const t = totals(form.elements.way.value);
  // Punto de conexión: aquí se enviaría el pedido a un servidor o pasarela de pago.
  $('#done-text').textContent = `Gracias, ${$('#name').value.trim()}. Tu pedido de ${units(t.count)} suma ${money(t.total)}.`;
  $('#checkout-title').textContent = 'Pedido confirmado';
  form.hidden = true;
  $('#done').hidden = false;
  form.reset();
  cart.clear();
  save('mi-primer-pets-cart', {});
  drawCart();
});

// --- Eventos ---

// --- Kit de inicio ---
const savedPet = load('mi-primer-pets-pet', '');
let pet = Object.hasOwn(PETS, savedPet) ? savedPet : 'perro';

function renderPets() {
  $('#pets').innerHTML = Object.entries(PETS).map(([k, v]) =>
    `<button type="button" data-pet="${k}"><svg viewBox="-34 -28 68 52" aria-hidden="true">${ICONS[k]}</svg>${v.label}</button>`).join('');
}

function drawKit() {
  const all = KITS[pet].map(byId), items = all.filter(p => p.stock), out = all.filter(p => !p.stock);
  $('#kit-title').textContent = `Lo básico para ${KIT_TITLE[pet]}`;
  $('#kit-items').innerHTML = items.map(p => `<li>
    <button type="button" data-detail="${p.id}" aria-label="Ver detalles de ${p.name}">${art(p)}</button>
    <b>${p.name}</b><span class="price">${money(p.price)}</span></li>`).join('');
  $('#kit-note').hidden = !out.length;
  $('#kit-note').textContent = `Sin existencias por ahora: ${out.map(p => p.name).join(', ')}.`;
  $('#kit-total').textContent = money(items.reduce((sum, p) => sum + p.price, 0));
}

function setPet(key) {
  if (!Object.hasOwn(PETS, key)) return;
  pet = key;
  save('mi-primer-pets-pet', pet);
  const root = document.documentElement.style, c = PETS[pet];
  root.setProperty('--pet', c.pet);
  root.setProperty('--pet-soft', c.soft);
  root.setProperty('--on-pet', c.on);
  document.querySelectorAll('#pets button').forEach(b => b.setAttribute('aria-pressed', b.dataset.pet === pet));
  drawKit();
}

function addKit() {
  const items = KITS[pet].map(byId).filter(p => p.stock);
  if (items.every(p => (cart.get(p.id) || 0) >= p.stock)) return toast('Ya tienes todo el kit en el carrito');
  items.forEach(p => setQty(p.id, (cart.get(p.id) || 0) + 1));
  toast('Kit agregado al carrito');
}
document.addEventListener('click', e => {
  if (e.target.matches('dialog')) { // clic en el fondo oscuro
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    return;
  }
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('close' in d) b.closest('dialog').close();
  else if (d.detail) showDetail(byId(d.detail));
  else if (d.pet) setPet(d.pet);
  else if (b.id === 'add-kit') addKit();
  else if (d.add) {
    const p = byId(d.add), n = cart.get(p.id) || 0;
    if (n >= p.stock) toast(`Solo hay ${p.stock} disponibles`);
    else { setQty(p.id, n + 1); toast('Agregado al carrito'); }
    if ($('#detail').open) $('#detail').close();
  } else if (d.fav) {
    if (!favs.delete(d.fav)) favs.add(d.fav);
    save('mi-primer-pets-favs', [...favs]);
    if (filter.favs) drawGrid(); else b.setAttribute('aria-pressed', favs.has(d.fav));
  } else if (d.step) {
    setQty(d.id, (cart.get(d.id) || 0) + Number(d.step));
    // El carrito se redibuja: se devuelve el foco al mismo botón.
    const again = document.querySelector(`[data-id="${d.id}"][data-step="${d.step}"]`);
    (again && !again.disabled ? again : $('#cart .x')).focus();
  } else if (d.remove) { setQty(d.remove, 0); $('#cart .x').focus(); }
  else if ('animal' in d) { filter.animal = d.animal; drawGrid(); }
  else if (b.id === 'only-favs') { filter.favs = !filter.favs; drawGrid(); }
  else if (b.id === 'reset') {
    Object.assign(filter, { animal: '', type: '', q: '', favs: false });
    $('#q').value = $('#type').value = '';
    drawGrid();
  } else if (b.id === 'open-cart') $('#cart').showModal();
  else if (b.id === 'go-checkout') {
    $('#cart').close();
    $('#checkout-title').textContent = 'Finalizar pedido';
    form.hidden = false;
    $('#done').hidden = true;
    drawOrder();
    $('#checkout').showModal();
  }
});
$('#q').addEventListener('input', e => { filter.q = e.target.value; drawGrid(); });
$('#type').addEventListener('change', e => { filter.type = e.target.value; drawGrid(); });
$('#sort').addEventListener('change', e => { filter.sort = e.target.value; drawGrid(); });

// --- Inicio ---
$('#animals').innerHTML = Object.entries({ '': 'Todas', ...ANIMALS }).map(([k, v]) => `<button type="button" data-animal="${k}">${v}</button>`).join('');
$('#type').innerHTML = Object.entries({ '': 'Todos', ...TYPES }).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
$('[data-ship]').textContent = money(STORE.shipping);
$('[data-free]').textContent = money(STORE.freeFrom);
$('#q').value = $('#sort').value = '';
renderPets();
setPet(pet);
drawGrid();
drawCart();
}
