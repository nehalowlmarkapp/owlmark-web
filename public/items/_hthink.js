/* Small helper for the social studies thinking-question files (items/h*-think.js). Holds no questions.
   OWL_SOC_THINK(bank key, id prefix, code prefix, build) calls build with one function per question type and adds what they make to
   the bank. The right choice is always written first, and the app mixes the choices. A "why" is written "hint | next step | reason".
   src([heads], [row] ...) makes a chart, and say(title, words) shows a short source to read. */
window.OWL_SOC_THINK = (key, pre, codePre, build, extraCats = {}) => {
  const B = (window.OWL_BANK || {})[key]; if (!B) return;
  const NEW = [], cats = {}, used = new Set(); let n = 0;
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
  // Place shared questions on topics: plan({ rome: 'w-tables w-caesar hg:32 w-fall/2' }). A plain key comes from the pools (items/h-pool-*.js),
  // hf:, h8: and hg: take question numbers from Florida, Texas and Georgia, and /2 picks the third skill of the topic (the first is /0).
  const FROM = { hf: ['HF7', 'hf7t-'], h8: ['H8', 'h8t-'], hg: ['HG8', 'hg8t-'] };
  const codeOf = (t, i) => { const T = ((window.OWL_TOPICS || {})[key] || []).find(x => x.id === t); if (!T) throw new Error(`${pre}: no topic ${t}`); const cs = T.codes || T.match || T.std || T.c; if (!cs[i]) throw new Error(`${pre}: ${t} has no skill ${i}`); return cats[cs[i]] ? cs[i] : cs.find(c => cats[c]) || cs[i]; };
  const plan = (P, edits = {}) => { for (const t in P) for (const w of P[t].split(' ')){ const [k, i = '0'] = w.split('/'), c = codeOf(t, +i); if (used.has(k)) continue; used.add(k); // a question is used once in a course
    if (!c.startsWith(codePre)) throw new Error(pre + c);
    if (k.includes(':')){ const [f, n] = k.split(':'); share(...FROM[f], { [c.slice(codePre.length)]: [+n] }, edits[k] ? { [n]: edits[k] } : {}); continue; }
    const q = (window.OWL_POOL || {})[k]; if (!q) throw new Error(`${pre}: ${k} is not in a pool`); const e = edits[k] ? edits[k](q) : {}; mc(c.slice(codePre.length), e.stem || q.stem, e.choices || q.choices, e.why || q.why, e.fig || q.fig); } };
  const at = (t, i = 0) => codeOf(t, i).slice(codePre.length);
  build({ mc, src, say, share, plan, at });
  B.items.push(...NEW);
};
