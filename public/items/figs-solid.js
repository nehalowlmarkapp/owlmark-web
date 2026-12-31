/* Owlmark figures for Texas grade 7 geometry and data (items/tx-math7.js): triangular prisms, pyramids, nets,
   composite figures, pairs of similar shapes, and two dot plots or box plots to compare.
   Same rules as figs68.js: fn(f, { svg, T, esc }). Drawings are not to scale. Original Owlmark drawings. */
{
const F = window.OWL_FIGS = window.OWL_FIGS || {};
const INK = '#10262d', TEAL = '#0f4c5c', SUN = '#ffc93c', CORAL = '#e8492e', PALE = '#e3f0f1';
const AB = { centimeters: 'cm', meters: 'm', inches: 'in.', feet: 'ft', yards: 'yd' }, u = (v, f) => typeof v === 'number' ? `${v} ${AB[f.unit] || f.unit}` : v;
const poly = (p, fill = PALE, o = '') => `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${fill}" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round" ${o}/>`;
const line = (a, b, o = '') => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${TEAL}" stroke-width="3" ${o}/>`;
const dash = 'stroke-dasharray="6 5"', B = 'font-weight="700"', L = B + ' text-anchor="start"', R = B + ' text-anchor="end"', HT = `stroke-dasharray="6 5" style="stroke:${CORAL}"`;
const sq = (x, y) => `<path d="M${x} ${y - 11} h11 v11" fill="none" stroke="${CORAL}" stroke-width="2"/>`;

// Triangular prism lying on its side. f.b, f.h = base and height of the triangle, f.l = length of the prism.
F.tprism = (f, { svg, T }) => {
  const A = [60, 170], C = [200, 170], P = [130, 60], d = [150, -45], m = p => [p[0] + d[0], p[1] + d[1]];
  const c = poly([P, C, m(C), m(P)], '#cfe6e9') + poly([A, C, P]) + line(P, [130, 170], HT) + sq(130, 170)
    + T(130, 194, u(f.b, f), B) + T(137, 135, u(f.h, f), L + ` fill="${CORAL}"`) + T(290, 172, u(f.l, f), L);
  return svg(400, 206, `Triangular prism. The triangle has base ${u(f.b, f)} and height ${u(f.h, f)}. The prism is ${u(f.l, f)} long`, c);
};
// Rectangular pyramid. f.l, f.w = base, f.h = height straight up from the base (or f.s = slant height of a face).
F.pyr = (f, { svg, T }) => {
  const A = [50, 180], C = [220, 180], D = [290, 130], E = [120, 130], P = [170, 30], M = [170, 155], S = [135, 180];
  let c = poly([A, C, P]) + poly([C, D, P], '#cfe6e9') + line(A, E, dash) + line(E, D, dash) + line(E, P, dash);
  c += f.s ? line(P, S, HT) + T(140, 122, u(f.s, f), R + ` fill="${CORAL}"`) : line(P, M, HT) + T(163, 122, u(f.h, f), R + ` fill="${CORAL}"`);
  c += T(135, 204, u(f.l, f), B) + T(266, 172, u(f.w, f), L);
  return svg(360, 216, `Rectangular pyramid with base ${u(f.l, f)} by ${u(f.w, f)} and ${f.s ? `slant height ${u(f.s, f)}` : `height ${u(f.h, f)}`}`, c);
};
// Nets. f.t 'box' (l, w, h) | 'tri' (b, h, s = sloping sides, l) | 'pyr' (b = side of the square, s = slant height).
F.net = (f, { svg, T }) => {
  if (f.t === 'pyr'){ const x = 130, y = 110, a = 100, h = 90;
    const c = poly([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], SUN) + [[[x, y], [x + a, y], [x + 50, y - h]], [[x, y + a], [x + a, y + a], [x + 50, y + a + h]], [[x, y], [x, y + a], [x - h, y + 50]], [[x + a, y], [x + a, y + a], [x + a + h, y + 50]]].map(p => poly(p)).join('')
      + line([x + 50, y], [x + 50, y - h], HT) + T(x + 92, y - 40, u(f.s, f), L + ` fill="${CORAL}"`) + T(x + 50, y + a - 10, u(f.b, f), B);
    return svg(360, 315, `Net of a square pyramid: a square with sides ${u(f.b, f)} and 4 triangles with height ${u(f.s, f)}`, c); }
  if (f.t === 'tri'){ const x = 30, y = 100, H = 90, w = [90, 110, 90], X = [x, x + 90, x + 200, x + 290];
    const c = w.map((v, i) => poly([[X[i], y], [X[i + 1], y], [X[i + 1], y + H], [X[i], y + H]], i === 1 ? SUN : PALE)).join('') + poly([[X[1], y], [X[2], y], [X[1] + 55, y - 75]]) + poly([[X[1], y + H], [X[2], y + H], [X[1] + 55, y + H + 75]])
      + line([X[1] + 55, y], [X[1] + 55, y - 75], HT) + T(X[1] + 60, y - 12, u(f.h, f), L + ` font-size="14" fill="${CORAL}"`)
      + T(X[0] + 45, y + H + 22, u(f.s, f), B) + T(X[1] + 55, y + H - 10, u(f.b, f), B) + T(X[2] + 45, y + H + 22, u(f.s, f), B) + T(X[3] + 8, y + 50, u(f.l, f), L);
    return svg(400, 280, `Net of a triangular prism: 2 triangles with base ${u(f.b, f)} and height ${u(f.h, f)}, and 3 rectangles ${u(f.l, f)} long with widths ${u(f.s, f)}, ${u(f.b, f)} and ${u(f.s, f)}`, c); }
  const l = 120, w = 60, h = 50, x = 80, y = 14, r = (a, b, W, H, q) => poly([[a, b], [a + W, b], [a + W, b + H], [a, b + H]], q);
  const c = r(x, y, l, h) + r(x, y + h, l, w, SUN) + r(x, y + h + w, l, h) + r(x, y + 2 * h + w, l, w, SUN) + r(x - h, y + h, h, w, '#cfe6e9') + r(x + l, y + h, h, w, '#cfe6e9')
    + T(x + l / 2, y + 2 * h + 2 * w + 22, u(f.l, f), B) + T(x + l + 8, y + 30, u(f.h, f), L) + T(x + l + h + 8, y + h + 35, u(f.w, f), L);
  return svg(360, 270, `Net of a rectangular prism ${u(f.l, f)} long, ${u(f.w, f)} wide and ${u(f.h, f)} high`, c);
};
// Composite figures. f.t: 'L' (w, h, cw, ch = the missing corner) | 'house' (w, h, t = triangle height) | 'semi' (w, h, half circle on the
// right side, so its diameter is h) | 'hole' (w, h, a, b = rectangle cut out) | 'quarter' (s = square, quarter circle shaded) | 'para' (b, p, r: parallelogram on a rectangle).
F.compo = (f, { svg, T }) => {
  const X = 60, Y = 30;
  if (f.t === 'L') {   // to scale, too
    const k = Math.min(220 / f.w, 160 / f.h), W = f.w * k, H = f.h * k, cw = Math.min(Math.max(f.cw * k, 30), W - 30), ch = Math.min(Math.max(f.ch * k, 28), H - 28), x = X + W - cw, y = Y + ch;
    return svg(380, Y + H + 40, `L shape. It is ${u(f.w, f)} wide and ${u(f.h, f)} tall. A ${u(f.cw, f)} by ${u(f.ch, f)} rectangle is missing from the top right corner`,
      poly([[X, Y], [x, Y], [x, y], [X + W, y], [X + W, Y + H], [X, Y + H]]) + `<path d="M${x} ${Y} h${cw} v${ch}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 5"/>`
      + T(X + W / 2, Y + H + 24, u(f.w, f), B) + T(X - 8, Y + H / 2 + 5, u(f.h, f), R) + T(x + cw / 2, Y - 8, u(f.cw, f), B) + T(X + W + 8, Y + ch / 2 + 5, u(f.ch, f), L));
  }
  if (f.t === 'house') {   // drawn to scale, as far as the labels have room
    const k = Math.min(200 / f.w, 170 / (f.h + f.t2)), W = f.w * k, t2 = Math.max(f.t2 * k, 34), h = Math.max(f.h * k, 34), a = 24 + t2, b = a + h, m = X + W / 2;
    return svg(340, b + 40, `Rectangle ${u(f.w, f)} wide and ${u(f.h, f)} tall with a triangle ${u(f.t2, f)} tall on top`,
      poly([[X, a], [X + W, a], [X + W, b], [X, b]]) + poly([[X, a], [X + W, a], [m, 24]], '#cfe6e9') + line([m, a], [m, 24], HT) + sq(m, a)
      + T(m, b + 24, u(f.w, f), B) + T(X - 8, (a + b) / 2 + 5, u(f.h, f), R) + T(m + 8, a - Math.max(14, t2 * .28), u(f.t2, f), L + ` fill="${CORAL}"`));
  }
  if (f.t === 'semi') return svg(350, 190, `Rectangle ${u(f.w, f)} by ${u(f.h, f)} with a half circle on one ${u(f.h, f)} side`,
    poly([[X, Y], [X + 160, Y], [X + 160, Y + 110], [X, Y + 110]]) + `<path d="M${X + 160} ${Y} a55 55 0 0 1 0 110" fill="#cfe6e9" stroke="${TEAL}" stroke-width="3"/>` + line([X + 160, Y], [X + 160, Y + 110], dash)
    + T(X + 80, Y + 134, u(f.w, f), B) + T(X - 8, Y + 60, u(f.h, f), R));
  if (f.t === 'hole') return svg(340, 210, `Shaded rectangle ${u(f.w, f)} by ${u(f.h, f)} with a rectangle ${u(f.a, f)} by ${u(f.b, f)} cut out of the middle`,
    poly([[X, Y], [X + 220, Y], [X + 220, Y + 140], [X, Y + 140]], '#ffe08a') + poly([[X + 60, Y + 40], [X + 160, Y + 40], [X + 160, Y + 100], [X + 60, Y + 100]], '#fff')
    + T(X + 110, Y + 164, u(f.w, f), B) + T(X - 8, Y + 75, u(f.h, f), R) + T(X + 110, Y + 92, u(f.a, f), B + ` font-size="14" style="fill:${INK}"`) + T(X + 66, Y + 68, u(f.b, f), L + ` font-size="14" style="fill:${INK}"`));
  if (f.t === 'quarter') return svg(260, 220, `Square with sides ${u(f.s, f)}. A quarter circle with radius ${u(f.s, f)} is drawn from one corner. The part of the square outside the quarter circle is shaded`,
    poly([[X, Y], [X + 150, Y], [X + 150, Y + 150], [X, Y + 150]], SUN) + `<path d="M${X} ${Y + 150} V${Y} A150 150 0 0 1 ${X + 150} ${Y + 150} Z" fill="#fff" stroke="${TEAL}" stroke-width="3"/>` + T(X + 75, Y + 174, u(f.s, f), B) + T(X - 8, Y + 80, u(f.s, f), R));
  return svg(360, 230, `Parallelogram with base ${u(f.b, f)} and height ${u(f.p, f)} on top of a rectangle ${u(f.b, f)} by ${u(f.r, f)}`,
    poly([[X, 100], [X + 180, 100], [X + 180, 190], [X, 190]]) + poly([[X, 100], [X + 180, 100], [X + 230, 30], [X + 50, 30]], '#cfe6e9') + line([X + 50, 30], [X + 50, 100], HT) + sq(X + 50, 100)
    + T(X + 90, 214, u(f.b, f), B) + T(X - 8, 150, u(f.r, f), R) + T(X + 58, 82, u(f.p, f), L + ` fill="${CORAL}"`));
};
// Two similar shapes side by side, drawn to the sizes on their labels. f.t 'tri' | 'rect', f.a = [bottom, side] of the first, f.b = [bottom, side] of the second, f.n = names.
F.simil = (f, { svg, T }) => {
  const val = v => { const n = Number(String(v).replace(/,/g, '')); return n > 0 ? n : 0; }, A = f.a.map(val), C = f.b.map(val), lim = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const pr = [A, C].find(q => q[0] && q[1]), asp = pr ? lim(pr[0] / pr[1], .4, 2.6) : 1.2, m = [0, 1].find(q => A[q] && C[q]), gr = m === undefined ? 1.8 : lim(C[m] / A[m], 1 / 3, 3);
  const W = Math.min(140, 130 * asp), H = W / asp, k1 = gr >= 1 ? 1 / gr : 1, k2 = gr >= 1 ? 1 : gr, x2 = 78 + W * k1 + 92;
  const sh = (x, y, w, h, v, n, col) => { const q = f.t === 'rect' ? [[x, y], [x + w, y], [x + w, y - h], [x, y - h]] : [[x, y], [x + w, y], [x, y - h]], small = w < 60 || h < 44;
    return poly(q, col) + (f.t === 'rect' ? '' : sq(x, y)) + T(x + w / 2, y + 22, u(v[0], f), B) + T(x - 8, y - h / 2 + 6, u(v[1], f), R) + (small ? T(x + w / 2, y + 42, n, B + ` style="fill:${INK}"`) : T(x + w * (f.t === 'rect' ? .5 : .3), y - h * .2, n, B + ` style="fill:${INK}"`)); };
  const nm = f.n || ['A', 'B'];
  return svg(Math.round(x2 + W * k2 + 30), 200, `Two similar ${f.t === 'rect' ? 'rectangles' : 'right triangles'}. ${nm[0]}: bottom ${u(f.a[0], f)}, side ${u(f.a[1], f)}. ${nm[1]}: bottom ${u(f.b[0], f)}, side ${u(f.b[1], f)}`, sh(78, 150, W * k1, H * k1, f.a, nm[0], PALE) + sh(x2, 150, W * k2, H * k2, f.b, nm[1], '#cfe6e9'));
};
// Two dot plots on the same scale. f.rows = [[name, [values]], [name, [values]]], f.lo, f.hi, f.xl.
F.dots2 = (f, { svg, T, esc }) => {
  const st = Math.min(46, 420 / (f.hi - f.lo)), X = v => 40 + (v - f.lo) * st, W = X(f.hi) + 40; let c = '', y = 0;
  for (const [n, v] of f.rows){ const cn = {}; v.forEach(k => { cn[k] = (cn[k] || 0) + 1; }); const top = Math.max(...Object.values(cn)); y += 34 + top * 17;
    c += T(12, y - top * 17 - 14, n, L) + `<line x1="20" y1="${y}" x2="${W - 20}" y2="${y}" stroke="${INK}" stroke-width="2"/>`;
    for (let k = f.lo; k <= f.hi; k++) c += `<line x1="${X(k)}" y1="${y - 5}" x2="${X(k)}" y2="${y + 5}" stroke="${INK}"/>` + T(X(k), y + 21, k, 'font-size="13"');
    for (const [k, m] of Object.entries(cn)) for (let i = 0; i < m; i++) c += `<circle cx="${X(+k)}" cy="${y - 13 - i * 17}" r="6.5" fill="${CORAL}"/>`;
    y += 30; }
  return `<p style="margin:0 0 4px;font-weight:700">${esc(f.xl)}</p>` + svg(W, y + 4, 'Two dot plots. ' + f.rows.map(([n, v]) => `${n}: ${v.join(', ')}`).join('. '), c);
};
// Two box plots on the same scale. f.rows = [[name, [min, Q1, median, Q3, max]], ...], f.lo, f.hi, f.step, f.xl.
F.boxes = (f, { svg, T, esc }) => {
  const W = 480, X = v => 30 + (v - f.lo) / (f.hi - f.lo) * (W - 60); let c = '';
  f.rows.forEach(([n, v], i) => { const y = 48 + i * 74, [a, q, m, r, b] = v.map(X), ln = (x1, y1, x2, y2, s = INK, w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}"/>`;
    c += T(12, y - 24, n, L) + ln(a, y, q, y) + ln(r, y, b, y) + `<rect x="${q}" y="${y - 16}" width="${r - q}" height="32" fill="${SUN}" fill-opacity=".6" stroke="${INK}" stroke-width="2"/>` + ln(m, y - 16, m, y + 16, CORAL, 3) + ln(a, y - 9, a, y + 9) + ln(b, y - 9, b, y + 9); });
  const y = 48 + f.rows.length * 74 - 40; c += `<line x1="20" y1="${y}" x2="${W - 20}" y2="${y}" stroke="${INK}" stroke-width="2"/>`;
  for (let v = f.lo; v <= f.hi; v += f.step) c += `<line x1="${X(v)}" y1="${y - 5}" x2="${X(v)}" y2="${y + 5}" stroke="${INK}"/>` + T(X(v), y + 21, v, 'font-size="13"');
  return `<p style="margin:0 0 4px;font-weight:700">${esc(f.xl)}</p>` + svg(W, y + 30, 'Two box plots. ' + f.rows.map(([n, v]) => `${n}: minimum ${v[0]}, first quartile ${v[1]}, median ${v[2]}, third quartile ${v[3]}, maximum ${v[4]}`).join('. '), c);
};
// Histogram. f.bins = labels under the bars, f.v = heights, f.max, f.step, f.title, f.xl.
F.histo = (f, { svg, T, esc }) => {
  const w = 62, Y = v => 200 - v / f.max * 170, W = 60 + f.v.length * w + 20; let c = '';
  for (let v = 0; v <= f.max; v += f.step) c += `<line x1="50" y1="${Y(v)}" x2="${W - 10}" y2="${Y(v)}" stroke="#c6d6d9"/>` + T(42, Y(v) + 5, v, 'text-anchor="end" font-size="13"');
  f.v.forEach((v, i) => { c += `<rect x="${60 + i * w}" y="${Y(v)}" width="${w}" height="${200 - Y(v)}" fill="${SUN}" stroke="${TEAL}" stroke-width="2"/>` + T(60 + i * w + w / 2, 220, f.bins[i], 'font-size="13"'); });
  return `<p style="margin:0 0 4px;font-weight:700">${esc(f.title)}</p>` + svg(W, 248, 'Histogram. ' + f.bins.map((b, i) => `${b}: ${f.v[i]}`).join(', '), c + T(W / 2, 242, f.xl, 'font-size="14" font-weight="700"'));
};
// A solid cut by a flat slice. f.t 'box' | 'pyr', f.cut 'h' (level) | 'v' (straight down). f.l, f.w, f.h label the solid when given.
F.slice = (f, { svg, T }) => {
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], cutBox = p => `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${CORAL}" fill-opacity=".45" stroke="${CORAL}" stroke-width="3"/>`;
  const A = [50, 190], C = [220, 190], D = [290, 145], E = [120, 145]; let c, name;
  if (f.t === 'pyr'){ const P = [170, 30];
    c = poly([A, C, P]) + poly([C, D, P], '#cfe6e9') + line(A, E, dash) + line(E, D, dash) + line(E, P, dash) + cutBox(f.cut === 'h' ? [A, C, D, E].map(q => mid(q, P)) : [mid(A, E), mid(C, D), P]); name = 'Rectangular pyramid';
  } else { const up = q => [q[0], q[1] - 95], [a, b, d, e] = [A, C, D, E].map(up);
    c = poly([A, C, b, a]) + poly([C, D, d, b], '#cfe6e9') + poly([a, b, d, e], '#f3f9fa') + line(A, E, dash) + line(E, D, dash) + line(E, e, dash) + cutBox(f.cut === 'h' ? [mid(A, a), mid(C, b), mid(D, d), mid(E, e)] : [mid(A, C), mid(E, D), mid(e, d), mid(a, b)]); name = 'Rectangular prism'; }
  if (f.l) c += T(135, 213, u(f.l, f), B) + T(266, 184, u(f.w, f), L) + (f.t === 'pyr' ? '' : T(42, 148, u(f.h, f), R));
  const pad = f.l && f.t !== 'pyr' && u(f.h, f).length > 5 ? 26 : 0; if (pad) c = `<g transform="translate(${pad} 0)">${c}</g>`;   // room for a long label on the left
  return svg(360 + pad, 222, `${name}${f.l ? ` ${u(f.l, f)} long and ${u(f.w, f)} wide` + (f.h && f.t !== 'pyr' ? ` and ${u(f.h, f)} tall` : '') : ''}, cut by a flat slice ${f.cut === 'h' ? 'parallel to the base' : f.t === 'pyr' ? 'straight down through the top point' : 'straight down, parallel to the ends'}`, c);
};
}
