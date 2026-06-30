/* =========================================================
   N'CHARM STORE — script.js
   Data produk, keranjang (localStorage), filter & search,
   modal detail produk, dan dummy Google Analytics events.
   ========================================================= */

/* ---------- 1. DATA PRODUK ---------- */
const PRODUCTS = [
  { id: 1,  nama: "Keycharm Bloom 🌸",            kategori: "keycharm",        harga: 20000, hargaLama: null,  img: "images/poto1.jpeg",  rating: "4.9 (128)", badge: "Terlaris", deskripsi: "Gantungan kunci berbentuk bunga cantik dengan tambahan lonceng mini berwarna (biru, cokelat, hitam, putih). Minimalis namun tetap berkilau!" },
  { id: 2,  nama: "Keycharm Colorful 🌈",          kategori: "keycharm",        harga: 25000, hargaLama: null,  img: "images/poto2.jpeg",  rating: "4.8 (97)",  badge: "Baru",     deskripsi: "Gantungan kunci bentuk balon doggie yang lucu dalam warna pastel (biru, pink, kuning, hitam). Dilengkapi lonceng gemas dan rantai kristal bintang." },
  { id: 3,  nama: "Keycharm Dangle 🎀",            kategori: "keycharm",        harga: 18000, hargaLama: 20000, img: "images/poto3.jpeg",  rating: "4.7 (64)",  badge: "Diskon",   deskripsi: "Gantungan kunci dangle dengan ornamen pompom dan disertai lonceng yang berantai lucu. Setiap gerakan menghasilkan kilauan yang cantik." },
  { id: 4,  nama: "Keycharm Trinket 🔮",           kategori: "keycharm",        harga: 15000, hargaLama: null,  img: "images/poto4.jpeg",  rating: "4.9 (55)",  badge: "Baru",     deskripsi: "Gantungan kunci trinket mewah dengan sentuhan feminin yang anggun! Liontin hati bertuliskan 'Mezzo Piano', pita kristal berkilau, dan lonceng senada." },
  { id: 5,  nama: "Strap Dreamy Cloud ☁️",         kategori: "strap-handphone",  harga: 25000, hargaLama: 27000, img: "images/poto5.jpeg",  rating: "5.0 (210)", badge: "Terlaris", deskripsi: "Tali strap handphone super cute! Berbahan rajut lembut warna pastel, dilengkapi liontin awan dan bintang yang menggemaskan." },
  { id: 6,  nama: "Strap Honu Turtle 🐢",          kategori: "strap-handphone",  harga: 30000, hargaLama: null,  img: "images/poto6.jpeg",  rating: "4.8 (88)",  badge: "Baru",     deskripsi: "Tali Strap Handphone dengan bahan tali Giok premium yang kuat. Kombinasi mewah dari manik-manik mutiara, kristal bunga, dan pita satin pastel." },
  { id: 7,  nama: "Strap Teddy Bear 🐻",           kategori: "strap-handphone",  harga: 30000, hargaLama: 38000, img: "images/poto7.jpeg",  rating: "4.7 (73)",  badge: "Diskon",   deskripsi: "Tali strap denim biru dengan liontin beruang mini yang lucu. Gaya kasual yang cocok dipakai sehari-hari ke kampus maupun jalan-jalan." },
  { id: 8,  nama: "Resin Keycharm Ocean Wave 🌊",  kategori: "resin-keycharm",   harga: 45000, hargaLama: null,  img: "images/poto8.jpeg",  rating: "5.0 (312)", badge: "Terlaris", deskripsi: "Gantungan kunci resin handmade motif ombak laut biru transparan dengan serpihan emas dan kerang kecil. Setiap buah dibuat unik!" },
  { id: 9,  nama: "Resin Keycharm Dried Flower 🌷",kategori: "resin-keycharm",   harga: 42000, hargaLama: 55000, img: "images/poto9.jpeg",  rating: "4.9 (176)", badge: "Baru",     deskripsi: "Bunga asli yang dikeringkan lalu dipreservasi dalam resin bening berkualitas tinggi. Cantik abadi, setiap buah unik dan berbeda." },
  { id: 10, nama: "Resin Keycharm Strawberry 🍓",  kategori: "resin-keycharm",   harga: 38000, hargaLama: null,  img: "images/poto10.jpeg", rating: "4.8 (95)",  badge: "Favorit",  deskripsi: "Gantungan kunci resin berbentuk stroberi merah muda dengan glitter berkilau. Tampak manis, menggemaskan, dan tahan lama." }
];

const RUPIAH = (n) => "Rp " + n.toLocaleString("id-ID");

/* ---------- 2. CART (localStorage) ---------- */
const CART_KEY = "ncharm_cart";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartCount();
}

function addCart(id, qty = 1) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  saveCart(cart);
  showToast("✓ " + product.nama + " ditambahkan ke keranjang!");
  trackEvent("add_to_cart", { item_id: id, item_name: product.nama, value: product.harga });
}

function updateQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeCart(id, false);
    return;
  }
  saveCart(cart);
  renderCartDrawer();
}

function removeCart(id, rerender = true) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  if (rerender) renderCartDrawer();
  else renderCartDrawer();
}

function cartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return sum + (p ? p.harga * item.qty : 0);
  }, 0);
}

function cartCountTotal() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function renderCartCount() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = cartCountTotal();
}

function renderCartDrawer() {
  const list = document.getElementById("cart-items");
  if (!list) return; // not on this page
  const cart = getCart();

  if (cart.length === 0) {
    list.innerHTML = '<p class="cart-empty">Keranjangmu masih kosong 🥺<br>Yuk pilih aksesoris favoritmu!</p>';
  } else {
    list.innerHTML = cart.map(item => {
      const p = PRODUCTS.find(pr => pr.id === item.id);
      if (!p) return "";
      return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.nama}">
          <div class="cart-item-info">
            <div class="cart-item-nama">${p.nama}</div>
            <div class="cart-item-harga">${RUPIAH(p.harga)}</div>
            <div class="qty-control">
              <button onclick="updateQty(${p.id}, -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="updateQty(${p.id}, 1)">+</button>
            </div>
          </div>
          <button class="remove-btn" onclick="removeCart(${p.id})" aria-label="Hapus">✕</button>
        </div>`;
    }).join("");
  }

  const totalEl = document.getElementById("cart-total");
  if (totalEl) totalEl.textContent = RUPIAH(cartTotal());

  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
}

function toggleCart(forceOpen) {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");
  if (!drawer) return;
  const willOpen = forceOpen !== undefined ? forceOpen : !drawer.classList.contains("open");
  drawer.classList.toggle("open", willOpen);
  overlay.classList.toggle("show", willOpen);
  if (willOpen) renderCartDrawer();
}

/* ---------- 3. FILTER & SEARCH ---------- */
let currentCategory = "semua";
let currentSearch = "";

function filterProduct(cat, el) {
  currentCategory = cat;
  document.querySelectorAll(".filter-btn, .kat-card").forEach(b => b.classList.remove("active"));
  if (el) el.classList.add("active");
  applyFilters();
  trackEvent("filter_category", { category: cat });
}

function applyFilters() {
  const cards = document.querySelectorAll(".produk-card");
  let visibleCount = 0;
  cards.forEach(card => {
    const matchCat = currentCategory === "semua" || card.dataset.cat === currentCategory;
    const nameEl = card.querySelector(".nama");
    const matchSearch = !currentSearch || (nameEl && nameEl.textContent.toLowerCase().includes(currentSearch));
    const show = matchCat && matchSearch;
    card.style.display = show ? "flex" : "none";
    if (show) visibleCount++;
  });
  const emptyMsg = document.getElementById("empty-state");
  if (emptyMsg) emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
}

function initSearch() {
  const input = document.getElementById("searchInput");
  const btn = document.getElementById("searchBtn");
  if (!input) return;
  const doSearch = () => {
    currentSearch = input.value.trim().toLowerCase();
    applyFilters();
    if (currentSearch) trackEvent("search", { search_term: currentSearch });
  };
  input.addEventListener("input", doSearch);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); doSearch(); } });
  if (btn) btn.addEventListener("click", doSearch);
}

/* ---------- 4. MODAL DETAIL PRODUK ---------- */
function openDetail(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  const modal = document.getElementById("detail-modal");
  if (!modal) return;
  document.getElementById("detail-img").src = p.img;
  document.getElementById("detail-img").alt = p.nama;
  document.getElementById("detail-nama").textContent = p.nama;
  document.getElementById("detail-rating").textContent = "★ " + p.rating;
  document.getElementById("detail-deskripsi").textContent = p.deskripsi;
  document.getElementById("detail-harga").textContent = RUPIAH(p.harga);
  const oldEl = document.getElementById("detail-harga-lama");
  if (p.hargaLama) { oldEl.textContent = RUPIAH(p.hargaLama); oldEl.style.display = "inline"; }
  else { oldEl.style.display = "none"; }
  document.getElementById("detail-addcart").onclick = () => { addCart(p.id); toggleDetail(false); };
  toggleDetail(true);
  trackEvent("view_item", { item_id: p.id, item_name: p.nama });
}

function toggleDetail(open) {
  const modal = document.getElementById("detail-modal");
  if (!modal) return;
  modal.classList.toggle("show", open);
}

/* ---------- 5. TOAST ---------- */
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- 6. CHECKOUT ---------- */
function renderCheckoutSummary() {
  const wrap = document.getElementById("checkout-items");
  if (!wrap) return;
  const cart = getCart();
  if (cart.length === 0) {
    wrap.innerHTML = "<p>Keranjang kosong. Silakan kembali ke halaman produk.</p>";
    document.getElementById("checkout-form").style.display = "none";
    return;
  }
  wrap.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return `<div class="checkout-row">
      <span>${p.nama} × ${item.qty}</span>
      <span>${RUPIAH(p.harga * item.qty)}</span>
    </div>`;
  }).join("");
  document.getElementById("checkout-subtotal").textContent = RUPIAH(cartTotal());
  const ongkir = 10000;
  document.getElementById("checkout-ongkir").textContent = RUPIAH(ongkir);
  document.getElementById("checkout-grandtotal").textContent = RUPIAH(cartTotal() + ongkir);
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const nama = form.nama.value.trim();
  const email = form.email.value.trim();
  const telp = form.telp.value.trim();
  const alamat = form.alamat.value.trim();
  const metode = form.querySelector('input[name="payment"]:checked');

  let valid = true;
  let errorMsg = "";
  if (nama.length < 3) { valid = false; errorMsg = "Nama harus diisi minimal 3 karakter."; }
  else if (!/^\S+@\S+\.\S+$/.test(email)) { valid = false; errorMsg = "Format email tidak valid."; }
  else if (!/^[0-9+\s-]{9,15}$/.test(telp)) { valid = false; errorMsg = "Nomor telepon tidak valid."; }
  else if (alamat.length < 10) { valid = false; errorMsg = "Alamat lengkap minimal 10 karakter."; }
  else if (!metode) { valid = false; errorMsg = "Pilih metode pembayaran terlebih dahulu."; }

  const errEl = document.getElementById("checkout-error");
  if (!valid) {
    errEl.textContent = errorMsg;
    errEl.style.display = "block";
    return;
  }
  errEl.style.display = "none";

  // ---- SIMULASI PAYMENT GATEWAY (dummy Midtrans) ----
  const orderId = "NCHARM-" + Date.now();
  trackEvent("begin_checkout", { value: cartTotal(), payment_method: metode.value, order_id: orderId });

  document.getElementById("checkout-form-wrap").style.display = "none";
  document.getElementById("checkout-success").style.display = "block";
  document.getElementById("success-orderid").textContent = orderId;
  document.getElementById("success-total").textContent = document.getElementById("checkout-grandtotal").textContent;
  document.getElementById("success-method").textContent = metode.value;

  trackEvent("purchase", { transaction_id: orderId, value: cartTotal() });
  localStorage.removeItem(CART_KEY);
  renderCartCount();
}

/* ---------- 7. DUMMY GOOGLE ANALYTICS EVENT TRACKER ----------
   Catatan: ini adalah simulasi pemanggilan gtag() Google Analytics.
   Pada deployment production, ganti dengan GA4 Measurement ID asli
   dan script gtag.js resmi (lihat <head> index.html).
   Metrik yang dipantau: bounce rate, page views, add_to_cart,
   view_item, search, filter_category, begin_checkout, purchase
   (conversion rate), dan average order value.
------------------------------------------------------------- */
function trackEvent(eventName, params = {}) {
  if (typeof gtag === "function") {
    gtag("event", eventName, params);
  }
  console.log("[Analytics Event]", eventName, params);
}

/* ---------- 8. INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderCartCount();
  initSearch();
  renderCartDrawer();
  renderCheckoutSummary();

  const checkoutForm = document.getElementById("checkout-form");
  if (checkoutForm) checkoutForm.addEventListener("submit", handleCheckoutSubmit);

  trackEvent("page_view", { page_path: location.pathname });
});
