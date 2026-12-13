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

const products = [
  { id: 1, name: 'Terra Loafers', category: 'Sepatu', price: 749000, rating: 4.9, color: 'Cokelat', sizes: SHOE_SIZES,
    image: 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&w=700&q=85' },
  { id: 2, name: 'Sora Headphones', category: 'Audio', price: 1299000, rating: 4.8, color: 'Hitam',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=700&q=85' },
  { id: 3, name: 'Nara Shoulder Bag', category: 'Aksesori', price: 899000, rating: 4.7, color: 'Beige',
    image: 'https://images.unsplash.com/photo-1786872814428-1f0d8d685217?auto=format&fit=crop&w=700&q=85' },
  { id: 4, name: 'Loom Knit Vest', category: 'Pakaian', price: 489000, rating: 4.8, color: 'Oat', sizes: CLOTHING_SIZES,
    image: 'https://images.unsplash.com/photo-1609838910949-e7928cc5f5ee?auto=format&fit=crop&w=700&q=85' },
];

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
  shoe: '<path d="M3 14c4 0 6-5 6-9h4c0 5 4 7 8 8v5H3v-4Z"/>',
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
  const order = S.orders.find((o) => o.id === S.