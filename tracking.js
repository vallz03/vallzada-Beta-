/* Estimasi tiba & pelacakan pesanan (simulasi, dihitung dari waktu pemesanan).
   Diporting dari tracking.ts pada desain. */
const ZONES = {
  jabodetabek: { label: 'Jabodetabek', minDays: 1, maxDays: 2, transitHub: 'Hub Sortir Jakarta',
    keywords: ['jakarta', 'bogor', 'depok', 'tangerang', 'bekasi', 'jabodetabek', 'bsd', 'cibubur'] },
  jawa: { label: 'Pulau Jawa', minDays: 2, maxDays: 3, transitHub: 'Hub Transit Cikampek',
    keywords: ['bandung', 'cimahi', 'cirebon', 'sukabumi', 'garut', 'tasikmalaya', 'karawang', 'purwakarta', 'subang', 'cianjur',
      'semarang', 'solo', 'surakarta', 'yogyakarta', 'jogja', 'sleman', 'bantul', 'magelang', 'salatiga', 'pekalongan',
      'tegal', 'purwokerto', 'kudus', 'surabaya', 'sidoarjo', 'malang', 'kediri', 'jember', 'madiun', 'banyuwangi',
      'gresik', 'serang', 'cilegon', 'banten', 'jawa'] },
  sumatera: { label: 'Sumatera', minDays: 3, maxDays: 5, transitHub: 'Hub Transit Bakauheni',
    keywords: ['medan', 'palembang', 'padang', 'pekanbaru', 'batam', 'lampung', 'jambi', 'bengkulu', 'aceh', 'pangkal pinang',
      'bangka', 'belitung', 'tanjung pinang', 'sumatera', 'sumatra', 'riau'] },
  baliNusa: { label: 'Bali & Nusa Tenggara', minDays: 4, maxDays: 6, transitHub: 'Hub Transit Surabaya',
    keywords: ['denpasar', 'bali', 'badung', 'gianyar', 'mataram', 'lombok', 'kupang', 'nusa tenggara', 'ntb', 'ntt', 'sumbawa', 'flores'] },
  kalimantan: { label: 'Kalimantan', minDays: 4, maxDays: 6, transitHub: 'Hub Transit Surabaya',
    keywords: ['pontianak', 'banjarmasin', 'banjarbaru', 'balikpapan', 'samarinda', 'palangkaraya', 'tarakan', 'kalimantan', 'ikn', 'nusantara'] },
  sulawesi: { label: 'Sulawesi', minDays: 5, maxDays: 7, transitHub: 'Hub Transit Makassar',
    keywords: ['makassar', 'manado', 'palu', 'kendari', 'gorontalo', 'mamuju', 'sulawesi', 'bitung', 'parepare'] },
  timur: { label: 'Maluku & Papua', minDays: 7, maxDays: 10, transitHub: 'Hub Transit Makassar',
    keywords: ['ambon', 'ternate', 'jayapura', 'sorong', 'manokwari', 'merauke', 'timika', 'papua', 'maluku'] },
  lainnya: { label: 'Wilayah lain', minDays: 3, maxDays: 5, transitHub: 'Hub Transit Regional', keywords: [] },
};

const zoneLabelOf = (key) => ZONES[key].label;

// Kalimantan dicek sebelum Bali: "Balikpapan" mengandung kata "bali".
const ZONE_ORDER = ['jabodetabek', 'jawa', 'sumatera', 'kalimantan', 'baliNusa', 'sulawesi', 'timur'];
const detectZone = (city) => {
  const text = city.toLowerCase();
  for (const key of ZONE_ORDER) {
    if (ZONES[key].keywords.some((word) => text.includes(word))) return key;
  }
  return 'lainnya';
};

// ---------- Hari kerja (Senin–Sabtu, batas pesan 15.00) ----------
const CUTOFF_HOUR = 15;
const HOUR = 3600000;

const startOfDay = (ms) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d; };
const isOperational = (d) => d.getDay() !== 0;

const nextOperationalDay = (from, includeSelf) => {
  const d = startOfDay(from.getTime());
  if (!includeSelf) d.setDate(d.getDate() + 1);
  while (!isOperational(d)) d.setDate(d.getDate() + 1);
  return d;
};

const addBusinessDays = (from, days) => {
  const d = startOfDay(from.getTime());
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    if (isOperational(d)) left -= 1;
  }
  return d;
};

const atHour = (day, hour) => { const d = new Date(day); d.setHours(hour, 0, 0, 0); return d.getTime(); };

const buildSchedule = (createdAt, city) => {
  const zoneKey = detectZone(city);
  const zone = ZONES[zoneKey];
  const created = new Date(createdAt);

  const afterCutoff = created.getHours() >= CUTOFF_HOUR || !isOperational(created);
  const processDay = nextOperationalDay(created, !afterCutoff);
  const processStart = afterCutoff ? atHour(processDay, 8) : createdAt;

  const packedAt = processStart + 3 * HOUR;
  const handoverAt = Math.max(processStart + 6 * HOUR, atHour(startOfDay(processStart), 17));
  const handoverDay = startOfDay(handoverAt);

  const etaFromDay = addBusinessDays(handoverDay, zone.minDays);
  const etaToDay = addBusinessDays(handoverDay, zone.maxDays);
  const expectedDay = addBusinessDays(handoverDay, Math.ceil((zone.minDays + zone.maxDays) / 2));
  const deliveredAt = atHour(expectedDay, 15);

  const span = deliveredAt - handoverAt;
  return {
    zone: zoneKey, zoneLabel: zone.label, createdAt, processStart, packedAt, handoverAt,
    originHubAt: handoverAt + span * 0.15,
    transitAt: handoverAt + span * 0.45,
    destHubAt: handoverAt + span * 0.75,
    outForDeliveryAt: Math.max(handoverAt + span * 0.9, deliveredAt - 5 * HOUR),
    deliveredAt,
    etaFrom: etaFromDay.getTime(),
    etaTo: etaToDay.getTime(),
    afterCutoff,
  };
};

// ---------- Format tanggal ----------
const dayFmt = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'short' });
const shortFmt = new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
const timeFmt = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

const formatDay = (ms) => dayFmt.format(ms);
const formatTime = (ms) => timeFmt.format(ms).replace(':', '.');
const formatEtaRange = (from, to) =>
  startOfDay(from).getTime() === startOfDay(to).getTime() ? formatDay(from) : `${shortFmt.format(from)} – ${shortFmt.format(to)}`;

// ---------- Status pelacakan ----------
const cityLabel = (city) => city.trim() || 'kota tujuan';

const getTracking = (input, now) => {
  const schedule = buildSchedule(input.createdAt, input.city);
  const effectiveNow = now + (input.simOffsetMs || 0);
  const zone = ZONES[schedule.zone];
  const destination = cityLabel(input.city);

  const raw = [
    { key: 'created', title: 'Pesanan dibuat', detail: 'Pesanan diterima oleh Vallzada', at: schedule.createdAt },
    { key: 'packed', title: 'Pesanan dikemas', detail: 'Gudang Vallzada, Jakarta Timur', at: schedule.packedAt },
    { key: 'handover', title: 'Diserahkan ke kurir', detail: 'Gudang Vallzada, Jakarta Timur', at: schedule.handoverAt },
    { key: 'originHub', title: 'Tiba di hub asal', detail: 'Hub Cakung, Jakarta', at: schedule.originHubAt },
    { key: 'transit', title: 'Dalam perjalanan antar hub', detail: zone.transitHub, at: schedule.transitAt },
    { key: 'destHub', title: 'Tiba di hub tujuan', detail: `Hub ${destination}`, at: schedule.destHubAt },
    { key: 'outForDelivery', title: 'Dibawa kurir ke alamatmu', detail: `Kurir area ${destination}`, at: schedule.outForDeliveryAt },
    { key: 'delivered', title: 'Pesanan tiba', detail: input.address || destination, at: schedule.deliveredAt },
  ];

  let currentIndex = 0;
  raw.forEach((stage, index) => { if (effectiveNow >= stage.at) currentIndex = index; });
  const delivered = currentIndex === raw.length - 1;
  const stages = raw.map((stage, index) => ({ ...stage, done: index <= currentIndex, current: index === currentIndex }));

  const span = schedule.deliveredAt - schedule.handoverAt;
  const routeProgress = effectiveNow <= schedule.handoverAt ? 0 : Math.min(1, (effectiveNow - schedule.handoverAt) / span);

  const current = stages[currentIndex];
  const location = delivered ? `Diterima di ${destination}` : current.detail;

  let etaHint;
  if (delivered) etaHint = `Tiba ${formatDay(schedule.deliveredAt)}, pukul ${formatTime(schedule.deliveredAt)}`;
  else if (schedule.afterCutoff && effectiveNow < schedule.processStart)
    etaHint = `Dipesan setelah pukul ${CUTOFF_HOUR}.00 atau hari Minggu, jadi mulai diproses ${formatDay(schedule.processStart)}`;
  else etaHint = `${zone.label}: ${zone.minDays}–${zone.maxDays} hari kerja sejak diserahkan ke kurir`;

  return {
    schedule, stages, currentIndex,
    statusLabel: delivered ? 'Selesai' : currentIndex < 2 ? 'Diproses' : 'Dikirim',
    location, delivered, routeProgress,
    etaText: delivered ? formatDay(schedule.deliveredAt) : formatEtaRange(schedule.etaFrom, schedule.etaTo),
    etaHint,
  };
};

// Estimasi untuk pesanan yang AKAN dibuat (langkah pembayaran)
const previewEta = (city, now) => {
  const schedule = buildSchedule(now, city);
  const zone = ZONES[schedule.zone];
  return {
    text: formatEtaRange(schedule.etaFrom, schedule.etaTo),
    zoneLabel: zone.label,
    note: schedule.afterCutoff
      ? `Dipesan sekarang, diproses ${formatDay(schedule.processStart)} (batas pesan pukul ${CUTOFF_HOUR}.00, Senin–Sabtu)`
      : `${zone.minDays}–${zone.maxDays} hari kerja sejak pesanan diserahkan ke kurir hari ini`,
  };
};

// Kurva bezier kubik untuk jalur ilustrasi di kartu peta (viewBox 320x150)
const ROUTE_POINTS = [[28, 112], [100, 22], [220, 134], [292, 40]];
const routePoint = (t) => {
  const [p0, p1, p2, p3] = ROUTE_POINTS;
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  return [x, y];
};
