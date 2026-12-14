/* Vallzada — app.js
   Port vanilla JS dari desain React (App.tsx): satu state, satu fungsi render yang
   menghasilkan HTML, lalu DOM "di-morph" agar fokus input, scroll, dan animasi tetap terjaga. */
'use strict';

/* ================= Data ================= */
const SHOE_SIZES = ['36', '37', '38', '39', '40', '41', '42', '43', '44'];
const CLOTHING_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

const categories = [
  { label: 'Semua', icon: 'grid' },
  { label: 'Pakaian', icon: 'shirt' },
  { label: 'Sepatu', icon: 'shoe' },
  { label: 'Audio', icon: 'headphones' },
  { label: 'Aksesori', icon: 'watch' },
];

// Ilustrasi SVG ini dipakai sebagai cadangan (fallback) bila foto produk gagal dimuat.
const tile = (bg, fg, path) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480"><rect width="400" height="480" fill="${bg}"/><circle cx="200" cy="230" r="120" fill="${fg}" opacity=".08"/><g transform="translate(88 118) scale(10.2)" fill="none" stroke="${fg}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${path}</g></svg>`);
const P = {
  shoe: '<path d="M3 17v-4.5c0-.8.6-1.5 1.4-1.5 1.6 0 3-.8 3.8-2.1L9 7.5l2.6 2.2c.8.7 1.8 1.1 2.8 1.2l4.6.6c1.6.2 3 1.6 3 3.3V17"/><path d="M2.5 17h19a.5.5 0 0 1 .5.5v1.5a.5.5 0 0 1-.5.5h-19a.5.5 0 0 1-.5-.5v-1.5a.5.5 0 0 1 .5-.5Z"/><path d="m10.2 9.8 1.3 1.5M13 11l1 1.5"/>',
  shirt: '<path d="M8 4 3 7l2 5 3-1v10h8V11l3 1 2-5-5-3a4 4 0 0 1-8 0Z"/>',
  headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5a1 1 0 0 1-1-1v-5ZM20 14h-3v6h2a1 1 0 0 0 1-1v-5Z"/>',
  watch: '<rect x="7" y="6" width="10" height="12" rx="3"/><path d="m9 6 1-4h4l1 4M9 18l1 4h4l1-4"/>',
  bag: '<path d="M6 8h12l1 13H5L6 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
};

const products = [
  { id: 1, name: 'Terra Loafers', category: 'Sepatu', price: 749000, rating: 4.9, color: 'Cokelat', sizes: SHOE_SIZES,
    image: 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&w=700&q=85' },
  { id: 2, name: 'Sora Headphones', category: 'Audio', price: 1299000, rating: 4.8, color: 'Hitam',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=700&q=85' },
  { id: 3, name: 'Nara Shoulder Bag', category: 'Aksesori', price: 899000, rating: 4.7, color: 'Beige',
    image: 'https://images.unsplash.com/photo-1786872814428-1f0d8d685217?auto=format&fit=crop&w=700&q=85' },
  { id: 4, name: 'Loom Knit Vest', category: 'Pakaian', price: 489000, rating: 4.8, color: 'Oat', sizes: CLOTHING_SIZES,
    image: 'https://images.unsplash.com/photo-1609838910949-e7928cc5f5ee?auto=format&fit=crop&w=700&q=85' },
  { id: 5, name: 'Atlas Court Sneakers', category: 'Sepatu', price: 679000, rating: 4.7, color: 'Putih', sizes: SHOE_SIZES,
    image: 'https://images.unsplash.com/photo-1579338908476-3a3a1d71a706?auto=format&fit=crop&w=700&q=85',
    fallback: tile('#e8e4da', '#244732', P.shoe) },
  { id: 6, name: 'Ridge Suede Derby', category: 'Sepatu', price: 929000, rating: 4.6, color: 'Cokelat Tua', sizes: SHOE_SIZES,
    image: 'https://images.unsplash.com/photo-1608033451651-49af4c31ed1b?auto=format&fit=crop&w=700&q=85',
    fallback: tile('#e3d7c8', '#6b4430', P.shoe) },
  { id: 7, name: 'Haven Linen Shirt', category: 'Pakaian', price: 359000, rating: 4.7, color: 'Putih Gading', sizes: CLOTHING_SIZES,
    image: 'https://images.unsplash.com/photo-1603252110971-b8a57087be18?auto=format&fit=crop&w=700&q=85',
    fallback: tile('#e9e6dc', '#4a574e', P.shirt) },
  { id: 8, name: 'Mono Crewneck Tee', category: 'Pakaian', price: 229000, rating: 4.5, color: 'Putih', sizes: CLOTHING_SIZES,
    image: 'https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?auto=format&fit=crop&w=700&q=85',
    fallback: tile('#dde4d6', '#244732', P.shirt) },
  { id: 9, name: 'Pulse Wireless Earbuds', category: 'Audio', price: 549000, rating: 4.6, color: 'Hitam',
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85',
    fallback: tile('#d9ddd6', '#1e2b22', P.headphones) },
  { id: 10, name: 'Echo Mini Speaker', category: 'Audio', price: 699000, rating: 4.7, color: 'Abu-abu',
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=700&q=85',
    fallback: tile('#e1e3dc', '#34463a', P.headphones) },
  { id: 11, name: 'Orbit Minimal Watch', category: 'Aksesori', price: 1199000, rating: 4.8, color: 'Perak',
    image: 'https://images.unsplash.com/photo-1628678172909-13a7209c7d62?auto=format&fit=crop&w=700&q=85',
    fallback: tile('#e4e2da', '#8a5b42', P.watch) },
  { id: 12, name: 'Field Canvas Tote', category: 'Aksesori', price: 329000, rating: 4.5, color: 'Krem',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=85',
    fallback: tile('#ebe4d3', '#a04d2e', P.bag) },
];

// Bila foto produk gagal dimuat (offline / diblokir), ganti otomatis dengan ilustrasi cadangan.
document.addEventListener('error', (e) => {
  const img = e.target;
  if (!img || img.tagName !== 'IMG' || img.dataset.fb) return;
  const p = products.find((x) => x.fallback && x.image === img.getAttribute('src'));
  if (p) { img.dataset.fb = '1'; img.src = p.fallback; }
}, true);

const ICONS = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  bag: '<path d="M6 8h12l1 13H5L6 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  map: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow: '<path d="M5 12h14"/><path d="m14 7 5 5-5 5"/>',
  star: '<path d="m12 2 3 6 6.5.9-4.7 4.6 1.1 6.5-5.9-3.1L6.1 20l1.1-6.5-4.7-4.6L9 8Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  shirt: '<path d="M8 4 3 7l2 5 3-1v10h8V11l3 1 2-5-5-3a4 4 0 0 1-8 0Z"/>',
  shoe: '<path d="M3 17v-4.5c0-.8.6-1.5 1.4-1.5 1.6 0 3-.8 3.8-2.1L9 7.5l2.6 2.2c.8.7 1.8 1.1 2.8 1.2l4.6.6c1.6.2 3 1.6 3 3.3V17"/><path d="M2.5 17h19a.5.5 0 0 1 .5.5v1.5a.5.5 0 0 1-.5.5h-19a.5.5 0 0 1-.5-.5v-1.5a.5.5 0 0 1 .5-.5Z"/><path d="m10.2 9.8 1.3 1.5M13 11l1 1.5"/>',
  headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5a1 1 0 0 1-1-1v-5ZM20 14h-3v6h2a1 1 0 0 0 1-1v-5Z"/>',
  watch: '<rect x="7" y="6" width="10" height="12" rx="3"/><path d="m9 6 1-4h4l1 4M9 18l1 4h4l1-4"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/><circle cx="8" cy="6" r="1.5" fill="currentColor"/><circle cx="15" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="18" r="1.5" fill="currentColor"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  truck: '<path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
  back: '<path d="M19 12H5M10 17l-5-5 5-5"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  download: '<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/>',
  trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l.8 12.5h9.4L17.5 7"/><path d="M10 11v5M14 11v5"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
  wallet: '<path d="M4 7a2 2 0 0 1 2-2h11v4"/><path d="M4 7v11a2 2 0 0 0 2 2h14V9H6a2 2 0 0 1-2-2Z"/><circle cx="16.5" cy="14.5" r="1.2" fill="currentColor"/>',
};

const icon = (name, size = 22, filled = false) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

/* ================= Helper & konstanta ================= */
const rupiah = (v) => `Rp${new Intl.NumberFormat('id-ID').format(v)}`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s) => document.querySelector(s);

const defaultFilters = { sort: 'popular', maxPrice: 1500000, minRating: 0 };
const emptyAddress = { name: '', phone: '', address: '', city: '', district: '', postalCode: '' };
const ADDRESS_FIELDS = Object.keys(emptyAddress);

const normalizePhone = (value) => {
  const digits = value.replace(/[\s-]/g, '');
  if (digits.startsWith('+62')) return `0${digits.slice(3)}`;
  if (digits.startsWith('62')) return `0${digits.slice(2)}`;
  return digits;
};

const addressValidators = {
  name: (v) => (v.trim().length < 3 ? 'Masukkan nama lengkap minimal 3 karakter.' : ''),
  phone: (v) => (/^08\d{8,11}$/.test(normalizePhone(v)) ? '' : 'Gunakan nomor Indonesia, contoh 081234567890.'),
  address: (v) => (v.trim().length < 10 ? 'Alamat perlu lebih lengkap, minimal 10 karakter.' : ''),
  city: (v) => (CITY_NAMES.includes(v) ? '' : 'Pilih kota atau kabupaten tujuan.'),
  district: (v, all) => (all && districtsOf(all.city).some((d) => d.name === v) ? '' : 'Pilih kecamatan tujuan.'),
  postalCode: (v) => (/^\d{5}$/.test(v) ? '' : 'Kode pos harus terdiri dari 5 angka.'),
};

const checkoutSteps = [['Tas', 'bag'], ['Alamat', 'map'], ['Bayar', 'card'], ['Selesai', 'check']];

const RETURN_WINDOW_MS = 7 * 24 * 3600000;
const RETURN_REASONS = [
  { label: 'Barang rusak / cacat', sellerFault: true },
  { label: 'Tidak sesuai deskripsi', sellerFault: true },
  { label: 'Salah kirim', sellerFault: true },
  { label: 'Ukuran tidak sesuai', sellerFault: false },
  { label: 'Berubah pikiran', sellerFault: false },
];
const RATING_LABELS = ['', 'Sangat buruk', 'Kurang baik', 'Cukup', 'Bagus', 'Sangat bagus'];
const SIM_STEP_MS = 12 * 3600000;

const topUpPresets = [50000, 100000, 250000, 500000];
const MIN_TOPUP = 10000;
const MAX_TOPUP = 5000000;
const MAX_BALANCE = 20000000;

const defaultProfile = { name: 'Alya Putri', email: 'alya.putri@email.com', phone: '081234567890', city: 'Jakarta Selatan' };
const profileValidators = {
  name: addressValidators.name,
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Gunakan format email yang valid, contoh nama@email.com.'),
  phone: addressValidators.phone,
  city: addressValidators.city,
};
const PROFILE_FIELDS = Object.keys(defaultProfile);

const paymentLabels = { bank: 'Transfer bank', card: 'Kartu debit/kredit', cod: 'Bayar di tempat', saldo: 'Saldo', combo: 'Saldo + Transfer bank' };

const initialsOf = (name) =>
  name.trim().split(/\s+/).slice(0, 2).map((p) => (p[0] ? p[0].toUpperCase() : '')).join('') || 'U';

const KEY = (k) => `vz_${k}`;
const loadStored = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(KEY(key));
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
};
const saveStored = (key, value) => {
  try { window.localStorage.setItem(KEY(key), JSON.stringify(value)); } catch { /* penyimpanan tidak tersedia */ }
};

const todayLabel = () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

const trackingOf = (order, now) =>
  order.createdAt && order.shipCity
    ? getTracking({ createdAt: order.createdAt, city: order.shipCity, address: order.shipAddress || '', simOffsetMs: order.simOffsetMs }, now)
    : null;

/* ================= State ================= */
const S = {
  category: 'Semua',
  query: '',
  favorites: loadStored('favorites', [3]),
  cart: loadStored('cart', []),
  selectedSize: null,
  sizeError: false,
  activeNav: 'Beranda',
  selected: null,
  cartOpen: false,
  filterOpen: false,
  filters: { ...defaultFilters },
  draftFilters: { ...defaultFilters },
  checkoutStep: 0,
  address: (() => {
    const stored = { ...emptyAddress, ...loadStored('address', {}) };
    if (!CITY_NAMES.includes(stored.city)) return { ...stored, city: '', district: '' };
    if (!districtsOf(stored.city).some((d) => d.name === stored.district)) return { ...stored, district: '' };
    return stored;
  })(),
  addressErrors: {},
  touched: {},
  paymentMethod: 'bank',
  toast: '',
  listUpdating: false,
  profile: { ...defaultProfile, ...loadStored('profile', {}) },
  prefs: { promo: true, orderUpdates: true, ...loadStored('prefs', {}) },
  orders: loadStored('orders', []),
  balance: (() => {
    const stored = Number(loadStored('balance', 0));
    return Number.isFinite(stored) && stored >= 0 ? stored : 0;
  })(),
  walletTx: loadStored('walletTx', []),
  topUpValue: '',
  topUpError: '',
  profileSheet: null,
  trackOrderId: null,
  cancelConfirmId: null,
  ratingDrafts: {},
  returnDraft: null,
  now: Date.now(),
  draftProfile: null,
  profileErrors: {},
  splash: 'show',
};
S.draftProfile = { ...S.profile };

/* ----- Install aplikasi (PWA) ----- */
const isStandalone = () =>
  (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
const isIOS = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installSupported = () => 'serviceWorker' in navigator && location.protocol !== 'file:';
S.install = { deferred: null, installed: isStandalone(), dismissed: loadStored('installDismissed', false) };

let toastTimer, listTimer, splashTimer;

const persist = () => {
  saveStored('favorites', S.favorites);
  saveStored('cart', S.cart);
  saveStored('profile', S.profile);
  saveStored('prefs', S.prefs);
  saveStored('orders', S.orders);
  saveStored('address', S.address);
  saveStored('balance', S.balance);
  saveStored('walletTx', S.walletTx);
};

/* ================= Turunan state ================= */
const applyProductFilters = (list, f) => list.filter((p) => p.price <= f.maxPrice && p.rating >= f.minRating);

const baseList = () =>
  products.filter((p) => {
    const matchesCategory = S.category === 'Semua' || p.category === S.category;
    const matchesSearch = p.name.toLowerCase().includes(S.query.toLowerCase());
    const matchesFavorites = S.activeNav !== 'Favorit' || S.favorites.includes(p.id);
    return matchesCategory && matchesSearch && matchesFavorites;
  });

const visibleProducts = () =>
  applyProductFilters(baseList(), S.filters).sort((a, b) => {
    if (S.filters.sort === 'low') return a.price - b.price;
    if (S.filters.sort === 'high') return b.price - a.price;
    return b.rating - a.rating;
  });

const derived = () => {
  const cartProducts = S.cart.map(({ id, size }) => {
    const p = products.find((x) => x.id === id);
    return p ? { ...p, size } : null;
  }).filter(Boolean);
  const subtotal = cartProducts.reduce((sum, p) => sum + p.price, 0);
  const quote = shippingQuote(S.address.city, S.address.district);
  const shippingFee = quote ? quote.total : 0;
  const total = subtotal + shippingFee;
  const comboSaldo = Math.min(S.balance, total);
  return {
    cartProducts, subtotal, quote, shippingFee, total,
    comboSaldo, comboBank: total - comboSaldo, comboAvailable: S.balance > 0 && S.balance < total,
    activeFilterCount: Number(S.filters.maxPrice < defaultFilters.maxPrice) + Number(S.filters.minRating > 0) + Number(S.filters.sort !== 'popular'),
  };
};

/* ================= Aksi ================= */
const notify = (message) => {
  S.toast = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { S.toast = ''; render(); }, 2200);
  render();
};

const setSplash = (next) => {
  S.splash = next;
  clearTimeout(splashTimer);
  if (next !== 'gone') splashTimer = setTimeout(() => setSplash(next === 'show' ? 'leaving' : 'gone'), next === 'show' ? 1900 : 700);
  render();
};

const toggleFavorite = (id) => {
  const isFav = S.favorites.includes(id);
  S.favorites = isFav ? S.favorites.filter((x) => x !== id) : [...S.favorites, id];
  notify(isFav ? 'Dihapus dari favorit' : 'Disimpan ke favorit');
};

const addToCart = (id, size) => {
  S.cart = [...S.cart, { id, size }];
  notify(`Produk ditambahkan ke tas · ${S.cart.length} item`);
};

const handleNav = (label) => {
  if (label === 'Tas') { S.checkoutStep = 0; S.cartOpen = true; render(); return; }
  S.activeNav = label;
  render();
  if (label === 'Kategori') document.getElementById('category-heading')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (label === 'Profil') document.querySelector('.content-scroll')?.scrollTo({ top: 0 });
};

const openProduct = (id) => {
  S.selected = products.find((p) => p.id === id) || null;
  S.selectedSize = null;
  S.sizeError = false;
  render();
};

const openFilters = () => { S.draftFilters = { ...S.filters }; S.filterOpen = true; render(); };

const applyFilters = () => {
  S.filters = { ...S.draftFilters };
  S.filterOpen = false;
  S.listUpdating = true;
  clearTimeout(listTimer);
  listTimer = setTimeout(() => { S.listUpdating = false; render(); }, 420);
  notify('Daftar produk diperbarui');
};

const closeSheet = () => {
  S.cancelConfirmId = null; S.returnDraft = null; S.selected = null; S.cartOpen = false;
  S.filterOpen = false; S.profileSheet = null; S.trackOrderId = null;
  render();
};

/* ----- Alamat ----- */
const validateField = (field, value = S.address[field], all = S.address) => {
  const message = addressValidators[field](value, { ...all, [field]: value });
  S.addressErrors = { ...S.addressErrors, [field]: message || undefined };
  return message;
};

const checkAddress = () => {
  const errors = {};
  ADDRESS_FIELDS.forEach((f) => { const m = addressValidators[f](S.address[f], S.address); if (m) errors[f] = m; });
  S.addressErrors = errors;
  S.touched = { name: true, phone: true, address: true, city: true, district: true, postalCode: true };
  const firstError = ADDRESS_FIELDS.find((f) => errors[f]);
  if (firstError) {
    render();
    document.querySelector(`[name="${firstError}"]`)?.focus();
    notify('Periksa kembali data alamat');
    return false;
  }
  S.address = { ...S.address, phone: normalizePhone(S.address.phone) };
  return true;
};

const validateAddress = () => {
  if (!checkAddress()) return;
  S.checkoutStep = 2;
  notify('Alamat berhasil divalidasi');
};

const openAddressSheet = () => { S.addressErrors = {}; S.touched = {}; S.profileSheet = 'address'; render(); };

const saveAddress = () => {
  if (!checkAddress()) return;
  S.profileSheet = null;
  notify('Alamat pengiriman disimpan');
};

const updateAddress = (field, value) => {
  const next = field === 'city' ? { ...S.address, city: value, district: '' } : { ...S.address, [field]: value };
  S.address = next;
  if (S.touched[field] || S.addressErrors[field]) validateField(field, value, next);
  if (field === 'city') S.addressErrors = { ...S.addressErrors, district: undefined };
  render();
};

const blurAddress = (field) => {
  S.touched = { ...S.touched, [field]: true };
  validateField(field);
  render();
};

/* ----- Profil ----- */
const openEditProfile = () => { S.draftProfile = { ...S.profile }; S.profileErrors = {}; S.profileSheet = 'edit'; render(); };

const updateDraft = (field, value) => {
  S.draftProfile = { ...S.draftProfile, [field]: value };
  if (S.profileErrors[field]) S.profileErrors = { ...S.profileErrors, [field]: profileValidators[field](value) || undefined };
  render();
};

const blurDraft = (field) => {
  S.profileErrors = { ...S.profileErrors, [field]: profileValidators[field](S.draftProfile[field]) || undefined };
  render();
};

const saveProfile = () => {
  const errors = {};
  PROFILE_FIELDS.forEach((f) => { const m = profileValidators[f](S.draftProfile[f]); if (m) errors[f] = m; });
  S.profileErrors = errors;
  const firstError = PROFILE_FIELDS.find((f) => errors[f]);
  if (firstError) {
    render();
    document.querySelector(`[name="profile-${firstError}"]`)?.focus();
    notify('Periksa kembali data profil');
    return;
  }
  const clean = {
    name: S.draftProfile.name.trim(), email: S.draftProfile.email.trim(),
    phone: normalizePhone(S.draftProfile.phone), city: S.draftProfile.city.trim(),
  };
  S.profile = clean;
  S.address = { ...S.address, name: S.address.name || clean.name, phone: S.address.phone || clean.phone, city: S.address.city || clean.city };
  S.profileSheet = null;
  notify('Profil berhasil diperbarui');
};

const togglePref = (key, label) => {
  const was = S.prefs[key];
  S.prefs = { ...S.prefs, [key]: !was };
  notify(`${label} ${was ? 'dinonaktifkan' : 'diaktifkan'}`);
};

/* ----- Install ----- */
const installApp = async () => {
  const d = S.install.deferred;
  if (!d) { S.profileSheet = 'install'; render(); return; }   // belum ada prompt: tampilkan panduan manual
  S.install.deferred = null;
  d.prompt();
  try {
    const { outcome } = await d.userChoice;
    if (outcome === 'accepted') { notify('Memasang Vallzada…'); return; }
  } catch { /* prompt ditutup */ }
  render();
};

window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); S.install.deferred = e; render(); });
window.addEventListener('appinstalled', () => { S.install.installed = true; S.install.deferred = null; notify('Vallzada berhasil dipasang'); });
if (window.matchMedia) {
  const mq = window.matchMedia('(display-mode: standalone)');
  const onMode = (e) => { S.install.installed = e.matches; render(); };
  if (mq.addEventListener) mq.addEventListener('change', onMode);
}
if (installSupported()) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

/* ----- Saldo ----- */
const openWallet = () => { S.topUpValue = ''; S.topUpError = ''; S.profileSheet = 'wallet'; render(); };

const validateTopUp = (amount) => {
  if (!Number.isFinite(amount) || amount <= 0) return 'Masukkan nominal isi saldo.';
  if (amount < MIN_TOPUP) return `Minimal isi saldo ${rupiah(MIN_TOPUP)}.`;
  if (amount > MAX_TOPUP) return `Maksimal ${rupiah(MAX_TOPUP)} per sekali isi saldo.`;
  if (S.balance + amount > MAX_BALANCE) return `Saldo tidak boleh melebihi ${rupiah(MAX_BALANCE)}.`;
  return '';
};

const changeTopUp = (raw) => {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  S.topUpValue = digits;
  if (S.topUpError) S.topUpError = digits ? validateTopUp(Number(digits)) : '';
  render();
};

const txId = () => `TX-${Date.now().toString().slice(-7)}`;
const pushTx = (tx) => { S.walletTx = [tx, ...S.walletTx].slice(0, 50); };

const submitTopUp = () => {
  const amount = Number(S.topUpValue.replace(/\D/g, ''));
  const message = validateTopUp(amount);
  S.topUpError = message;
  if (message) { render(); return; }
  S.balance += amount;
  pushTx({ id: txId(), type: 'topup', amount, date: todayLabel(), note: 'Isi saldo' });
  S.topUpValue = '';
  notify(`Saldo bertambah ${rupiah(amount)}`);
};

/* ----- Pesanan ----- */
const completeOrder = () => {
  const d = derived();
  const orderId = `ORD-${Date.now().toString().slice(-6)}`;
  const pm = S.paymentMethod;
  if (pm === 'combo' && !d.comboAvailable) { notify('Pembayaran kombinasi hanya untuk saldo yang kurang dari total belanja'); return; }
  if (pm === 'saldo' || pm === 'combo') {
    const saldoAmount = pm === 'combo' ? d.comboSaldo : d.total;
    if (S.balance < saldoAmount || (pm === 'saldo' && S.balance < d.total)) { notify('Saldo tidak cukup. Isi saldo dulu atau pilih metode lain'); return; }
    S.balance -= saldoAmount;
    pushTx({ id: txId(), type: 'payment', amount: saldoAmount, date: todayLabel(), note: pm === 'combo' ? `Pembayaran ${orderId} (sebagian saldo)` : `Pembayaran ${orderId}` });
  }
  S.orders = [{
    id: orderId,
    date: todayLabel(),
    method: pm === 'combo' ? `Saldo ${rupiah(d.comboSaldo)} + Transfer bank ${rupiah(d.comboBank)}` : paymentLabels[pm] || pm,
    status: 'Diproses',
    total: d.total,
    items: d.cartProducts.map(({ name, image, price, size }) => ({ name, image, price, size })),
    createdAt: Date.now(),
    shipCity: S.address.city.trim(),
    shipAddress: `${S.address.address.trim()}, Kec. ${S.address.district}, ${S.address.city.trim()}`,
    shipFee: d.shippingFee,
    simOffsetMs: 0,
    paidSaldo: pm === 'saldo' ? d.total : pm === 'combo' ? d.comboSaldo : 0,
  }, ...S.orders];
  S.checkoutStep = 3;
  S.cart = [];
  render();
};

const canCancelOrder = (order, info) => !order.cancelled && !order.received && (info ? info.currentIndex < 2 : order.status === 'Diproses');
const canReturnOrder = (order) => !!order.received && !order.returned && !order.cancelled && Date.now() - (order.receivedAtMs || Date.now()) <= RETURN_WINDOW_MS;
const patchOrder = (id, patch) => { S.orders = S.orders.map((o) => (o.id === id ? { ...o, ...patch } : o)); };

const confirmReceived = (id) => {
  patchOrder(id, { received: true, receivedAt: todayLabel(), receivedAtMs: Date.now(), status: 'Diterima' });
  notify('Terima kasih! Yuk beri rating untuk pesananmu');
};

const submitRating = (id) => {
  const draft = S.ratingDrafts[id];
  if (!draft || draft.stars < 1) { notify('Pilih jumlah bintang dulu'); return; }
  patchOrder(id, { rating: { stars: draft.stars, text: draft.text.trim(), date: todayLabel() } });
  const { [id]: _removed, ...rest } = S.ratingDrafts;
  S.ratingDrafts = rest;
  notify('Terima kasih atas ulasanmu!');
};

const submitReturn = () => {
  if (!S.returnDraft) return;
  const order = S.orders.find((o) => o.id === S.returnDraft.orderId);
  const reason = RETURN_REASONS.find((r) => r.label === S.returnDraft.reason);
  if (!order || !canReturnOrder(order)) { S.returnDraft = null; notify('Pesanan ini tidak bisa dikembalikan'); return; }
  if (!reason) { notify('Pilih alasan pengembalian dulu'); return; }
  // Kesalahan penjual: ongkir ikut dikembalikan. Alasan lain: hanya harga barang.
  const refund = reason.sellerFault ? order.total : Math.max(0, order.total - (order.shipFee || 0));
  S.balance += refund;
  pushTx({ id: txId(), type: 'refund', amount: refund, date: todayLabel(), note: `Pengembalian ${order.id}` });
  patchOrder(order.id, { status: 'Dikembalikan', returned: { reason: reason.label, note: S.returnDraft.note.trim(), date: todayLabel(), refund } });
  S.returnDraft = null;
  notify(`Pengembalian diajukan · ${rupiah(refund)} kembali ke saldo`);
};

const cancelOrder = (id) => {
  const order = S.orders.find((o) => o.id === id);
  if (!order || !canCancelOrder(order, trackingOf(order, Date.now()))) { S.cancelConfirmId = null; notify('Pesanan ini sudah tidak bisa dibatalkan'); return; }
  const refund = order.paidSaldo ?? (order.method === paymentLabels.saldo ? order.total : 0);
  const paidOther = order.total - refund;
  const refundNote = refund > 0
    ? `${rupiah(refund)} dikembalikan ke saldo${paidOther > 0 && order.method.includes('Transfer') ? '; sisanya dikembalikan ke metode pembayaran awal (1–3 hari kerja)' : ''}.`
    : order.method === paymentLabels.cod
      ? 'Tidak ada pembayaran yang perlu dikembalikan.'
      : 'Dana dikembalikan ke metode pembayaran awal (1–3 hari kerja).';
  if (refund > 0) {
    S.balance += refund;
    pushTx({ id: txId(), type: 'refund', amount: refund, date: todayLabel(), note: `Pengembalian ${order.id}` });
  }
  patchOrder(id, { cancelled: true, cancelledAt: todayLabel(), status: 'Dibatalkan', refundNote });
  S.cancelConfirmId = null;
  notify(refund > 0 ? `Pesanan dibatalkan · ${rupiah(refund)} kembali ke saldo` : 'Pesanan dibatalkan');
};

const openTracking = (id) => {
  S.now = Date.now();
  S.trackOrderId = id;
  S.cartOpen = false;
  S.checkoutStep = 0;
  S.profileSheet = 'track';
  render();
};

/* ================= View ================= */
const optgroupCities = (selected) =>
  CITY_GROUPS.map((g) => `<optgroup label="${esc(g.label)}">${g.cities.map((c) => `<option value="${esc(c.name)}"${c.name === selected ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</optgroup>`).join('');

const fieldClass = (field, wide = false) =>
  ['field', wide && 'field-wide', S.addressErrors[field] && 'error',
    S.touched[field] && !S.addressErrors[field] && !addressValidators[field](S.address[field], S.address) && 'valid']
    .filter(Boolean).join(' ');

const errMsg = (m) => (m ? `<small role="alert">${esc(m)}</small>` : '');

function addressFields() {
  const a = S.address, e = S.addressErrors, d = derived(), q = d.quote;
  const text = (name, label, ph, extra = '') => `
    <label class="${fieldClass(name)}"><span>${label}</span>
      <input name="${name}" data-f="addr.${name}" ${extra} value="${esc(a[name])}" placeholder="${ph}" aria-invalid="${Boolean(e[name])}">
      ${errMsg(e[name])}</label>`;
  return `
    ${text('name', 'Nama lengkap', 'Contoh: Alya Putri')}
    ${text('phone', 'Nomor telepon', '08xxxxxxxxxx', 'inputmode="tel"')}
    <label class="${fieldClass('address', true)}"><span>Alamat lengkap</span>
      <textarea name="address" data-f="addr.address" placeholder="Nama jalan, nomor rumah, RT/RW" aria-invalid="${Boolean(e.address)}">${esc(a.address)}</textarea>
      ${errMsg(e.address)}</label>
    <label class="${fieldClass('city', true)}"><span>Kota/Kabupaten</span>
      <select name="city" data-f="addr.city" data-value="${esc(a.city)}" aria-invalid="${Boolean(e.city)}">
        <option value=""${a.city ? '' : ' selected'}>Pilih kota/kabupaten</option>${optgroupCities(a.city)}
      </select>${errMsg(e.city)}</label>
    <label class="${fieldClass('district')}"><span>Kecamatan</span>
      <select name="district" data-f="addr.district" data-value="${esc(a.district)}" ${a.city ? '' : 'disabled'} aria-invalid="${Boolean(e.district)}">
        <option value=""${a.district ? '' : ' selected'}>${a.city ? 'Pilih kecamatan' : 'Pilih kota dulu'}</option>
        ${districtsOf(a.city).map((x) => `<option value="${esc(x.name)}"${x.name === a.district ? ' selected' : ''}>${esc(x.name)}${x.surcharge ? ` (+${rupiah(x.surcharge)})` : ''}</option>`).join('')}
      </select>${errMsg(e.district)}</label>
    <label class="${fieldClass('postalCode')}"><span>Kode pos</span>
      <input name="postalCode" data-f="addr.postalCode" inputmode="numeric" maxlength="5" value="${esc(a.postalCode)}" placeholder="12345" aria-invalid="${Boolean(e.postalCode)}">
      ${errMsg(e.postalCode)}</label>
    <div class="shipping-quote field-wide ${q ? 'ready' : ''}" aria-live="polite">
      <span>${icon('truck', 18)}</span>
      ${q ? `<div><small>Ongkos kirim ke ${esc(a.district)}, ${esc(a.city)}</small><strong>${rupiah(q.total)}</strong>
        <p>Tarif kota ${rupiah(q.base)}${q.surcharge ? ` + kecamatan di pinggiran kota ${rupiah(q.surcharge)}` : ''}</p></div>`
        : `<div><small>Ongkos kirim</small><strong>Belum dihitung</strong>
        <p>Pilih kota/kabupaten dan kecamatan untuk melihat ongkirnya. Kecamatan pinggiran kota +${rupiah(REMOTE_SURCHARGE)}.</p></div>`}
    </div>`;
}

function walletCard() {
  return `<div class="wallet-card">
    <span class="wallet-icon">${icon('wallet', 22)}</span>
    <div class="wallet-copy"><small>Saldo kamu</small><strong>${rupiah(S.balance)}</strong></div>
    <button data-act="open-wallet">${icon('plus', 16)} Isi saldo</button>
  </div>`;
}

function profileView() {
  const p = S.profile;
  const menuItems = [
    { icon: 'user', title: 'Edit profil', hint: 'Nama, email, nomor telepon, kota', act: 'edit-profile' },
    { icon: 'wallet', title: 'Saldo', hint: `${rupiah(S.balance)} · isi saldo & riwayat`, act: 'open-wallet' },
    { icon: 'receipt', title: 'Pesanan saya', hint: S.orders.length ? `${S.orders.length} pesanan tercatat` : 'Belum ada pesanan', badge: S.orders.length, act: 'open-orders' },
    { icon: 'map', title: 'Alamat pengiriman', hint: S.address.address ? `${S.address.address}, ${S.address.city}` : 'Belum diatur', act: 'open-address' },
  ];
  if (!S.install.installed) menuItems.push({ icon: 'download', title: 'Pasang aplikasi', hint: 'Tambahkan Vallzada ke layar utama', act: 'install' });
  const prefItems = [
    { key: 'promo', title: 'Promo & penawaran', hint: 'Kabar diskon dan koleksi baru' },
    { key: 'orderUpdates', title: 'Status pesanan', hint: 'Pembaruan pengiriman pesananmu' },
  ];
  return `<section class="profile-view" aria-labelledby="profile-heading">
    <div class="profile-heading"><p class="eyebrow">Akunmu</p><h1 id="profile-heading">Profil</h1></div>
    <div class="profile-card">
      <div class="avatar" aria-hidden="true">${esc(initialsOf(p.name))}</div>
      <div class="profile-id"><h2>${esc(p.name)}</h2><p>${esc(p.email)}</p><small>${esc(p.phone)} · ${esc(p.city)}</small></div>
      <button class="profile-edit" data-act="edit-profile" aria-label="Edit profil">${icon('edit', 18)}</button>
    </div>
    ${walletCard()}
    <div class="profile-stats">
      <button data-act="open-orders"><strong>${S.orders.length}</strong><small>Pesanan</small></button>
      <button data-act="nav" data-arg="Favorit"><strong>${S.favorites.length}</strong><small>Favorit</small></button>
      <button data-act="nav" data-arg="Tas"><strong>${S.cart.length}</strong><small>Di tas</small></button>
    </div>
    <p class="menu-label">Akun</p>
    <div class="menu-group">
      ${menuItems.map((m) => `<button class="menu-item" data-act="${m.act}">
        <span class="menu-icon">${icon(m.icon, 19)}</span>
        <span class="menu-copy"><strong>${m.title}</strong><small>${esc(m.hint)}</small></span>
        ${m.badge ? `<i class="menu-badge">${m.badge}</i>` : ''}${icon('chevron', 17)}</button>`).join('')}
    </div>
    <p class="menu-label">Preferensi</p>
    <div class="menu-group">
      ${prefItems.map((m) => `<button class="menu-item" role="switch" aria-checked="${S.prefs[m.key]}" data-act="toggle-pref" data-arg="${m.key}" data-label="${m.title}">
        <span class="menu-icon">${icon('bell', 19)}</span>
        <span class="menu-copy"><strong>${m.title}</strong><small>${m.hint}</small></span>
        <span class="${S.prefs[m.key] ? 'switch on' : 'switch'}" aria-hidden="true"><i></i></span></button>`).join('')}
    </div>
  </section>`;
}

function productCard(p) {
  const fav = S.favorites.includes(p.id);
  return `<article class="product-card">
    <button class="product-image" data-act="open-product" data-arg="${p.id}" aria-label="Lihat ${esc(p.name)}">
      <img src="${p.image}" alt="${esc(p.name)}"><span class="rating">${icon('star', 12, true)} ${p.rating}</span>
    </button>
    <button class="${fav ? 'favorite active' : 'favorite'}" aria-label="${fav ? 'Hapus dari favorit' : 'Tambah ke favorit'}" data-act="fav" data-arg="${p.id}">${icon('heart', 18, fav)}</button>
    <button class="product-copy" data-act="open-product" data-arg="${p.id}"><small>${p.category}</small><h3>${esc(p.name)}</h3><strong>${rupiah(p.price)}</strong></button>
    <button class="add-button" data-act="add" data-arg="${p.id}" aria-label="Tambah ${esc(p.name)} ke tas">${icon('plus', 19)}</button>
  </article>`;
}

function installBanner() {
  const i = S.install;
  if (i.installed || i.dismissed || (!i.deferred && !isIOS())) return '';
  return `<section class="install-card" aria-label="Pasang aplikasi">
    <span class="install-icon">${icon('download', 22)}</span>
    <div><strong>Pasang aplikasi Vallzada</strong><small>Buka lebih cepat dari layar utama, bisa dipakai offline.</small></div>
    <button class="install-btn" data-act="install">Pasang</button>
    <button class="install-close" data-act="install-dismiss" aria-label="Tutup">${icon('close', 15)}</button>
  </section>`;
}

function homeView() {
  const d = derived(), list = visibleProducts();
  const fav = S.activeNav === 'Favorit';
  const f = S.filters;
  const chips = d.activeFilterCount > 0 ? `<div class="active-chips" aria-label="Filter aktif">
      ${f.sort !== 'popular' ? `<button data-act="clear-sort">${f.sort === 'low' ? 'Harga terendah' : 'Harga tertinggi'} ${icon('close', 12)}</button>` : ''}
      ${f.maxPrice < defaultFilters.maxPrice ? `<button data-act="clear-price">Maks ${rupiah(f.maxPrice)} ${icon('close', 12)}</button>` : ''}
      ${f.minRating > 0 ? `<button data-act="clear-rating">Rating ${f.minRating}+ ${icon('close', 12)}</button>` : ''}
      <button class="clear" data-act="clear-filters">Hapus semua</button></div>` : '';
  const countKey = S.listUpdating ? 'updating' : list.length;
  return `
  <section class="intro"><p class="eyebrow">Koleksi pilihan untukmu</p><h1>Temukan yang terasa <em>kamu.</em></h1></section>

  <div class="search-row">
    <label class="searchbox">${icon('search', 21)}
      <input data-f="query" value="${esc(S.query)}" placeholder="Cari produk pilihan..." aria-label="Cari produk">
      ${S.query ? `<button data-act="clear-query" aria-label="Hapus pencarian">${icon('close', 17)}</button>` : ''}
    </label>
    <button class="${d.activeFilterCount ? 'filter-trigger active' : 'filter-trigger'}" data-act="open-filters" aria-label="Buka filter produk">
      ${icon('filter', 20)}${d.activeFilterCount > 0 ? `<span>${d.activeFilterCount}</span>` : ''}
    </button>
  </div>

  ${walletCard()}

  ${installBanner()}

  <section class="promo-card">
    <div><span class="promo-label">Hanya minggu ini</span><h2>Essentials, lebih ringan.</h2><p>Diskon hingga 30% untuk koleksi terpilih.</p>
      <button data-act="promo">Lihat koleksi ${icon('arrow', 17)}</button></div>
    <div class="promo-visual" aria-hidden="true"><span class="promo-circle"></span>
      <img src="https://images.unsplash.com/photo-1623875286835-cebe5e49e224?auto=format&fit=crop&w=460&q=85" alt=""></div>
  </section>

  <section class="category-section" aria-labelledby="category-heading">
    <div class="section-heading"><div><p class="eyebrow">Jelajahi</p><h2 id="category-heading">Kategori</h2></div>
      <button data-act="set-category" data-arg="Semua">Lihat semua</button></div>
    <div class="category-list">
      ${categories.map((c) => `<button class="${S.category === c.label ? 'category active' : 'category'}" data-act="set-category" data-arg="${c.label}" aria-pressed="${S.category === c.label}"><span>${icon(c.icon, 22)}</span>${c.label}</button>`).join('')}
    </div>
  </section>

  <section class="product-section" aria-labelledby="product-heading">
    <div class="section-heading">
      <div><p class="eyebrow">${fav ? 'Koleksimu' : 'Dikurasi untukmu'}</p><h2 id="product-heading">${fav ? 'Produk favorit' : 'Paling diminati'}</h2></div>
      <div class="result-meta">
        <span data-key="count-${countKey}" class="count-pop">${S.listUpdating ? 'Memperbarui…' : `${list.length} produk`}</span>
        <span class="sr-only" role="status" aria-live="polite">${S.listUpdating ? '' : `Menampilkan ${list.length} produk`}</span>
        ${d.activeFilterCount > 0 ? `<button data-act="open-filters">${d.activeFilterCount} filter aktif</button>` : ''}
      </div>
    </div>
    ${chips}
    ${list.length
      ? `<div class="${S.listUpdating ? 'product-grid updating' : 'product-grid'}" data-key="${S.category}-${f.sort}-${f.maxPrice}-${f.minRating}">${list.map(productCard).join('')}</div>`
      : `<div class="empty-state"><span>${icon(fav ? 'heart' : 'search', 28)}</span><h3>Belum ada yang cocok</h3><p>Coba kata kunci atau kategori lain.</p>
          <button data-act="reset-all">Atur ulang</button></div>`}
  </section>`;
}

/* ----- Sheet: konten ----- */
function editProfileSheet() {
  const dp = S.draftProfile, pe = S.profileErrors;
  const cls = (f, wide) => ['field', wide && 'field-wide', pe[f] && 'error'].filter(Boolean).join(' ');
  return `<form class="address-form" data-form="profile" novalidate>
    <p class="eyebrow">Akunmu</p><h2>Edit profil</h2>
    <p class="form-intro">Data ini dipakai untuk mengisi otomatis informasi pengiriman.</p>
    <label class="${cls('name', true)}"><span>Nama lengkap</span>
      <input name="profile-name" data-f="prof.name" value="${esc(dp.name)}" aria-invalid="${Boolean(pe.name)}">${errMsg(pe.name)}</label>
    <label class="${cls('email', true)}"><span>Email</span>
      <input name="profile-email" type="email" inputmode="email" data-f="prof.email" value="${esc(dp.email)}" aria-invalid="${Boolean(pe.email)}">${errMsg(pe.email)}</label>
    <label class="${cls('phone')}"><span>Nomor telepon</span>
      <input name="profile-phone" inputmode="tel" data-f="prof.phone" value="${esc(dp.phone)}" aria-invalid="${Boolean(pe.phone)}">${errMsg(pe.phone)}</label>
    <label class="${cls('city')}"><span>Kota/Kabupaten</span>
      <select name="profile-city" data-f="prof.city" data-value="${esc(CITY_NAMES.includes(dp.city) ? dp.city : '')}" aria-invalid="${Boolean(pe.city)}">
        <option value=""${CITY_NAMES.includes(dp.city) ? '' : ' selected'}>Pilih kota/kabupaten</option>${optgroupCities(dp.city)}
      </select>${errMsg(pe.city)}</label>
    <button class="checkout field-wide" type="submit">Simpan perubahan ${icon('check', 18)}</button>
  </form>`;
}

function addressSheet() {
  return `<form class="address-form" data-form="address" novalidate>
    <p class="eyebrow">Tersimpan di akunmu</p><h2>Alamat pengiriman</h2>
    <p class="form-intro">Alamat ini otomatis terisi saat kamu checkout.</p>
    ${addressFields()}
    <button class="checkout field-wide" type="submit">Simpan alamat ${icon('check', 18)}</button>
  </form>`;
}

function walletSheet() {
  const digits = S.topUpValue.replace(/\D/g, '');
  return `<form class="wallet-sheet" data-form="wallet" novalidate>
    <p class="eyebrow">Dompetmu</p><h2>Saldo</h2>
    <div class="wallet-balance"><small>Saldo tersedia</small><strong>${rupiah(S.balance)}</strong></div>
    <span class="filter-label">Pilih nominal</span>
    <div class="topup-presets">
      ${topUpPresets.map((a) => `<button type="button" class="${digits === String(a) ? 'selected' : ''}" data-act="preset" data-arg="${a}">${rupiah(a)}</button>`).join('')}
    </div>
    <label class="field topup-field ${S.topUpError ? 'error' : ''}"><span>Atau masukkan nominal lain</span>
      <input name="topup" data-f="topup" inputmode="numeric" value="${digits ? new Intl.NumberFormat('id-ID').format(Number(digits)) : ''}" placeholder="Contoh: 150.000" aria-invalid="${Boolean(S.topUpError)}">
      ${errMsg(S.topUpError)}</label>
    <button class="checkout" type="submit">Isi saldo ${digits && !S.topUpError ? rupiah(Number(digits)) : ''} ${icon('plus', 18)}</button>
    <span class="filter-label">Riwayat saldo</span>
    ${S.walletTx.length
      ? `<div class="tx-list">${S.walletTx.map((tx) => `<div class="tx-row">
          <span class="tx-icon ${tx.type}">${icon(tx.type === 'payment' ? 'bag' : 'plus', 16)}</span>
          <div><strong>${esc(tx.note)}</strong><small>${esc(tx.date)}</small></div>
          <b class="${tx.type}">${tx.type === 'payment' ? '−' : '+'}${rupiah(tx.amount)}</b></div>`).join('')}</div>`
      : '<p class="tx-empty">Belum ada transaksi saldo.</p>'}
  </form>`;
}

function trackSheet() {
  const order = S.orders.find((o) => o.id === S.trackOrderId) || null;
  const info = order ? trackingOf(order, S.now) : null;
  let body;
  if (order && info) {
    const path = `M${ROUTE_POINTS[0]} C${ROUTE_POINTS[1]} ${ROUTE_POINTS[2]} ${ROUTE_POINTS[3]}`;
    const [px, py] = routePoint(info.routeProgress);
    const title = order.cancelled ? 'Pesanan dibatalkan' : info.delivered ? 'Pesanan sudah tiba' : info.statusLabel === 'Diproses' ? 'Pesananmu disiapkan' : 'Pesananmu dalam perjalanan';
    body = `
      <p class="eyebrow">Lacak pesanan · ${esc(order.id)}</p><h2>${title}</h2>
      <div class="eta-card"><span>${icon('truck', 20)}</span>
        <div><small>${info.delivered ? 'Tiba pada' : 'Estimasi tiba'}</small><strong>${esc(info.etaText)}</strong><p>${esc(info.etaHint)}</p></div></div>
      <div class="route-card">
        <svg viewBox="0 0 320 150" role="img" aria-label="Posisi paket: ${esc(info.location)}">
          <path class="route-base" d="${path}" pathLength="1"/>
          <path class="route-done" d="${path}" pathLength="1" stroke-dasharray="${info.routeProgress} 1"/>
          ${[0, 1].map((t) => { const [x, y] = routePoint(t); return `<circle class="${t <= info.routeProgress ? 'route-node on' : 'route-node'}" cx="${x}" cy="${y}" r="6"/>`; }).join('')}
          <g class="route-pin" transform="translate(${px} ${py})">
            <circle r="15" class="route-pulse"/><circle r="11" class="route-pin-bg"/>
            <g transform="translate(-7 -7) scale(.58)" stroke="#fff" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/></g>
          </g>
        </svg>
        <div class="route-ends"><span>Gudang Jakarta</span><span>${esc(order.shipCity)}</span></div>
        <div class="route-now">${icon('map', 17)}<span><small>Lokasi terakhir</small><strong>${esc(info.location)}</strong></span></div>
      </div>
      <ol class="track-timeline">
        ${info.stages.map((s) => `<li class="${s.current ? 'current' : s.done ? 'done' : ''}"><i aria-hidden="true">${s.done ? icon('check', 11) : ''}</i>
          <div><strong>${s.title}</strong><small>${esc(s.detail)}</small>
          <time>${s.done ? `${formatDay(s.at)} · ${formatTime(s.at)}` : `Perkiraan ${formatDay(s.at)}`}</time></div></li>`).join('')}
      </ol>
      <div class="sim-box"><p>Data pelacakan ini simulasi dari waktu pesananmu (belum terhubung ke kurir sungguhan).</p>
        <div><button data-act="sim-advance" data-arg="${esc(order.id)}" ${info.delivered ? 'disabled' : ''}>Majukan 12 jam</button>
        <button data-act="sim-reset" data-arg="${esc(order.id)}" ${order.simOffsetMs ? '' : 'disabled'}>Waktu nyata</button></div></div>`;
  } else {
    body = `<div class="empty-state compact"><span>${icon('receipt', 28)}</span><h3>Pesanan tidak ditemukan</h3><p>Data pelacakan tidak tersedia untuk pesanan ini.</p></div>`;
  }
  return `<div class="track-sheet"><button type="button" class="step-back" data-act="open-orders">${icon('back', 17)} Pesanan saya</button>${body}</div>`;
}

function orderCard(order) {
  const info = trackingOf(order, S.now);
  const statusCls = order.cancelled ? ' cancelled' : order.returned ? ' returned' : order.received || (info && info.delivered) ? ' done' : '';
  const statusTxt = order.cancelled ? 'Dibatalkan' : order.returned ? 'Dikembalikan' : order.received ? 'Diterima' : (info ? info.statusLabel : order.status);
  const rd = S.ratingDrafts[order.id];
  const stars = rd ? rd.stars : 0;
  const ret = S.returnDraft;

  let ratingBlock = '';
  if (order.received) {
    ratingBlock = order.rating
      ? `<div class="rating-done"><span class="stars" aria-label="Rating ${order.rating.stars} dari 5">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= order.rating.stars ? 'on' : ''}">${icon('star', 15, true)}</i>`).join('')}</span>
          <small>Ulasanmu · ${esc(order.rating.date)}</small>${order.rating.text ? `<p>“${esc(order.rating.text)}”</p>` : ''}</div>`
      : `<div class="rating-form"><strong>Bagaimana pesananmu?</strong>
          <div class="stars" role="radiogroup" aria-label="Beri rating">${[1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" aria-checked="${stars === n}" aria-label="${n} bintang" class="${n <= stars ? 'on' : ''}" data-act="rate" data-arg="${esc(order.id)}" data-n="${n}">${icon('star', 26, true)}</button>`).join('')}</div>
          <small>${RATING_LABELS[stars] || 'Ketuk bintang untuk menilai'}</small>
          <textarea rows="2" maxlength="200" placeholder="Tulis ulasan (opsional)" data-f="rtext.${esc(order.id)}">${esc(rd ? rd.text : '')}</textarea>
          <button type="button" class="order-action primary" data-act="submit-rating" data-arg="${esc(order.id)}">Kirim ulasan</button></div>`;
  }

  let returnBlock = '';
  if (canReturnOrder(order)) {
    if (ret && ret.orderId === order.id) {
      const sellerFault = (RETURN_REASONS.find((r) => r.label === ret.reason) || {}).sellerFault;
      returnBlock = `<div class="return-form"><strong>Ajukan pengembalian</strong><small>Berlaku 7 hari setelah pesanan diterima.</small>
        <div class="return-reasons" role="radiogroup" aria-label="Alasan pengembalian">${RETURN_REASONS.map((r) => `<button type="button" role="radio" aria-checked="${ret.reason === r.label}" class="${ret.reason === r.label ? 'selected' : ''}" data-act="return-reason" data-arg="${esc(r.label)}">${r.label}</button>`).join('')}</div>
        <textarea rows="2" maxlength="200" placeholder="Catatan tambahan (opsional)" data-f="rnote">${esc(ret.note)}</textarea>
        <small>${sellerFault ? `Dana ${rupiah(order.total)} (termasuk ongkir) kembali ke saldo.` : `Dana ${rupiah(Math.max(0, order.total - (order.shipFee || 0)))} (tanpa ongkir) kembali ke saldo.`}</small>
        <div class="return-actions"><button type="button" data-act="return-cancel">Batal</button><button type="button" class="primary" data-act="return-submit">Kirim pengajuan</button></div></div>`;
    } else {
      returnBlock = `<button class="order-action neutral" data-act="return-open" data-arg="${esc(order.id)}">Ajukan pengembalian</button>`;
    }
  }

  const cancelBlock = canCancelOrder(order, info)
    ? (S.cancelConfirmId === order.id
      ? `<div class="cancel-confirm" role="alertdialog" aria-label="Batalkan ${esc(order.id)}"><p>Yakin batalkan pesanan ${esc(order.id)}? Pesanan yang sudah dibatalkan tidak bisa dikembalikan.</p>
          <div><button data-act="cancel-no">Tidak</button><button class="danger" data-act="cancel-yes" data-arg="${esc(order.id)}">Ya, batalkan</button></div></div>`
      : `<button class="order-action" data-act="cancel-ask" data-arg="${esc(order.id)}">${icon('close', 16)} Batalkan pesanan</button>`)
    : '';

  return `<article class="order-card">
    <div class="order-head"><div><strong>${esc(order.id)}</strong><small>${esc(order.date)} · ${esc(order.method)}</small></div><span class="order-status${statusCls}">${statusTxt}</span></div>
    <div class="order-items">${order.items.map((it) => `<div><img src="${esc(it.image)}" alt=""><span>${esc(it.name)}${it.size ? ` · Ukuran ${esc(it.size)}` : ''}</span><small>${rupiah(it.price)}</small></div>`).join('')}</div>
    <div class="order-foot"><span>Total</span><strong>${rupiah(order.total)}</strong></div>
    ${order.cancelled ? `<p class="order-note cancelled">Dibatalkan ${esc(order.cancelledAt)}. ${esc(order.refundNote)}</p>` : ''}
    ${order.received && !order.returned ? `<p class="order-note">Diterima ${esc(order.receivedAt)}. Terima kasih sudah belanja di Vallzada!</p>` : ''}
    ${order.returned ? `<p class="order-note returned">Pengembalian diajukan ${esc(order.returned.date)} · ${esc(order.returned.reason)}. ${rupiah(order.returned.refund)} dikembalikan ke saldo.</p>` : ''}
    ${ratingBlock}${returnBlock}
    ${info && !order.cancelled ? `<button class="track-button" data-act="track" data-arg="${esc(order.id)}">${icon('truck', 18)}<span><small>${info.delivered ? 'Sudah tiba' : 'Estimasi tiba'}</small><strong>${esc(info.etaText)}</strong></span><em>Lacak ${icon('chevron', 14)}</em></button>` : ''}
    ${info && info.delivered && !order.received && !order.cancelled ? `<button class="order-action primary" data-act="received" data-arg="${esc(order.id)}">${icon('check', 17)} Pesanan diterima</button>` : ''}
    ${cancelBlock}
  </article>`;
}

function ordersSheet() {
  return `<div class="orders-sheet"><p class="eyebrow">Riwayat</p><h2>Pesanan saya</h2>
    ${S.orders.length ? `<div class="order-list">${S.orders.map(orderCard).join('')}</div>`
      : `<div class="empty-state compact"><span>${icon('receipt', 28)}</span><h3>Belum ada pesanan</h3><p>Pesanan yang kamu buat akan muncul di sini.</p><button data-act="start-shopping">Mulai belanja</button></div>`}
  </div>`;
}

function installSheet() {
  const ios = isIOS();
  const steps = ios
    ? ['Buka halaman ini di <b>Safari</b>, lalu ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas).',
       'Gulir dan pilih <b>Tambahkan ke Layar Utama</b>.',
       'Ketuk <b>Tambah</b>. Vallzada muncul di layar utama seperti aplikasi biasa.']
    : ['Buka menu browser (<b>⋮</b> di Chrome/Edge, atau ikon pasang di kolom alamat pada komputer).',
       'Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.',
       'Konfirmasi. Vallzada terbuka di jendelanya sendiri dan bisa dipakai offline.'];
  return `<div class="filter-sheet install-sheet"><p class="eyebrow">Aplikasi</p><h2>Pasang Vallzada</h2>
    <p class="form-intro">Akses lebih cepat dari layar utama, tampil layar penuh tanpa bilah browser, dan tetap terbuka saat sinyal lemah.</p>
    ${installSupported() ? '' : '<p class="install-note">Fitur pasang hanya aktif jika halaman dibuka lewat <b>https://</b> atau <b>localhost</b>. Saat dibuka langsung dari file (file://), browser tidak mengizinkannya.</p>'}
    <ol class="install-steps">${steps.map((t, n) => `<li><i>${n + 1}</i><span>${t}</span></li>`).join('')}</ol>
    <button class="checkout" data-act="close-sheet">Mengerti ${icon('check', 18)}</button>
  </div>`;
}

function filterSheet() {
  const df = S.draftFilters;
  const draftCount = applyProductFilters(baseList(), df).length;
  return `<div class="filter-sheet"><p class="eyebrow">Sesuaikan hasil</p><h2>Filter produk</h2>
    <div class="filter-group"><span class="filter-label">Urutkan</span>
      <div class="choice-grid">${[['popular', 'Paling populer'], ['low', 'Harga terendah'], ['high', 'Harga tertinggi']].map(([v, l]) =>
        `<button class="${df.sort === v ? 'selected' : ''}" data-act="draft-sort" data-arg="${v}">${l}${df.sort === v ? icon('check', 16) : ''}</button>`).join('')}</div></div>
    <div class="filter-group"><div class="range-heading"><span class="filter-label">Harga maksimal</span><strong>${rupiah(df.maxPrice)}</strong></div>
      <input class="price-range" type="range" min="500000" max="1500000" step="100000" value="${df.maxPrice}" data-f="range" aria-label="Harga maksimal">
      <div class="range-values"><span>Rp500rb</span><span>Rp1,5jt</span></div></div>
    <div class="filter-group"><span class="filter-label">Rating minimum</span>
      <div class="rating-choices">${[0, 4.7, 4.8, 4.9].map((r) =>
        `<button class="${df.minRating === r ? 'selected' : ''}" data-act="draft-rating" data-arg="${r}">${r === 0 ? 'Semua' : `${icon('star', 13, true)} ${r}+`}</button>`).join('')}</div></div>
    <div class="filter-actions"><button data-act="draft-reset">Reset</button>
      <button data-act="apply-filters" ${draftCount === 0 ? 'disabled' : ''}>${draftCount === 0 ? 'Tidak ada produk cocok' : `Tampilkan ${draftCount} produk`} ${icon('arrow', 17)}</button></div>
  </div>`;
}

function productSheet() {
  const p = S.selected;
  return `<img class="sheet-image" src="${p.image}" alt="${esc(p.name)}">
    <div class="sheet-copy">
      <div class="sheet-meta"><span>${p.category}</span><span>${icon('star', 13, true)} ${p.rating}</span></div>
      <h2>${esc(p.name)}</h2>
      <p>Material pilihan dengan desain timeless untuk menemani rutinitas harianmu.</p>
      <div class="color-row"><span>Warna</span><strong>${p.color}</strong></div>
      ${p.sizes ? `<div class="size-picker${S.sizeError ? ' error' : ''}">
        <div class="size-head"><span>Ukuran</span><small>${S.sizeError ? 'Pilih ukuran dulu' : S.selectedSize ? `Dipilih: ${S.selectedSize}` : p.category === 'Sepatu' ? 'Ukuran sepatu (EU)' : 'Ukuran pakaian'}</small></div>
        <div class="size-options" role="radiogroup" aria-label="Pilih ukuran">${p.sizes.map((s) => `<button type="button" role="radio" aria-checked="${S.selectedSize === s}" class="${S.selectedSize === s ? 'selected' : ''}" data-act="size" data-arg="${s}">${s}</button>`).join('')}</div></div>` : ''}
      <div class="sheet-action"><div><small>Harga</small><strong>${rupiah(p.price)}</strong></div>
        <button data-act="add-selected">${icon('bag', 19)} Tambah ke tas</button></div>
    </div>`;
}

function cartSheet() {
  const d = derived(), step = S.checkoutStep, a = S.address;
  const progress = (d.cartProducts.length > 0 || step === 3)
    ? `<ol class="checkout-progress" aria-label="Progres checkout, langkah ${step + 1} dari ${checkoutSteps.length}" style="--progress: ${step / (checkoutSteps.length - 1)}">
        ${checkoutSteps.map(([label, ic], i) => {
          const done = i < step || step === 3, canGoBack = i < step && step < 3;
          const state = done ? 'complete' : i === step ? 'current' : '';
          return `<li class="${state}" ${i === step ? 'aria-current="step"' : ''}><button type="button" ${canGoBack ? '' : 'disabled'} data-act="goto-step" data-arg="${i}"><span>${done ? icon('check', 15) : icon(ic, 15)}</span><small>${label}</small></button></li>`;
        }).join('')}</ol>` : '';

  let content = '';
  if (step === 0) {
    content = `<header class="cart-head"><div><p class="eyebrow">Pesananmu</p><h2>Tas belanja</h2></div>
      <span class="cart-count" aria-label="${S.cart.length} item">${S.cart.length} item</span></header>
      ${d.cartProducts.length ? `
        <ul class="cart-list">${d.cartProducts.map((p, i) => `<li class="cart-item"><img src="${p.image}" alt="${esc(p.name)}">
          <div class="cart-info"><small>${p.category}</small><h3>${esc(p.name)}</h3>${p.size ? `<span class="cart-size">Ukuran ${esc(p.size)}</span>` : ''}</div>
          <div class="cart-side"><strong>${rupiah(p.price)}</strong>
            <button class="cart-remove" data-act="remove" data-arg="${i}" aria-label="Hapus ${esc(p.name)} dari tas">${icon('trash', 15)}<span>Hapus</span></button></div></li>`).join('')}</ul>
        <section class="cart-summary" aria-label="Ringkasan pesanan">
          <div class="cart-total"><span>Subtotal (${d.cartProducts.length} produk)</span><strong>${rupiah(d.subtotal)}</strong></div>
          <p class="cart-note">Ongkos kirim dihitung setelah kamu memilih kota dan kecamatan.</p></section>
        <p class="cart-trust">${icon('shield', 16)} Transaksi aman &amp; pengembalian 7 hari</p>
        <button class="checkout" data-act="goto-step" data-arg="1">Lanjut checkout ${icon('arrow', 18)}</button>`
        : `<div class="empty-state compact"><span>${icon('bag', 28)}</span><h3>Tasmu masih kosong</h3><p>Produk pilihanmu akan muncul di sini.</p></div>`}`;
  } else if (step === 1) {
    content = `<form class="address-form" data-form="checkout-address" novalidate>
      <button type="button" class="step-back" data-act="goto-step" data-arg="0">${icon('back', 17)} Kembali ke tas</button>
      <p class="eyebrow">Langkah 2 dari 4</p><h2>Alamat pengiriman</h2>
      <p class="form-intro">Pastikan detailnya benar agar pesanan tiba tanpa kendala.</p>
      ${addressFields()}
      <button class="checkout field-wide" type="submit">Validasi &amp; lanjutkan ${icon('arrow', 18)}</button></form>`;
  } else if (step === 2) {
    const eta = previewEta(a.city, S.now), pm = S.paymentMethod;
    const options = [
      ['saldo', 'Saldo', S.balance >= d.total ? `Tersedia ${rupiah(S.balance)}` : `Saldo ${rupiah(S.balance)} · kurang ${rupiah(d.total - S.balance)}`],
      ['combo', 'Saldo + Transfer bank', d.comboAvailable ? `Saldo ${rupiah(d.comboSaldo)} + transfer ${rupiah(d.comboBank)}` : S.balance <= 0 ? 'Isi saldo dulu untuk kombinasi' : 'Saldo sudah cukup, pakai Saldo saja'],
      ['bank', 'Transfer bank', 'Verifikasi otomatis'],
      ['card', 'Kartu debit/kredit', 'Visa atau Mastercard'],
      ['cod', 'Bayar di tempat', 'Bayar saat pesanan tiba'],
    ];
    content = `<div class="payment-step">
      <button class="step-back" data-act="goto-step" data-arg="1">${icon('back', 17)} Ubah alamat</button>
      <p class="eyebrow">Langkah 3 dari 4</p><h2>Pembayaran</h2>
      <div class="delivery-summary"><span>${icon('truck', 20)}</span>
        <div><small>Dikirim ke</small><strong>${esc(a.name)}</strong><p>${esc(a.address)}, Kec. ${esc(a.district)}, ${esc(a.city)} ${esc(a.postalCode)}</p></div>
        <button data-act="goto-step" data-arg="1">Ubah</button></div>
      <div class="eta-card compact"><span>${icon('truck', 18)}</span>
        <div><small>Estimasi tiba · ${esc(eta.zoneLabel)}</small><strong>${esc(eta.text)}</strong><p>${esc(eta.note)}</p></div></div>
      <span class="filter-label">Pilih metode pembayaran</span>
      <div class="payment-options">${options.map(([v, title, desc]) => {
        const lacking = v === 'saldo' && S.balance < d.total, comboOff = v === 'combo' && !d.comboAvailable;
        return `<button class="${pm === v ? 'selected' : ''} ${lacking ? 'insufficient' : ''} ${comboOff ? 'unavailable' : ''}" ${comboOff ? 'disabled' : ''} data-act="pay" data-arg="${v}">
          <span>${icon(v === 'cod' ? 'truck' : v === 'saldo' || v === 'combo' ? 'wallet' : 'card', 19)}</span>
          <div><strong>${title}</strong><small>${esc(desc)}</small></div><i>${pm === v ? icon('check', 14) : ''}</i></button>`;
      }).join('')}</div>
      ${pm === 'saldo' && S.balance < d.total ? `<button class="topup-link" data-act="topup-from-cart">${icon('plus', 15)} Isi saldo sekarang</button>` : ''}
      ${pm === 'combo' && d.comboAvailable ? `<div class="combo-split" aria-label="Rincian pembayaran kombinasi">
        <span><small>Dibayar dengan saldo</small><strong>${rupiah(d.comboSaldo)}</strong></span>
        <span><small>Transfer bank</small><strong>${rupiah(d.comboBank)}</strong></span>
        <p>Saldo terpakai penuh dulu, sisanya dibayar lewat transfer bank.</p></div>` : ''}
      <div class="cost-lines" aria-label="Rincian biaya">
        <span><small>Subtotal (${d.cartProducts.length} produk)</small><b>${rupiah(d.subtotal)}</b></span>
        <span><small>Ongkos kirim · ${esc(a.district)}</small><b>${rupiah(d.shippingFee)}</b></span></div>
      <div class="order-total"><span><small>Total pembayaran</small><strong>${rupiah(d.total)}</strong></span>
        <button class="checkout" data-act="place-order" ${(pm === 'saldo' && S.balance < d.total) || (pm === 'combo' && !d.comboAvailable) ? 'disabled' : ''}>Buat pesanan ${icon('arrow', 18)}</button></div>
    </div>`;
  } else {
    const o = S.orders[0], t = o ? trackingOf(o, S.now) : null;
    content = `<div class="checkout-success"><span>${icon('check', 32)}</span><p class="eyebrow">Pembayaran diproses</p><h2>Pesanan berhasil dibuat</h2>
      <p>Terima kasih, ${esc(a.name)}. Kami akan mengirim pembaruan status pesanan ke nomor ${esc(a.phone)}.</p>
      <div>${icon('truck', 20)}<span><small>Estimasi tiba</small><strong>${esc(t ? t.etaText : '-')}</strong></span></div>
      ${o && o.createdAt ? `<button class="checkout" data-act="track" data-arg="${esc(o.id)}">Lacak pesanan ${icon('map', 18)}</button>` : ''}
      <button class="success-secondary" data-act="keep-shopping">Lanjut belanja</button></div>`;
  }
  return `<div class="cart-sheet">${progress}${content}</div>`;
}

function sheetContent() {
  if (S.profileSheet === 'edit') return editProfileSheet();
  if (S.profileSheet === 'address') return addressSheet();
  if (S.profileSheet === 'wallet') return walletSheet();
  if (S.profileSheet === 'track') return trackSheet();
  if (S.profileSheet === 'orders') return ordersSheet();
  if (S.profileSheet === 'install') return installSheet();
  if (S.filterOpen) return filterSheet();
  if (S.selected) return productSheet();
  return cartSheet();
}

function splash() {
  if (S.splash === 'gone') return '';
  return `<div class="splash${S.splash === 'leaving' ? ' leaving' : ''}" role="status" aria-label="Memuat Vallzada" data-act="skip-splash">
    <div class="splash-glow"></div>
    <div class="splash-mark"><span class="splash-ring"></span>${icon('bag', 34)}</div>
    <h2 class="splash-title">${'Vallzada'.split('').map((c, i) => `<span style="animation-delay: ${450 + i * 55}ms">${c}</span>`).join('')}</h2>
    <p class="splash-tagline">Koleksi pilihan untukmu</p>
    <div class="splash-progress"><i></i></div></div>`;
}

function App() {
  const d = derived();
  const anySheet = S.selected || S.cartOpen || S.filterOpen || S.profileSheet;
  const navItems = [['Beranda', 'home'], ['Kategori', 'grid'], ['Favorit', 'heart'], ['Tas', 'bag'], ['Profil', 'user']];
  return `<div class="app-canvas">
    <main class="phone-shell${S.splash === 'gone' ? ' app-ready' : ''}">
      ${splash()}
      <div class="content-scroll">
        <header class="topbar">
          <button class="location-button" data-act="location"><span class="location-icon">${icon('map', 18)}</span><span><small>Dikirim ke</small><strong>${esc(S.profile.city)}</strong></span></button>
          <button class="icon-button" aria-label="Notifikasi" data-act="bell">${icon('bell')}<span class="notification-dot"></span></button>
        </header>
        ${S.activeNav === 'Profil' ? profileView() : homeView()}
      </div>

      <nav class="bottom-nav" aria-label="Navigasi utama">
        ${navItems.map(([label, ic]) => `<button class="${S.activeNav === label ? 'active' : ''}" data-act="nav" data-arg="${label}" aria-label="${label}">
          <span class="nav-icon">${icon(ic, 22, S.activeNav === label && ['home', 'heart'].includes(ic))}
            ${label === 'Tas' && S.cart.length > 0 ? `<i data-key="badge-${S.cart.length}" class="badge-pop" aria-label="${S.cart.length} item di tas">${S.cart.length > 9 ? '9+' : S.cart.length}</i>` : ''}</span>
          <small>${label}</small></button>`).join('')}
      </nav>

      ${S.toast ? `<div class="toast" role="status">${esc(S.toast)}</div>` : ''}

      ${anySheet ? `<div class="sheet-backdrop" data-act="backdrop">
        <section class="bottom-sheet ${S.filterOpen || S.profileSheet ? 'filter-sheet-wrap' : ''}" aria-modal="true" role="dialog">
          <div class="sheet-handle"></div>
          <button class="sheet-close" data-act="close-sheet" aria-label="Tutup">${icon('close', 20)}</button>
          ${sheetContent()}
        </section></div>` : ''}
    </main>
  </div>`;
}

/* ================= Render: morph DOM ================= */
const ROOT = document.getElementById('root');

function syncAttrs(from, to) {
  for (const { name } of [...from.attributes]) if (!to.hasAttribute(name)) from.removeAttribute(name);
  for (const { name, value } of [...to.attributes]) if (from.getAttribute(name) !== value) from.setAttribute(name, value);
}

function morphChildren(from, to) {
  const a = [...from.childNodes], b = [...to.childNodes];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i], y = b[i];
    if (!y) { from.removeChild(x); continue; }
    if (!x) { from.appendChild(y); continue; }
    const differs = x.nodeType !== y.nodeType || x.nodeName !== y.nodeName ||
      (x.nodeType === 1 && x.getAttribute('data-key') !== y.getAttribute('data-key'));
    if (differs) { from.replaceChild(y, x); continue; }
    if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; }
    syncAttrs(x, y);
    const tag = x.nodeName;
    if (tag === 'TEXTAREA') {
      if (x.value !== y.textContent) x.value = y.textContent;
    } else {
      morphChildren(x, y);
      if (tag === 'INPUT') {
        const v = y.getAttribute('value') ?? '';
        if (x.value !== v) x.value = v;
      } else if (tag === 'SELECT') {
        const v = y.getAttribute('data-value') ?? '';
        if (x.value !== v) x.value = v;
      }
    }
  }
}

function render() {
  persist();
  const tpl = document.createElement('template');
  tpl.innerHTML = App();
  morphChildren(ROOT, tpl.content);
}

/* ================= Event ================= */
const A = {
  nav: (el) => handleNav(el.dataset.arg),
  location: () => notify(`Lokasi pengiriman: ${S.profile.city}`),
  bell: () => notify('Tidak ada notifikasi baru'),
  'clear-query': () => { S.query = ''; render(); },
  'open-filters': openFilters,
  promo: () => { S.category = 'Semua'; notify('Koleksi promo ditampilkan'); },
  'set-category': (el) => { S.category = el.dataset.arg; render(); },
  'clear-sort': () => { S.filters = { ...S.filters, sort: 'popular' }; render(); },
  'clear-price': () => { S.filters = { ...S.filters, maxPrice: defaultFilters.maxPrice }; render(); },
  'clear-rating': () => { S.filters = { ...S.filters, minRating: 0 }; render(); },
  'clear-filters': () => { S.filters = { ...defaultFilters }; render(); },
  'reset-all': () => { S.query = ''; S.category = 'Semua'; S.activeNav = 'Beranda'; S.filters = { ...defaultFilters }; render(); },
  fav: (el) => toggleFavorite(+el.dataset.arg),
  add: (el) => addToCart(+el.dataset.arg),
  'open-product': (el) => openProduct(+el.dataset.arg),
  'close-sheet': closeSheet,
  backdrop: (el, e) => { if (e.target === el) closeSheet(); },
  'skip-splash': () => setSplash('leaving'),
  // profil & saldo
  'edit-profile': openEditProfile,
  'open-wallet': openWallet,
  'open-orders': () => { S.profileSheet = 'orders'; render(); },
  'open-address': openAddressSheet,
  'toggle-pref': (el) => togglePref(el.dataset.arg, el.dataset.label),
  install: installApp,
  'install-dismiss': () => { S.install.dismissed = true; saveStored('installDismissed', true); render(); },
  preset: (el) => { S.topUpValue = el.dataset.arg; S.topUpError = ''; render(); },
  // filter
  'draft-sort': (el) => { S.draftFilters = { ...S.draftFilters, sort: el.dataset.arg }; render(); },
  'draft-rating': (el) => { S.draftFilters = { ...S.draftFilters, minRating: Number(el.dataset.arg) }; render(); },
  'draft-reset': () => { S.draftFilters = { ...defaultFilters }; render(); },
  'apply-filters': applyFilters,
  // produk
  size: (el) => { S.selectedSize = el.dataset.arg; S.sizeError = false; render(); },
  'add-selected': () => {
    const p = S.selected;
    if (p.sizes && !S.selectedSize) { S.sizeError = true; render(); return; }
    const size = p.sizes ? S.selectedSize : undefined;
    S.selected = null;
    addToCart(p.id, size);
  },
  // tas & checkout
  remove: (el) => { S.cart = S.cart.filter((_, i) => i !== +el.dataset.arg); render(); },
  'goto-step': (el) => { S.checkoutStep = +el.dataset.arg; render(); },
  pay: (el) => { S.paymentMethod = el.dataset.arg; render(); },
  'topup-from-cart': () => { S.cartOpen = false; S.checkoutStep = 0; openWallet(); },
  'place-order': completeOrder,
  'keep-shopping': () => { S.cartOpen = false; S.checkoutStep = 0; render(); },
  // pesanan
  track: (el) => openTracking(el.dataset.arg),
  'sim-advance': (el) => { const o = S.orders.find((x) => x.id === el.dataset.arg); if (o) patchOrder(o.id, { simOffsetMs: (o.simOffsetMs || 0) + SIM_STEP_MS }); render(); },
  'sim-reset': (el) => { patchOrder(el.dataset.arg, { simOffsetMs: 0 }); render(); },
  received: (el) => confirmReceived(el.dataset.arg),
  rate: (el) => {
    const id = el.dataset.arg, cur = S.ratingDrafts[id];
    S.ratingDrafts = { ...S.ratingDrafts, [id]: { stars: Number(el.dataset.n), text: cur ? cur.text : '' } };
    render();
  },
  'submit-rating': (el) => submitRating(el.dataset.arg),
  'return-open': (el) => { S.returnDraft = { orderId: el.dataset.arg, reason: RETURN_REASONS[0].label, note: '' }; render(); },
  'return-reason': (el) => { S.returnDraft = { ...S.returnDraft, reason: el.dataset.arg }; render(); },
  'return-cancel': () => { S.returnDraft = null; render(); },
  'return-submit': submitReturn,
  'cancel-ask': (el) => { S.cancelConfirmId = el.dataset.arg; render(); },
  'cancel-no': () => { S.cancelConfirmId = null; render(); },
  'cancel-yes': (el) => cancelOrder(el.dataset.arg),
  'start-shopping': () => { S.activeNav = 'Beranda'; closeSheet(); },
};

ROOT.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || !ROOT.contains(el) || el.disabled) return;
  const fn = A[el.dataset.act];
  if (fn) fn(el, e);
});

ROOT.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target.dataset.form;
  if (form === 'profile') saveProfile();
  else if (form === 'address') saveAddress();
  else if (form === 'checkout-address') validateAddress();
  else if (form === 'wallet') submitTopUp();
});

ROOT.addEventListener('input', (e) => {
  const el = e.target, f = el.dataset.f;
  if (!f) return;
  const [kind, ...rest] = f.split('.');
  const key = rest.join('.');
  if (kind === 'query') { S.query = el.value; render(); }
  else if (kind === 'addr') updateAddress(key, key === 'postalCode' ? el.value.replace(/\D/g, '') : el.value);
  else if (kind === 'prof') updateDraft(key, el.value);
  else if (kind === 'topup') changeTopUp(el.value);
  else if (kind === 'range') { S.draftFilters = { ...S.draftFilters, maxPrice: Number(el.value) }; render(); }
  else if (kind === 'rtext') {
    const cur = S.ratingDrafts[key];
    S.ratingDrafts = { ...S.ratingDrafts, [key]: { stars: cur ? cur.stars : 0, text: el.value } };
    render();
  } else if (kind === 'rnote') { S.returnDraft = { ...S.returnDraft, note: el.value }; render(); }
});

ROOT.addEventListener('focusout', (e) => {
  const f = e.target.dataset && e.target.dataset.f;
  if (!f) return;
  const [kind, key] = f.split('.');
  if (kind === 'addr') blurAddress(key);
  else if (kind === 'prof') blurDraft(key);
});

/* ================= Mulai ================= */
setInterval(() => { S.now = Date.now(); render(); }, 30000);
render();
setSplash('show');