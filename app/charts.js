// Hand-rolled SVG charts for NusaData. No library, no network: every chart is
// drawn from the numbers in data.js. All charts render as inline SVG so they
// work offline and scale on any screen.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, text = null) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text !== null) el.textContent = text;
  return el;
}

function niceNum(x) {
  // Round a value to 1-2-5 style steps for axis labels.
  if (x === 0) return 0;
  const mag = Math.pow(10, Math.floor(Math.log10(Math.abs(x))));
  const norm = Math.abs(x) / mag;
  const step = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  return Math.sign(x) * step * mag;
}

function axisTicks(min, max, count = 4) {
  const span = max - min || 1;
  const raw = span / count;
  const step = niceNum(raw);
  const start = Math.floor(min / step) * step;
  const ticks = [];
  for (let v = start; v <= max + step * 0.001; v += step) ticks.push(v);
  return ticks;
}

export function fmtNum(v, decimals = 2) {
  return v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function fmtInt(v) {
  return Math.round(v).toLocaleString('id-ID');
}

// A line chart with labelled axes, a dotted grid, point values and an optional
// dashed projection segment (points flagged projected: true).
// bands: [{ y0, y1, label }] draws a shaded target band (e.g. the BI inflation
// target 1.5–3.5%) with dashed edges and a small label at the right edge.
export function lineChart({ points, width = 760, height = 300, unit = '', yDecimals = 2, color = '#0e6b4f', zeroLine = false, bands = [] }) {
  const padL = 56, padR = 14, padT = 14, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const values = points.map((p) => p.value);
  let min = Math.min(...values), max = Math.max(...values);
  if (zeroLine) min = Math.min(min, 0);
  for (const b of bands) { min = Math.min(min, b.y0); max = Math.max(max, b.y1); }
  const span = max - min || 1;
  min -= span * 0.08; max += span * 0.12;
  const x = (i) => padL + (i / (points.length - 1)) * w;
  const y = (v) => padT + (1 - (v - min) / (max - min)) * h;

  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart', role: 'img', 'aria-label': 'Grafik garis' });
  for (const b of bands) {
    svg.appendChild(svgEl('rect', { x: padL, y: y(b.y1), width: w, height: Math.max(1, y(b.y0) - y(b.y1)), class: 'band' }));
    svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: y(b.y0), y2: y(b.y0), class: 'band-edge' }));
    svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: y(b.y1), y2: y(b.y1), class: 'band-edge' }));
    svg.appendChild(svgEl('text', { x: width - padR - 4, y: y(b.y1) + 13, class: 'band-label', 'text-anchor': 'end' }, b.label));
  }
  for (const t of axisTicks(min, max)) {
    svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: y(t), y2: y(t), class: 'grid' }));
    svg.appendChild(svgEl('text', { x: padL - 8, y: y(t) + 4, class: 'axis', 'text-anchor': 'end' }, fmtNum(t, yDecimals) + unit));
  }
  if (zeroLine) {
    svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: y(0), y2: y(0), class: 'zero' }));
  }
  const solid = points.filter((p) => !p.projected);
  const proj = points.filter((p) => p.projected);
  const path = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(points.indexOf(p)).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  if (solid.length > 1) svg.appendChild(svgEl('path', { d: path(solid), class: 'line', stroke: color, fill: 'none' }));
  if (proj.length > 0 && solid.length > 0) {
    const tail = [solid[solid.length - 1], ...proj];
    svg.appendChild(svgEl('path', { d: path(tail), class: 'line proj', stroke: color, fill: 'none' }));
  }
  points.forEach((p, i) => {
    svg.appendChild(svgEl('circle', { cx: x(i), cy: y(p.value), r: p.projected ? 3.5 : 4.5, class: p.projected ? 'dot proj' : 'dot', fill: color }));
    svg.appendChild(svgEl('text', { x: x(i), y: y(p.value) - 10, class: 'value', 'text-anchor': 'middle' }, fmtNum(p.value, yDecimals)));
    svg.appendChild(svgEl('text', { x: x(i), y: height - 8, class: 'axis', 'text-anchor': 'middle' }, String(p.year ?? p.label)));
  });
  return svg;
}

// A vertical bar chart. Negative values draw below the zero line in red.
export function barChart({ points, width = 760, height = 300, unit = '%', yDecimals = 2, color = '#0e6b4f' }) {
  const padL = 56, padR = 14, padT = 26, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const values = points.map((p) => p.value);
  let min = Math.min(0, ...values), max = Math.max(...values);
  const span = max - min || 1;
  max += span * 0.14;
  const y = (v) => padT + (1 - (v - min) / (max - min)) * h;
  const slot = w / points.length;
  const bw = Math.min(44, slot * 0.62);

  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart', role: 'img', 'aria-label': 'Grafik batang' });
  for (const t of axisTicks(min, max)) {
    svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: y(t), y2: y(t), class: 'grid' }));
    svg.appendChild(svgEl('text', { x: padL - 8, y: y(t) + 4, class: 'axis', 'text-anchor': 'end' }, fmtNum(t, yDecimals) + unit));
  }
  svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: y(0), y2: y(0), class: 'zero' }));
  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(p.value, 0)), bot = y(Math.min(p.value, 0));
    svg.appendChild(svgEl('rect', {
      x: (cx - bw / 2).toFixed(1), y: top.toFixed(1), width: bw.toFixed(1), height: Math.max(1, bot - top).toFixed(1),
      rx: 3, class: p.value < 0 ? 'bar neg' : 'bar', fill: p.value < 0 ? '#b3372e' : color,
    }));
    const ly = p.value < 0 ? bot + 16 : top - 8;
    svg.appendChild(svgEl('text', { x: cx, y: ly, class: 'value', 'text-anchor': 'middle' }, fmtNum(p.value, yDecimals)));
    svg.appendChild(svgEl('text', { x: cx, y: height - 8, class: 'axis', 'text-anchor': 'middle' }, String(p.year ?? p.label)));
  });
  return svg;
}

// A donut chart with a centre total and a legend. centreValue/centreLabel
// override the default "100,00% / totalLabel" centre (used for the GDP
// sectors donut, where the centre names the largest sector instead).
export function donutChart({ slices, width = 340, height = 260, totalLabel = 'Total', centerValue = null, centerLabel = null }) {
  const cx = 120, cy = height / 2, r = 88, inner = 58;
  const total = slices.reduce((s, x) => s + x.value, 0);
  const colors = ['#0e6b4f', '#c98a1b', '#2f6fb2', '#7a4a8f', '#b3372e', '#5b7a6a'];
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart donut', role: 'img', 'aria-label': 'Diagram lingkaran' });
  let a0 = -Math.PI / 2;
  slices.forEach((s, i) => {
    const a1 = a0 + (s.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (a, rr) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
    const [x0, y0] = p(a0, r), [x1, y1] = p(a1, r);
    const [ix1, iy1] = p(a1, inner), [ix0, iy0] = p(a0, inner);
    svg.appendChild(svgEl('path', {
      d: `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${ix1.toFixed(1)},${iy1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${ix0.toFixed(1)},${iy0.toFixed(1)} Z`,
      fill: colors[i % colors.length], class: 'slice',
    }));
    a0 = a1;
  });
  svg.appendChild(svgEl('text', { x: cx, y: cy - 4, class: 'donut-total', 'text-anchor': 'middle' }, centerValue ?? (fmtNum(total, 2) + '%')));
  svg.appendChild(svgEl('text', { x: cx, y: cy + 16, class: 'axis', 'text-anchor': 'middle' }, centerLabel ?? totalLabel));
  const legend = document.createElement('div');
  legend.className = 'legend';
  slices.forEach((s, i) => {
    const row = document.createElement('div');
    row.className = 'legend-row';
    row.innerHTML = `<span class="swatch" style="background:${colors[i % colors.length]}"></span><span>${s.name}</span><strong>${fmtNum(s.value, 2)}%</strong>`;
    legend.appendChild(row);
  });
  const wrap = document.createElement('div');
  wrap.className = 'donut-wrap';
  wrap.appendChild(svg);
  wrap.appendChild(legend);
  return wrap;
}

// A tiny sparkline for KPI cards: a polyline of the series' values, with a
// dot on the latest point. Values come from data.js; nothing is invented.
// Returns an SVG string (not a DOM node) so it can be embedded in templates.
export function sparkline(values, { width = 120, height = 36, color = '#0e6b4f' } = {}) {
  if (!values || values.length < 2) return '';
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const padX = 3, padY = 4;
  const x = (i) => padX + (i / (values.length - 1)) * (width - padX * 2);
  const y = (v) => padY + (1 - (v - min) / span) * (height - padY * 2);
  const d = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const lx = x(values.length - 1), ly = y(values[values.length - 1]);
  return `<svg class="kpi-spark" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-hidden="true"><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3" fill="${color}"/></svg>`;
}

// Horizontal bars, for ranked lists such as provinces.
export function hbarChart({ rows, width = 760, height = 340, valueFmt = (v) => fmtInt(v) }) {
  const padL = 150, padR = 74, padT = 8, rowH = (height - padT - 8) / rows.length;
  const max = Math.max(...rows.map((r) => r.value));
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart hbar', role: 'img', 'aria-label': 'Grafik batang horizontal' });
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const bw = ((width - padL - padR) * r.value) / max;
    svg.appendChild(svgEl('text', { x: padL - 10, y: y + rowH / 2 + 4, class: 'axis', 'text-anchor': 'end' }, r.name));
    svg.appendChild(svgEl('rect', { x: padL, y: y + 5, width: Math.max(2, bw), height: rowH - 12, rx: 3, class: 'bar', fill: i === 0 ? '#c98a1b' : '#0e6b4f' }));
    svg.appendChild(svgEl('text', { x: padL + bw + 8, y: y + rowH / 2 + 4, class: 'value' }, valueFmt(r.value)));
  });
  return svg;
}
