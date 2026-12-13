/* Tarif ongkir per kota/kecamatan dari Gudang Jakarta.
   Catatan: file desain (shipping.ts) hanya berisi contoh dan komentar "...",
   jadi daftar kota & kecamatan di bawah dilengkapi sendiri sebagai data demo. */
const REMOTE_SURCHARGE = 4000;

const CITIES = [
  // Jabodetabek
  { name: 'Jakarta Selatan', fee: 9000, districts: ['Tebet', 'Setiabudi', 'Pasar Minggu', 'Kebayoran Baru', 'Kebayoran Lama', 'Cilandak', 'Mampang Prapatan', 'Pancoran'], remote: ['Jagakarsa'] },
  { name: 'Jakarta Pusat', fee: 9000, districts: ['Menteng', 'Tanah Abang', 'Gambir', 'Senen', 'Kemayoran', 'Cempaka Putih'] },
  { name: 'Jakarta Barat', fee: 9000, districts: ['Kebon Jeruk', 'Grogol Petamburan', 'Palmerah', 'Kembangan', 'Tambora'], remote: ['Cengkareng'] },
  { name: 'Jakarta Timur', fee: 9000, districts: ['Matraman', 'Jatinegara', 'Duren Sawit', 'Cakung', 'Pulogadung'], remote: ['Cipayung'] },
  { name: 'Jakarta Utara', fee: 9000, districts: ['Kelapa Gading', 'Tanjung Priok', 'Pademangan', 'Penjaringan'], remote: ['Cilincing'] },
  { name: 'Kota Tangerang Selatan', fee: 11000, districts: ['Serpong', 'Pondok Aren', 'Ciputat', 'Pamulang'], remote: ['Setu'] },
  { name: 'Kota Tangerang', fee: 11000, districts: ['Cipondoh', 'Karawaci', 'Ciledug', 'Tangerang'], remote: ['Benda'] },
  { name: 'Kota Bekasi', fee: 11000, districts: ['Bekasi Selatan', 'Bekasi Barat', 'Bekasi Timur', 'Bekasi Utara', 'Jatiasih'], remote: ['Mustika Jaya'] },
  { name: 'Kota Depok', fee: 11000, districts: ['Beji', 'Pancoran Mas', 'Sukmajaya', 'Cimanggis'], remote: ['Sawangan'] },
  { name: 'Kota Bogor', fee: 13000, districts: ['Bogor Tengah', 'Bogor Barat', 'Tanah Sareal', 'Bogor Timur'], remote: ['Bogor Selatan'] },
  { name: 'Kabupaten Bogor', fee: 15000, districts: ['Cibinong', 'Citeureup', 'Gunung Putri', 'Babakan Madang'], remote: ['Jonggol'] },
  // Pulau Jawa
  { name: 'Kota Bandung', fee: 20000, districts: ['Coblong', 'Cicendo', 'Sukajadi', 'Lengkong', 'Bandung Wetan'], remote: ['Cibiru'] },
  { name: 'Kota Cimahi', fee: 21000, districts: ['Cimahi Utara', 'Cimahi Tengah', 'Cimahi Selatan'] },
  { name: 'Kota Cirebon', fee: 22000, districts: ['Kejaksan', 'Lemahwungkuk', 'Harjamukti', 'Kesambi'] },
  { name: 'Kota Semarang', fee: 24000, districts: ['Semarang Tengah', 'Candisari', 'Gajahmungkur', 'Banyumanik'], remote: ['Mijen'] },
  { name: 'Kota Surakarta', fee: 26000, districts: ['Laweyan', 'Banjarsari', 'Jebres', 'Serengan', 'Pasar Kliwon'] },
  { name: 'Kota Yogyakarta', fee: 26000, districts: ['Gondokusuman', 'Umbulharjo', 'Mergangsan', 'Jetis', 'Kotagede'] },
  { name: 'Kabupaten Sleman', fee: 27000, districts: ['Depok', 'Mlati', 'Ngaglik', 'Gamping'], remote: ['Cangkringan'] },
  { name: 'Kota Surabaya', fee: 28000, districts: ['Gubeng', 'Tegalsari', 'Sukolilo', 'Wonokromo', 'Rungkut'], remote: ['Benowo'] },
  { name: 'Kabupaten Sidoarjo', fee: 29000, districts: ['Sidoarjo', 'Waru', 'Gedangan', 'Buduran'], remote: ['Tulangan'] },
  { name: 'Kota Malang', fee: 30000, districts: ['Klojen', 'Lowokwaru', 'Blimbing', 'Sukun'], remote: ['Kedungkandang'] },
  // Sumatera
  { name: 'Kota Bandar Lampung', fee: 32000, districts: ['Tanjung Karang Pusat', 'Kedaton', 'Rajabasa', 'Sukarame'], remote: ['Teluk Betung Timur'] },
  { name: 'Kota Palembang', fee: 36000, districts: ['Ilir Timur I', 'Sukarami', 'Kemuning', 'Sako'], remote: ['Gandus'] },
  { name: 'Kota Padang', fee: 40000, districts: ['Padang Barat', 'Padang Timur', 'Nanggalo', 'Kuranji'], remote: ['Bungus Teluk Kabung'] },
  { name: 'Kota Pekanbaru', fee: 40000, districts: ['Sukajadi', 'Tampan', 'Bukit Raya', 'Marpoyan Damai'], remote: ['Rumbai'] },
  { name: 'Kota Batam', fee: 42000, districts: ['Batam Kota', 'Lubuk Baja', 'Nongsa', 'Sekupang'], remote: ['Galang'] },
  { name: 'Kota Medan', fee: 44000, districts: ['Medan Baru', 'Medan Petisah', 'Medan Johor', 'Medan Selayang'], remote: ['Medan Belawan'] },
  { name: 'Kota Banda Aceh', fee: 48000, districts: ['Baiturrahman', 'Kuta Alam', 'Syiah Kuala'], remote: ['Meuraxa'] },
  // Bali & Nusa Tenggara
  { name: 'Kota Denpasar', fee: 38000, districts: ['Denpasar Selatan', 'Denpasar Barat', 'Denpasar Timur', 'Denpasar Utara'] },
  { name: 'Kabupaten Badung', fee: 40000, districts: ['Kuta', 'Kuta Selatan', 'Kuta Utara', 'Mengwi'], remote: ['Petang'] },
  { name: 'Kota Mataram', fee: 46000, districts: ['Mataram', 'Cakranegara', 'Ampenan', 'Selaparang'], remote: ['Sekarbela'] },
  { name: 'Kota Kupang', fee: 56000, districts: ['Oebobo', 'Kelapa Lima', 'Kota Raja', 'Maulafa'], remote: ['Alak'] },
  // Kalimantan
  { name: 'Kota Pontianak', fee: 44000, districts: ['Pontianak Kota', 'Pontianak Selatan', 'Pontianak Barat', 'Pontianak Utara'], remote: ['Pontianak Tenggara'] },
  { name: 'Kota Banjarmasin', fee: 46000, districts: ['Banjarmasin Tengah', 'Banjarmasin Selatan', 'Banjarmasin Utara'], remote: ['Banjarmasin Barat'] },
  { name: 'Kota Balikpapan', fee: 50000, districts: ['Balikpapan Kota', 'Balikpapan Selatan', 'Balikpapan Tengah', 'Balikpapan Utara'], remote: ['Balikpapan Barat'] },
  { name: 'Kota Samarinda', fee: 50000, districts: ['Samarinda Ulu', 'Samarinda Ilir', 'Samarinda Kota', 'Sungai Kunjang'], remote: ['Samarinda Seberang'] },
  // Sulawesi
  { name: 'Kota Makassar', fee: 52000, districts: ['Panakkukang', 'Rappocini', 'Tamalate', 'Mamajang', 'Ujung Pandang'], remote: ['Biringkanaya'] },
  { name: 'Kota Manado', fee: 58000, districts: ['Wenang', 'Sario', 'Malalayang', 'Tikala'], remote: ['Bunaken'] },
  { name: 'Kota Palu', fee: 58000, districts: ['Palu Barat', 'Palu Timur', 'Palu Selatan', 'Palu Utara'], remote: ['Tawaeli'] },
  { name: 'Kota Kendari', fee: 58000, districts: ['Kendari', 'Mandonga', 'Kadia', 'Poasia'], remote: ['Nambo'] },
  // Maluku & Papua
  { name: 'Kota Ambon', fee: 72000, districts: ['Sirimau', 'Nusaniwe', 'Teluk Ambon'], remote: ['Leitimur Selatan'] },
  { name: 'Kota Ternate', fee: 74000, districts: ['Ternate Tengah', 'Ternate Selatan', 'Ternate Utara'], remote: ['Pulau Ternate'] },
  { name: 'Kota Sorong', fee: 82000, districts: ['Sorong', 'Sorong Timur', 'Sorong Barat'], remote: ['Klaurung'] },
  { name: 'Kota Jayapura', fee: 88000, districts: ['Jayapura Utara', 'Jayapura Selatan', 'Abepura', 'Heram'], remote: ['Muara Tami'] },
];

const CITY_NAMES = CITIES.map((c) => c.name);
const findCity = (name) => CITIES.find((c) => c.name === name);

const districtsOf = (cityName) => {
  const city = findCity(cityName);
  if (!city) return [];
  return [
    ...city.districts.map((name) => ({ name, surcharge: 0 })),
    ...(city.remote || []).map((name) => ({ name, surcharge: REMOTE_SURCHARGE })),
  ].sort((a, b) => a.name.localeCompare(b.name, 'id'));
};

const CITY_GROUPS = (() => {
  const groups = [];
  CITIES.forEach((city) => {
    const label = zoneLabelOf(detectZone(city.name));
    const g = groups.find((x) => x.label === label);
    if (g) g.cities.push(city); else groups.push({ label, cities: [city] });
  });
  return groups;
})();

const shippingQuote = (cityName, districtName) => {
  const city = findCity(cityName);
  if (!city) return null;
  const d = districtsOf(cityName).find((x) => x.name === districtName);
  if (!d) return null;
  return { base: city.fee, surcharge: d.surcharge, total: city.fee + d.surcharge };
};
