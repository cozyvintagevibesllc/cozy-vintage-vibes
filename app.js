// Cozy Vintage Vibes storefront. Prints go into the flower cart; checkout happens on Etsy.
const P = window.PRODUCTS, byId = new Map(P.map(p => [p.id, p]));
const SHOP = 'https://www.etsy.com/shop/COZYVINTAGEVIBES';
const CATS = ['All', 'Devotional', 'Home', 'Nursery', 'Faith', 'Gifts', 'Apparel', 'Digital'];
const PAGE = 24, FAN = 5;
const $ = s => document.querySelector(s);
const money = n => '$' + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const thumb = u => u.replace('il_fullxfull', 'il_570xN');
const etsy = p => SHOP + '?search_query=' + encodeURIComponent(p.title);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

let cart = [], tab = 'All', q = '', shown = PAGE;
try { cart = (JSON.parse(localStorage.getItem('cvv-cart')) || []).filter(id => byId.has(id)); } catch {}
const save = () => { try { localStorage.setItem('cvv-cart', JSON.stringify(cart)); } catch {} };

// Etsy sizes can be missing for some images: fall back to the full image once, then hide.
document.addEventListener('error', e => {
  const i = e.target; if (i.tagName !== 'IMG' || !i.src.includes('etsystatic')) return;
  if (i.src.includes('il_570xN')) i.src = i.src.replace('il_570xN', 'il_fullxfull'); else i.style.visibility = 'hidden';
}, true);

function filtered() {
  const t = q.trim().toLowerCase();
  return P.filter(p => (tab === 'All' || p.cat === tab) && (!t || p.title.toLowerCase().includes(t)));
}
function renderTabs() {
  $('#tabs').innerHTML = CATS.map(c => {
    const n = c === 'All' ? P.length : P.filter(p => p.cat === c).length;
    return n ? `<button data-c="${c}" aria-pressed="${c === tab}">${c}<small>${n}</small></button>` : '';
  }).join('');
}
function renderGrid() {
  const list = filtered();
  $('#count').textContent = `${list.length} ${list.length === 1 ? 'design' : 'designs'}`;
  $('#grid').innerHTML = list.slice(0, shown).map(p => {
    const inCart = cart.includes(p.id);
    return `<article class="card"><button class="pick" data-id="${p.id}" aria-pressed="${inCart}" aria-label="${inCart ? 'Remove' : 'Add'} ${esc(p.name)}, ${money(p.price)}" title="${esc(p.blurb)}">
      <span class="im"><img src="${thumb(p.img)}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="badge">In cart</span></span>
      <span class="nm">${esc(p.name)}</span></button>
      <div class="meta"><span class="pr">${money(p.price)}</span><a href="${etsy(p)}" target="_blank" rel="noopener">View on Etsy</a></div></article>`;
  }).join('') || '<p>No designs match that search.</p>';
  $('#more').hidden = list.length <= shown;
}
function renderFan() {
  const last = cart.slice(-FAN), m = last.length;
  $('#fan').innerHTML = last.map((id, k) => {
    const o = k - (m - 1) / 2;
    return `<div class="mini" data-id="${id}" style="--x:${(o * 5.5).toFixed(1)};--r:${(o * 8).toFixed(1)}"><img src="${thumb(byId.get(id).img)}" alt="" referrerpolicy="no-referrer"></div>`;
  }).join('');
  const extra = cart.length - m;
  $('#pile').hidden = extra <= 0; $('#pile').textContent = `+${extra}`;
}
function totals() { return cart.reduce((a, id) => a + byId.get(id).price, 0); }
function renderCart() {
  const n = cart.length;
  $('#chipCount').textContent = n;
  $('#sumText').textContent = n ? `${n} ${n === 1 ? 'print' : 'prints'} in the cart, ${money(totals())}` : 'Your cart is empty';
  $('#total').textContent = money(totals());
  $('#copy').disabled = !n;
  $('#lines').innerHTML = n ? cart.map(id => { const p = byId.get(id);
    return `<li><img src="${thumb(p.img)}" alt="" referrerpolicy="no-referrer"><div><b>${esc(p.name)}</b><small>${p.digital ? 'Digital download' : 'Ships from our shop'} · <a href="${etsy(p)}" target="_blank" rel="noopener">Buy on Etsy</a></small></div><div>${money(p.price)}<button class="rm" data-rm="${id}">Remove</button></div></li>`; }).join('')
    : '<li class="empty">Nothing here yet. Pick a print and it lands in the flower cart.</li>';
  $('#status').textContent = '';
  renderFan(); save();
}

function fly(fromImg, id) {
  const target = $('#fan').lastElementChild;
  if (reduce || !fromImg || !target || !target.animate) return;
  const a = fromImg.getBoundingClientRect(), b = target.getBoundingClientRect();
  const g = document.createElement('img'); g.className = 'ghostimg'; g.src = fromImg.src; g.alt = '';
  Object.assign(g.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  document.body.append(g); target.style.opacity = '0';
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2), s = b.width / a.width;
  const anim = g.animate([
    { transform: 'translate(0,0) scale(1) rotate(0)' },
    { transform: `translate(${dx * .55}px,${dy * .55 - 70}px) scale(${(1 + s) / 2}) rotate(-6deg)`, offset: .5 },
    { transform: `translate(${dx}px,${dy}px) scale(${s}) rotate(0)` }
  ], { duration: 650, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' });
  const done = () => { g.remove(); target.style.opacity = ''; };
  anim.onfinish = done; anim.oncancel = done;
}
function toggle(id, btn) {
  const i = cart.indexOf(id);
  if (i >= 0) { cart.splice(i, 1); renderCart(); }
  else { cart.push(id); renderCart(); fly(btn.querySelector('img'), id); }
  btn.setAttribute('aria-pressed', cart.includes(id));
  btn.setAttribute('aria-label', `${cart.includes(id) ? 'Remove' : 'Add'} ${byId.get(id).name}, ${money(byId.get(id).price)}`);
}

$('#grid').addEventListener('click', e => { const b = e.target.closest('.pick'); if (b) toggle(+b.dataset.id, b); });
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.c; shown = PAGE; renderTabs(); renderGrid(); } });
$('#q').addEventListener('input', e => { q = e.target.value; shown = PAGE; renderGrid(); });
$('#more').addEventListener('click', () => { shown += PAGE; renderGrid(); });

const drawer = $('#drawer');
const open = () => drawer.showModal ? drawer.showModal() : drawer.setAttribute('open', '');
['#openCart', '#summary', '#pile'].forEach(s => $(s).addEventListener('click', open));
$('#closeCart').addEventListener('click', () => drawer.close());
drawer.addEventListener('click', e => { if (e.target === drawer) drawer.close(); });
$('#lines').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { cart = cart.filter(x => x !== +b.dataset.rm); renderCart(); renderGrid(); } });
$('#clear').addEventListener('click', () => { cart = []; renderCart(); renderGrid(); });
$('#copy').addEventListener('click', async () => {
  const txt = 'My Cozy Vintage Vibes list\n\n' + cart.map(id => { const p = byId.get(id); return `${p.name} - ${money(p.price)}\n${etsy(p)}`; }).join('\n\n') + `\n\nTotal: ${money(totals())}`;
  try { await navigator.clipboard.writeText(txt); $('#status').textContent = 'Copied. Paste it anywhere.'; }
  catch { $('#status').textContent = 'Could not copy. Use the Etsy links in the list.'; }
});

renderTabs(); renderGrid(); renderCart();
