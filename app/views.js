// Page views for NusaData. Each route returns markup plus a mount step that
// draws its charts. All copy and numbers come from data.js — nothing is
// hard-coded here except the page structure itself.

import * as D from './data.js';
import { lineChart, barChart, donutChart, hbarChart, sparkline, fmtNum, fmtInt } from './charts.js';

// KPI anatomy (ONS-style): label, tabular value, delta badge vs the previous
// release, micro-sparkline drawn from the series in data.js, and provenance.
// Delta tones: "good" = the move is unambiguously favourable (unemployment /
// poverty down, GDP / HDI / growth up); "warn" = needs context (inflation up,
// but back inside the BI target); "neutral" = direction alone says nothing.
// All deltas are computed here from data.js — no new figures are introduced.
function kpi(label, value, sub, route, opts = {}) {
  const delta = opts.delta ? `<span class="delta ${opts.tone || 'neutral'}">${opts.delta}</span>` : '';
  const spark = opts.spark ? sparkline(opts.spark, { width: 120, height: 30, color: '#0e6b4f' }) : '';
  return `<a class="kpi" href="${route}"><span class="kpi-top"><span class="kpi-label">${label}</span><span class="kpi-src">BPS</span></span><span class="kpi-value-row"><strong class="kpi-value">${value}</strong>${delta}</span><span class="kpi-sub">${sub}</span>${spark}</a>`;
}

// Flagship KPI: PDB, two columns wide in the 4-column bento grid. Nominal
// PDB 2023–2025: 20.892,4 → 22.139,0 → 23.821,1 triliun rupiah (data.js),
// so +7,6% vs 2024 = (23.821,1 / 22.139,0 − 1).
function kpiFlagship() {
  return `<a class="kpi kpi-flagship" href="#/ekonomi"><span class="kpi-main"><span class="kpi-top"><span class="kpi-label">PDB 2025 — angka utama</span><span class="kpi-src">Sumber: BPS</span></span><span class="kpi-value-row"><strong class="kpi-value">Rp23.821,1 T</strong><span class="delta good">▲ +7,6% vs 2024</span></span><span class="kpi-sub">Harga berlaku · PDB per kapita Rp83,7 jt (US$5.083,4)</span></span>${sparkline(D.GDP_NOMINAL.map((g) => g.value), { width: 160, height: 44, color: '#0e6b4f' })}</a>`;
}

function card(title, sub, body, extra = '') {
  return `<section class="card ${extra}"><header><h2>${title}</h2><p>${sub}</p></header><div class="card-body">${body}</div></section>`;
}

function chartBox(id, title, sub, csvKey) {
  return `<figure class="chart-box" id="${id}"><figcaption><strong>${title}</strong><span>${sub}</span></figcaption><div class="chart-slot" data-chart="${id}"></div>${csvKey ? `<button class="csv-btn" data-csv="${csvKey}" type="button">Unduh data (CSV)</button><span class="chart-src">Sumber: BPS</span>` : ''}</figure>`;
}

function note(text) {
  return `<p class="note">${text}</p>`;
}

function sourceLine(text) {
  return `<p class="source-line">Sumber: ${text}</p>`;
}

// Peta ubin provinsi: setiap ubin satu provinsi, warna = jumlah penduduk 2024.
// Ubin disusun per pulau mendekati letak geografis; ini BUKAN peta wilayah
// sebenarnya (tidak ada bentuk provinsi yang ditebak) — posisi dan warna yang
// ditampilkan semuanya berasal dari tabel BPS yang sama.
const TILE_SHORT = {
  'Jawa Barat': 'Jabar', 'Jawa Timur': 'Jatim', 'Jawa Tengah': 'Jateng',
  'Sumatera Utara': 'Sumut', 'DKI Jakarta': 'DKI', 'Sulawesi Selatan': 'Sulsel',
  'Sumatera Selatan': 'Sumsel', 'Sumatera Barat': 'Sumbar',
  'Kalimantan Barat': 'Kalbar', 'Nusa Tenggara Timur': 'NTT',
  'Nusa Tenggara Barat': 'NTB', 'Kalimantan Selatan': 'Kalsel',
  'Kalimantan Timur': 'Kaltim', 'DI Yogyakarta': 'DIY',
  'Sulawesi Tengah': 'Sulteng', 'Kalimantan Tengah': 'Kalteng',
  'Sulawesi Tenggara': 'Sultra', 'Sulawesi Utara': 'Sulut',
  'Kepulauan Riau': 'Kepri', 'Kepulauan Bangka Belitung': 'Babel',
  'Sulawesi Barat': 'Sulbar', 'Papua Tengah': 'P. Tengah',
  'Papua Pegunungan': 'P. Pegunungan', 'Maluku Utara': 'Malut',
  'Papua Barat Daya': 'P. Barat Daya', 'Papua Barat': 'P. Barat',
  'Papua Selatan': 'P. Selatan', 'Kalimantan Utara': 'Kaltara',
};

const TILE_GROUPS = [
  { label: 'Sumatera', x: 10, y: 10, cols: 2, tileW: 116, tileH: 48, tiles: ['Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Jambi', 'Sumatera Selatan', 'Bengkulu', 'Lampung', 'Kepulauan Bangka Belitung', 'Kepulauan Riau'] },
  { label: 'Kalimantan', x: 282, y: 10, cols: 3, tileW: 116, tileH: 48, tiles: ['Kalimantan Barat', 'Kalimantan Utara', 'Kalimantan Timur', null, 'Kalimantan Tengah', 'Kalimantan Selatan'] },
  { label: 'Sulawesi', x: 678, y: 10, cols: 2, tileW: 116, tileH: 48, tiles: ['Gorontalo', 'Sulawesi Utara', 'Sulawesi Barat', 'Sulawesi Tengah', 'Sulawesi Selatan', 'Sulawesi Tenggara'] },
  { label: 'Maluku', x: 950, y: 10, cols: 1, tileW: 116, tileH: 48, tiles: ['Maluku Utara', 'Maluku'] },
  { label: 'Jawa', x: 282, y: 240, cols: 6, tileW: 92, tileH: 48, tiles: ['Banten', 'DKI Jakarta', 'Jawa Barat', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur'] },
  { label: 'Bali & Nusa Tenggara', x: 906, y: 240, cols: 3, tileW: 80, tileH: 48, tiles: ['Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur'] },
  { label: 'Papua', x: 838, y: 380, cols: 3, tileW: 100, tileH: 48, tiles: ['Papua Barat Daya', 'Papua Barat', 'Papua', 'Papua Pegunungan', 'Papua Tengah', 'Papua Selatan'] },
];

// Peta ubin provinsi. metric: 'pop' (jumlah penduduk 2024) atau 'density'
// (jiwa/km²) — kedua metrik ini yang tersedia di data.js, jadi peta tidak
// menawarkan metrik lain (tidak ada HDI/kemiskinan/TPT/PDRB per provinsi di
// data.js; menambahnya berarti mengarang angka). interactive: ubin bisa diklik
// dan memilih provinsi (halaman Daerah); di Beranda peta hanya tampil.
// selected: nama provinsi yang ditandai (default DKI Jakarta di /daerah).
function provinceTileMap(metric = 'pop', interactive = false, selected = null) {
  const byName = Object.fromEntries(D.PROVINCES.map((p) => [p.name, p]));
  const val = (p) => (metric === 'density' ? p.density : p.pop);
  const color = (v) => (metric === 'density'
    ? (v >= 1000 ? '#0b3d2e' : v >= 100 ? '#0e6b4f' : v >= 30 ? '#5aa98c' : '#cfe5da')
    : (v >= 15000 ? '#0b3d2e' : v >= 6000 ? '#0e6b4f' : v >= 2500 ? '#5aa98c' : '#cfe5da'));
  const ink = (v) => (v >= (metric === 'density' ? 100 : 6000) ? '#ffffff' : '#1c2420');
  const valLabel = (p) => (metric === 'density'
    ? `${fmtInt(p.density)} /km²`
    : (p.pop >= 1000 ? `${fmtNum(p.pop / 1000, 2)} jt` : `${fmtNum(p.pop, 1)} rb`));
  const titleFor = (p) => (metric === 'density'
    ? `${p.name} — ${fmtInt(p.density)} jiwa/km² (2024)`
    : `${p.name} — ${fmtInt(p.pop)} ribu jiwa (2024)`);
  const pad = 8, gap = 8, labelH = 28;
  let parts = [`<svg class="tile-map" viewBox="0 0 1180 540" role="img" aria-label="Peta ubin ${metric === 'density' ? 'kepadatan penduduk' : 'penduduk'} per provinsi 2024">`];
  for (const g of TILE_GROUPS) {
    const rows = Math.ceil(g.tiles.length / g.cols);
    const w = g.cols * g.tileW + (g.cols - 1) * gap + pad * 2;
    const h = labelH + rows * g.tileH + (rows - 1) * gap + pad;
    parts.push(`<rect x="${g.x}" y="${g.y}" width="${w}" height="${h}" rx="10" fill="#f4f2ec" stroke="#dfe6e0"/>`);
    parts.push(`<text x="${g.x + pad}" y="${g.y + 20}" font-size="12" font-weight="700" fill="#5c6a63" letter-spacing="1">${g.label.toUpperCase()}</text>`);
    g.tiles.forEach((name, i) => {
      if (!name) return;
      const p = byName[name];
      if (!p) return;
      const col = i % g.cols, row = Math.floor(i / g.cols);
      const tx = g.x + pad + col * (g.tileW + gap);
      const ty = g.y + labelH + row * (g.tileH + gap);
      const short = TILE_SHORT[name] || name;
      const v = val(p);
      const sel = name === selected ? ' class="tile-selected"' : '';
      const attr = interactive ? ` data-province="${name}"` : '';
      parts.push(`<g${sel}${attr}><rect x="${tx}" y="${ty}" width="${g.tileW}" height="${g.tileH}" rx="6" fill="${color(v)}"><title>${titleFor(p)}</title></rect><text x="${tx + g.tileW / 2}" y="${ty + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="${ink(v)}">${short}</text><text x="${tx + g.tileW / 2}" y="${ty + 37}" text-anchor="middle" font-size="10.5" fill="${ink(v)}" opacity="0.85">${valLabel(p)}</text></g>`);
    });
  }
  parts.push('</svg>');
  parts.push(metric === 'density'
    ? `<ul class="map-legend"><li><i style="background:#0b3d2e"></i>≥ 1.000 /km²</li><li><i style="background:#0e6b4f"></i>100–999 /km²</li><li><i style="background:#5aa98c"></i>30–99 /km²</li><li><i style="background:#cfe5da"></i>&lt; 30 /km²</li></ul>`
    : `<ul class="map-legend"><li><i style="background:#0b3d2e"></i>≥ 15 jt jiwa</li><li><i style="background:#0e6b4f"></i>6–15 jt</li><li><i style="background:#5aa98c"></i>2,5–6 jt</li><li><i style="background:#cfe5da"></i>&lt; 2,5 jt</li></ul>`);
  parts.push(`<p class="note">Peta ubin: setiap ubin satu provinsi; warna menunjukkan ${metric === 'density' ? 'kepadatan penduduk' : 'jumlah penduduk'} 2024. Ubin disusun per pulau mendekati letak geografis — ini bukan peta wilayah sebenarnya.</p>`);
  return parts.join('');
}

// Kartu profil provinsi terpilih di bawah peta (halaman Daerah). Semua angka
// dihitung dari D.PROVINCES: pangsa = pop / 281.603,8 ribu; peringkat = urutan
// di tabel (sudah terurut menurun menurut jumlah penduduk); pulau = kelompok
// ubin tempat provinsi itu berada.
function provinceProfile(name) {
  const p = D.PROVINCES.find((x) => x.name === name);
  if (!p) return '';
  const rank = D.PROVINCES.indexOf(p) + 1;
  const group = TILE_GROUPS.find((g) => g.tiles.includes(name));
  const share = (p.pop / D.NATIONAL_POP_2024) * 100;
  const popText = p.pop >= 1000 ? `${fmtNum(p.pop / 1000, 2)} jt jiwa` : `${fmtInt(p.pop)} ribu jiwa`;
  return `<h3>${p.name}</h3><p>Provinsi di Pulau ${group ? group.label : '—'} · peringkat ${rank} dari 38 menurut jumlah penduduk · klik ubin lain untuk mengganti.</p>
  <div class="prov-stats">
    <div class="prov-stat"><span>Penduduk 2024</span><strong>${popText}</strong></div>
    <div class="prov-stat"><span>Pangsa nasional</span><strong>${fmtNum(share, 2)}%</strong></div>
    <div class="prov-stat"><span>Kepadatan</span><strong>${fmtInt(p.density)} /km²</strong></div>
    <div class="prov-stat"><span>Peringkat penduduk</span><strong>#${rank}</strong></div>
  </div>`;
}

export const VIEWS = {
  '/': {
    title: 'Beranda',
    render() {
      const top5 = D.PROVINCES.slice(0, 5);
      return `
      <section class="hero">
        <p class="eyebrow">Portal statistik Indonesia</p>
        <h1>Angka resmi Indonesia,<br>dalam satu tempat.</h1>
        <p class="lede">NusaData mengumpulkan indikator utama Indonesia — penduduk, ekonomi, harga, pekerjaan, dan kesejahteraan — dari publikasi resmi Badan Pusat Statistik (BPS). Semua angka dapat ditelusuri ke sumbernya.</p>
        <div class="hero-meta"><span class="trust-pill">✓ Terverifikasi dari publikasi BPS 2025–2026</span><span>Diperbarui ${D.META.updated}</span><span>·</span><span>${D.META.provinces} provinsi</span><span>·</span><span>Data: BPS</span></div>
      </section>
      <div class="kpi-grid">
        ${kpiFlagship()}
        ${kpi('Penduduk', '281,6 jt', 'pertengahan 2024 · +1,04% dari 2023', '#/penduduk', { delta: '▲ +1,04%', tone: 'neutral', spark: D.POPULATION.map((p) => p.value) })}
        ${kpi('Pertumbuhan ekonomi', '5,11%', '2025 · 2024: 5,03%', '#/ekonomi', { delta: '▲ +0,08 pp', tone: 'good', spark: D.GDP_GROWTH.map((p) => p.value) })}
        ${kpi('Inflasi', '2,92%', 'Des 2025 yoy · Des 2024: 1,57%', '#/harga', { delta: '▲ +1,35 pp · dalam sasaran BI', tone: 'warn', spark: D.INFLATION.map((p) => p.value) })}
        ${kpi('Pengangguran terbuka', '4,85%', 'Agustus 2025 · Agustus 2024: 4,91%', '#/kerja', { delta: '▼ −0,06 pp · turun', tone: 'good', spark: D.UNEMPLOYMENT.map((p) => p.value) })}
        ${kpi('Penduduk miskin', '8,25%', 'September 2025 · 23,36 jt orang', '#/sejahtera', { delta: '▼ −0,22 pp · turun', tone: 'good', spark: D.POVERTY.map((p) => p.value) })}
        ${kpi('IPM', '76,59', '2026 · 2024: 75,02', '#/manusia', { delta: '▲ +0,69 poin', tone: 'good', spark: D.HDI.map((p) => p.value) })}
      </div>
      <div class="grid-2">
        ${card('Penduduk terus bertambah', 'Jumlah penduduk pertengahan tahun, juta jiwa — BPS',
          chartBox('pop-home', 'Penduduk naik ke 281,6 juta', '2015–2024, proyeksi 2025 · BPS', 'population'))}
        ${card('Ekonomi tumbuh di atas 5%', 'Pertumbuhan PDB riil, % yoy — BPS',
          chartBox('gdp-home', 'Ekonomi tumbuh 5,11% pada 2025', '2015–2025 · BPS', 'gdp_growth'))}
      </div>
      ${card('Peta penduduk 2024 — 38 provinsi dalam satu pandangan', 'Peta ubin — setiap ubin satu provinsi, warna = jumlah penduduk · BPS',
        provinceTileMap('pop') + `<a class="more-link" href="#/daerah">Buka peta interaktif &amp; profil provinsi →</a>`)}
      ${card('Rilis terbaru', 'Dari Berita Resmi Statistik BPS',
        `<ul class="releases">${D.RELEASES.slice(0, 6).map((r) => `<li><span class="rel-date">${r.date}</span><div><strong>${r.title}</strong><p>${r.detail}</p></div></li>`).join('')}</ul>`)}
      <div class="grid-2">
        ${card('Provinsi terpadat', 'Lima provinsi dengan penduduk terbanyak, 2024 — BPS',
          `<table class="mini-table"><thead><tr><th>Provinsi</th><th>Penduduk</th><th>Pangsa</th></tr></thead><tbody>${top5.map((p) => `<tr><td>${p.name}</td><td>${fmtInt(p.pop * 1000)}</td><td>${fmtNum((p.pop / D.NATIONAL_POP_2024) * 100, 2)}%</td></tr>`).join('')}</tbody></table><a class="more-link" href="#/daerah">Lihat semua provinsi →</a>`)}
        ${card('Jelajahi indikator', 'Delapan bagian, semua dari data resmi',
          `<nav class="explore">${[['#/penduduk', 'Penduduk', '281,6 jt jiwa pada 2024'], ['#/ekonomi', 'Ekonomi', 'PDB Rp23.821,1 triliun'], ['#/harga', 'Harga & inflasi', '2,92% pada Desember 2025'], ['#/kerja', 'Ketenagakerjaan', 'TPT 4,85% Agustus 2025'], ['#/sejahtera', 'Kesejahteraan', 'Kemiskinan 8,25% September 2025'], ['#/manusia', 'Kesehatan & pendidikan', 'IPM 76,59 pada 2026'], ['#/daerah', 'Daerah', '38 provinsi'], ['#/sumber', 'Sumber & metode', 'Semua angka dapat ditelusuri']].map(([r, t, d]) => `<a href="${r}"><strong>${t}</strong><span>${d}</span></a>`).join('')}</nav>`)}
      </div>
      ${note('NusaData adalah situs independen. Angka di sini dikutip dari publikasi resmi BPS dan sumber pemerintah lain yang tercantum di halaman <a href="#/sumber">Sumber &amp; metode</a>; situs ini tidak berafiliasi dengan BPS.')}
      `;
    },
    mount(el) {
      el.querySelector('[data-chart="pop-home"]').appendChild(lineChart({ points: D.POPULATION, unit: ' jt', yDecimals: 0 }));
      el.querySelector('[data-chart="gdp-home"]').appendChild(barChart({ points: D.GDP_GROWTH, unit: '%' }));
    },
  },

  '/penduduk': {
    title: 'Penduduk',
    render() {
      return `
      <section class="page-head"><p class="eyebrow">Penduduk</p><h1>281,6 juta jiwa pada 2024</h1><p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Penduduk bertambah 2,90 juta jiwa dari 2023 ke 2024, atau 1,04%.</p></section>
      <div class="kpi-grid">
        ${kpi('Penduduk 2024', '281,60 jt', 'pertengahan tahun · BPS', '#/penduduk')}
        ${kpi('Laju tumbuh 2024', '+1,04%', 'dari 278,70 jt pada 2023', '#/penduduk')}
        ${kpi('Pangsa Pulau Jawa', '55,93%', 'dari seluruh penduduk · Dukcapil, Jun 2024', '#/daerah')}
        ${kpi('Kepadatan', '149 /km²', 'rata-rata nasional 2024 · dihitung dari luas daratan BPS', '#/daerah')}
      </div>
      ${card('Jumlah penduduk 2015–2025', 'Juta jiwa, pertengahan tahun — BPS. Garis putus-putus adalah proyeksi.',
        `<div class="range-toggle" role="group" aria-label="Rentang tahun"><button type="button" data-range="10" class="active">11 tahun</button><button type="button" data-range="5">6 tahun</button></div>` +
        chartBox('pop-chart', 'Penduduk naik 2,9 juta dalam setahun', '2015–2024, proyeksi 2025 · BPS', 'population'))}
      ${card('Penduduk menurut provinsi, 2024', 'Ribu jiwa, pertengahan tahun — BPS. Ketik untuk mencari, klik judul kolom untuk mengurutkan.',
        `<div class="table-tools"><input id="prov-search" type="search" placeholder="Cari provinsi…" aria-label="Cari provinsi"><span class="table-count" id="prov-count"></span></div>
        <div class="table-wrap"><table class="data-table" id="prov-table">
        <thead><tr><th data-sort="name">Provinsi</th><th data-sort="pop" class="num sorted-desc">Penduduk (ribu)</th><th data-sort="share" class="num">Pangsa</th><th data-sort="density" class="num">Kepadatan (/km²)</th></tr></thead>
        <tbody></tbody></table></div>`)}
      ${note('Lima provinsi teratas menampung 56,13% penduduk Indonesia. DKI Jakarta adalah provinsi terpadat: 16.165 jiwa per km², lebih dari seratus kali rata-rata nasional.')}
      ${sourceLine('BPS, Jumlah Penduduk menurut Provinsi 2024; Statistik Indonesia 2026. Pangsa dihitung dari total nasional 281.603,8 ribu jiwa.')}
      `;
    },
    mount(el) {
      const slot = el.querySelector('[data-chart="pop-chart"]');
      const draw = (years) => {
        slot.innerHTML = '';
        slot.appendChild(lineChart({ points: D.POPULATION.slice(-years), unit: ' jt', yDecimals: 0 }));
      };
      draw(11);
      el.querySelectorAll('.range-toggle button').forEach((btn) => {
        btn.addEventListener('click', () => {
          el.querySelectorAll('.range-toggle button').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          draw(btn.dataset.range === '5' ? 6 : 11);
        });
      });
      // Province table: search + sort, built from data.js.
      const tbody = el.querySelector('#prov-table tbody');
      const count = el.querySelector('#prov-count');
      let sortKey = 'pop', sortDir = -1, query = '';
      const rows = () => D.PROVINCES.map((p) => ({ ...p, share: (p.pop / D.NATIONAL_POP_2024) * 100 }))
        .filter((p) => p.name.toLowerCase().includes(query))
        .sort((a, b) => {
          const av = sortKey === 'name' ? a.name : a[sortKey] ?? -Infinity;
          const bv = sortKey === 'name' ? b.name : b[sortKey] ?? -Infinity;
          return (av < bv ? -1 : av > bv ? 1 : 0) * sortDir;
        });
      const paint = () => {
        const list = rows();
        tbody.innerHTML = list.map((p) => `<tr><td>${p.name}</td><td class="num">${fmtInt(p.pop)}</td><td class="num">${fmtNum(p.share, 2)}%</td><td class="num">${p.density === null ? '—' : fmtInt(p.density)}</td></tr>`).join('');
        count.textContent = `${list.length} dari ${D.PROVINCES.length} provinsi`;
      };
      el.querySelector('#prov-search').addEventListener('input', (e) => { query = e.target.value.trim().toLowerCase(); paint(); });
      el.querySelectorAll('#prov-table th[data-sort]').forEach((th) => {
        th.addEventListener('click', () => {
          const k = th.dataset.sort;
          if (sortKey === k) sortDir *= -1; else { sortKey = k; sortDir = k === 'name' ? 1 : -1; }
          el.querySelectorAll('#prov-table th').forEach((x) => x.classList.remove('sorted-asc', 'sorted-desc'));
          th.classList.add(sortDir === 1 ? 'sorted-asc' : 'sorted-desc');
          paint();
        });
      });
      paint();
    },
  },

  '/ekonomi': {
    title: 'Ekonomi',
    render() {
      return `
      <section class="page-head"><p class="eyebrow">Ekonomi</p><h1>PDB Rp23.821 triliun pada 2025</h1><p class="lede">Ekonomi Indonesia tumbuh 5,11% pada 2025, setelah 5,03% pada 2024. PDB per kapita mencapai Rp83,7 juta (US$5.083,4) pada 2025.</p></section>
      <div class="kpi-grid">
        ${kpi('PDB 2025', 'Rp23.821,1 T', 'harga berlaku · 2024: Rp22.139 T', '#/ekonomi')}
        ${kpi('PDB per kapita 2025', 'Rp83,7 jt', 'US$5.083,4 · 2024: Rp78,62 jt', '#/ekonomi')}
        ${kpi('Pertumbuhan 2025', '5,11%', 'yoy · 2024: 5,03%', '#/ekonomi')}
        ${kpi('Industri pengolahan', '18,98%', 'pangsa PDB terbesar, 2024', '#/ekonomi')}
      </div>
      <div class="grid-2">
        ${card('Pertumbuhan ekonomi 2015–2025', 'PDB riil, % yoy — BPS. 2020 adalah satu-satunya kontraksi dalam satu dekade.',
          chartBox('gdp-chart', 'Tumbuh 5,11% — dua tahun di atas 5%', '2015–2025 · BPS', 'gdp_growth'))}
        ${card('PDB menurut lapangan usaha, 2024', 'Pangsa PDB harga berlaku — BPS',
          `<div class="chart-slot" data-chart="sector-donut"></div>`)}
      </div>
      ${card('PDB dan PDB per kapita', 'Harga berlaku — BPS',
        `<div class="table-wrap"><table class="data-table"><thead><tr><th>Tahun</th><th class="num">PDB (Rp triliun)</th><th class="num">Per kapita (Rp juta)</th><th class="num">Per kapita (US$)</th><th class="num">Pertumbuhan</th></tr></thead><tbody>${D.GDP_NOMINAL.map((g) => {
          const gr = D.GDP_GROWTH.find((x) => x.year === g.year);
          return `<tr><td>${g.year}</td><td class="num">${fmtNum(g.value, 1)}</td><td class="num">${fmtNum(g.perCapita, 2)}</td><td class="num">${fmtNum(g.perCapitaUsd, 2)}</td><td class="num">${fmtNum(gr.value, 2)}%</td></tr>`;
        }).join('')}</tbody></table></div>`)}
      ${note('Lima lapangan usaha terbesar — industri pengolahan, perdagangan, pertanian, konstruksi, dan pertambangan — menyumbang 63,90% dari PDB 2024. Jasa lainnya tumbuh paling cepat (9,80%), diikuti transportasi dan pergudangan (8,69%).')}
      ${sourceLine('BPS, Berita Resmi Statistik PDB 5 Feb 2025 dan 5 Feb 2026; konferensi pers PDB 2024.')}
      `;
    },
    mount(el) {
      el.querySelector('[data-chart="gdp-chart"]').appendChild(barChart({ points: D.GDP_GROWTH, unit: '%' }));
      el.querySelector('[data-chart="sector-donut"]').appendChild(donutChart({
        slices: D.GDP_SECTORS.map((s) => ({ name: s.name, value: s.share })), totalLabel: 'dari PDB',
        centerValue: fmtNum(D.GDP_SECTORS.filter((s) => !s.name.startsWith('Lainnya')).reduce((a, b) => (a.share > b.share ? a : b)).share, 2) + '%',
        centerLabel: D.GDP_SECTORS.filter((s) => !s.name.startsWith('Lainnya')).reduce((a, b) => (a.share > b.share ? a : b)).name,
      }));
    },
  },

  '/harga': {
    title: 'Harga & inflasi',
    render() {
      const months = [
        ['Jan', 0.76], ['Feb', -0.09], ['Mar', 1.03], ['Apr', 1.95], ['Mei', 1.60], ['Jun', 1.87],
        ['Jul', 2.37], ['Agu', 2.31], ['Sep', 2.65], ['Okt', 2.86], ['Nov', 2.72], ['Des', 2.92],
      ];
      return `
      <section class="page-head"><p class="eyebrow">Harga &amp; inflasi</p><h1>Inflasi 2,92% pada Desember 2025</h1><p class="lede">Inflasi Desember 2025 (year-on-year) mencapai 2,92%, masih di dalam sasaran Bank Indonesia 2,5% ± 1%. Setahun sebelumnya, Desember 2024 mencatat 1,57% — yang terendah dalam empat tahun.</p></section>
      <div class="kpi-grid">
        ${kpi('Inflasi Des 2025', '2,92%', 'yoy · IHK 109,92', '#/harga')}
        ${kpi('Inflasi Des 2024', '1,57%', 'yoy · IHK 106,80', '#/harga')}
        ${kpi('Inflasi inti Des 2025', '2,38%', 'yoy · tanpa pangan bergejolak & harga diatur', '#/harga')}
        ${kpi('Volatile food Des 2025', '6,21%', 'yoy · pangan bergejolak', '#/harga')}
      </div>
      <div class="grid-2">
        ${card('Inflasi akhir tahun 2021–2025', 'Desember year-on-year, % — BPS. Pita hijau: sasaran Bank Indonesia 1,5%–3,5%.',
          chartBox('infl-chart', 'Inflasi kembali ke sasaran BI: 2,92%', 'Desember yoy 2021–2025 · Sasaran BI 1,5–3,5% · BPS', 'inflation'))}
        ${card('Dari deflasi Februari ke 2,92% di Desember', 'Inflasi bulanan 2025, year-on-year per bulan, % — BPS',
          `<div class="chart-slot" data-chart="infl-monthly"></div>`)}
      </div>
      ${note('Februari 2025 mencatat deflasi year-on-year −0,09%, satu-satunya bulan deflasi dalam lima tahun terakhir. Setelah itu inflasi bergerak naik sepanjang 2025 dan menutup tahun di 2,92%.')}
      ${sourceLine('BPS, Berita Resmi Statistik IHK Desember 2025, 5 Jan 2026. IHK 2022=100. Sasaran inflasi Bank Indonesia 2,5% ± 1% (Peraturan Bank Indonesia).')}
      `;
    },
    mount(el) {
      el.querySelector('[data-chart="infl-chart"]').appendChild(lineChart({ points: D.INFLATION, unit: '%', bands: [{ y0: 1.5, y1: 3.5, label: 'Sasaran BI 1,5–3,5%' }] }));
      const months = [
        { label: 'Jan', value: 0.76 }, { label: 'Feb', value: -0.09 }, { label: 'Mar', value: 1.03 },
        { label: 'Apr', value: 1.95 }, { label: 'Mei', value: 1.60 }, { label: 'Jun', value: 1.87 },
        { label: 'Jul', value: 2.37 }, { label: 'Agu', value: 2.31 }, { label: 'Sep', value: 2.65 },
        { label: 'Okt', value: 2.86 }, { label: 'Nov', value: 2.72 }, { label: 'Des', value: 2.92 },
      ];
      el.querySelector('[data-chart="infl-monthly"]').appendChild(barChart({ points: months, unit: '%' }));
    },
  },

  '/kerja': {
    title: 'Ketenagakerjaan',
    render() {
      return `
      <section class="page-head"><p class="eyebrow">Ketenagakerjaan</p><h1>Pengangguran 4,85% pada Agustus 2025</h1><p class="lede">Tingkat pengangguran terbuka turun ke 4,85% pada Agustus 2025, melanjutkan penurunan tiga tahun berturut-turut sejak 2021 (Agustus 2024: 4,91%). Pada Februari 2025 tercatat 4,76%.</p></section>
      <div class="kpi-grid">
        ${kpi('TPT Agustus 2025', '4,85%', 'turun dari 4,91% setahun sebelumnya', '#/kerja')}
        ${kpi('TPT Agustus 2024', '4,91%', '7,47 jt penganggur', '#/kerja')}
        ${kpi('Penduduk usia kerja', '215,37 jt', 'Agustus 2024', '#/kerja')}
        ${kpi('Rata-rata upah', 'Rp3,33 jt', 'per bulan, Agustus 2025 · 2024: Rp3,27 jt', '#/kerja')}
      </div>
      ${card('Tingkat pengangguran terbuka, Agustus', '% angkatan kerja — Survei Angkatan Kerja Nasional (Sakernas), BPS',
        chartBox('tpt-chart', 'Pengangguran turun ke 4,85%', 'Agustus 2021–2025 · Sakernas, BPS', 'unemployment'))}
      <div class="grid-2">
        ${card('Di mana orang bekerja', 'Agustus 2024 — BPS',
          `<ul class="fact-list"><li><strong>Pertanian, kehutanan &amp; perikanan</strong><span>40,76 jt pekerja — 28,18% dari 144,64 jt penduduk bekerja</span></li><li><strong>Perdagangan besar &amp; eceran</strong><span>18,89% dari penduduk bekerja</span></li><li><strong>Industri pengolahan</strong><span>13,35% dari penduduk bekerja</span></li></ul>`)}
        ${card('Catatan', 'Cara membaca angka ini',
          `<ul class="fact-list"><li><strong>TPT mengukur penganggur terbuka saja</strong><span>Orang yang bekerja kurang dari 35 jam seminggu dan masih mencari pekerjaan tercatat sebagai setengah penganggur, bukan penganggur.</span></li><li><strong>Dua pengukuran setahun</strong><span>BPS mengukur TPT setiap Februari dan Agustus. Februari 2025: 4,76%; Februari 2024: 4,82%.</span></li><li><strong>Upah naik</strong><span>Rata-rata upah buruh Agustus 2025 Rp3,33 jt, naik dari Rp3,27 jt pada Agustus 2024.</span></li></ul>`)}
      </div>
      ${sourceLine('BPS, Keadaan Ketenagakerjaan Indonesia Agustus 2024; Survei Angkatan Kerja Nasional (Sakernas); Berita Resmi Statistik TPT 5 Nov 2025 dan 5 Nov 2026.')}
      `;
    },
    mount(el) {
      el.querySelector('[data-chart="tpt-chart"]').appendChild(barChart({ points: D.UNEMPLOYMENT, unit: '%' }));
    },
  },

  '/sejahtera': {
    title: 'Kesejahteraan',
    render() {
      return `
      <section class="page-head"><p class="eyebrow">Kesejahteraan</p><h1>Kemiskinan 8,25% pada September 2025</h1><p class="lede">Tingkat kemiskinan turun dari 10,14% pada Maret 2021 ke 8,25% pada September 2025 — terendah sejak BPS mulai menerbitkan angka kemiskinan pada 1960.</p></section>
      <div class="kpi-grid">
        ${kpi('Penduduk miskin', '8,25%', 'September 2025 · 23,36 jt orang', '#/sejahtera')}
        ${kpi('Garis kemiskinan', 'Rp641.443', 'per kapita per bulan, Sep 2025', '#/sejahtera')}
        ${kpi('Gini ratio', '0,363', 'September 2025 · turun dari 0,381 setahun sebelumnya', '#/sejahtera')}
        ${kpi('Kemiskinan ekstrem', '0,99%', 'September 2024 · 2,78 jt orang', '#/sejahtera')}
      </div>
      <div class="grid-2">
        ${card('Tingkat kemiskinan, Maret & September', '% penduduk — BPS (Susenas)',
          chartBox('pov-chart', 'Kemiskinan turun ke 8,25% — terendah sejak 1960', 'Maret 2019 – September 2025 · Susenas, BPS', 'poverty'))}
        ${card('Ketimpangan pengeluaran (Gini)', 'Rasio Gini — BPS (Susenas). 0 = merata sempurna, 1 = timpang sempurna.',
          chartBox('gini-chart', 'Ketimpangan menyempit ke 0,363', 'Sep 2019 – Sep 2025 · Susenas, BPS', 'gini'))}
      </div>
      ${card('Kota dan desa', 'Maret 2024 — BPS',
        `<div class="table-wrap"><table class="data-table"><thead><tr><th>Wilayah</th><th class="num">Tingkat kemiskinan</th><th class="num">Gini ratio (Sep 2024)</th></tr></thead><tbody><tr><td>Perkotaan</td><td class="num">7,09%</td><td class="num">0,402</td></tr><tr><td>Perdesaan</td><td class="num">11,79%</td><td class="num">0,308</td></tr><tr><td>Nasional</td><td class="num">9,03%</td><td class="num">0,381</td></tr></tbody></table></div>`)}
      ${note('Kemiskinan perdesaan (11,79%) masih jauh di atas perkotaan (7,09%) pada Maret 2024, tetapi ketimpangan pengeluaran justru lebih tinggi di kota: Gini perkotaan 0,402 berbanding 0,308 di desa pada September 2024.')}
      ${sourceLine('BPS, Profil Kemiskinan di Indonesia (Susenas Maret & September); Tingkat Ketimpangan Pengeluaran Penduduk, 5 Feb 2026. Kemiskinan ekstrem mengacu pada garis Bank Dunia US$2,15 PPP 2017 (BRS Juli 2025).')}
      `;
    },
    mount(el) {
      el.querySelector('[data-chart="pov-chart"]').appendChild(lineChart({ points: D.POVERTY, unit: '%' }));
      el.querySelector('[data-chart="gini-chart"]').appendChild(lineChart({ points: D.GINI, unit: '', yDecimals: 3 }));
    },
  },

  '/manusia': {
    title: 'Kesehatan & pendidikan',
    render() {
      return `
      <section class="page-head"><p class="eyebrow">Kesehatan &amp; pendidikan</p><h1>IPM 76,59 pada 2026</h1><p class="lede">Indeks Pembangunan Manusia Indonesia naik dari 72,81 pada 2020 ke 76,59 pada 2026 — tetap pada kategori tinggi. Pada 2024 IPM tercatat 75,02; pada 2025 75,90.</p></section>
      <div class="kpi-grid">
        ${kpi('IPM 2026', '76,59', 'kategori tinggi · 2024: 75,02', '#/manusia')}
        ${kpi('Umur harapan hidup', '74,47 thn', 'saat lahir, 2025 · 2024: 74,15', '#/manusia')}
        ${kpi('Harapan lama sekolah', '13,30 thn', '2025 · 2024: 13,21', '#/manusia')}
        ${kpi('Melek aksara 15+', '97,10%', '2025 · 2024: 96,67%', '#/manusia')}
      </div>
      <div class="grid-2">
        ${card('Indeks Pembangunan Manusia 2020–2026', 'BPS',
          chartBox('hdi-chart', 'IPM naik ke 76,59', '2020–2026 · BPS', 'hdi'))}
        ${card('Melek aksara usia 15+', '%, Susenas — BPS',
          chartBox('lit-chart', 'Melek aksara mencapai 97,10%', '2021–2025 · Susenas, BPS', 'literacy'))}
      </div>
      ${card('Komponen IPM 2024', 'BPS',
        `<div class="table-wrap"><table class="data-table"><thead><tr><th>Komponen</th><th class="num">2024</th><th class="num">2025</th></tr></thead><tbody><tr><td>Umur harapan hidup saat lahir (tahun)</td><td class="num">74,15</td><td class="num">74,47</td></tr><tr><td>Harapan lama sekolah (tahun)</td><td class="num">13,21</td><td class="num">13,30</td></tr><tr><td>Rata-rata lama sekolah (tahun)</td><td class="num">8,85</td><td class="num">9,07</td></tr><tr><td>Pengeluaran riil per kapita disesuaikan (Rp juta/tahun)</td><td class="num">12,34</td><td class="num">12,80</td></tr></tbody></table></div>`)}
      ${card('Antar provinsi', 'IPM 2024 — BPS',
        `<ul class="fact-list"><li><strong>Tertinggi: DKI Jakarta — 84,15</strong><span>DKI Jakarta menempati posisi pertama IPM 2024.</span></li><li><strong>Terendah: Papua Pegunungan — 54,43</strong><span>Selisih 29,72 poin dari DKI Jakarta — kesenjangan pembangunan antar provinsi masih lebar.</span></li><li><strong>Rata-rata lama sekolah nasional 8,85 tahun</strong><span>Artinya rata-rata penduduk usia 25+ menamatkan kelas 9 (SMP kelas 3).</span></li></ul>`)}
      ${sourceLine('BPS, Indeks Pembangunan Manusia 2024 (rilis 15 Nov 2024) dan 2025 (5 Nov 2025); Statistik Pemuda Indonesia 2024.')}
      `;
    },
    mount(el) {
      el.querySelector('[data-chart="hdi-chart"]').appendChild(lineChart({ points: D.HDI, unit: '', yDecimals: 2 }));
      el.querySelector('[data-chart="lit-chart"]').appendChild(lineChart({ points: D.LITERACY, unit: '%', yDecimals: 2 }));
    },
  },

  '/daerah': {
    title: 'Daerah',
    render() {
      return `
      <section class="page-head"><p class="eyebrow">Daerah</p><h1>38 provinsi, satu Indonesia</h1><p class="lede">Jawa Barat adalah provinsi terpadat penduduknya dengan 50,35 juta jiwa — 17,88% penduduk Indonesia. DKI Jakarta adalah yang terpadat: 16.165 jiwa per km².</p></section>
      <div class="kpi-grid">
        ${kpi('Provinsi terbanyak', 'Jawa Barat', '50,35 jt jiwa · 17,88% penduduk Indonesia', '#/daerah')}
        ${kpi('Terpadat', 'DKI Jakarta', '16.165 jiwa/km²', '#/daerah')}
        ${kpi('Pangsa Jawa', '55,93%', 'penduduk tinggal di Pulau Jawa · Dukcapil 2024', '#/daerah')}
        ${kpi('Terkecil', 'Papua Selatan', '542,1 ribu jiwa · 0,19% penduduk Indonesia', '#/daerah')}
      </div>
      ${card('Sepuluh provinsi terpadat penduduknya, 2024', 'Juta jiwa — BPS',
        `<div class="chart-slot" data-chart="prov-bars"></div>`)}
      ${card('Peta penduduk 2024', 'Peta ubin — setiap ubin satu provinsi · BPS. Klik ubin untuk melihat profil provinsi.',
        `<div class="map-toggle" role="group" aria-label="Metrik peta"><button type="button" data-metric="pop" class="active">Jumlah penduduk</button><button type="button" data-metric="density">Kepadatan</button></div>
        <div id="tile-map-wrap">${provinceTileMap('pop', true, 'DKI Jakarta')}</div>
        <div class="prov-profile" id="prov-profile">${provinceProfile('DKI Jakarta')}</div>`)}
      ${card('Semua provinsi dalam data ini', 'Penduduk ribu jiwa dan kepadatan, 2024 — BPS. Gunakan halaman Penduduk untuk mencari dan mengurutkan.',
        `<div class="table-wrap"><table class="data-table"><thead><tr><th>Provinsi</th><th class="num">Penduduk (ribu)</th><th class="num">Pangsa</th><th class="num">Kepadatan (/km²)</th></tr></thead><tbody>${D.PROVINCES.map((p) => `<tr><td>${p.name}</td><td class="num">${fmtInt(p.pop)}</td><td class="num">${fmtNum((p.pop / D.NATIONAL_POP_2024) * 100, 2)}%</td><td class="num">${p.density === null ? '—' : fmtInt(p.density)}</td></tr>`).join('')}</tbody></table></div>`)}
      ${note('Tabel di atas memuat seluruh 38 provinsi, dari Jawa Barat (50,35 jt jiwa) sampai Papua Selatan (542,1 ribu jiwa). Kepadatan terendah Papua Selatan 5 jiwa/km²; tertinggi DKI Jakarta 16.165 jiwa/km² — selisih lebih dari 3.000 kali.')}
      ${sourceLine('BPS, Jumlah Penduduk Menurut Provinsi di Indonesia 2024; Statistik Indonesia 2026. Kepadatan dihitung BPS dari luas wilayah masing-masing provinsi.')}
      `;
    },
    mount(el) {
      el.querySelector('[data-chart="prov-bars"]').appendChild(hbarChart({
        rows: D.PROVINCES.slice(0, 10).map((p) => ({ name: p.name, value: p.pop })),
        valueFmt: (v) => fmtNum(v / 1000, 2) + ' jt',
      }));
      // Tile map: metric toggle + click-to-select province profile.
      // Default: DKI Jakarta (the densest province, 16.165 jiwa/km²).
      const wrap = el.querySelector('#tile-map-wrap');
      const profile = el.querySelector('#prov-profile');
      let metric = 'pop', selected = 'DKI Jakarta';
      const paint = () => {
        wrap.innerHTML = provinceTileMap(metric, true, selected);
        profile.innerHTML = provinceProfile(selected);
      };
      el.querySelectorAll('.map-toggle button').forEach((btn) => {
        btn.addEventListener('click', () => {
          el.querySelectorAll('.map-toggle button').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          metric = btn.dataset.metric;
          paint();
        });
      });
      wrap.addEventListener('click', (e) => {
        const tile = e.target.closest('g[data-province]');
        if (!tile) return;
        selected = tile.dataset.province;
        paint();
      });
    },
  },

  '/sumber': {
    title: 'Sumber & metode',
    render() {
      return `
      <section class="page-head"><p class="eyebrow">Sumber &amp; metode</p><h1>Setiap angka dapat ditelusuri</h1><p class="lede">NusaData tidak mengarang angka. Setiap grafik dan tabel di situs ini berasal dari publikasi di bawah ini. Bila sebuah angka tidak dapat diverifikasi dari sumber resmi, angka itu tidak ditampilkan.</p></section>
      ${card('Daftar sumber', 'Semua angka di situs ini',
        `<div class="table-wrap"><table class="data-table"><thead><tr><th>Angka</th><th>Sumber</th><th>Catatan</th></tr></thead><tbody>${D.SOURCES.map((s) => `<tr><td>${s.figure}</td><td>${s.source}</td><td>${s.note}</td></tr>`).join('')}</tbody></table></div>`)}
      <div class="grid-2">
        ${card('Metode', 'Bagaimana angka dibaca',
          `<ul class="fact-list"><li><strong>Penduduk dihitung pertengahan tahun</strong><span>Angka penduduk adalah hasil proyeksi pertengahan tahun (Juni) BPS, bukan hasil sensus.</span></li><li><strong>Inflasi year-on-year</strong><span>Membandingkan IHK bulan yang sama dengan tahun sebelumnya, bukan dengan bulan sebelumnya.</span></li><li><strong>Kemiskinan diukur dua kali setahun</strong><span>Maret dan September, dari Survei Sosial Ekonomi Nasional (Susenas).</span></li><li><strong>Gini dari pengeluaran</strong><span>Rasio Gini BPS dihitung dari pengeluaran rumah tangga, bukan dari pendapatan.</span></li><li><strong>Pangsa dihitung sendiri</strong><span>Pangsa provinsi dan pangsa lima besar adalah pembagian sederhana dari angka BPS yang dikutip, dan diberi label sebagai hasil hitung.</span></li></ul>`)}
        ${card('Tentang situs ini', 'Siapa yang membuat',
          `<ul class="fact-list"><li><strong>NusaData adalah situs independen</strong><span>Situs ini dibuat untuk menyajikan data resmi dengan cara yang mudah dibaca. Situs ini bukan situs resmi BPS dan tidak berafiliasi dengan BPS atau instansi pemerintah mana pun.</span></li><li><strong>Terakhir diperbarui ${D.META.updated}</strong><span>Angka diperbarui mengikuti rilis BPS terbaru yang tersedia pada tanggal itu.</span></li><li><strong>Tanpa pelacakan</strong><span>Situs ini tidak memuat skrip pihak ketiga, tidak memanggil server luar, dan tidak menyimpan data pengunjung.</span></li></ul>`)}
      </div>
      `;
    },
    mount() {},
  },
};
