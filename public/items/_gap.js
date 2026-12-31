/* Helper and pictures for the skills added after the main-features review of 2026-12-29 (files gap-k3.js, gap-g4.js, gap-g6.js, gap-g7.js, gap-g8.js).
   The topic lists began with Florida's standards, so some skills that Common Core states teach had no topic of their own.
   OWL_GAP(grade, topic, build) adds the questions of one new topic. Each question
     - has its own skill code (MA.<grade>.<letters>.9.<n>; Florida has no such benchmark, so Florida's lists and tests never use it),
     - carries the Common Core code and the mark gap: '<topic>'.
   Which states put it on a full test is decided in one place, OFF below. A question joins a state's test in the category of an
   older question of the same kind (LIKE). In the states listed in OFF the topic is extra practice and stays off the test.
   Loaded after the state files and before _tidy.js. Holds no questions. */
{
const ALLS = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
// topic: [skill code, bank category, code of an older question that shows where a state sorts this skill]
const G = window.OWL_GAPS = {
  K: { build: ['MA.K.GR.9.1', 'geo', 'MA.K.GR.1.4'] },
  2: { skip: ['MA.2.NSO.9.1', 'num', 'MA.2.NSO.2.2'], rows: ['MA.2.GR.9.1', 'geo', 'MA.2.GR.1.1'] },
  4: { addsub: ['MA.4.NSO.9.1', 'whole', 'MA.4.NSO.2.2'], shapes: ['MA.4.GR.9.1', 'geo', 'MA.4.GR.1.1'] },
  6: { div: ['MA.6.NSO.9.1', 'nso', 'MA.6.NSO.2.1'], twovar: ['MA.6.AR.9.1', 'ar', 'MA.6.AR.2.2'] },
  7: { urate: ['MA.7.AR.9.1', 'prop', 'MA.7.AR.4.2'], tri: ['MA.7.GR.9.1', 'geo', 'MA.7.GR.1.3'], angles: ['MA.7.GR.9.2', 'geo', 'MA.7.GR.1.3'] },
  8: { compf: ['MA.8.F.9.1', 'lin', 'MA.8.F.1.2'], congr: ['MA.8.GR.9.1', 'geo', 'MA.8.GR.2.1'], volcs: ['MA.8.GR.9.2', 'geo', 'MA.8.GR.1.1'], twoway: ['MA.8.DP.9.1', 'lin', 'MA.8.DP.1.2'],
    paral: ['MA.8.GR.9.3', 'geo', 'MA.8.GR.1.4'] } // paral: a line across two parallel lines. No topic of its own: practiced in "Angle relationships" (2026-12-31)
};
// States that do not teach the skill in that grade, by Common Core code. Florida uses its own built-in test. Read 2026-12-29 in the
// states' own standards or their crosswalks: TX, GA, IN, NE, OK, SC, VA, MN, MD (revised 2025: symmetry is grade 2, angle pairs and
// building triangles are grade 8, volume of round solids is grade 7, congruence is Algebra 1), NY (two-way tables are Algebra 1),
// TN and NC (no slices; TN no two-way tables). Where a state's wording was not clear, the skill stays off its test.
const OFF = window.OWL_GAP_OFF = {
  'K.G.B.5': 'VA MN NE SC', 'K.G.B.6': 'VA MN NE SC', '2.NBT.A.2': 'TX OK NE MN', '2.G.A.2': 'TX VA OK NE MN GA',
  '4.NBT.B.4': 'IN OK', '4.G.A.3': 'IN SC VA MD OK',
  '6.NS.B.2': 'TX VA MN OK GA IN', '6.EE.C.9': 'NE GA VA',
  '7.RP.A.1': 'VA IN MN OK', '7.G.A.2': 'TX GA IN NE OK VA MN MD', '7.G.A.3': 'TX IN NE OK VA MN SC TN NC', '7.G.B.5': 'IN OK VA MN MD',
  '8.F.A.2': 'TX NE OK MN VA', '8.G.A.2': 'GA IN OK MN VA MD TN', '8.G.C.9': 'OK VA MN MD', '8.SP.A.4': 'TX GA IN NE OK NY TN SC VA MN', '8.G.A.5': 'AR GA IN OK VA MN MD'
};
const off = (code, s) => s === 'FL' || ` ${OFF[code] || ''} `.includes(` ${s} `);
window.OWL_GAP_ON = (code, s) => !off(code, s);

window.OWL_GAP = (key, topic, pre, build) => {
  const B = (window.OWL_BANK || {})[key], g = G[key][topic]; if (!B) return;
  const NEW = []; let n = 0;
  const put = (cc, o) => NEW.push({ id: `${pre}-${String(++n).padStart(3, '0')}`, cat: g[1], gap: topic, align: { 'FL-BEST': g[0], CCSS: cc }, ...o });
  const spread = (ch, at) => { const c = ch.map(String); if (B.shuffle) return [c, 0]; const r = c.shift(), a = at != null ? at : n % 4; c.splice(a, 0, r); return [c, a]; };
  const mc = (cc, diff, stem, ch, why, x = {}) => { const { at, ...r } = x, [choices, answer] = spread(ch, at); put(cc, { type: 'mc', diff, stem, choices, answer, why, ...r }); };
  const en = (cc, diff, stem, answer, unit, why, x = {}) => put(cc, { type: 'entry', diff, stem, answer, unit, why, ...x });
  const mu = (cc, diff, stem, ch, right, why, x = {}) => { let choices = ch, answer = right; if (!B.shuffle){ const at = ch.map((_, i) => (i * 2 + n) % ch.length); choices = []; ch.forEach((t, i) => { choices[at[i]] = t; }); answer = right.map(i => at[i]).sort((a, b) => a - b); } put(cc, { type: 'multi', diff, stem, choices, answer, why, ...x }); }; // odd number of choices
  const two = (cc, diff, setup, a, b, why, x = {}) => put(cc, { type: 'ebsr', points: 2, diff, stem: setup + ' This question has two parts. Answer Part A, then Part B.', parts: [a, b].map(([stem, ch]) => { const at = (n + stem.length) % ch.length, l = ch.slice(1); l.splice(at, 0, ch[0]); return { type: 'mc', stem, choices: l.map(String), answer: at, fixed: true }; }), why, ...x });
  const fig = f => ({ fig: f }), tbl = (h, rows) => ({ fig: { k: 'tbl', h, rows } }), T = f => (...a) => { f(...a); NEW[NEW.length - 1].think = true; };
  build({ mc, en, mu, two, tmc: T(mc), ten: T(en), tmu: T(mu), ttwo: T(two), fig, tbl });
  B.items.push(...NEW);
};

/* The state's test profile looks at each new question as if it were an older one of the same kind. */
const ST = window.OWL_STATE;
if (ST && ST.profile){
  const base = ST.profile;
  ST.profile = (state, subject, grade) => {
    const p = base(state, subject, grade), t = subject === 'math' && G[grade]; if (!p || !t) return p;
    const on = p.onTest, cat = p.cat, as = it => ({ ...it, align: { 'FL-BEST': t[it.gap][2] } });
    p.onTest = function(it, g){ return it.gap && t[it.gap] ? !off(it.align.CCSS, state) && (on ? on.call(this, as(it), g) : true) : on ? on.call(this, it, g) : !it.practice; };
    p.cat = function(it, g){ return cat.call(this, it.gap && t[it.gap] ? as(it) : it, g); };
    return p;
  };
}

/* Topic lists: right after the topic named, so related skills sit together. A state that does not teach a new topic in that grade
   sees it under "More topics" (OWL_SCI_LIST holds a state's own list in its own order). */
window.OWL_GAP_TOPIC = (key, after, t, cc) => {
  const L = window.OWL_TOPICS[key], i = L.findIndex(x => x.id === after); if (i < 0) throw new Error('topic ' + after);
  L.splice(i + 1, 0, { ...t, codes: [G[key][t.id][0]] }); window.OWL_CCSS[key][t.id] = { cc };
};
window.OWL_GAP_LISTS = key => {
  const L = window.OWL_TOPICS[key], S = window.OWL_SCI_LIST = window.OWL_SCI_LIST || {}, bank = window.OWL_BANK[key], codes = {};
  for (const id of Object.keys(G[key])) codes[id] = window.OWL_CCSS[key][id] ? window.OWL_CCSS[key][id].cc : [];
  for (const s of ALLS){ const l = L.filter(t => !G[key][t.id] || codes[t.id].some(c => !off(c, s))); if (l.length < L.length) S[`${key}~${s}`] = l.map(t => t.id).join(' '); }
};

/* ---------- Pictures ---------- */
const F = window.OWL_FIGS = window.OWL_FIGS || {};
const TEAL = '#0f4c5c', SUN = '#ffc93c', CORAL = '#e8492e', PALE = '#e3f0f1', INK = '#10262d', HX = '#cfe6e9';
const B7 = 'font-weight="700"', ab = u => ({ centimeters: 'cm', meters: 'm', inches: 'in.', feet: 'ft', yards: 'yd' })[u] || u || '';
const lab = (v, f) => typeof v === 'number' ? `${v} ${ab(f.unit)}` : v;
// Shapes on small grids, side by side. f.s = [{ p: [[x, y]...], l: label, rt: [corner numbers with a square mark], cut: [[x1, y1, x2, y2]] dashed lines, sl: [[x, y, name]] names of sides }]
F.shp = (f, { svg, T }) => {
  const u = f.u || 22; let x0 = 8, c = '', H = 0; const say = [];
  f.s.forEach((s, k) => {
    const w = Math.max(...s.p.map(q => q[0])), h = Math.max(...s.p.map(q => q[1])), P = q => [+(x0 + 8 + q[0] * u).toFixed(1), +(10 + (f.h - q[1]) * u).toFixed(1)];
    if (f.grid) { for (let i = 0; i <= w; i++) c += `<line x1="${P([i, 0])[0]}" y1="${P([0, h])[1]}" x2="${P([i, 0])[0]}" y2="${P([0, 0])[1]}" stroke="#c6d6d9"/>`; for (let j = 0; j <= h; j++) c += `<line x1="${P([0, j])[0]}" y1="${P([0, j])[1]}" x2="${P([w, j])[0]}" y2="${P([0, j])[1]}" stroke="#c6d6d9"/>`; }
    c += `<polygon points="${s.p.map(q => P(q).join(',')).join(' ')}" fill="${HX}" fill-opacity="${f.grid ? .7 : 1}" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round"/>`;
    for (const i of s.rt || []){ const a = P(s.p[i]), n = s.p.length, un = q => { const b = P(q), d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d * 10, (b[1] - a[1]) / d * 10]; }, v = un(s.p[(i + 1) % n]), z = un(s.p[(i + n - 1) % n]);
      c += `<path d="M${a[0] + v[0]} ${a[1] + v[1]} l${z[0]} ${z[1]} L${a[0] + z[0]} ${a[1] + z[1]}" fill="none" stroke="${CORAL}" stroke-width="2"/>`; }
    for (const l of s.cut || []){ const a = P([l[0], l[1]]), b = P([l[2], l[3]]); c += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${CORAL}" stroke-width="3" stroke-dasharray="7 5"/>`; }
    for (const [x, y, t] of s.sl || []){ const a = P([x, y]); c += T(a[0], a[1] + 6, t, B7 + ' font-size="17"'); }
    if (s.l) c += T(x0 + 8 + w * u / 2, 30 + f.h * u, s.l, B7);
    say.push(`${s.l || 'shape'}: ${s.say || s.p.length + ' sides'}`); x0 += w * u + 26; });
  return svg(x0, (f.s.some(s => s.l) ? 40 : 20) + f.h * u, 'Shapes. ' + say.join('. '), c);
};
// Rays from one point. f.r = [degrees], f.lab = [[degrees, text, distance?]], f.sq = [degrees where a square mark starts], f.pts = [[degrees, letter]], f.v = letter at the point
F.rays = (f, { svg, T }) => {
  const cx = 160, cy = f.full ? 125 : 150, R = 118, D = Math.PI / 180, at = (d, r) => [+(cx + r * Math.cos(d * D)).toFixed(1), +(cy - r * Math.sin(d * D)).toFixed(1)]; let c = '';
  for (const d of f.sq || []){ const a = at(d, 14), b = at(d + 90, 14), m = at(d + 45, 19.8); c += `<path d="M${a} L${m} L${b}" fill="none" stroke="${CORAL}" stroke-width="2.5"/>`; }
  for (const d of f.r){ const a = at(d, R); c += `<line x1="${cx}" y1="${cy}" x2="${a[0]}" y2="${a[1]}" stroke="${TEAL}" stroke-width="3.5" stroke-linecap="round"/>`; }
  for (const [d, t, r] of f.lab || []){ const a = at(d, r || 62); c += T(a[0], a[1] + 5, t, B7 + ' font-size="16"'); }
  for (const [d, t] of f.pts || []){ const a = at(d, R + 14); c += T(a[0], a[1] + 5, t, B7 + ' font-size="15"'); }
  c += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${INK}"/>`; if (f.v) c += T(cx - 4, cy + 22, f.v, B7 + ' font-size="15"');
  return svg(320, f.full ? 250 : 178, f.say || 'Angles that share one point: ' + (f.lab || []).map(l => l[1]).join(', '), c);
};
// Cone: f.r (or f.d), f.h, f.unit. Sphere: f.r or f.d. solid3: a cylinder, a cone and a sphere of the same width.
F.cone = (f, { svg, T }) => {
  const n = v => parseFloat(v) || 1, wide = f.d != null ? n(f.d) : 2 * n(f.r), tall = Math.min(Math.max(n(f.h), wide * 0.4), wide * 3), k = Math.min(150 / wide, 158 / tall), cx = 110, rx = wide * k / 2, ry = rx / 4, top = 20, b = top + tall * k; let c = `<path d="M${cx - rx} ${b} L${cx} ${top} L${cx + rx} ${b} A${rx} ${ry} 0 0 1 ${cx - rx} ${b}Z" fill="${PALE}" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round"/><path d="M${cx - rx} ${b} A${rx} ${ry} 0 0 1 ${cx + rx} ${b}" fill="none" stroke="${TEAL}" stroke-width="2" stroke-dasharray="6 5"/>`;
  c += `<line x1="${cx}" y1="${top}" x2="${cx}" y2="${b}" stroke="${CORAL}" stroke-width="2.5" stroke-dasharray="7 5"/>` + T(rx > 50 && b - top > 90 ? cx - 7 : cx - rx * 0.4 - 10, top + (b - top) * (rx > 50 && b - top > 90 ? 0.68 : 0.36), lab(f.h, f), B7 + ` text-anchor="end" fill="${CORAL}" font-size="15"`);
  c += f.d != null ? `<line x1="${cx - rx}" y1="${b}" x2="${cx + rx}" y2="${b}" stroke="${CORAL}" stroke-width="2.5"/>` + T(cx, b + ry + 20, `${lab(f.d, f)} across`, B7) : `<line x1="${cx}" y1="${b}" x2="${cx + rx}" y2="${b}" stroke="${CORAL}" stroke-width="2.5"/>` + T(cx + rx / 2, b + ry + 19, lab(f.r, f), B7 + ` fill="${CORAL}" font-size="15"`);
  return svg(230, b + ry + 28, `Cone with ${f.d != null ? 'diameter ' + lab(f.d, f) : 'radius ' + lab(f.r, f)} and height ${lab(f.h, f)}`, c);
};
F.sph = (f, { svg, T }) => {
  const cx = 105, cy = 100, r = 84; let c = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${PALE}" stroke="${TEAL}" stroke-width="3"/><path d="M${cx - r} ${cy} A${r} 20 0 0 0 ${cx + r} ${cy}" fill="none" stroke="${TEAL}" stroke-width="2"/><path d="M${cx - r} ${cy} A${r} 20 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${TEAL}" stroke-width="2" stroke-dasharray="6 5"/>`;
  c += f.d != null ? `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${CORAL}" stroke-width="2.5"/>` + T(cx, cy - 24, lab(f.d, f), B7 + ` fill="${CORAL}"`) : `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${CORAL}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>` + T(cx + r / 2, cy - 24, lab(f.r, f), B7 + ` fill="${CORAL}"`);
  return svg(210, 200, `Sphere with ${f.d != null ? 'diameter ' + lab(f.d, f) : 'radius ' + lab(f.r, f)}`, c);
};
// First-quadrant graph with named axes. f.xl, f.yl, f.xm, f.ym (largest values), f.xs, f.ys (steps), f.ln = [[[x, y]...]] lines, f.dots = [[x, y, label?]], f.nm = names of the lines, f.np = where the names stand [[x, y]]
F.fgr = (f, { svg, T, esc }) => {
  const L = 52, W = 270, Tp = 14, H = 180, X = x => +(L + x / f.xm * W).toFixed(1), Y = y => +(Tp + H - y / f.ym * H).toFixed(1), col = [CORAL, TEAL]; let c = '';
  for (let x = 0; x <= f.xm + 1e-9; x += f.xs) c += `<line x1="${X(x)}" y1="${Tp}" x2="${X(x)}" y2="${Tp + H}" stroke="#c6d6d9"/>` + T(X(x), Tp + H + 18, +x.toFixed(2), 'font-size="13"');
  for (let y = 0; y <= f.ym + 1e-9; y += f.ys) c += `<line x1="${L}" y1="${Y(y)}" x2="${L + W}" y2="${Y(y)}" stroke="#c6d6d9"/>` + T(L - 7, Y(y) + 5, +y.toFixed(2), 'font-size="13" text-anchor="end"');
  c += `<path d="M${L} ${Tp} V${Tp + H} H${L + W}" fill="none" stroke="${INK}" stroke-width="2"/>`;
  (f.ln || []).forEach((l, i) => { c += `<polyline points="${l.map(q => X(q[0]) + ',' + Y(q[1])).join(' ')}" fill="none" stroke="${col[i % 2]}" stroke-width="3.5"/>`; if (f.nm) c += T(X(f.np[i][0]), Y(f.np[i][1]) + 5, f.nm[i], B7 + ` font-size="15" fill="${col[i % 2]}"`); });
  (f.dots || []).forEach(q => { c += `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="5" fill="${TEAL}"/>`; if (q[2]) { /* on a rising line, the label goes to the upper left (or lower right near the y-axis), so the line does not cross it */
    const up = (f.ln || []).some(l => l.some((a, i) => { const b = l[i + 1]; return b && b[1] > a[1] && b[0] > a[0] && q[0] >= a[0] && q[0] <= b[0] && Math.abs(a[1] + (b[1] - a[1]) * (q[0] - a[0]) / (b[0] - a[0]) - q[1]) < f.ym / 60; })), wide = String(q[2]).length * 7 + 12;
    const [dx, dy, an] = !up ? [8, -7, 'start'] : (q[0] / f.xm * W > wide ? [-8, -7, 'end'] : (q[1] / f.ym * H > 20 ? [8, 17, 'start'] : [8, -7, 'start']));
    c += T(X(q[0]) + dx, Y(q[1]) + dy, q[2], B7 + ` font-size="13" text-anchor="${an}"`); } });
  c += T(L + W / 2, Tp + H + 38, f.xl, B7 + ' font-size="14"');
  return `<p style="margin:0 0 4px;font-weight:700">${esc(f.yl)}</p>` + svg(L + W + 16, Tp + H + 46, `Graph. Across: ${f.xl}. Up: ${f.yl}. ` + (f.ln || []).map((l, i) => `${f.nm ? f.nm[i] : 'Line'} goes ${l.map(q => `(${q[0]}, ${q[1]})`).join(' to ')}`).join('. ') + (f.dots || []).map(q => ` (${q[0]}, ${q[1]})`).join(','), c);
};
}
