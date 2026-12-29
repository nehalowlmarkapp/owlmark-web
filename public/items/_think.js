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
