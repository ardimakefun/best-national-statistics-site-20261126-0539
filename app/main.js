// NusaData router + interactions. Hash routing, CSV export of every chart's
// data, and the mobile menu. No network: everything runs from local files.

import * as D from './data.js';
import { VIEWS } from './views.js';

const CSV_SERIES = {
  population: { name: 'penduduk-2015-2025.csv', header: 'Tahun,Jumlah penduduk (juta jiwa),Keterangan', rows: D.POPULATION.map((p) => [p.year, p.value, p.projected ? 'proyeksi' : ''].join(',')) },
  gdp_growth: { name: 'pertumbuhan-pdb-2015-2025.csv', header: 'Tahun,Pertumbuhan PDB (% yoy)', rows: D.GDP_GROWTH.map((p) => [p.year, p.value].join(',')) },
  inflation: { name: 'inflasi-2021-2025.csv', header: 'Tahun,Inflasi Desember (% yoy)', rows: D.INFLATION.map((p) => [p.year, p.value].join(',')) },
  unemployment: { name: 'pengangguran-2021-2025.csv', header: 'Tahun,TPT Agustus (%)', rows: D.UNEMPLOYMENT.map((p) => [p.year, p.value].join(',')) },
  poverty: { name: 'kemiskinan-2019-2025.csv', header: 'Periode,Tingkat kemiskinan (%)', rows: D.POVERTY.map((p) => [p.year ?? p.label, p.value].join(',')) },
  gini: { name: 'gini-2019-2025.csv', header: 'Periode,Gini ratio', rows: D.GINI.map((p) => [p.label, p.value].join(',')) },
  hdi: { name: 'ipm-2020-2026.csv', header: 'Tahun,IPM', rows: D.HDI.map((p) => [p.year, p.value].join(',')) },
  literacy: { name: 'melek-aksara-2021-2025.csv', header: 'Tahun,Angka melek aksara 15+ (%)', rows: D.LITERACY.map((p) => [p.year, p.value].join(',')) },
};

function downloadCsv(key) {
  const spec = CSV_SERIES[key];
  if (!spec) return;
  const blob = new Blob([`${spec.header}\n${spec.rows.join('\n')}\nSumber: BPS\n`], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = spec.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const NAV = [
  ['#/', 'Beranda'], ['#/penduduk', 'Penduduk'], ['#/ekonomi', 'Ekonomi'],
  ['#/harga', 'Harga'], ['#/kerja', 'Pekerjaan'], ['#/sejahtera', 'Kesejahteraan'],
  ['#/manusia', 'Manusia'], ['#/daerah', 'Daerah'], ['#/sumber', 'Sumber'],
];

function renderNav(active) {
  return NAV.map(([href, label]) => `<a href="${href}" class="${href === active ? 'active' : ''}">${label}</a>`).join('');
}

function route() {
  const hash = location.hash || '#/';
  const path = hash.slice(1) || '/';
  const view = VIEWS[path] || VIEWS['/'];
  const app = document.getElementById('app');
  const nav = document.getElementById('nav');
  const active = VIEWS[path] ? hash : '#/';
  nav.innerHTML = renderNav(active);
  app.innerHTML = view.render();
  view.mount(app);
  document.title = `${view.title} — NusaData · Statistik Indonesia`;
  window.scrollTo(0, 0);
  document.getElementById('menu-toggle').setAttribute('aria-expanded', 'false');
  document.getElementById('nav').classList.remove('open');
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-csv]');
  if (btn) downloadCsv(btn.dataset.csv);
});

document.getElementById('menu-toggle').addEventListener('click', () => {
  const nav = document.getElementById('nav');
  const open = nav.classList.toggle('open');
  document.getElementById('menu-toggle').setAttribute('aria-expanded', String(open));
});

window.addEventListener('hashchange', route);
window.__shotReady = false;
route();
window.__shotReady = true;
