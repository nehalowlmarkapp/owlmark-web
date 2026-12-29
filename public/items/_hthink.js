/* Small helper for the social studies thinking-question files (items/h*-think.js). Holds no questions.
   OWL_SOC_THINK(bank key, id prefix, code prefix, build) calls build with one function per question type and adds what they make to
   the bank. The right choice is always written first, and the app mixes the choices. A "why" is written "hint | next step | reason".
   src([heads], [row] ...) makes a chart, and say(title, words) shows a short source to read. */
window.OWL_SOC_THINK = (key, pre, codePre, build, extraCats = {}) => {
  const B = (window.OWL_BANK || {})[key]; if (!B) return;
  const NEW = [], cats = {}; let n = 0;
  for (const it of B.items){ const c = it.align && it.align['FL-BEST']; if (c){ const m = cats[c] = cats[c] || {}; m[it.cat] = (m[it.cat] || 0) + 1; } }
  const catOf = c => { if (extraCats[c]) return extraCats[c]; const m = cats[c]; if (!m) throw new Error(`${pre}: no category for ${c}`); return Object.keys(m).sort((a, b) => m[b] - m[a])[0]; };
  const lay = w => { const l = w.split(' | '); return l.slice(0, -1).map((x, i) => `Step ${i + 1}: ${x}`).join('\n') + '\nWhy: ' + l[l.length - 1]; };
  const mc = (c0, stem, choices, why, fig) => { const c = codePre + c0; if (!/ \| /.test(why) || choices.length < 4) throw new Error(pre + (n + 1) + ': needs a hint and four choices');
    NEW.push({ id: pre + String(++n).padStart(4, '0'), cat: catOf(c), type: 'mc', align: { 'FL-BEST': c, TEKS: c }, diff: 3, points: 1, think: true, stem, choices, answer: 0, why: lay(why), ...(fig ? { fig } : {}) }); };
  const src = (title, h, ...rows) => ({ k: 'tbl', h, rows: rows.map(r => r.map(String)), txt: true, title });
  const say = (title, ...lines) => ({ k: 'tbl', h: [title], rows: lines.map(l => [l]), txt: true });
  // Take thinking questions from another course: pick = { '8.T1.1': [1, 4] }, edits = { number: item => changes }.
  const share = (from, fromPre, pick, edits = {}) => { for (const c0 in pick) for (const k of pick[c0]){ const it = ((window.OWL_BANK[from] || {}).items || []).find(x => x.id === fromPre + String(k).padStart(4, '0'));
    if (!it) throw new Error(`${pre}: ${from} ${k} is not there`); const c = codePre + c0; NEW.push({ ...JSON.parse(JSON.stringify(it)), ...(edits[k] ? edits[k](it) : {}), id: pre + String(++n).padStart(4, '0'), cat: catOf(c), align: { 'FL-BEST': c, TEKS: c } }); } };
  build({ mc, src, say, share });
  B.items.push(...NEW);
};
