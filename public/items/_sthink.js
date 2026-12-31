/* Small helper for the science thinking-question files (items/s*-think.js). Holds no questions.
   OWL_SCI_THINK(grade, id prefix, build) calls build with one function per question type and adds what they make to the bank.
   The right choice is always written first. The app mixes the choices of single questions; the parts of a two-part question
   and the choices of a choose-two question are spread here.
   tbl([heads], [row], [row] ...) makes a data table for a question. Grade 6 and 7 questions are also copied into the grade 8 bank,
   whose state tests cover all three grades (as s8e.js does). Loaded after every science file and before state-sci.js. */
// opt: cats = categories for new standards the bank does not have yet; add = flags put on every question. easy() makes a plain question.
window.OWL_SCI_THINK = (g, pre, build, opt = {}) => {
  const B = (window.OWL_BANK || {})['S' + g]; if (!B) return;
  const NEW = [], cats = {}; let n = 0;
  for (const it of B.items){ const c = it.align && it.align['FL-BEST']; if (c){ const m = cats[c] = cats[c] || {}; m[it.cat] = (m[it.cat] || 0) + 1; } }
  const catOf = c => { if (opt.cats && opt.cats[c]) return opt.cats[c]; const m = cats[c]; if (!m) throw new Error(`${pre}: no category for ${c}`); return Object.keys(m).sort((a, b) => m[b] - m[a])[0]; };
  // Flags that say which states' tests may use a question (nat = not on the Texas list, ga, oh, va ... = one state's own topic, nos = science practice).
  // A thinking question takes them from the older questions on the same standard, so that both kinds show up in the same states.
  const FLAGS = ['nat', 'flx', 'fl', 'fl3', 'nos', 'ga', 'ma', 'form', 'oh', 'va', 'tn', 'ut', 'ok', 'nc', 'pa', 'wi', 'pool'], fl = {};
  const flagsOf = c => { if (fl[c]) return fl[c]; const o = fl[c] = {}; let old = B.items.filter(it => !it.think && it.align && it.align['FL-BEST'] === c); const solo = old.filter(it => !it.psg && it.type !== 'hot' && it.type !== 'bars'); if (solo.length) old = solo;
    for (const f of old.length ? FLAGS : []){ const has = old.filter(it => it[f] !== undefined && it[f] !== false); if (has.length >= old.length * .8) o[f] = has[0][f]; } return o; };
  // A why is written "hint | next step | reason"; the steps are numbered and the reason comes last.
  const lay = w => { const l = w.split(' | '); return l.slice(0, -1).map((x, i) => `Step ${i + 1}: ${x}`).join('\n') + '\nWhy: ' + l[l.length - 1]; };
  const put = (c, o) => { if (!/ \| /.test(o.why)) throw new Error(pre + (n + 1) + ': the explanation needs a hint'); o.why = lay(o.why);
    NEW.push({ id: pre + String(++n).padStart(4, '0'), cat: catOf(c), align: { 'FL-BEST': c, TEKS: c }, think: true, ...flagsOf(c), ...(opt.add || {}), ...o }); };
  const turn = (l, k) => { const a = l.slice(1), at = k % l.length; a.splice(at, 0, l[0]); return [a, at]; };
  const mc = (c, diff, stem, choices, why, fig) => put(c, { type: 'mc', diff, stem, choices, answer: 0, why, ...(fig ? { fig } : {}) });
  const easy = (c, diff, stem, choices, why, fig) => put(c, { type: 'mc', think: undefined, diff, stem, choices, answer: 0, why, ...(fig ? { fig } : {}) });
  // lv: a question for one of the five levels (see qLv in app.js). 1 one fact in one short question; 2 one step; 3 two steps; 4 a harder one with a reason to weigh; 5 four steps or more.
  const lv = (c, v, stem, choices, why, fig) => { const steps = why.split(' | ').length - 1; if (v === 5 && steps < 4) throw new Error(`${pre}${n + 1}: an extra hard question needs four steps`);
    put(c, { type: 'mc', think: v >= 4 ? true : undefined, ...(v === 2 ? { one: true } : v === 3 ? { more: true } : {}), diff: v === 1 ? 1 : v === 5 ? 4 : v === 4 ? 3 : 2, stem, choices, answer: 0, why, ...(fig ? { fig } : {}) }); };
  const sort = (c, diff, stem, tiles, bins, answer, why, fig) => put(c, { type: 'drag', diff, stem, tiles, bins, answer, why, ...(fig ? { fig } : {}) });
  const two = (c, a, b, why, fig) => put(c, { type: 'ebsr', diff: 3, stem: 'This question has two parts. Answer Part A, then Part B.',
    parts: [a, b].map(([stem, l], i) => { const [choices, answer] = turn(l, n + i * 2 + stem.length); return { type: 'mc', stem, choices, answer }; }), why, ...(fig ? { fig } : {}) });
  // pick: right answers first (r of them), then the others
  const pick = (c, diff, stem, r, l, why, fig) => { const by = l.map((t, i) => [t, i < r]), s = n * 7 + stem.length; const mixd = by.map((v, i) => [v, (i * 5 + s) % 17 * 10 + i]).sort((p, q) => p[1] - q[1]).map(v => v[0]);
    put(c, { type: 'multi', n: r, diff, stem, choices: mixd.map(v => v[0]), answer: mixd.map((v, i) => v[1] ? i : -1).filter(i => i >= 0), why, ...(fig ? { fig } : {}) }); };
  const tbl = (h, ...rows) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)) });
  build({ mc, two, pick, tbl, easy, sort, lv });
  B.items.push(...NEW);
  const E = (window.OWL_BANK || {}).S8;
  if (E && (g === '6' || g === '7')) NEW.forEach(it => E.items.push({ ...JSON.parse(JSON.stringify(it)), id: 's8-r' + it.id, rev: +g }));
};
