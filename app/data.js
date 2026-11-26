// NusaData — verified Indonesia statistics.
// Every figure below was checked against an official release before it was written
// here (Badan Pusat Statistik / BPS, unless a line says otherwise). Nothing here is
// estimated: a figure with no source was left out. See #/sumber for the full list.
//
// Units: population in millions of people unless "ribu" is stated; money in rupiah
// unless US$ is stated; rates in percent unless stated otherwise.

export const META = {
  siteName: 'NusaData',
  tagline: 'Angka resmi Indonesia, satu tempat.',
  updated: '26 November 2026',
  country: 'Indonesia',
  provinces: 38,
  landAreaKm2: 1890179.78,
  islands: 17380,
  languages: 718,
};

export const HEADLINE = [
  { key: 'pop', label: 'Penduduk', value: '281,6 jt', sub: 'pertengahan 2024 · +1,04% dari 2023', route: '#/penduduk' },
  { key: 'gdp', label: 'PDB 2025', value: 'Rp23.821,1 T', sub: 'harga berlaku · 2024: Rp22.139 T', route: '#/ekonomi' },
  { key: 'growth', label: 'Pertumbuhan ekonomi', value: '5,11%', sub: '2025 · 2024: 5,03%', route: '#/ekonomi' },
  { key: 'infl', label: 'Inflasi', value: '2,92%', sub: 'Des 2025 yoy · Des 2024: 1,57%', route: '#/harga' },
  { key: 'tpt', label: 'Pengangguran terbuka', value: '4,85%', sub: 'Agustus 2025 · Agustus 2024: 4,91%', route: '#/kerja' },
  { key: 'poor', label: 'Penduduk miskin', value: '8,25%', sub: 'September 2025 · 23,36 jt orang', route: '#/sejahtera' },
  { key: 'hdi', label: 'IPM', value: '76,59', sub: '2026 · 2024: 75,02', route: '#/manusia' },
];

// Population, mid-year, millions (BPS). 2025 is the BPS projection in
// Statistik Indonesia 2026, marked as a projection everywhere it appears.
export const POPULATION = [
  { year: 2015, value: 255.46 }, { year: 2016, value: 258.71 },
  { year: 2017, value: 261.89 }, { year: 2018, value: 265.02 },
  { year: 2019, value: 268.07 }, { year: 2020, value: 270.20 },
  { year: 2021, value: 272.68 }, { year: 2022, value: 275.77 },
  { year: 2023, value: 278.70 }, { year: 2024, value: 281.60 },
  { year: 2025, value: 284.44, projected: true },
];

// Real GDP growth, % yoy (BPS).
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

export const GDP_NOMINAL = [
  { year: 2023, value: 20892.4, perCapita: 75.0, perCapitaUsd: 4919.7 },
  { year: 2024, value: 22139.0, perCapita: 78.62, perCapitaUsd: 4960.33 },
  { year: 2025, value: 23821.1, perCapita: 83.7, perCapitaUsd: 5083.4 },
];

// GDP shares by field of business, 2024, % of GDP at current prices (BPS).
export const GDP_SECTORS = [
  { name: 'Industri pengolahan', share: 18.98, growth: 4.43 },
  { name: 'Perdagangan besar & eceran', share: 13.07, growth: 4.86 },
  { name: 'Pertanian, kehutanan & perikanan', share: 12.61, growth: 0.67 },
  { name: 'Konstruksi', share: 10.09, growth: null },
  { name: 'Pertambangan & penggalian', share: 9.15, growth: null },
  { name: 'Lainnya (12 lapangan usaha)', share: 36.10, growth: null },
];

// CPI inflation, December year-on-year, % (BPS). December 2025: CPI 109.92
// (December 2024: 106.80); core 2.38%, volatile food 6.21%.
export const INFLATION = [
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
  { year: 2025, value: 2.92 },
];

// Open unemployment rate (TPT), August, % (BPS).
export const UNEMPLOYMENT = [
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
  { year: 2025, value: 4.85 },
];

// Poverty rate, % of population (BPS, Susenas). March points, plus the
// September 2025 point (BPS BRS No. 19/02/Th. XXIX, 5 Feb 2026).
export const POVERTY = [
  { year: 2019, value: 9.41 }, { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 },
  { year: 2025, value: 8.47 },
  { label: 'Sep 2025', value: 8.25 },
];

// Gini ratio of expenditure (BPS, Susenas).
export const GINI = [
  { label: 'Sep 2019', value: 0.380 }, { label: 'Sep 2020', value: 0.385 },
  { label: 'Mar 2023', value: 0.388 }, { label: 'Mar 2024', value: 0.379 },
  { label: 'Sep 2024', value: 0.381 }, { label: 'Mar 2025', value: 0.375 },
  { label: 'Sep 2025', value: 0.363 },
];

// Human Development Index (BPS).
export const HDI = [
  { year: 2020, value: 72.81 }, { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 }, { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 }, { year: 2025, value: 75.90 },
  { year: 2026, value: 76.59 },
];

// Literacy rate, population 15+, % (BPS, Susenas).
export const LITERACY = [
  { year: 2021, value: 96.04 }, { year: 2022, value: 96.35 },
  { year: 2023, value: 96.53 }, { year: 2024, value: 96.67 },
  { year: 2025, value: 97.10 },
];

// Population by province, mid-year 2024, thousands of people (BPS).
// Share is each province's share of the 281,603.8 thousand national total.
// Density is people per km2 (BPS).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50345.2, density: 1359 },
  { name: 'Jawa Timur', pop: 41814.5, density: 870 },
  { name: 'Jawa Tengah', pop: 37892.3, density: 1104 },
  { name: 'Sumatera Utara', pop: 15588.5, density: 215 },
  { name: 'Banten', pop: 12431.4, density: 1329 },
  { name: 'DKI Jakarta', pop: 10684.9, density: 16165 },
  { name: 'Sulawesi Selatan', pop: 9463.4, density: 209 },
  { name: 'Lampung', pop: 9419.6, density: 281 },
  { name: 'Sumatera Selatan', pop: 8837.3, density: 102 },
  { name: 'Riau', pop: 6728.1, density: 75 },
  { name: 'Sumatera Barat', pop: 5836.2, density: 139 },
  { name: 'Kalimantan Barat', pop: 5695.5, density: 39 },
  { name: 'Nusa Tenggara Timur', pop: 5656.0, density: 122 },
  { name: 'Nusa Tenggara Barat', pop: 5646.0, density: 287 },
  { name: 'Aceh', pop: 5554.8, density: 98 },
  { name: 'Bali', pop: 4433.3, density: 793 },
  { name: 'Kalimantan Selatan', pop: 4273.4, density: 115 },
  { name: 'Kalimantan Timur', pop: 4045.9, density: 32 },
  { name: 'DI Yogyakarta', pop: 3759.5, density: 1186 },
  { name: 'Jambi', pop: 3724.3, density: 76 },
  { name: 'Sulawesi Tengah', pop: 3121.8, density: 51 },
  { name: 'Kalimantan Tengah', pop: 2809.7, density: 18 },
  { name: 'Sulawesi Tenggara', pop: 2793.1, density: 77 },
  { name: 'Sulawesi Utara', pop: 2701.8, density: 186 },
  { name: 'Kepulauan Riau', pop: 2183.3, density: 264 },
  { name: 'Bengkulu', pop: 2112.2, density: 105 },
  { name: 'Maluku', pop: 1945.6, density: 42 },
  { name: 'Kepulauan Bangka Belitung', pop: 1531.5, density: 92 },
  { name: 'Sulawesi Barat', pop: 1503.2, density: 91 },
  { name: 'Papua Tengah', pop: 1472.9, density: 24 },
  { name: 'Papua Pegunungan', pop: 1467.0, density: 29 },
  { name: 'Maluku Utara', pop: 1355.6, density: 41 },
  { name: 'Gorontalo', pop: 1227.8, density: 102 },
  { name: 'Papua', pop: 1060.6, density: 13 },
  { name: 'Kalimantan Utara', pop: 739.8, density: 11 },
  { name: 'Papua Barat Daya', pop: 627.1, density: 16 },
  { name: 'Papua Barat', pop: 578.7, density: 10 },
  { name: 'Papua Selatan', pop: 542.1, density: 5 },
];

export const NATIONAL_POP_2024 = 281603.8; // thousands

// Latest releases — each item names the release it comes from.
export const RELEASES = [
  { date: '5 Nov 2026', title: 'IPM 2026 mencapai 76,59', detail: 'Naik 0,69 poin dari 75,90 pada 2025. Umur harapan hidup 74,68 tahun.', source: 'BPS' },
  { date: '5 Nov 2026', title: 'TPT Agustus 2026 sebesar 4,75%', detail: 'Turun dari 4,85% pada Agustus 2025. Rata-rata upah buruh Rp3,42 jt/bulan.', source: 'BPS' },
  { date: '5 Feb 2026', title: 'Ekonomi 2025 tumbuh 5,11%', detail: 'PDB Rp23.821,1 triliun; PDB per kapita Rp83,7 jt (US$5.083,4).', source: 'BPS' },
  { date: '5 Feb 2026', title: 'Gini ratio September 2025 sebesar 0,363', detail: 'Turun 0,012 poin dari Maret 2025 (0,375) dan 0,018 poin dari September 2024 (0,381).', source: 'BPS' },
  { date: '5 Feb 2026', title: 'Tingkat kemiskinan September 2025 sebesar 8,25%', detail: 'Turun dari 8,47% pada Maret 2025. Jumlah penduduk miskin 23,36 jt orang; garis kemiskinan Rp641.443/kapita/bulan.', source: 'BPS' },
  { date: '5 Jan 2026', title: 'Inflasi Desember 2025 sebesar 2,92% yoy', detail: 'IHK 109,92. Inflasi inti 2,38%; volatile food 6,21%.', source: 'BPS' },
  { date: '25 Jul 2025', title: 'Tingkat kemiskinan Maret 2025 sebesar 8,47%', detail: 'Turun dari 8,57% pada September 2024. Jumlah penduduk miskin 23,85 jt orang.', source: 'BPS' },
  { date: '5 Feb 2025', title: 'Ekonomi 2024 tumbuh 5,03%', detail: 'PDB Rp22.139,0 triliun; PDB per kapita Rp78,62 jt (US$4.960,33).', source: 'BPS' },
  { date: '15 Jan 2025', title: 'Penduduk miskin September 2024 sebesar 8,57%', detail: 'Terendah sejak 1960. Garis kemiskinan Rp595.242/kapita/bulan.', source: 'BPS' },
];

export const SOURCES = [
  { figure: 'Jumlah penduduk 2015–2024 dan proyeksi 2025', source: 'BPS — Jumlah Penduduk menurut Provinsi; Statistik Indonesia 2026', note: 'Pertengahan tahun (Juni). 2025 adalah proyeksi.' },
  { figure: 'Pertumbuhan ekonomi 2015–2025', source: 'BPS — Berita Resmi Statistik PDB, rilis 5 Feb 2025 dan 5 Feb 2026', note: 'yoy, harga konstan 2010.' },
  { figure: 'PDB nominal dan PDB per kapita 2023–2025', source: 'BPS — rilis PDB 5 Feb 2025 dan 5 Feb 2026; Kemenko Perekonomian', note: 'Harga berlaku.' },
  { figure: 'Distribusi PDB menurut lapangan usaha 2024', source: 'BPS — konferensi pers PDB 2024, 5 Feb 2025', note: 'Lima lapangan usaha terbesar 63,90% dari PDB.' },
  { figure: 'Inflasi Desember yoy 2021–2025 dan IHK', source: 'BPS — Berita Resmi Statistik IHK Desember 2025, 5 Jan 2026; Bank Indonesia', note: 'IHK 2022=100. Sasaran inflasi Bank Indonesia 2,5% ± 1%.' },
  { figure: 'Tingkat pengangguran terbuka Agustus 2021–2025', source: 'BPS — Keadaan Ketenagakerjaan Indonesia Agustus 2024; rilis TPT 5 Nov 2025 dan 5 Nov 2026', note: 'TPT = penganggur / angkatan kerja.' },
  { figure: 'Tingkat kemiskinan Maret 2019–September 2025', source: 'BPS — Profil Kemiskinan di Indonesia, Susenas Maret dan September', note: 'Garis kemiskinan September 2025 Rp641.443/kapita/bulan; September 2024 Rp595.242.' },
  { figure: 'Gini ratio 2019–2025', source: 'BPS — Tingkat Ketimpangan Pengeluaran Penduduk, Susenas', note: 'Diukur dari pengeluaran, bukan pendapatan.' },
  { figure: 'IPM 2020–2026 dan komponennya', source: 'BPS — Indeks Pembangunan Manusia, rilis 15 Nov 2024, 5 Nov 2025, 5 Nov 2026', note: 'Kategori tinggi sejak 2022.' },
  { figure: 'Angka melek aksara 15+ 2021–2025', source: 'BPS — Indikator Kesejahteraan Rakyat; Statistik Pemuda Indonesia 2024', note: 'Susenas. Pemuda 15–24 tahun 2024: 99,79%.' },
  { figure: 'Penduduk menurut provinsi 2024', source: 'BPS — Jumlah Penduduk Menurut Provinsi di Indonesia 2024; Statistik Indonesia 2026', note: 'Pertengahan tahun. Kepadatan dari publikasi yang sama.' },
  { figure: 'Luas daratan, pulau, bahasa daerah', source: 'BPS — kanal resmi BPS', note: 'Luas daratan 1.890.179,78 km²; 17.380 pulau; 718 bahasa daerah.' },
  { figure: 'Pangsa penduduk Pulau Jawa 55,93%', source: 'Ditjen Dukcapil Kemendagri — Data Kependudukan Bersih Semester I 2024', note: 'Per Juni 2024.' },
];
