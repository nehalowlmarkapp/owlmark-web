/* ===== Owl Notes for Kindergarten, grade 1 and grade 2: the helper (2026-12-29) =====
   Nehal 2026-12-29: "Owl notes for each grade and subject matching at least the state standards". These notes are read by a child
   together with a grown-up, so sentences are short and each note ends with one thing to do at home ("For grown-ups", field test).
   A note is written as lines, so that 87 notes stay easy to read and to fix:
     # key | Name      b: big idea   w: word = meaning | ...   r: rule | ...   c: caption of the picture
     x: question | step | step => answer   y: the same, one step harder   o: watch out   t: remember it   l: where you use it
     g: for grown-ups   q: question => answer | ... (five, the last a challenge)   k: keys of notes that go with it
     dw: why it works   dr: a short text to read (\\n = new line)   dx: a harder question, like x   ds: a mistake   df: how to fix it   dg: three challenges
   Standards used as a checklist only (Common Core K to 2, Maryland and Massachusetts K to 2). All wording, numbers and pictures are ours. */
(function(){
const K = window.OWL_NOTE_KIT; if (!K) return;
const { svg, T, SUN } = K, B = 'font-weight="700"', CORAL = '#ff8a65', SKY = '#7cc4d8';
const cut = (s, d = ' | ') => s.split(d).map(x => x.trim()), ans = s => { const i = s.lastIndexOf('=>'); if (i < 0) throw new Error('no answer: ' + s); return [s.slice(0, i).trim(), s.slice(i + 2).trim()]; };
const worked = s => { const [l, a] = ans(s), [q, ...steps] = cut(l); return { q, steps, a }; };
window.OWL_NOTE_K2 = (set, subject, groups, free, pics, text) => {
  const N = window.OWL_NOTES[set] = {};
  for (const part of text.trim().split(/\n(?=# )/)){ const L = part.split('\n').filter(Boolean), [k, name] = cut(L[0].slice(2)), o = {};
    for (const l of L.slice(1)){ const m = /^(\w{1,2}): (.*)$/.exec(l); if (!m || o[m[1]]) throw new Error(set + '.' + k + ': ' + l.slice(0, 60)); o[m[1]] = m[2]; }
    for (const f of 'b w r c x y o t l g q k dw dx ds df dg'.split(' ')) if (!o[f]) throw new Error(`${set}.${k}: no ${f}`);
    if (!pics[k]) throw new Error('no picture ' + set + '.' + k);
    const pairs = s => cut(s).map(ans);
    N[k] = { name, big: o.b, words: cut(o.w).map(x => { const i = x.indexOf(' = '); return [x.slice(0, i), x.slice(i + 3)]; }), rules: cut(o.r), pic: pics[k], cap: o.c, ex: worked(o.x), ex2: worked(o.y), watch: o.o, tip: o.t, life: o.l, test: o.g,
      links: o.k.split(' '), quick: pairs(o.q).map(([q, a], i) => [i === 4 ? 'Challenge: ' + q : q, a]), deep: { why: o.dw, ...(o.dr ? { read: o.dr.replace(/\\n/g, '\n') } : {}), ...worked(o.dx), said: o.ds, fix: o.df, go: pairs(o.dg) } };
    const n = N[k]; if (n.quick.length !== 5 || n.deep.go.length !== 3 || n.words.length < 4 || n.rules.length < 4 || [n.ex, n.ex2, n.deep].some(x => x.steps.length < 2)) throw new Error('not complete: ' + set + '.' + k); }
  for (const k in N) for (const l of N[k].links) if (!N[l] || l === k) throw new Error(`${set}.${k}: link ${l}`);
  window.OWL_NOTE_GROUPS[set] = { subject, groups }; window.OWL_NOTE_FREE[set] = free;
};
/* Pictures */
const dot = (x, y, r = 9, f = SUN) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke-width="1.3"/>`;
const rect = (x, y, w, h, f = SUN, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" fill-opacity="${o}" stroke-width="1.4"/>`;
// Ten frame at x, y: a dots of one color, then b of another.
const frame = (x, y, a, b = 0, u = 24) => Array.from({ length: 10 }, (_, i) => rect(x + i % 5 * u, y + (i / 5 | 0) * u, u, u, 'none') + (i < a + b ? dot(x + i % 5 * u + u / 2, y + (i / 5 | 0) * u + u / 2, u * .34, i < a ? SUN : CORAL) : '')).join('');
// Base ten blocks: hundreds, tens, ones, from left to right.
const blocks = (h, t, o, x = 16, y = 14) => { let s = '', c = x; const u = 7;
  for (let i = 0; i < h; i++){ s += rect(c, y, 70, 70, SUN, .5); for (let j = 1; j < 10; j++) s += `<path d="M${c + j * u} ${y} v70 M${c} ${y + j * u} h70" stroke-width=".5" fill="none"/>`; c += 76; }
  for (let i = 0; i < t; i++){ s += rect(c, y, 9, 70, SKY, .8); for (let j = 1; j < 10; j++) s += `<path d="M${c} ${y + j * u} h9" stroke-width=".5"/>`; c += 13; } if (t) c += 6;
  for (let i = 0; i < o; i++) s += rect(c + (i % 3) * 12, y + 61 - (i / 3 | 0) * 12, 9, 9, CORAL, .9); return s; };
// A row of boxes with one letter, sound or word in each. on: which boxes are colored.
const boxes = (l, y = 14, on = [], h = 34) => { const w = l.map(x => Math.max(34, String(x).length * 9.4 + 14)), all = w.reduce((a, b) => a + b, 0) + (l.length - 1) * 6, z = Math.min(1, 304 / all); let c = (320 - all * z) / 2;
  return l.map((x, i) => { const s = rect(c, y, w[i] * z, h, on.includes(i) ? SUN : SKY, on.includes(i) ? .85 : .25) + T(c + w[i] * z / 2, y + h / 2 + 6, x, B + ` font-size="${(17 * z).toFixed(1)}"`); c += (w[i] + 6) * z; return s; }).join(''); };
const clock = (cx, cy, h, m, r = 46) => { let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SUN}" fill-opacity=".2" stroke-width="2"/>`; for (let i = 1; i <= 12; i++){ const a = i * Math.PI / 6; s += T((cx + Math.sin(a) * r * .8).toFixed(1), (cy - Math.cos(a) * r * .8 + 4).toFixed(1), i, B + ' font-size="10"'); }
  const hand = (a, l, w, c) => `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.sin(a) * l).toFixed(1)}" y2="${(cy - Math.cos(a) * l).toFixed(1)}" stroke-width="${w}" stroke="${c}" stroke-linecap="round"/>`;
  return s + hand((h % 12 + m / 60) * Math.PI / 6, r * .42, 4.5, CORAL) + hand(m * Math.PI / 30, r * .64, 2.5, 'currentColor') + `<circle cx="${cx}" cy="${cy}" r="3" fill="currentColor"/>`; };
const COIN = { 1: ['penny', 13, '#e0a070'], 5: ['nickel', 16, '#d5dbe0'], 10: ['dime', 12, '#d5dbe0'], 25: ['quarter', 19, '#d5dbe0'] };
const coins = (l, y = 34, name = true) => { const g = 300 / l.length; return l.map((v, i) => { const x = 10 + g * i + g / 2, [n, r, f] = COIN[v]; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke-width="1.4"/>` + `<text x="${x}" y="${y + 4}" text-anchor="middle" stroke="none" fill="#13262b" ${B} font-size="10">${v}¢</text>` + (name ? T(x, y + 34, n, 'font-size="10"') : ''); }).join(''); };
const poly = (p, f = SUN, o = .6) => `<polygon points="${p}" fill="${f}" fill-opacity="${o}" stroke-width="1.8"/>`;
// Text lines with a label in front: [[label, text], ...]
const lines = (l, w = 74) => svg(l.length * 30 + 8, l.map(([a, b], i) => rect(8, 5 + i * 30, w, 24, SUN, .7) + T(8 + w / 2, 21 + i * 30, a, B + ' font-size="11"') + `<text x="${w + 18}" y="${21 + i * 30}" stroke="none" font-size="12">${b}</text>`).join(''));
window.OWL_NOTE_K2PIC = { ...K, B, CORAL, SKY, dot, rect, frame, blocks, boxes, clock, coins, poly, lines };
})();
