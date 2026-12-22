/* ===== Owl Notes: extra drawing helpers for grades 5, 7, 8 math and grades 5-8 reading =====
   Loaded after notes-6b.js (files load in name order), so the grade 6 helpers (nl, tbl, svg, T, SUN) are ready.
   Adds: grid (first-quadrant or four-quadrant coordinate grid with points, segments and lines), bars (bar chart),
   boxes (a row of labeled boxes, for story maps and step chains) and flow (boxes joined by arrows). */
(function(){
const D = window.OWL_NOTE_DRAW; if (!D) return;
const { svg, T, SUN } = D;
const neg = v => String(v).replace('-', '−');
// o: { min, max, step (label every), pts: [[x, y, label]], segs: [[x1, y1, x2, y2]], lines: [[x1, y1, x2, y2]] (drawn long), xl, yl }
function grid(o = {}){
  const mn = o.min == null ? 0 : o.min, mx = o.max || 10, n = mx - mn, S = 200 / n, ox = 40, oy = 220;
  const X = v => ox + (v - mn) * S, Y = v => oy - (v - mn) * S; let s = '';
  for (let v = mn; v <= mx; v++) s += `<line x1="${X(v)}" y1="${Y(mn)}" x2="${X(v)}" y2="${Y(mx)}" stroke-opacity=".15"/><line x1="${X(mn)}" y1="${Y(v)}" x2="${X(mx)}" y2="${Y(v)}" stroke-opacity=".15"/>`;
  const zx = mn < 0 ? X(0) : X(mn), zy = mn < 0 ? Y(0) : Y(mn), st = o.step || (n > 10 ? 2 : 1);
  s += `<line x1="${X(mn)}" y1="${zy}" x2="${X(mx)}" y2="${zy}" stroke-width="1.5"/><line x1="${zx}" y1="${Y(mn)}" x2="${zx}" y2="${Y(mx)}" stroke-width="1.5"/>`;
  for (let v = mn; v <= mx; v += st) if (v !== 0 || mn === 0) { s += T(X(v), zy + 13, neg(v), 'font-size="9"'); if (v) s += T(zx - 9, Y(v) + 3, neg(v), 'font-size="9"'); }
  (o.lines || []).forEach(([a, b, c, d]) => { s += `<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="${SUN}" stroke-width="3"/>`; });
  (o.segs || []).forEach(([a, b, c, d]) => { s += `<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke-width="2"/>`; });
  (o.pts || []).forEach(([px, py, lab, dx = 0, dy = 0]) => { s += `<circle cx="${X(px)}" cy="${Y(py)}" r="4.5" fill="${SUN}"/>` + (lab ? `<text x="${X(px) + 7 + dx}" y="${Y(py) - 6 + dy}" stroke="none" font-weight="700" font-size="10">${lab}</text>` : ''); });
  if (o.xl) s += T(X(mx) + 4, zy + 26, o.xl, 'font-size="10" text-anchor="end"');
  if (o.yl) s += `<text x="${zx - 26}" y="${Y(mx) + 60}" stroke="none" font-size="10" text-anchor="middle" transform="rotate(-90 ${zx - 26} ${Y(mx) + 60})">${o.yl}</text>`;
  return `<svg viewBox="0 0 280 254" role="img" aria-hidden="true" font-family="Nunito Sans, system-ui, sans-serif" font-size="11" fill="currentColor" stroke="currentColor">${s}</svg>`;
}
// Bar chart: data [[label, value]], top = axis maximum
function bars(data, top, title, step){
  const w = Math.min(56, 240 / data.length), h = 100; let s = `<line x1="44" y1="120" x2="${50 + data.length * w}" y2="120" stroke-width="1.5"/><line x1="44" y1="20" x2="44" y2="120" stroke-width="1.5"/>`;
  const ticks = step ? Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step) : [0, top / 2, top];
  ticks.forEach((v, i) => { const y = 120 - v / top * h; if (step && v) s += `<line x1="44" y1="${y}" x2="${50 + data.length * w}" y2="${y}" stroke-width=".5" stroke-dasharray="2 3" opacity=".5"/>`; if (ticks.length <= 7 || i % 2 === 0) s += T(34, y + 4, v, 'font-size="9"'); });
  data.forEach(([l, v], i) => { const bh = v / top * h; s += `<rect x="${52 + i * w}" y="${120 - bh}" width="${w - 10}" height="${bh}" fill="${SUN}" fill-opacity=".7" stroke-width="1.2"/>` + T(47 + i * w + w / 2, 134, l, 'font-size="9.5"'); });
  if (title) s += T(160, 12, title, 'font-weight="700"');
  return svg(142, s);
}
// Break a label into lines of at most max characters (a single long word stays whole).
const wrap = (t, max) => String(t).split(' ').reduce((L, x) => { const c = L[L.length - 1]; if (c && (c + ' ' + x).length <= max) L[L.length - 1] = c + ' ' + x; else L.push(x); return L; }, []);
// A chain of boxes joined by arrows: items [label, sub?]. Long labels wrap, and all boxes grow to fit the longest one.
function flow(items){
  const n = items.length, w = Math.min(92, (300 - (n - 1) * 14) / n), fs = w < 60 ? 8.5 : 9.5; let s = '';
  const rows = items.map(([a, b]) => [wrap(a, Math.floor(w / 5.9)), b ? wrap(b, Math.floor(w / (fs * .53))) : []]);
  const h = 54 + 12 * Math.max(0, ...rows.map(([a, b]) => a.length + b.length - 2)), mid = 18 + h / 2;
  rows.forEach(([a, b], i) => { const x = 10 + i * (w + 14); let y = mid - (a.length * 12 + b.length * 12 + (b.length ? 6 : 0)) / 2 + 10;
    s += `<rect x="${x}" y="18" width="${w}" height="${h}" rx="8" fill="${SUN}" fill-opacity="${i % 2 ? '.2' : '.45'}" stroke-width="1.3"/>`;
    a.forEach(t => { s += T(x + w / 2, y, t, `font-weight="700" font-size="${fs + 1}"`); y += 12; }); y += 5;
    b.forEach(t => { s += T(x + w / 2, y, t, `font-size="${fs}"`); y += 12; });
    if (i < n - 1) s += `<path d="M${x + w + 2} ${mid} h9 m-4 -4 l4 4 l-4 4" fill="none" stroke-width="1.5"/>`; });
  return svg(h + 32, s);
}
// Plot-mountain for stories: labels [exposition, rising, climax, falling, resolution]
function plot(lab){
  const P = [[20, 120], [95, 95], [160, 30], [225, 85], [300, 110]]; let s = `<polyline points="${P.map(p => p.join(',')).join(' ')}" fill="none" stroke-width="2.5"/>`;
  P.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="5" fill="${SUN}"/>` + T(Math.min(Math.max(x, 40), 280), i === 2 ? y - 12 : y + 20, lab[i], 'font-size="9.5" font-weight="700"'); });
  return svg(150, s);
}
window.OWL_NOTE_KIT = Object.assign({ grid, bars, flow, plot, neg }, D);
})();
