/* ═══════════════════════════════════════════════════════════
   Internet Baby Club — main.js
   Shared data, state, cart, wishlist, drawers, navbar, ticker
════════════════════════════════════════════════════════════ */

/* ─── Store Data ─────────────────────────────────────────── */
const CATEGORIES = [
  { id:"posters",       name:"Pôsteres",        image:"placeholder.svg" },
  { id:"papelaria",     name:"Papelaria",       image:"placeholder.svg" },
  { id:"moda",          name:"Moda",            image:"placeholder.svg" },
  { id:"acessorios",    name:"Acessórios",      image:"placeholder.svg" },
  { id:"colecionaveis", name:"Colecionáveis",   image:"placeholder.svg" },
  { id:"canecas",       name:"Canecas",         image:"placeholder.svg" },
  { id:"fanzines",      name:"Fanzines",        image:"placeholder.svg" },
  { id:"bones",         name:"Bonés",           image:"placeholder.svg" },
  { id:"ecobags",       name:"Ecobags",         image:"placeholder.svg" },
  { id:"chaveiros",     name:"Chaveiros",       image:"placeholder.svg" },
  { id:"camisetas",     name:"Camisetas",       image:"placeholder.svg" },
];

const COLOR_MAP = {
  "bg-ibc-blue":   "var(--ibc-blue)",
  "bg-ibc-green":  "var(--ibc-green)",
  "bg-ibc-purple": "var(--ibc-purple)",
  "bg-ibc-cream":  "var(--ibc-cream)",
};

const BADGE_COLOR = {
  "Limitado":  "var(--ibc-purple)",
  "Pré-venda": "var(--ibc-blue)",
  "Novo Drop": "var(--ibc-green)",
  "Destaque":  "var(--ibc-green)",
};

const PRODUCTS = [
  { id:1,  name:"Poster Internet Baby — Edição Especial", price:45,  category:"posters",       artist:"studio-pixel", color:"bg-ibc-blue",   badge:"Novo Drop", isNew:true,  image:"placeholder.svg" },
  { id:2,  name:"Fanzine Vol. 2 — Internet Era",          price:35,  category:"fanzines",       artist:"baby-zines", color:"bg-ibc-green",  badge:"Pré-venda", isNew:true,  image:"placeholder.svg" },
  { id:3,  name:"Boné Baby Club — Collab",                price:135, category:"bones",          artist:"butterfly-stitch", color:"bg-ibc-purple", badge:"Limitado",  isNew:true,  image:"placeholder.svg" },
  { id:4,  name:"Kit Pulseiras Y2K",                      price:48,  category:"acessorios",     artist:"digital-gem", color:"bg-ibc-blue",   badge:null,        isNew:false, image:"placeholder.svg" },
  { id:5,  name:"Camiseta Digital Baby",                  price:89,  category:"camisetas",      artist:"butterfly-stitch", color:"bg-ibc-green",  badge:"Novo Drop", isNew:true,  image:"placeholder.svg" },
  { id:6,  name:"Caneca Baby Club",                       price:55,  category:"canecas",        artist:"studio-pixel", color:"bg-ibc-cream",  badge:null,        isNew:false, image:"placeholder.svg" },
  { id:7,  name:"Digital Baby Tee",                       price:149, category:"camisetas",      artist:"butterfly-stitch", color:"bg-ibc-green",  badge:"Destaque",  isNew:true,  image:"placeholder.svg" },
  { id:8,  name:"Club Tote Bag",                          price:89,  category:"ecobags",        artist:"butterfly-stitch", color:"bg-ibc-blue",   badge:null,        isNew:false, image:"placeholder.svg" },
  { id:9,  name:"Offline Cap",                            price:120, category:"bones",          artist:"butterfly-stitch", color:"bg-ibc-purple", badge:null,        isNew:false, image:"placeholder.svg" },
  { id:10, name:"Binary Dreams A3",                       price:75,  category:"posters",        artist:"studio-pixel", color:"bg-ibc-blue",   badge:null,        isNew:false, image:"placeholder.svg" },
  { id:11, name:"Essential Logo Tee",                     price:130, category:"camisetas",      artist:"butterfly-stitch", color:"bg-ibc-green",  badge:"Destaque",  isNew:false, image:"placeholder.svg" },
  { id:12, name:"Analog Hat",                             price:110, category:"bones",          artist:"butterfly-stitch", color:"bg-ibc-blue",   badge:null,        isNew:false, image:"placeholder.svg" },
  { id:13, name:"Fanzine Vol. 1",                         price:28,  category:"fanzines",       artist:"baby-zines", color:"bg-ibc-green",  badge:null,        isNew:false, image:"placeholder.svg" },
  { id:14, name:"Pulseira IBC",                           price:18,  category:"acessorios",     artist:"digital-gem", color:"bg-ibc-purple", badge:null,        isNew:false, image:"placeholder.svg" },
  { id:15, name:"Chaveiro IBC",                           price:22,  category:"chaveiros",      artist:"retro-figures", color:"bg-ibc-blue",   badge:null,        isNew:false, image:"placeholder.svg" },
  { id:16, name:"Caderno Baby",                           price:42,  category:"papelaria",      artist:"baby-zines", color:"bg-ibc-green",  badge:null,        isNew:false, image:"placeholder.svg" },
  { id:17, name:"Mini Figura IBC",                        price:65,  category:"colecionaveis",  artist:"retro-figures", color:"bg-ibc-purple", badge:"Limitado",  isNew:true,  image:"placeholder.svg" },
  { id:18, name:"Poster Neon Dreams",                     price:40,  category:"posters",        artist:"studio-pixel", color:"bg-ibc-green",  badge:null,        isNew:true,  image:"placeholder.svg" },
  { id:19, name:"Ecobag Internet Era",                    price:65,  category:"ecobags",        artist:"butterfly-stitch", color:"bg-ibc-purple", badge:null,        isNew:false, image:"placeholder.svg" },
  { id:20, name:"Caneta IBC Collection",                  price:15,  category:"papelaria",      artist:"baby-zines", color:"bg-ibc-blue",   badge:null,        isNew:false, image:"placeholder.svg" },
];

const ARTISTS = [
  { id:"studio-pixel",     name:"Studio Pixel",     tag:"Design & Ilustração", color:"bg-ibc-blue",   desc:"Criadores de pôsteres e prints com estética Y2K nostálgica e colorida.", image:"placeholder.svg" },
  { id:"baby-zines",       name:"Baby Zines",        tag:"Papelaria & Fanzines", color:"bg-ibc-green",  desc:"Fanzines artesanais e cadernos com arte exclusiva feita à mão.", image:"placeholder.svg" },
  { id:"butterfly-stitch", name:"Butterfly Stitch",  tag:"Moda & Acessórios", color:"bg-ibc-purple", desc:"Camisetas, bonés e ecobags com bordados e estampas únicas.", image:"placeholder.svg" },
  { id:"retro-figures",    name:"Retro Figures",     tag:"Colecionáveis", color:"bg-ibc-blue",   desc:"Mini figuras de resina inspiradas na cultura pop e na internet dos anos 2000.", image:"placeholder.svg" },
  { id:"digital-gem",      name:"Digital Gem",       tag:"Joias & Pulseiras", color:"bg-ibc-green",  desc:"Pulseiras e acessórios handmade com miçangas e elementos digitais.", image:"placeholder.svg" },
];

/* ─── Path helper ────────────────────────────────────────── */
// Detect if we're inside /pages/ subfolder
const isSubPage = window.location.pathname.includes('/pages/');
const ROOT = isSubPage ? '../' : './';
const PAGES = isSubPage ? './' : './pages/';

function productUrl(id) { return `${PAGES}produto-detalhe.html?id=${id}`; }
function imageUrl(file) { return `${ROOT}assets/images/${file || 'placeholder.svg'}`; }

/* ─── State ──────────────────────────────────────────────── */
let cart     = JSON.parse(localStorage.getItem('ibc-cart')     || '[]');
let wishlist = JSON.parse(localStorage.getItem('ibc-wishlist') || '[]');

function saveCart()     { localStorage.setItem('ibc-cart',     JSON.stringify(cart)); }
function saveWishlist() { localStorage.setItem('ibc-wishlist', JSON.stringify(wishlist)); }

function isInCart(id)     { return cart.some(i => i.id === id); }
function isInWishlist(id) { return wishlist.some(i => i.id === id); }
function cartCount()      { return cart.reduce((s, i) => s + i.qty, 0); }
function cartTotal()      { return cart.reduce((s, i) => s + i.price * i.qty, 0); }

function addToCart(product) {
  const ex = cart.find(i => i.id === product.id);
  if (ex) ex.qty++;
  else cart.push({ ...product, qty: 1 });
  saveCart();
  updateCartBadge();
  renderCartDrawer();
  showToast('Adicionado à sacola');
  refreshAddButtons();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartBadge();
  renderCartDrawer();
  refreshAddButtons();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart();
  updateCartBadge();
  renderCartDrawer();
}

function toggleWishlist(product) {
  if (isInWishlist(product.id)) {
    wishlist = wishlist.filter(i => i.id !== product.id);
  } else {
    wishlist.push(product);
    showToast('Adicionado aos desejos');
  }
  saveWishlist();
  renderWishlistDrawer();
  document.querySelectorAll(`.wish-btn[data-id="${product.id}"]`).forEach(btn => {
    btn.classList.toggle('wishlisted', isInWishlist(product.id));
  });
  // Also update wishlist page if open
  if (typeof window.renderWishlistPage === 'function') window.renderWishlistPage();
}

/* ─── Cart Badge ─────────────────────────────────────────── */
function updateCartBadge() {
  const c = cartCount();
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = c;
    b.style.display = c > 0 ? 'flex' : 'none';
  });
  const dc = document.getElementById('cart-drawer-count');
  if (dc) dc.textContent = c;
}

function refreshAddButtons() {
  document.querySelectorAll('.btn-add[data-id]').forEach(btn => {
    const id = Number(btn.dataset.id);
    if (isInCart(id)) {
      btn.classList.add('in-cart');
      btn.innerHTML = 'Adicionado';
    } else {
      btn.classList.remove('in-cart');
      btn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><span class="btn-add-plus">+</span>`;
    }
  });
}

/* ─── Drawers ────────────────────────────────────────────── */
function openDrawer(id) {
  document.getElementById('overlay').classList.add('open');
  document.getElementById(id).classList.add('open');
  if (id === 'cart-drawer')     renderCartDrawer();
  if (id === 'wishlist-drawer') renderWishlistDrawer();
  if (id === 'search-drawer')   setTimeout(() => document.getElementById('search-input').focus(), 300);
}
function closeDrawer(id) {
  document.getElementById(id).classList.remove('open');
  if (!document.querySelector('.drawer.open')) {
    document.getElementById('overlay').classList.remove('open');
  }
}
function closeAllDrawers() {
  document.querySelectorAll('.drawer').forEach(d => d.classList.remove('open'));
  document.getElementById('overlay').classList.remove('open');
}

function renderCartDrawer() {
  const body   = document.getElementById('cart-drawer-items');
  const footer = document.getElementById('cart-drawer-footer');
  if (!body) return;
  document.getElementById('cart-drawer-count').textContent = cartCount();

  if (cart.length === 0) {
    body.innerHTML = `<div class="cart-empty"><div class="empty-icon"><img src="${imageUrl()}" alt="Sacola vazia" /></div><p>Sua sacola está vazia</p></div>`;
    footer.innerHTML = '';
    return;
  }
  body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji"><img src="${imageUrl(item.image)}" alt="${item.name}" /></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">R$ ${(item.price * item.qty).toFixed(2).replace('.',',')}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id},1)">+</button>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Remover</button>
        </div>
      </div>
    </div>`).join('');
  footer.innerHTML = `
    <div class="cart-total"><span>Total</span><span>R$ ${cartTotal().toFixed(2).replace('.',',')}</span></div>
    <a class="btn-primary ibc-shadow" href="${PAGES}sacola.html" onclick="closeAllDrawers()">Ver sacola</a>
    <a class="btn-secondary" href="${PAGES}pagamento.html" onclick="closeAllDrawers()">Finalizar compra</a>`;
}

function renderWishlistDrawer() {
  const body = document.getElementById('wishlist-drawer-items');
  if (!body) return;
  document.getElementById('wish-drawer-count').textContent = wishlist.length;
  if (wishlist.length === 0) {
    body.innerHTML = `<div class="cart-empty"><div class="empty-icon"><img src="${imageUrl()}" alt="Nenhum item salvo" /></div><p>Nenhum item salvo</p></div>`;
    return;
  }
  body.innerHTML = wishlist.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji"><img src="${imageUrl(item.image)}" alt="${item.name}" /></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.',',')}</div>
        <div class="qty-controls">
          <button class="btn-add in-cart" style="font-size:10px;padding:6px 10px" onclick="addToCart(${JSON.stringify(item).replace(/"/g,'&quot;')})">+</button>
          <button class="remove-btn" onclick="toggleWishlist(${JSON.stringify(item).replace(/"/g,'&quot;')})">Remover</button>
        </div>
      </div>
    </div>`).join('');
}

/* ─── Search ─────────────────────────────────────────────── */
function handleSearch(q) {
  const res = document.getElementById('search-results');
  if (!res) return;
  if (q.length < 2) { res.innerHTML = ''; return; }
  const found = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.category.toLowerCase().includes(q.toLowerCase())
  );
  if (!found.length) {
    res.innerHTML = `<p style="font-size:12px;opacity:.5;font-weight:700;margin-top:16px">Nenhum resultado para "${q}"</p>`;
    return;
  }
  res.innerHTML = found.slice(0, 6).map(p => `
    <a class="search-result" href="${productUrl(p.id)}">
      <div class="search-result-img" style="background:${COLOR_MAP[p.color]||'var(--ibc-cream)'}"><img src="${imageUrl(p.image)}" alt="${p.name}" /></div>
      <div>
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-price">R$ ${p.price.toFixed(2).replace('.',',')}</div>
      </div>
    </a>`).join('');
}

/* ─── Newsletter ─────────────────────────────────────────── */
function handleNewsletter(e) {
  e.preventDefault();
  const wrap = document.getElementById('nl-form-wrap');
  if (wrap) wrap.innerHTML = `<div class="nl-success">Você entrou no clube!</div>`;
}

/* ─── Toast ──────────────────────────────────────────────── */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

/* ─── Mobile Menu ────────────────────────────────────────── */
let mobileOpen = false;
function toggleMobile() {
  mobileOpen = !mobileOpen;
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('hamburger-icon');
  if (!menu) return;
  menu.style.display = mobileOpen ? 'block' : 'none';
  if (icon) icon.innerHTML = mobileOpen
    ? '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'
    : '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>';
}

/* ─── Ticker ─────────────────────────────────────────────── */
function initTicker() {
  const phrases = ["Bem-vindos ao clube","Internet Baby Club","Feito de fãs para fãs","Bem-vindos ao clube","Internet Baby Club","Feito de fãs para fãs", "Bem-vindos ao clube", "Internet Baby Club", "Feito de fãs para fãs"];
  const repeated = [...phrases,...phrases,...phrases,...phrases];
  const track = document.getElementById('ticker-track');
  if (!track) return;
  track.innerHTML = repeated.map(p => `<span>${p}</span>`).join('');

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const cur = window.pageYOffset;
    // Comportamento compacto no scroll
    const navTop = document.querySelector('.nav-top');
    if (navTop) {
      if (cur > 60) {
        navTop.classList.add('nav-compact');
      } else {
        navTop.classList.remove('nav-compact');
      }
    }
    const ticker = document.getElementById('ticker');
    if (!ticker) return;
    if (cur <= 0 || cur < lastScroll) {
      ticker.style.height = '32px'; ticker.style.opacity = '1';
    } else {
      ticker.style.height = '0'; ticker.style.opacity = '0';
    }
    lastScroll = cur;
  }, { passive: true });
}

/* ─── Product Card Builder ───────────────────────────────── */
function buildProductCard(p, compact = false) {
  const bg = COLOR_MAP[p.color] || 'var(--ibc-cream)';
  const badgeHtml = p.badge
    ? `<span class="product-badge" style="background:${BADGE_COLOR[p.badge]||'var(--ibc-green)'}">${p.badge}</span>`
    : '';
  const wishlisted = isInWishlist(p.id) ? 'wishlisted' : '';
  const inCart     = isInCart(p.id);
  const imgH = compact ? 'product-img product-img-compact' : 'product-img';
  const pd = JSON.stringify(p).replace(/"/g,'&quot;');
  return `
    <a class="product-card" href="${productUrl(p.id)}">
      <div class="${imgH}" style="background:${bg}">
        <img class="product-card-img" src="${imageUrl(p.image)}" alt="${p.name}" />
        ${badgeHtml}
        <button class="product-wish wish-btn ${wishlisted}" data-id="${p.id}"
          onclick="event.preventDefault();event.stopPropagation();toggleWishlist(${pd})"
          aria-label="Favoritar">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-footer">
          <span class="product-price">R$ ${p.price.toFixed(2).replace('.',',')}</span>
          <button class="btn-add ${inCart?'in-cart':''}" data-id="${p.id}"
            onclick="event.preventDefault();event.stopPropagation();addToCart(${pd})">
            ${inCart ? 'Adicionado' :
              `<svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> +`
            }
          </button>
        </div>
      </div>
    </a>`;
}

/* ─── Shared Navbar HTML ─────────────────────────────────── */
function injectNavbar(activePage) {
  const navLinks = [
    { href: `${ROOT}index.html`,            label: "Início",          page: "home" },
    { href: `${PAGES}lancamentos.html`,      label: "Lançamentos",     page: "lancamentos" },
    { href: `${PAGES}produtos.html`,         label: "Produtos",        page: "produtos" },
    { href: `${PAGES}artistas.html`,         label: "Artistas",        page: "artistas" },
    { href: `${PAGES}lista-de-desejos.html`, label: "Lista de Desejos",page: "lista-de-desejos" },
    { href: `${PAGES}sobre.html`,            label: "Sobre",           page: "sobre" },
    { href: `${PAGES}contato.html`,          label: "Contato",         page: "contato" },
  ];

  const desktopLinks = navLinks.map(l =>
    `<a href="${l.href}" class="nav-link${activePage===l.page?' active':''}">${l.label}</a>`
  ).join('');

  const mobileLinks = navLinks.map(l =>
    `<a href="${l.href}" class="${activePage===l.page?'active':''}">${l.label}</a>`
  ).join('');

  const html = `
  <div id="ticker" style="position:sticky;top:0;z-index:51;"><div class="ticker-track" id="ticker-track"></div></div>
  <nav id="main-nav" role="navigation" aria-label="Menu principal">
    <div class="nav-top">
      <div class="nav-top-inner">

        <!-- ESQUERDA: hamburger + redes sociais -->
        <div class="nav-left-group">
          <button class="hamburger" id="hamburger-btn" aria-label="Abrir menu" onclick="toggleMobile()">
            <svg id="hamburger-icon" viewBox="0 0 24 24">
              <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <div class="nav-socials">
            <a href="https://instagram.com/internetbabyclub" target="_blank" aria-label="Instagram" class="nav-social-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="https://twitter.com/internetbabyinc" target="_blank" aria-label="Twitter/X" class="nav-social-btn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.735-8.835L1.254 2.25H8.08l4.258 5.63 5.906-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117Z"/></svg>
            </a>
            <a href="https://pinterest.com/internetbabyclub" target="_blank" aria-label="Pinterest" class="nav-social-btn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
            </a>
            <a href="https://wa.me/5511999999999" target="_blank" aria-label="WhatsApp" class="nav-social-btn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
            </a>
            <a href="https://tiktok.com/@internetbabyclub_ibc" target="_blank" aria-label="TikTok" class="nav-social-btn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg>
            </a>
          </div>
        </div>

        <!-- CENTRO: Logo -->
        <a href="${ROOT}index.html" class="nav-logo">
          <img src="${ROOT}assets/img/logo.png" alt="Internet Baby Club" class="nav-logo-img"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
          <span style="display:none;">Internet Baby Club</span>
        </a>

        <!-- DIREITA: ações -->
        <div class="nav-actions">
          <button class="nav-icon-btn" onclick="openDrawer('search-drawer')" aria-label="Buscar">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
          <button class="nav-icon-btn desktop-only" id="openAuth" aria-label="Cadastro e Login">
            <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </button>
          <button class="nav-icon-btn desktop-only" onclick="openDrawer('wishlist-drawer')" aria-label="Lista de desejos">
            <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button class="nav-icon-btn" onclick="openDrawer('cart-drawer')" aria-label="Carrinho">
            <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span class="cart-badge" id="cart-badge">0</span>
          </button>
        </div>
      </div>
    </div>
    <div class="nav-links-bar">
      <div class="nav-links-inner">${desktopLinks}</div>
    </div>
    <div id="mobile-menu">${mobileLinks}
      <a href="${PAGES}perfil.html">Meu Perfil</a>
    </div>
  </nav>`;

  document.getElementById('navbar-placeholder').innerHTML = html;
}

/* ─── Shared Footer HTML ─────────────────────────────────── */
function injectFooter() {
  const html = `
  <footer>
    <div class="footer-grid">
      <div class="footer-brand">
        <h3>Internet Baby Club</h3>
        <p>Feito de fãs para fãs, com muito amor e carinho. Nascido da internet, criado pela comunidade.</p>
      </div>
      <div class="footer-col">
        <h4>Loja</h4>
        <ul>
          <li><a href="${PAGES}produtos.html">Todos os produtos</a></li>
          <li><a href="${PAGES}lancamentos.html">Lançamentos</a></li>
          <li><a href="${PAGES}artistas.html">Artistas</a></li>
          <li><a href="${PAGES}lista-de-desejos.html">Lista de Desejos</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Informações</h4>
        <ul>
          <li><a href="${PAGES}sobre.html">Sobre nós</a></li>
          <li><a href="${PAGES}contato.html">Contato</a></li>
          <li><a href="mailto:oi@internetbabyclub.com">oi@internetbabyclub.com</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">© 2025 Internet Baby Club — feito de fãs para fãs</div>
  </footer>`;
  document.getElementById('footer-placeholder').innerHTML = html;
}

/* ─── Shared Drawers HTML ────────────────────────────────── */
function injectDrawers() {
  const html = `
  <div class="overlay" id="overlay" onclick="closeAllDrawers()"></div>
  <div class="drawer" id="cart-drawer">
    <div class="drawer-header">
      <h2>Sacola (<span id="cart-drawer-count">0</span>)</h2>
      <button class="drawer-close" onclick="closeDrawer('cart-drawer')">
        <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="drawer-body" id="cart-drawer-items"></div>
    <div class="drawer-footer" id="cart-drawer-footer"></div>
  </div>
  <div class="drawer" id="search-drawer">
    <div class="drawer-header">
      <h2>Buscar</h2>
      <button class="drawer-close" onclick="closeDrawer('search-drawer')">
        <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="drawer-body">
      <input class="search-input" id="search-input" type="text" placeholder="Buscar produtos..." oninput="handleSearch(this.value)" autocomplete="off" />
      <div id="search-results"></div>
    </div>
  </div>
  <div class="drawer" id="wishlist-drawer">
    <div class="drawer-header">
      <h2>Lista de Desejos (<span id="wish-drawer-count">0</span>)</h2>
      <button class="drawer-close" onclick="closeDrawer('wishlist-drawer')">
        <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="drawer-body" id="wishlist-drawer-items"></div>
  </div>
  <div id="toast"></div>

  <div class="auth-overlay" id="authOverlay" aria-hidden="true">
    <div class="auth-modal" role="dialog" aria-modal="true" aria-label="Login e Cadastro">
      <button class="auth-close" id="authClose" aria-label="Fechar">
        <svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <div class="auth-tabs">
        <button class="auth-tab active" data-tab="cadastro">Cadastro</button>
        <button class="auth-tab" data-tab="login">Login</button>
        <div class="auth-tab-indicator"></div>
      </div>
      <div class="auth-panel active" id="panel-cadastro">
        <h2>Bem-vindo ao clube!</h2>
        <p class="auth-subtitle">Crie sua conta do IBC</p>
        <div class="auth-field"><label for="cad-nome">Nome</label><input type="text" id="cad-nome" placeholder="Seu nome" /></div>
        <div class="auth-field"><label for="cad-email">E-mail</label><input type="email" id="cad-email" placeholder="seuemail@exemplo.com" /></div>
        <div class="auth-field"><label for="cad-senha">Senha</label><input type="password" id="cad-senha" placeholder="Sua senha" /></div>
        <button class="auth-submit">Criar conta</button>
        <div style="text-align:center;margin:12px 0;font-size:11px;opacity:0.5;letter-spacing:0.1em;">ou</div>
        <button id="btn-google-cadastro" class="auth-submit" style="background:var(--card);color:var(--fg);display:flex;align-items:center;justify-content:center;gap:8px;">
          <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.77c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Cadastrar com Google
        </button>
        <p class="auth-switch">Já tem conta? <button class="auth-switch-btn" data-goto="login">Fazer login</button></p>
      </div>
      <div class="auth-panel" id="panel-login">
        <h2>Bem-vindo de volta!</h2>
        <p class="auth-subtitle">Entre na sua conta do IBC</p>
        <div class="auth-field"><label for="login-email">E-mail</label><input type="email" id="login-email" placeholder="seuemail@exemplo.com" /></div>
        <div class="auth-field"><label for="login-senha">Senha</label><input type="password" id="login-senha" placeholder="Sua senha" /></div>
        <a href="#" class="auth-forgot">Esqueci minha senha</a>
        <button class="auth-submit">Entrar</button>
        <div style="text-align:center;margin:12px 0;font-size:11px;opacity:0.5;letter-spacing:0.1em;">ou</div>
        <button id="btn-google" class="auth-submit" style="background:var(--card);color:var(--fg);display:flex;align-items:center;justify-content:center;gap:8px;">
          <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Entrar com Google
        </button>
        <p class="auth-switch">Não tem conta? <button class="auth-switch-btn" data-goto="cadastro">Criar conta</button></p>
      </div>
    </div>
  </div>`;

  document.getElementById('drawers-placeholder').innerHTML = html;
}

/* ─── Init (called by every page) ────────────────────────── */
function initPage(activePage) {
  injectDrawers();
  injectNavbar(activePage);
  injectFooter();
  initTicker();
  updateCartBadge();
}

// ─── Modal Auth ───────────────────────────────────────────
document.addEventListener('click', function(e) {
  if (e.target.closest('#openAuth')) {
    document.getElementById('authOverlay').style.display = 'flex';
    document.getElementById('authOverlay').setAttribute('aria-hidden', 'false');
  }
  if (e.target.closest('#authClose') || e.target.id === 'authOverlay') {
    document.getElementById('authOverlay').style.display = 'none';
    document.getElementById('authOverlay').setAttribute('aria-hidden', 'true');
  }
});

// Abas do modal
document.addEventListener('click', function(e) {
  const tab = e.target.closest('.auth-tab');
  if (!tab) return;
  const target = tab.dataset.tab;
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
  tab.classList.add('active');
  document.getElementById('panel-' + target).classList.add('active');
  // Move o indicador
  const idx = [...document.querySelectorAll('.auth-tab')].indexOf(tab);
  const indicator = document.querySelector('.auth-tab-indicator');
  if (indicator) indicator.style.transform = `translateX(${idx * 100}%)`;
});

// Botões "já tem conta?" / "não tem conta?"
document.addEventListener('click', function(e) {
  const btn = e.target.closest('.auth-switch-btn');
  if (!btn) return;
  const target = btn.dataset.goto;
  document.querySelectorAll('.auth-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === target);
  });
  document.querySelectorAll('.auth-panel').forEach(p => {
    p.classList.toggle('active', p.id === 'panel-' + target);
  });
  const idx = target === 'login' ? 1 : 0;
  const indicator = document.querySelector('.auth-tab-indicator');
  if (indicator) indicator.style.transform = `translateX(${idx * 100}%)`;
});
/* Nota: login com Google via Firebase deve ser implementado
   em um script separado com type="module". Ver firebase-config.js */
