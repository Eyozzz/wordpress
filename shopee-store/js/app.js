(function () {
  "use strict";

  const cfg = window.STORE_CONFIG || {};
  const products = window.PRODUCTS || [];
  const CART_KEY = "store_cart_v1";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rupiah = (n) => "Rp" + Number(n || 0).toLocaleString("id-ID");
  const soldLabel = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(".0", "").replace(".", ",") + "RB" : n) + " terjual";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const discount = (p) => (p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);

  // Gambar placeholder (SVG) bila produk belum punya foto
  const palette = ["#ee4d2d", "#ff7337", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6"];
  function placeholder(p, i) {
    const c = palette[i % palette.length];
    const initials = p.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".18"/><stop offset="1" stop-color="${c}" stop-opacity=".42"/></linearGradient></defs>
      <rect width="400" height="400" fill="#fafafa"/><rect width="400" height="400" fill="url(#g)"/>
      <circle cx="200" cy="185" r="78" fill="#fff" opacity=".85"/>
      <text x="200" y="210" text-anchor="middle" font-family="Arial,sans-serif" font-size="68" font-weight="700" fill="${c}">${initials}</text>
      <text x="200" y="320" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" fill="${c}" opacity=".8">Foto produk</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  const imgOf = (p) => p.image || placeholder(p, products.indexOf(p));

  /* ---------- Info toko ---------- */
  function applyConfig() {
    const name = cfg.name || "Toko";
    document.title = name + " — Belanja Online";
    $$("[data-store-name]").forEach((el) => (el.textContent = name));
    $$("[data-store-initial]").forEach((el) => (el.textContent = name.trim()[0]?.toUpperCase() || "T"));
    $$("[data-store-tagline]").forEach((el) => (el.textContent = cfg.tagline || ""));
    $$("[data-store-badge]").forEach((el) => (el.textContent = cfg.badge ? "⭐ " + cfg.badge : ""));
    $$("[data-shopee-link]").forEach((el) => (el.href = cfg.shopeeUrl || "#"));
    Object.entries(cfg.stats || {}).forEach(([k, v]) => {
      const el = $(`[data-stat="${k}"]`);
      if (el) el.textContent = v;
    });
    const wa = $("#footerWa");
    if (cfg.whatsapp) wa.href = "https://wa.me/" + cfg.whatsapp;
    else wa.remove();
    const em = $("#footerEmail");
    if (cfg.email) { em.href = "mailto:" + cfg.email; em.textContent = cfg.email; } else em.remove();
    $("#footerLocation").textContent = cfg.location ? "📍 " + cfg.location : "";
    $("#year").textContent = new Date().getFullYear();
    if (!cfg.whatsapp) $("#checkoutWa").remove();
  }

  /* ---------- Katalog ---------- */
  const state = { q: "", category: "Semua", sort: "popular" };

  function renderChips() {
    const cats = ["Semua", ...new Set(products.map((p) => p.category).filter(Boolean))];
    $("#categoryChips").innerHTML = cats
      .map((c) => `<button class="chip${c === state.category ? " is-active" : ""}" data-cat="${esc(c)}" role="tab">${esc(c)}</button>`)
      .join("");
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (state.category === "Semua" || p.category === state.category) &&
        (!q || (p.name + " " + p.category + " " + (p.description || "")).toLowerCase().includes(q))
    );
    const by = {
      popular: (a, b) => b.sold - a.sold,
      newest: (a, b) => products.indexOf(b) - products.indexOf(a),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.sold - a.sold
    };
    return list.sort(by[state.sort]);
  }

  function cardHTML(p) {
    const d = discount(p);
    return `
      <article class="card" data-id="${esc(p.id)}" tabindex="0">
        <div class="card__media">
          <img src="${esc(imgOf(p))}" alt="${esc(p.name)}" loading="lazy">
          ${p.sold >= 1000 ? `<span class="card__tag">Terlaris</span>` : ""}
          ${d ? `<span class="card__discount">-${d}%</span>` : ""}
        </div>
        <div class="card__body">
          <h3 class="card__name">${esc(p.name)}</h3>
          <div class="price">
            <span class="price__now">${rupiah(p.price)}</span>
            ${d ? `<span class="price__old">${rupiah(p.oldPrice)}</span>` : ""}
          </div>
          <div class="meta"><span class="stars">★ ${Number(p.rating).toFixed(1)}</span><span>${soldLabel(p.sold)}</span></div>
          <div class="card__actions">
            <a class="btn btn--primary btn--sm" href="${esc(p.shopeeUrl || cfg.shopeeUrl)}" target="_blank" rel="noopener" data-stop>Beli di Shopee</a>
            <button class="icon-btn" data-add="${esc(p.id)}" aria-label="Tambah ke keranjang" title="Tambah ke keranjang">+</button>
          </div>
        </div>
      </article>`;
  }

  function renderGrid() {
    const list = filtered();
    $("#productGrid").innerHTML = list.map(cardHTML).join("");
    $("#emptyState").hidden = list.length > 0;
    $("#resultCount").textContent = `Menampilkan ${list.length} dari ${products.length} produk`;
  }

  /* ---------- Modal produk ---------- */
  let current = null;
  function openProduct(id) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    current = { p, variant: p.variants?.[0] || "", qty: 1 };
    const d = discount(p);
    $("#modalBody").innerHTML = `
      <div class="modal__media"><img src="${esc(imgOf(p))}" alt="${esc(p.name)}"></div>
      <div class="modal__info">
        <h2 id="modalTitle">${esc(p.name)}</h2>
        <div class="meta" style="justify-content:flex-start;gap:16px"><span class="stars">★ ${Number(p.rating).toFixed(1)}</span><span>${soldLabel(p.sold)}</span><span>${esc(p.category)}</span></div>
        <div class="modal__price price">
          <span class="price__now">${rupiah(p.price)}</span>
          ${d ? `<span class="price__old">${rupiah(p.oldPrice)}</span><span class="card__discount" style="position:static">-${d}%</span>` : ""}
        </div>
        <p class="modal__desc">${esc(p.description)}</p>
        ${p.variants?.length ? `<div><span class="label">Varian</span><div class="variants">${p.variants
          .map((v, i) => `<button class="variant${i === 0 ? " is-active" : ""}" data-variant="${esc(v)}">${esc(v)}</button>`)
          .join("")}</div></div>` : ""}
        <div><span class="label">Jumlah</span>
          <div class="qty"><button data-qty="-1" aria-label="Kurangi">−</button><input id="modalQty" type="number" min="1" value="1" aria-label="Jumlah"><button data-qty="1" aria-label="Tambah">+</button></div>
        </div>
        <div class="modal__actions">
          <button class="btn btn--ghost" id="modalAdd">+ Keranjang</button>
          <a class="btn btn--primary" href="${esc(p.shopeeUrl || cfg.shopeeUrl)}" target="_blank" rel="noopener">Beli di Shopee</a>
        </div>
      </div>`;
    $("#productModal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    $("#productModal").hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- Keranjang ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter((it) => products.some((p) => p.id === it.id));
  const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };

  function addToCart(id, variant = "", qty = 1) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    if (!variant && p.variants?.length) variant = p.variants[0];
    const ex = cart.find((it) => it.id === id && it.variant === variant);
    if (ex) ex.qty += qty;
    else cart.push({ id, variant, qty });
    saveCart();
    renderCart();
    toast("Ditambahkan ke keranjang");
    const btn = $("#cartOpen");
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
  }

  function renderCart() {
    const count = cart.reduce((s, it) => s + it.qty, 0);
    $("#cartCount").textContent = count;
    const total = cart.reduce((s, it) => s + it.qty * (products.find((p) => p.id === it.id)?.price || 0), 0);
    $("#cartTotal").textContent = rupiah(total);
    if (!cart.length) {
      $("#cartItems").innerHTML = `<div class="drawer__empty"><p style="font-size:40px;margin:0">🛒</p><p>Keranjang masih kosong.</p></div>`;
      return;
    }
    $("#cartItems").innerHTML = cart
      .map((it, i) => {
        const p = products.find((x) => x.id === it.id);
        return `
        <div class="cart-item">
          <img src="${esc(imgOf(p))}" alt="">
          <div>
            <h5>${esc(p.name)}</h5>
            ${it.variant ? `<small>Varian: ${esc(it.variant)}</small>` : ""}
            <span class="price__now">${rupiah(p.price)}</span>
            <div><a class="link-btn" href="${esc(p.shopeeUrl || cfg.shopeeUrl)}" target="_blank" rel="noopener">Buka di Shopee ↗</a></div>
          </div>
          <div class="cart-item__side">
            <div class="qty"><button data-cart-qty="${i}" data-d="-1" aria-label="Kurangi">−</button><input value="${it.qty}" readonly aria-label="Jumlah"><button data-cart-qty="${i}" data-d="1" aria-label="Tambah">+</button></div>
            <button class="link-btn" data-cart-remove="${i}">Hapus</button>
          </div>
        </div>`;
      })
      .join("");
  }

  function openCart() { $("#cartDrawer").hidden = false; document.body.style.overflow = "hidden"; }
  function closeCart() { $("#cartDrawer").hidden = true; document.body.style.overflow = ""; }

  function checkoutWhatsApp() {
    if (!cart.length) return toast("Keranjang masih kosong");
    let total = 0;
    const lines = cart.map((it, i) => {
      const p = products.find((x) => x.id === it.id);
      total += p.price * it.qty;
      return `${i + 1}. ${p.name}${it.variant ? ` (${it.variant})` : ""} x${it.qty} = ${rupiah(p.price * it.qty)}\n   ${p.shopeeUrl || ""}`;
    });
    const msg = `Halo ${cfg.name}, saya ingin memesan:\n\n${lines.join("\n")}\n\nTotal: ${rupiah(total)}\n\nMohon info ketersediaan stok. Terima kasih!`;
    window.open("https://wa.me/" + cfg.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  /* ---------- Events ---------- */
  function bind() {
    let debounce;
    $("#searchInput").addEventListener("input", (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => { state.q = e.target.value; renderGrid(); }, 150);
    });
    $(".search").addEventListener("submit", () => $("#produk").scrollIntoView());
    $("#sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
    $("#categoryChips").addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      state.category = b.dataset.cat;
      renderChips();
      renderGrid();
    });

    $("#productGrid").addEventListener("click", (e) => {
      if (e.target.closest("[data-stop]")) return;
      const add = e.target.closest("[data-add]");
      if (add) return addToCart(add.dataset.add);
      const card = e.target.closest(".card");
      if (card) openProduct(card.dataset.id);
    });
    $("#productGrid").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.classList.contains("card")) openProduct(e.target.dataset.id);
    });

    $("#productModal").addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) return closeModal();
      const v = e.target.closest("[data-variant]");
      if (v) {
        $$(".variant", $("#productModal")).forEach((x) => x.classList.toggle("is-active", x === v));
        current.variant = v.dataset.variant;
      }
      const q = e.target.closest("[data-qty]");
      if (q) {
        const input = $("#modalQty");
        input.value = Math.max(1, (parseInt(input.value, 10) || 1) + Number(q.dataset.qty));
      }
      if (e.target.closest("#modalAdd")) {
        addToCart(current.p.id, current.variant, Math.max(1, parseInt($("#modalQty").value, 10) || 1));
        closeModal();
      }
    });

    $("#cartOpen").addEventListener("click", openCart);
    $("#cartDrawer").addEventListener("click", (e) => {
      if (e.target.closest("[data-close-cart]")) return closeCart();
      const q = e.target.closest("[data-cart-qty]");
      if (q) {
        const it = cart[q.dataset.cartQty];
        it.qty += Number(q.dataset.d);
        if (it.qty < 1) cart.splice(q.dataset.cartQty, 1);
        saveCart(); renderCart();
      }
      const r = e.target.closest("[data-cart-remove]");
      if (r) { cart.splice(r.dataset.cartRemove, 1); saveCart(); renderCart(); }
    });
    const wa = $("#checkoutWa");
    if (wa) wa.addEventListener("click", checkoutWhatsApp);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeModal(); closeCart(); }
    });
  }

  applyConfig();
  renderChips();
  renderGrid();
  renderCart();
  bind();
})();
