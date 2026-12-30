/* Helper and pictures for the topics made from Owl Notes that had no topic of their own (Nehal, 2026-12-30). Holds no questions.
   OWL_NOTE(bank, topic id, name, after which topic, category, id prefix, build, lesson) adds one topic with the code OWN.<bank>.<id>.
   The topic id is the key of the Owl Note, so the note's practice link finds it. std-own.js says which states list the topic.
   The right choice is written first and is spread here in the banks that do not mix their choices.
   A why is written "hint | next step | ... | Why ...? reason"; the steps get their numbers here.
   borrow() copies questions that we already have. Copies from the same grade carry dup, so a full-length test never has both. */
window.OWL_NOTE = (g, id, name, after, cat, pre, build, lesson) => {
  const B = (window.OWL_BANK || {})[g], TP = window.OWL_TOPICS, l = TP[g], code = `OWN.${g}.${id}`, NEW = [], read = g[0] === 'R'; let n = 0;
  (window.OWL_NOTE_TOPICS = window.OWL_NOTE_TOPICS || []).push(g + '.' + id);
  if (l.some(t => t.id === id)) throw new Error(`${g} already has a topic ${id}`);
  if (!B.cats[cat] && !B.items.some(o => o.cat === cat)) throw new Error(`no category ${cat} in ${g}`);
  const i = l.findIndex(t => t.id === after); if (i < 0) throw new Error(`no topic ${after} in ${g}`);
  l.splice(i + 1, 0, { id, name, codes: [code] });
  if (!read) window.OWL_CCSS[g][id] = { cc: [], note: 'This skill has its own Owl Note.' };
  (window.OWL_LESSONS[g] = window.OWL_LESSONS[g] || {})[id] = read ? { ...lesson, txt: true } : lesson;
  const lay = w => { const p = w.split(' | '); if (p.length < 3) throw new Error(`${pre}-${n + 1}: the explanation needs a hint, a step and a reason`); const r = p.pop(); if (!/\?/.test(r)) throw new Error(`${pre}-${n + 1}: no "Why ...?" at the end`); return p.map((s, k) => `Step ${k + 1}: ${s}`).join('\n') + '\n' + r; };
  const base = { cat, align: { 'FL-BEST': code }, practice: true, ...(read ? { topicOnly: true } : {}) };
  const put = o => NEW.push({ id: `${pre}-${String(++n).padStart(3, '0')}`, ...base, ...o, why: lay(o.why) });
  const turn = (ch, at) => { const c = ch.slice(1).map(String); at %= ch.length; c.splice(at, 0, String(ch[0])); return [c, at]; };
  const q = (diff, stem, ch, why, x = {}) => { const [choices, answer] = B.shuffle ? [ch.map(String), 0] : turn(ch, n * 3 + 1 + (n >> 2)); put({ type: 'mc', diff, stem, choices, answer, why, ...x }); };
  const e = (diff, stem, answer, unit, why, x = {}) => put({ type: 'entry', diff, stem, answer, unit, why, ...x });
  const m = (diff, stem, r, ch, why, x = {}) => { const s = ch.map((c, k) => [c, k < r, (k * 5 + n * 3 + stem.length) % 11 * 10 + k]).sort((a, b) => a[2] - b[2]); put({ type: 'multi', diff, stem, choices: s.map(c => String(c[0])), answer: s.map((c, k) => c[1] ? k : -1).filter(k => k >= 0), why, ...(read ? { n: r } : {}), ...x }); };
  const two = (diff, setup, a, b, why, x = {}) => put({ type: 'ebsr', points: 2, diff, stem: (setup ? setup + ' ' : '') + 'This question has two parts. Answer Part A, then Part B.', parts: [a, b].map(([stem, ch], j) => { const [choices, answer] = turn(ch, n + j * 2 + stem.length); return { type: 'mc', stem, choices, answer, fixed: true }; }), why, ...x });
  const T = f => (...a) => { f(...a); NEW[NEW.length - 1].think = true; };
  const text = i => [i.stem, ...(Array.isArray(i.choices) ? i.choices : []), ...(Array.isArray(i.parts) ? i.parts : []).flatMap(p => [p.stem, ...(Array.isArray(p.choices) ? p.choices : [])])].join(' ');
  const borrow = (fg, ft, test, x = {}) => { const F = window.OWL_BANK[fg], t = ft && TP[fg].find(z => z.id === ft); if (ft && !t) throw new Error(`${pre}: no topic ${ft} in ${fg}`); let k = 0;
    for (const o of F.items) if (k < (x.max || 99) && !o.pt && !o.explain && !o.rsv && !o.dup && !(fg !== g && o.psg) && (!t || TP.match(t, o)) && (!test || (typeof test === 'function' ? test(o, text(o)) : test.test(text(o))))){ k++;
      const c = { ...o, ...base, id: `${pre}-b-${o.id}`, diff: Math.max(1, (o.diff || 2) + (x.d || 0)) }; for (const f of ['one', 'gap', 'tp', 'tst', 'sample', 'tag', 'sid']) delete c[f]; if (fg === g) c.dup = 1;
      if (F.shuffle && !B.shuffle && o.type === 'mc' && o.answer === 0 && !o.fixed){ const [ch, a] = turn(o.choices, k); c.choices = ch; c.answer = a; }
      NEW.push(c); }
    if (k < (x.min ?? 1)) throw new Error(`${pre}: only ${k} questions to borrow from ${fg} ${ft}`); };
  build({ q, t: T(q), e, te: T(e), m, tm: T(m), two, ttwo: T(two), borrow, tbl: (h, rows) => ({ fig: { k: 'tbl', h, rows } }), fig: f => ({ fig: f }) });
  B.items.push(...NEW);
};
{
const F = window.OWL_FIGS = window.OWL_FIGS || {}, TEAL = '#0f4c5c', SUN = '#ffc93c', CORAL = '#e8492e', PALE = '#e3f0f1', INK = '#10262d', B7 = 'font-weight="700"';
const mixed = v => { const w = Math.floor(v), r = Math.round((v - w) * 4), s = ['', '1/4', '1/2', '3/4'][r]; return s ? (w ? w + ' ' : '') + s : String(w); };
// Ruler in inches. f.to = its length, f.q = marks in each inch (2 or 4), f.a and f.b = where the object starts and ends, f.name = the object.
F.ruler = (f, { svg, T }) => {
  const U = Math.min(52, 312 / f.to), X = v => +(16 + v * U).toFixed(1), y = 62; let c = `<rect x="16" y="${y}" width="${f.to * U}" height="46" fill="${PALE}" stroke="${TEAL}" stroke-width="2"/>`;
  for (let i = 0; i <= f.to * f.q; i++){ const v = i / f.q, h = i % f.q === 0 ? 22 : i % (f.q / 2) === 0 ? 15 : 9; c += `<line x1="${X(v)}" y1="${y}" x2="${X(v)}" y2="${y + h}" stroke="${INK}" stroke-width="${i % f.q ? 1.6 : 2.4}"/>`; if (i % f.q === 0) c += T(X(v) + (v === f.to ? -6 : v ? 0 : 7), y + 39, v, B7 + ' font-size="14" fill="' + INK + '"'); }
  c += `<rect x="${X(f.a)}" y="${y - 26}" width="${(f.b - f.a) * U}" height="17" rx="5" fill="${SUN}" stroke="${CORAL}" stroke-width="2"/>`;
  for (const v of [f.a, f.b]) c += `<line x1="${X(v)}" y1="${y - 30}" x2="${X(v)}" y2="${y}" stroke="${CORAL}" stroke-width="1.6" stroke-dasharray="4 3"/>`;
  return svg(344, 116, `Ruler in inches with ${f.q} parts in each inch. The ${f.name} starts at ${mixed(f.a)} and ends at ${mixed(f.b)}`, c + T((X(f.a) + X(f.b)) / 2, y - 36, f.name, B7 + ' font-size="15"'));
};
// Thermometers side by side. f.t = [[name, value]], f.lo, f.hi, f.step = one mark, f.lab = degrees between two numbers, f.u = 'F' or 'C'.
F.therm = (f, { svg, T }) => {
  const H = 170, y0 = 206, Y = v => +(y0 - (v - f.lo) / (f.hi - f.lo) * H).toFixed(1); let c = '';
  f.t.forEach(([nm, v], k) => { const x = 74 + k * 130;
    c += `<rect x="${x - 9}" y="24" width="18" height="${y0 - 16}" rx="9" fill="#fff" stroke="${TEAL}" stroke-width="2.5"/><circle cx="${x}" cy="222" r="15" fill="${CORAL}" stroke="${TEAL}" stroke-width="2.5"/><rect x="${x - 4}" y="${Y(v)}" width="8" height="${216 - Y(v)}" fill="${CORAL}"/>`;
    for (let d = f.lo; d <= f.hi; d += f.step){ const big = (d - f.lo) % f.lab === 0; c += `<line x1="${x + 9}" y1="${Y(d)}" x2="${x + (big ? 23 : 17)}" y2="${Y(d)}" stroke="${INK}" stroke-width="${big ? 2.2 : 1.4}"/>`; if (big) c += T(x + 28, Y(d) + 5, d + '°', B7 + ' font-size="13" text-anchor="start"'); }
    if (nm) c += T(x, 256, nm, B7 + ' font-size="14"'); });
  return svg(40 + f.t.length * 130, f.t.some(t => t[0]) ? 264 : 244, `Thermometer in degrees ${f.u === 'C' ? 'Celsius' : 'Fahrenheit'} with a mark every ${f.step} degrees. ` + f.t.map(([nm, v]) => `${nm || 'It'} shows ${v}`).join('. '), c);
};
// Tape diagram. f.rows = [[name, number of boxes, words in each box]], f.note = words under it.
F.tape = (f, { svg, T }) => {
  const M = Math.max(...f.rows.map(r => r[1])), W = Math.min(54, 236 / M), x0 = 92; let c = '';
  f.rows.forEach(([nm, k, t], j) => { const y = 12 + j * 48; c += T(x0 - 8, y + 24, nm, B7 + ' font-size="14" text-anchor="end"');
    for (let i = 0; i < k; i++) c += `<rect x="${x0 + i * W}" y="${y}" width="${W}" height="36" fill="${j % 2 ? SUN : '#cfe6e9'}" stroke="${TEAL}" stroke-width="2"/>` + (t != null && t !== '' ? T(x0 + i * W + W / 2, y + 24, t, B7 + ' font-size="14" fill="' + INK + '"') : ''); });
  if (f.note) c += T(172, 28 + f.rows.length * 48, f.note, 'font-size="14"');
  return svg(344, (f.note ? 38 : 16) + f.rows.length * 48, 'Tape diagram. ' + f.rows.map(r => `${r[0]}: ${r[1]} equal boxes${r[2] ? ' of ' + r[2] : ''}`).join('. ') + (f.note ? '. ' + f.note : ''), c);
};
// Double number line. f.a, f.b = the values over and under the marks, f.na, f.nb = what they count.
F.dnl = (f, { svg, T }) => {
  const k = f.a.length - 1, X = i => +(28 + i * 284 / k).toFixed(1); let c = '';
  [[f.a, 48, -14, f.na, 20], [f.b, 88, 24, f.nb, 134]].forEach(([l, y, dy, nm, ny]) => { c += `<line x1="16" y1="${y}" x2="330" y2="${y}" stroke="${TEAL}" stroke-width="3"/>` + T(16, ny, nm, B7 + ' font-size="14" text-anchor="start"'); l.forEach((v, i) => { c += `<line x1="${X(i)}" y1="${y - 7}" x2="${X(i)}" y2="${y + 7}" stroke="${INK}" stroke-width="2.2"/>` + (i || dy > 0 ? T(X(i), y + dy, v, B7 + ' font-size="14"') : T(X(i), y + dy, v, B7 + ' font-size="14"')); }); });
  return svg(344, 142, `Double number line. ${f.na}: ${f.a.join(', ')}. ${f.nb}: ${f.b.join(', ')}`, c);
};
}
/* A reading skill that several grades share. The list is written once: every question names its grades ('34', '345') and its level is that
   of the lowest one. In a higher grade the same question counts one level easier for each grade. '3!45' is written for grade 4 and is also
   a harder question for grade 3. Levels: 1 easy recall ... 5 a hard question with two parts or several steps. Half of the thinking
   questions of difficulty 3 count as level 3. */
window.OWL_NOTE_BAND = (id, after, cat, letter, grades, list) => { for (const g in grades) { const { name, lesson, borrow, at } = grades[g];
  window.OWL_NOTE('R' + g, id, name, at || after, cat, `r${g}n${letter}`, a => { if (borrow) borrow(a.borrow); let k = 0;
    const wrap = (kind, think, f, tf) => (gs, d, ...r) => { if (think && d === 3) k++; if (!gs.includes(g)) return;
      const L = d < 3 ? d : d === 3 ? (think && (kind || k % 2) ? 4 : 3) : d === 4 && !kind ? 4 : 5, base = +gs[gs.indexOf('!') + 1], up = L - (+g - base), v = Math.max(1, Math.min(kind ? 5 : Math.max(L, 4), up));
      v < 4 ? f(v, ...r) : tf(v, ...r); };
    list({ q: wrap(0, 0, a.q, a.t), t: wrap(0, 1, a.q, a.t), m: wrap(1, 0, a.m, a.tm), tm: wrap(1, 1, a.m, a.tm), two: wrap(1, 0, a.two, a.ttwo), ttwo: wrap(1, 1, a.two, a.ttwo) }); }, lesson); } };
