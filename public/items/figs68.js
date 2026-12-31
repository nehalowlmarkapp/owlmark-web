/* Owlmark figures for Grades 6-8 math: number lines with negatives, the four-quadrant coordinate plane,
   triangles, circles, cylinders, box plots, scatter plots, x-y tables and circle graphs.
   Each figure is fn(f, h) where h = { svg, T, esc } from app.js; app.js adds them to its figure set.
   Original Owlmark drawings. */
{
const F = window.OWL_FIGS = window.OWL_FIGS || {};
const INK = '#10262d', TEAL = '#0f4c5c', SUN = '#ffc93c', CORAL = '#e8492e', PALE = '#e3f0f1', GRID = '#c6d6d9';
// Short unit names inside drawings (questions and read-aloud labels keep the full words).
const AB = { centimeters: 'cm', meters: 'm', millimeters: 'mm', kilometers: 'km', inches: 'in.', feet: 'ft', yards: 'yd', miles: 'mi' };
const ab = u => AB[u] || u;
const m = n => (n < 0 ? '−' + Math.abs(n) : String(n)); // printed minus sign

// Number line. f.from..f.to, tick every f.step (default 1). f.pts = [[x, label]]. f.ray = { x, dir: '<'|'>', closed }.
F.zline = (f, { svg, T }) => {
  const step = f.step || 1, n = Math.round((f.to - f.from) / step), gap = Math.min(56, 520 / n), W = 60 + n * gap, y = 56, X = v => 30 + (v - f.from) / step * gap;
  const every = n > 20 ? 5 : n > 12 ? 2 : 1;
  let c = `<line x1="12" y1="${y}" x2="${W - 12}" y2="${y}" stroke="${INK}" stroke-width="2"/><path d="M6 ${y} l10 -6 v12z M${W - 6} ${y} l-10 -6 v12z" fill="${INK}"/>`;
  for (let i = 0; i <= n; i++){ const v = +(f.from + i * step).toFixed(4), x = X(v), big = v === 0;
    c += `<line x1="${x}" y1="${y - (big ? 11 : 7)}" x2="${x}" y2="${y + (big ? 11 : 7)}" stroke="${INK}" stroke-width="${big ? 3 : 2}"/>`;
    if (f.labs ? f.labs[i] : Math.round(v / step) % every === 0 || big) c += T(x, y + 30, f.labs ? f.labs[i] : m(v), big ? 'font-weight="700"' : 'font-size="14"'); }
  if (f.ray){ const x = X(f.ray.x), end = f.ray.dir === '<' ? 18 : W - 18;
    c += `<line x1="${x}" y1="${y}" x2="${end}" y2="${y}" stroke="${CORAL}" stroke-width="6" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="8" fill="${f.ray.closed ? CORAL : '#fff'}" stroke="${CORAL}" stroke-width="3"/>`; }
  (f.pts || []).forEach(([v, l]) => { const x = X(v); c += `<circle cx="${x}" cy="${y}" r="7" fill="${CORAL}"/>` + T(x, y - 18, l, 'font-weight="700"'); });
  return svg(W, 96, `Number line from ${m(f.from)} to ${m(f.to)}` + (f.pts ? ' with points ' + f.pts.map(p => `${p[1]} at ${m(p[0])}`).join(', ') : '') + (f.ray ? `, ${f.ray.closed ? 'closed' : 'open'} circle at ${m(f.ray.x)} shaded to the ${f.ray.dir === '<' ? 'left' : 'right'}` : ''), c);
};

// Four-quadrant coordinate plane from -n to n. f.pts = [[x, y, label]], f.poly = [[x, y], ...], f.lines = [[x1, y1, x2, y2, color?]] drawn across the grid.
F.qplane = (f, { svg, T, esc }) => {
  const n = f.n || 6, g = Math.min(30, 300 / n), o = 20 + n * g, W = 2 * o, P = (x, y) => [o + x * g, o - y * g];
  let c = '';
  for (let i = -n; i <= n; i++){ const [a] = P(i, 0), [, b] = P(0, i);
    c += `<line x1="${a}" y1="${o - n * g}" x2="${a}" y2="${o + n * g}" stroke="${GRID}"/><line x1="${o - n * g}" y1="${b}" x2="${o + n * g}" y2="${b}" stroke="${GRID}"/>`;
    if (i && (n <= 8 || i % 2 === 0)){ c += `<text x="${a}" y="${o + 16}" text-anchor="middle" font-size="11" fill="currentColor">${m(i)}</text><text x="${o - 6}" y="${b + 4}" text-anchor="end" font-size="11" fill="currentColor">${m(i)}</text>`; } }
  c += `<line x1="${o - n * g - 8}" y1="${o}" x2="${o + n * g + 8}" y2="${o}" stroke="${INK}" stroke-width="2"/><line x1="${o}" y1="${o - n * g - 8}" x2="${o}" y2="${o + n * g + 8}" stroke="${INK}" stroke-width="2"/>`;
  c += T(o + n * g + 4, o - 8, 'x', 'font-weight="700" font-size="14"') + T(o + 12, o - n * g - 2, 'y', 'font-weight="700" font-size="14"');
  if (f.poly) c += `<polygon points="${f.poly.map(p => P(...p).join(',')).join(' ')}" fill="${SUN}" fill-opacity=".45" stroke="${TEAL}" stroke-width="3"/>`;
  if (f.poly2) c += `<polygon points="${f.poly2.map(p => P(...p).join(',')).join(' ')}" fill="${CORAL}" fill-opacity=".3" stroke="${CORAL}" stroke-width="3" stroke-dasharray="7 4"/>`;
  (f.labs || []).forEach(([x, y, l]) => { const [a, b] = P(x, y); c += `<text x="${a}" y="${b + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${esc(l)}</text>`; });
  (f.lines || []).forEach(([x1, y1, x2, y2, col]) => { // extend the segment to the grid edge
    const dx = x2 - x1, dy = y2 - y1; let t0 = -Infinity, t1 = Infinity;
    for (const [p, d] of [[x1, dx], [y1, dy]]) if (d){ const u = (-n - p) / d, v = (n - p) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
    const A = P(x1 + dx * t0, y1 + dy * t0), B = P(x1 + dx * t1, y1 + dy * t1);
    c += `<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${col || TEAL}" stroke-width="3"/>`; });
  (f.pts || []).forEach(([x, y, l]) => { const [a, b] = P(x, y); c += `<circle cx="${a}" cy="${b}" r="5.5" fill="${CORAL}"/>` + (l ? `<text x="${a + 8}" y="${b - 7}" font-size="15" font-weight="700" fill="currentColor">${esc(l)}</text>` : ''); });
  const vs = p => p.map(q => `(${m(q[0])}, ${m(q[1])})`).join(', ');
  return svg(W, W, 'Coordinate plane with four quadrants' + (f.poly ? `. Solid shape with corners ${vs(f.poly)}` : '') + (f.poly2 ? `. Dashed shape with corners ${vs(f.poly2)}` : '') + (f.pts ? '. Points: ' + f.pts.map(p => `${p[2] || ''} (${m(p[0])}, ${m(p[1])})`).join(', ') : '') + (f.lines ? '. ' + f.lines.length + ' line' + (f.lines.length > 1 ? 's' : '') : ''), c);
};

// Triangle with base and height labeled. f.b, f.h (numbers), f.unit, f.shape 'right' | 'acute' | 'obtuse'.
F.tri = (f, { svg, T }) => {
  const s = 220 / Math.max(f.b, f.h * 1.2), bw = f.b * s, hh = f.h * s, X = 40, Y = 30 + hh, top = f.shape === 'right' ? X : f.shape === 'obtuse' ? X + bw + 50 : X + bw * .35;
  const W = Math.max(X + bw, top + 70) + 30;
  let c = `<polygon points="${X},${Y} ${X + bw},${Y} ${top},${Y - hh}" fill="${PALE}" stroke="${TEAL}" stroke-width="3"/>`;
  c += `<line x1="${top}" y1="${Y - hh}" x2="${top}" y2="${Y}" stroke="${CORAL}" stroke-width="2.5" stroke-dasharray="7 5"/><rect x="${top - (top > X + bw - 1 ? 0 : 0)}" y="${Y - 12}" width="12" height="12" fill="none" stroke="${CORAL}" stroke-width="2"/>`;
  if (f.shape === 'obtuse') c += `<line x1="${X + bw}" y1="${Y}" x2="${top}" y2="${Y}" stroke="${CORAL}" stroke-width="2" stroke-dasharray="3 4"/>`;
  c += T(X + bw / 2, Y + 26, `${f.b} ${ab(f.unit)}`, 'font-weight="700"') + T(top + 10, f.shape === 'obtuse' ? Y - hh / 2 : Y - Math.max(22, hh / 4), `${f.h} ${ab(f.unit)}`, 'font-weight="700" text-anchor="start" fill="#e8492e" stroke="#fff" stroke-width="5" paint-order="stroke"');
  return svg(W, Y + 40, `Triangle with base ${f.b} ${f.unit} and height ${f.h} ${f.unit} shown as a dashed line`, c);
};

// Pictures follow the sizes on their labels: num() reads '2 1/2', keep() lets no side get shorter than 0.3 of the longest one.
const num = v => typeof v === 'number' ? v : String(v).trim().split(' ').reduce((n, x) => { const [a, b] = x.split('/'); return n + a / (b || 1); }, 0) || 1;
const keep = a => { const n = a.map(num), m = Math.max(...n) * 0.3; return n.map(v => Math.max(v, m)); };

// Parallelogram or trapezoid with labeled bases and height. f.type 'para' | 'trap', f.b1 (bottom), f.b2 (top, trapezoid), f.h, f.unit.
F.quad = (f, { svg, T }) => {
  const mx = Math.max(f.b1, f.b2 || 0), s = 240 / Math.max(mx, f.h * 1.4), b1 = f.b1 * s, h = f.h * s, X = 30, Y = 34 + h;
  const pts = f.type === 'trap' ? (() => { const b2 = f.b2 * s, off = (b1 - b2) / 2; return [[X, Y], [X + b1, Y], [X + off + b2, Y - h], [X + off, Y - h]]; })() : [[X, Y], [X + b1, Y], [X + b1 + 50, Y - h], [X + 50, Y - h]];
  let c = `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${PALE}" stroke="${TEAL}" stroke-width="3"/>`;
  const hx = pts[3][0] + 0; c += `<line x1="${hx}" y1="${Y - h}" x2="${hx}" y2="${Y}" stroke="${CORAL}" stroke-width="2.5" stroke-dasharray="7 5"/><rect x="${hx}" y="${Y - 12}" width="12" height="12" fill="none" stroke="${CORAL}" stroke-width="2"/>`;
  c += T(X + b1 / 2, Y + 26, `${f.b1} ${ab(f.unit)}`, 'font-weight="700"') + T(hx + 8, Y - h / 2 + 5, `${f.h} ${ab(f.unit)}`, 'font-weight="700" text-anchor="start" fill="#e8492e" stroke="#fff" stroke-width="5" paint-order="stroke"');
  if (f.type === 'trap') c += T((pts[2][0] + pts[3][0]) / 2, Y - h - 10, `${f.b2} ${ab(f.unit)}`, 'font-weight="700"');
  return svg(X + b1 + 90, Y + 40, f.type === 'trap' ? `Trapezoid with bases ${f.b1} and ${f.b2} ${f.unit} and height ${f.h} ${f.unit}` : `Parallelogram with base ${f.b1} ${f.unit} and height ${f.h} ${f.unit}`, c);
};

// Circle with the radius or diameter drawn. f.v (number), f.show 'r' | 'd', f.unit.
F.circ = (f, { svg, T }) => {
  const r = 80, cx = 110, cy = 100; let c = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${PALE}" stroke="${TEAL}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>`;
  c += f.show === 'd' ? `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${CORAL}" stroke-width="3"/>` + T(cx, cy - 10, `${f.v} ${ab(f.unit)}`, 'font-weight="700" fill="#e8492e"')
    : `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${CORAL}" stroke-width="3"/>` + T(cx + r / 2, cy - 10, `${f.v} ${ab(f.unit)}`, 'font-weight="700" fill="#e8492e"');
  return svg(220, 200, `Circle with ${f.show === 'd' ? 'diameter' : 'radius'} ${f.v} ${f.unit}`, c);
};

// Cylinder with radius and height. f.r, f.h, f.unit.
F.cyl = (f, { svg, T }) => {
  const [r2, hh] = keep([num(f.r) * 2, f.h]), s = Math.min(150 / r2, 170 / hh), rx = r2 * s / 2, H = hh * s, ry = rx * 0.26, top = 30 + ry, cx = 100; let c = `<path d="M${cx - rx} ${top} V${top + H} A${rx} ${ry} 0 0 0 ${cx + rx} ${top + H} V${top}" fill="${PALE}" stroke="${TEAL}" stroke-width="3"/>`;
  c += `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="#cfe6e9" stroke="${TEAL}" stroke-width="3"/><path d="M${cx - rx} ${top + H} A${rx} ${ry} 0 0 1 ${cx + rx} ${top + H}" fill="none" stroke="${TEAL}" stroke-width="2" stroke-dasharray="6 5"/>`;
  c += `<line x1="${cx}" y1="${top}" x2="${cx + rx}" y2="${top}" stroke="${CORAL}" stroke-width="3"/>` + T(cx + rx / 2, top - ry - 6, `${f.r} ${ab(f.unit)}`, 'font-weight="700" fill="#e8492e"');
  c += `<line x1="${cx + rx + 14}" y1="${top}" x2="${cx + rx + 14}" y2="${top + H}" stroke="${INK}" stroke-width="2"/>` + T(cx + rx + 20, top + H / 2, `${f.h} ${ab(f.unit)}`, 'font-weight="700" text-anchor="start"');
  return svg(260, top + H + ry + 10, `Cylinder with radius ${f.r} ${f.unit} and height ${f.h} ${f.unit}`, c);
};

// Right triangle with legs a, b and hypotenuse c (any can be '?'). f.unit.
F.rtri = (f, { svg, T }) => {
  const q = v => v === '?' ? 0 : num(v), leg = v => Math.sqrt(Math.max(1, q(f.c) ** 2 - v * v)), [A, B] = keep([q(f.a) || leg(q(f.b)), q(f.b) || leg(q(f.a))]), s = Math.min(230 / B, 170 / A);
  const w = B * s, h = A * s, X = 80, Y = 24 + h; let c = `<polygon points="${X},${Y} ${X + w},${Y} ${X},${Y - h}" fill="${PALE}" stroke="${TEAL}" stroke-width="3"/><rect x="${X}" y="${Y - 16}" width="16" height="16" fill="none" stroke="${CORAL}" stroke-width="2"/>`;
  const u = v => v === '?' ? '?' : `${v} ${f.unit}`, us = v => v === '?' ? '?' : `${v} ${ab(f.unit)}`;
  c += T(X + w / 2, Y + 26, us(f.b), 'font-weight="700"') + T(X - 8, Y - h / 2, us(f.a), 'font-weight="700" text-anchor="end"') + T(X + w / 2 + 14, Y - h / 2 - 10, us(f.c), 'font-weight="700" text-anchor="start" fill="#e8492e"');
  return svg(X + w + 90, Y + 40, `Right triangle with legs ${u(f.a)} and ${u(f.b)} and hypotenuse ${u(f.c)}`, c);
};

// Triangle with its angles labeled. f.a = [A, B, C] (numbers or 'x').
F.tang = (f, { svg, T }) => {
  const P = [[40, 170], [300, 170], [190, 30]]; let c = `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="${PALE}" stroke="${TEAL}" stroke-width="3"/>`;
  const lab = v => typeof v === 'number' ? v + '°' : v; const off = [[38, -10], [-40, -10], [0, 34]];
  P.forEach((p, i) => { c += T(p[0] + off[i][0], p[1] + off[i][1], lab(f.a[i]), `font-weight="700"${typeof f.a[i] === 'number' ? '' : ' fill="#e8492e"'}`); });
  if (f.ext) c += `<line x1="300" y1="170" x2="370" y2="170" stroke="${TEAL}" stroke-width="3"/>` + T(330, 160, lab(f.ext), 'font-weight="700" fill="#e8492e"');
  return svg(f.ext ? 390 : 340, 200, `Triangle with angles ${f.a.map(lab).join(', ')}` + (f.ext ? ` and an exterior angle ${lab(f.ext)}` : ''), c);
};

// Two lines crossing. f.a = the labeled angle (degrees, top), f.ask = 'v' (vertical, bottom) | 's' (supplementary, right).
F.xang = (f, { svg, T }) => {
  const cx = 170, cy = 100, t = (f.deg || 60) * Math.PI / 180, L = 140, dx = L * Math.cos(t), dy = L * Math.sin(t);
  let c = `<line x1="${cx - L}" y1="${cy}" x2="${cx + L}" y2="${cy}" stroke="${TEAL}" stroke-width="3"/><line x1="${(cx - dx * .7).toFixed(1)}" y1="${(cy + dy * .7).toFixed(1)}" x2="${(cx + dx * .7).toFixed(1)}" y2="${(cy - dy * .7).toFixed(1)}" stroke="${TEAL}" stroke-width="3"/>`;
  const far = v => String(v).length > 5 ? 90 : 44, r1 = far(f.lab1), r2 = Math.max(f.r2 || 0, far(f.lab2));   // a long label such as (3x + 5)° needs more room
  c += T(cx + r1 * Math.cos(t / 2), cy - r1 * Math.sin(t / 2) + 6, f.lab1, 'font-weight="700"');
  const q = f.ask === 'v' ? [Math.PI + t / 2] : [t + (Math.PI - t) / 2]; c += T(cx + r2 * Math.cos(q[0]), cy - r2 * Math.sin(q[0]) + 6, f.lab2, 'font-weight="700" fill="#e8492e"');
  return svg(340, 200, `Two lines crossing. One angle is ${f.lab1}; the angle marked ${f.lab2} is ${f.ask === 'v' ? 'across from it' : 'next to it on the same line'}`, c);
};

// Box plot. f.v = [min, Q1, median, Q3, max], f.lo, f.hi, f.step, f.title.
F.box = (f, { svg, T, esc }) => {
  const W = 360, L = 26, R = W - 26, X = v => L + (v - f.lo) / (f.hi - f.lo) * (R - L), y = 50, [a, q1, md, q3, b] = f.v.map(X);
  let c = `<line x1="${a}" y1="${y}" x2="${q1}" y2="${y}" stroke="${INK}" stroke-width="2"/><line x1="${q3}" y1="${y}" x2="${b}" y2="${y}" stroke="${INK}" stroke-width="2"/>`;
  c += `<rect x="${q1}" y="${y - 22}" width="${q3 - q1}" height="44" fill="${SUN}" fill-opacity=".6" stroke="${INK}" stroke-width="2"/><line x1="${md}" y1="${y - 22}" x2="${md}" y2="${y + 22}" stroke="${CORAL}" stroke-width="3"/>`;
  c += `<line x1="${a}" y1="${y - 12}" x2="${a}" y2="${y + 12}" stroke="${INK}" stroke-width="2"/><line x1="${b}" y1="${y - 12}" x2="${b}" y2="${y + 12}" stroke="${INK}" stroke-width="2"/>`;
  c += `<line x1="${L}" y1="${y + 46}" x2="${R}" y2="${y + 46}" stroke="${INK}" stroke-width="2"/>`;
  const room = (R - L) / ((f.hi - f.lo) / f.step), wide = String(f.hi).length * 9 + (f.hi >= 1000 ? 14 : 9), each = Math.ceil(wide / room);   // numbers large enough for a phone: only every 2nd or 3rd one if they do not fit
  for (let v = f.lo, k = 0; v <= f.hi; v += f.step, k++){ const x = X(v); c += `<line x1="${x}" y1="${y + 40}" x2="${x}" y2="${y + 52}" stroke="${INK}"/>` + (k % each ? '' : T(x, y + 71, v >= 1000 ? v.toLocaleString('en-US') : v, 'font-size="16"')); }
  return `<p style="margin:0 0 4px;font-weight:700">${esc(f.title)}</p>` + svg(W, y + 80, `Box plot. Minimum ${f.v[0]}, first quartile ${f.v[1]}, median ${f.v[2]}, third quartile ${f.v[3]}, maximum ${f.v[4]}`, c);
};

// Scatter plot. f.pts = [[x, y]], f.xl, f.yl axis labels, f.xmax, f.ymax, f.line = [x1, y1, x2, y2] optional.
F.scatter = (f, { svg, T, esc }) => {
  const num = v => v < 1000 ? String(+v.toFixed(2)) : v.toLocaleString('en-US'), top = num(f.ymax).length, W = 380, H = 310, L = Math.max(50, 32 + top * 9), B = H - 46, X = x => L + x / f.xmax * (W - L - 20), Y = y => B - y / f.ymax * (B - 20); let c = '';
  const sx = f.xstep || f.xmax / 5, sy = f.ystep || f.ymax / 5;
  for (let v = 0; v <= f.ymax; v += sy) c += `<line x1="${L}" y1="${Y(v)}" x2="${W - 20}" y2="${Y(v)}" stroke="${GRID}"/>` + `<text x="${L - 6}" y="${Y(v) + 5}" text-anchor="end" font-size="15" fill="currentColor">${num(v)}</text>`;
  for (let v = 0; v <= f.xmax; v += sx) c += `<text x="${X(v)}" y="${B + 19}" text-anchor="middle" font-size="15" fill="currentColor">${num(v)}</text>`;
  c += `<line x1="${L}" y1="${B}" x2="${W - 20}" y2="${B}" stroke="${INK}" stroke-width="2"/><line x1="${L}" y1="${B}" x2="${L}" y2="14" stroke="${INK}" stroke-width="2"/>`;
  if (f.line) c += `<line x1="${X(f.line[0])}" y1="${Y(f.line[1])}" x2="${X(f.line[2])}" y2="${Y(f.line[3])}" stroke="${CORAL}" stroke-width="3"/>`;
  f.pts.forEach(([x, y]) => { c += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5" fill="${TEAL}"/>`; });
  const fs = (t, room) => Math.min(15, room / (.58 * Math.max(1, String(t || '').length))).toFixed(1);
  c += T((L + W - 20) / 2, H - 5, f.xl, `font-size="${fs(f.xl, W - L)}" font-weight="700"`) + `<text x="14" y="${B / 2}" font-size="${fs(f.yl, B - 4)}" font-weight="700" fill="currentColor" text-anchor="middle" transform="rotate(-90 14 ${B / 2})">${esc(f.yl)}</text>`;
  return `<p style="margin:0 0 4px;font-weight:700">${esc(f.title || '')}</p>` + svg(W, H, `Scatter plot of ${f.yl} against ${f.xl} with ${f.pts.length} points` + (f.line ? ' and a line of fit' : ''), c);
};

// Plan drawing for performance tasks: an outline from corner points in real units (y goes up). f.pts, f.grid (unit squares),
// f.dash / f.thin = [[x1, y1, x2, y2]] dashed lines, f.circ = [x, y, r], f.lab = [[x, y, text, side]] with side b, t, l, r or c, f.say.
F.plan = (f, { svg, T }) => {
  const xs = f.pts.map(p => p[0]), ys = f.pts.map(p => p[1]), w = Math.max(...xs), h = Math.max(...ys), u = Math.min(300 / w, 200 / h), L = 74, W = w * u + L * 2, H = h * u + 64, X = x => +(L + x * u).toFixed(1), Y = y => +(28 + (h - y) * u).toFixed(1);
  let c = `<polygon points="${f.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="${PALE}" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round"/>`;
  if (f.grid){ for (let x = 1; x < w; x++) c += `<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(h)}" stroke="${TEAL}" stroke-opacity=".35"/>`; for (let y = 1; y < h; y++) c += `<line x1="${X(0)}" y1="${Y(y)}" x2="${X(w)}" y2="${Y(y)}" stroke="${TEAL}" stroke-opacity=".35"/>`; }
  for (const [a, b, d, e] of [...(f.dash || []), ...(f.thin || [])]) c += `<line x1="${X(a)}" y1="${Y(b)}" x2="${X(d)}" y2="${Y(e)}" stroke="${TEAL}" stroke-width="2" stroke-dasharray="6 5"/>`;
  if (f.circ) c += `<circle cx="${X(f.circ[0])}" cy="${Y(f.circ[1])}" r="${f.circ[2] * u}" fill="#fff" stroke="${TEAL}" stroke-width="2"/>`;
  const D = { b: [0, 22, 'middle'], t: [0, -10, 'middle'], l: [-9, 5, 'end'], r: [9, 5, 'start'], c: [0, 5, 'middle'] };
  for (const [x, y, t, s] of f.lab || []) c += `<text x="${X(x) + D[s][0]}" y="${Y(y) + D[s][1]}" text-anchor="${D[s][2]}" font-size="15" font-weight="700" fill="${s === 'c' ? INK : 'currentColor'}">${t}</text>`;
  return svg(W, H, f.say, c);
};

// x-y (input-output) table. f.x, f.y arrays; f.hx, f.hy headers.
F.xy = (f, { esc }) => `<table class="sl xy"><tbody><tr><th>${esc(f.hx || 'x')}</th>${f.x.map(v => `<td>${esc(m(v))}</td>`).join('')}</tr><tr><th>${esc(f.hy || 'y')}</th>${f.y.map(v => `<td>${esc(typeof v === 'number' ? m(v) : v)}</td>`).join('')}</tr></tbody></table>`;

// Circle graph. f.parts = [[label, percent]], f.title.
F.pie = (f, { svg, T, esc }) => {
  const cols = [TEAL, SUN, CORAL, '#7cc4cf', '#9b7ede', '#1d7a55'], cx = 110, cy = 110, r = 96; let a0 = -Math.PI / 2, c = '', key = '';
  f.parts.forEach(([l, p], i) => { const a1 = a0 + p / 100 * 2 * Math.PI, big = p > 50 ? 1 : 0;
    c += `<path d="M${cx} ${cy} L${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)} A${r} ${r} 0 ${big} 1 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}Z" fill="${cols[i % cols.length]}" stroke="#fff" stroke-width="2"/>`;
    key += `<rect x="236" y="${30 + i * 28}" width="16" height="16" fill="${cols[i % cols.length]}"/>` + T(260, 44 + i * 28, `${l}: ${p}%`, 'text-anchor="start" font-size="15"'); a0 = a1; });
  return `<p style="margin:0 0 4px;font-weight:700">${esc(f.title)}</p>` + svg(420, 222, 'Circle graph. ' + f.parts.map(([l, p]) => `${l} ${p}%`).join(', '), c + key);
};

// Rectangular prism with labeled edges (not unit cubes). f.l, f.w, f.h, f.unit.
F.box3 = (f, { svg, T }) => {
  const [L, W, H] = keep([f.l, f.w, f.h]), s = Math.min(180 / L, 170 / H), l = L * s, h = H * s, dx = Math.min(80, Math.max(24, W * s * 0.45)), dy = -dx * 2 / 3, X = 30, Y = 30 - dy + h; let c = '';
  c += `<polygon points="${X},${Y} ${X + l},${Y} ${X + l},${Y - h} ${X},${Y - h}" fill="${SUN}" stroke="${TEAL}" stroke-width="3"/>`;
  c += `<polygon points="${X},${Y - h} ${X + l},${Y - h} ${X + l + dx},${Y - h + dy} ${X + dx},${Y - h + dy}" fill="#ffe08a" stroke="${TEAL}" stroke-width="3"/>`;
  c += `<polygon points="${X + l},${Y} ${X + l + dx},${Y + dy} ${X + l + dx},${Y - h + dy} ${X + l},${Y - h}" fill="#e0a92a" stroke="${TEAL}" stroke-width="3"/>`;
  c += T(X + l / 2, Y + 24, `${f.l} ${ab(f.unit)}`, 'font-weight="700"') + T(X + l + dx / 2 + 26, Y + dy / 2 + 8, `${f.w} ${ab(f.unit)}`, 'font-weight="700" text-anchor="start"') + T(X - 8, Y - h / 2, `${f.h} ${ab(f.unit)}`, 'font-weight="700" text-anchor="end"');
  return svg(X + l + dx + 110, Y + 36, `Rectangular prism ${f.l} by ${f.w} by ${f.h} ${f.unit}`, `<g transform="translate(40 0)">${c}</g>`);
};
}
