/* Small helpers for the thinking-question files (items/g*-think.js). Holds no questions.
   OWL_THINK(bank key, id prefix, build) calls build with one function per question type and adds what they make to the bank.
   The right choice is always written first. Banks marked shuffle mix the choices when a question is shown; for the others the place is spread here.
   Each question takes the category the bank already uses for its benchmark. */
window.OWL_THINK = (key, pre, build) => {
  const B = (window.OWL_BANK || {})[key]; if (!B) return;
  const NEW = [], cats = {}; let n = 0;
  for (const it of B.items){ const c = it.align && it.align['FL-BEST']; if (c){ const m = cats[c] = cats[c] || {}; m[it.cat] = (m[it.cat] || 0) + 1; } }
  const catOf = c => { const m = cats[c]; if (m) return Object.keys(m).sort((a, b) => m[b] - m[a])[0]; const near = Object.keys(cats).find(x => x.slice(0, 8) === c.slice(0, 8)); if (near) return catOf(near); throw new Error(`${pre}: no category for ${c}`); };
  const put = (c, o) => { const code = `MA.${key}.${c}`; NEW.push({ id: pre + String(++n).padStart(4, '0'), cat: catOf(code), align: { 'FL-BEST': code }, think: true, ...o }); };
  const mc = (c, diff, stem, ch, why, x = {}) => { let answer = 0, choices = ch.map(String); if (!B.shuffle){ const r = choices.shift(); answer = x.at != null ? x.at : n % 4; choices.splice(answer, 0, r); } const { at, ...rest } = x; put(c, { type: 'mc', diff, stem, choices, answer, why, ...rest }); };
  const en = (c, diff, stem, answer, unit, why, x = {}) => put(c, { type: 'entry', diff, stem, answer, unit, why, ...x });
  const mu = (c, diff, stem, ch, right, why, x = {}) => { let choices = ch, answer = right; if (!B.shuffle){ const at = ch.map((_, i) => (i * 2 + n) % ch.length); choices = []; ch.forEach((t, i) => { choices[at[i]] = t; }); answer = right.map(i => at[i]).sort((a, b) => a - b); } put(c, { type: 'multi', diff, stem, choices, answer, why, ...x }); }; // written with an odd number of choices
  const two = (c, diff, setup, a, b, why, x = {}) => put(c, { type: 'ebsr', points: 2, diff, stem: setup + ' This question has two parts. Answer Part A, then Part B.', parts: [a, b].map(([stem, ch]) => { const at = (n + stem.length) % ch.length, l = ch.slice(1); l.splice(at, 0, ch[0]); return { type: 'mc', stem: stem.replace(/^Part [AB]: /, ''), choices: l.map(String), answer: at, fixed: true }; }), why, ...x });
  const fig = f => ({ fig: f }), tbl = (h, rows) => ({ fig: { k: 'tbl', h, rows } });
  build({ mc, en, mu, two, fig, tbl });
  B.items.push(...NEW);
};
/* OWL_TIPS(bank key, { id: { h: hint, n: [[wrong choice, note], ...], y: Why line, s: a new explanation } }): adds the hint and the notes to questions that were written before these fields existed. */
window.OWL_TIPS = (key, m) => {
  const B = (window.OWL_BANK || {})[key]; if (!B) return;
  // Grades 6 to 8 share their science topics (s68-share.js). A copy has the id of its original with s6-x, s7-x, s8-x or s8-r in front, so it gets the same hint and notes.
  const own = id => id.replace(/^(s[678]-x|s8-r)/, ''), copies = {};
  if (/^S[678]$/.test(key)) for (const k of ['S6', 'S7', 'S8']) for (const it of window.OWL_BANK[k].items) { const o = own(it.id); if (m[it.id] && k === key) continue; (copies[o] = copies[o] || []).push(it); }
  const by = {}; for (const it of B.items) if (m[it.id]) by[it.id] = it;
  for (const id in m){ const it = by[id], { h, n, y, s } = m[id]; if (!it) throw new Error('OWL_TIPS: no question ' + id);
    if (n && it.type === 'mc' && n.some(([c]) => !it.choices.some(x => String(x) === c))) throw new Error('OWL_TIPS: choices of ' + id);
    for (const x of [it, ...(copies[own(id)] || []).filter(x => x !== it && x.stem === it.stem && JSON.stringify(x.choices) === JSON.stringify(it.choices))]){
      if (h) x.hint = h; if (n) x.cn = Object.fromEntries(n);
      if (s) x.why = s;
      if (y) x.why = x.why.split('\n').map((l, i, a) => i === a.length - 1 && /^Why/.test(l) ? y : l).join('\n'); } }
};
/* OWL_MATH_LV(bank key, id prefix, build): math questions for one of the five levels of one topic (see src/levels.js for what the marks do).
   topic = [topic id, code, category or '' for a Florida code, why line]. The solution is written "step | step | step"; a line of its own after " || " takes the place of
   the topic's why line. A wrong choice may be [choice, note]: the note tells the child what went wrong there (it.cn). x.hint is the hint after a first miss. A number as the answer makes a typed question (x.u is its unit; x.wrong = [[number, note], ...] for the usual mistakes). The right choice is written first. */
window.OWL_MATH_LV = (key, pre, build) => {
  const B = (window.OWL_BANK || {})[key]; if (!B) return;
  const NEW = [], ROM = { 1: { diff: 1 }, 2: { diff: 2, ez: 1 }, 3: { diff: 3, md: 1 }, 4: { diff: 3, think: true }, 5: { diff: 5, think: true } };
  // The category comes from the older questions on the same standard; OWN and TX topics name it themselves.
  const cats = {}; for (const it of B.items){ const c = it.align && it.align['FL-BEST']; if (c){ const m = cats[c] = cats[c] || {}; m[it.cat] = (m[it.cat] || 0) + 1; } }
  const catOf = c => { const m = cats[c]; if (!m) throw new Error(`${pre}: no category for ${c}`); return Object.keys(m).sort((a, b) => m[b] - m[a])[0]; };
  const lv = ([tp, code, cat, note], v, stem, ans, why, x = {}) => { const [l, own] = why.split(' || '), st = l.split(' | '), n = NEW.length, { u, wrong, ...rest } = x;
    if (v === 5 ? st.length < 4 : st.length > (v > 2 ? 4 : 3)) throw new Error(`${pre}${n + 1}: the number of steps does not fit the level`);
    const it = { id: pre + String(n + 1).padStart(4, '0'), cat: cat || catOf(`MA.${key}.${code}`), tp, align: { 'FL-BEST': cat ? code : `MA.${key}.${code}` }, ...ROM[v], stem, why: st.map((t, i) => `Step ${i + 1}: ${t}`).join('\n') + '\n' + (own || note), ...rest };
    if (Array.isArray(ans)){ const cn = {}, c = ans.slice(1).map(w => { if (Array.isArray(w)) cn[String(w[0])] = w[1]; return String(Array.isArray(w) ? w[0] : w); }); if (Object.keys(cn).length) it.cn = cn; const at = B.shuffle ? 0 : n % ans.length; c.splice(at, 0, String(ans[0])); Object.assign(it, { type: 'mc', choices: c, answer: at }); }
    else Object.assign(it, { type: 'entry', answer: ans, unit: u || '' }, wrong ? { cn: Object.fromEntries(wrong) } : {});
    NEW.push(it); };
  const tbl = (h, rows) => ({ fig: { k: 'tbl', h, rows } }), plot = (label, vals, cnt) => ({ fig: { k: 'lplot', label, vals: vals.map(String), cnt } });
  build({ lv, tbl, plot });
  B.items.push(...NEW);
};
