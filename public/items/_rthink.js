/* Small helper for the reading thinking-question files (items/r*-think.js). Holds no questions.
   OWL_READ(grade, id prefix, build) calls build with one function per question type and adds what they make to the bank.
   The right choice is always written first. The app mixes the choices of single questions; the parts of a two-part question
   and the choices of a choose-two question are spread here.
   A question about a passage names it with psg. The others are practice questions for one topic, named by tag
   (see reading-plans.js), and stay out of the practice tests in grades 3 to 8. Loaded before r-ccss.js. */
window.OWL_READ = (g, pre, build) => {
  const B = (window.OWL_BANK || {})['R' + g]; if (!B) return;
  const NEW = [], cats = {}; let n = 0;
  for (const it of B.items){ const c = it.align && it.align['FL-BEST']; if (c) for (const k of [c + '|' + (it.tag || ''), c]){ const m = cats[k] = cats[k] || {}; m[it.cat] = (m[it.cat] || 0) + 1; } }
  const catOf = (c, tag) => { const m = cats[c + '|' + (tag || '')] || cats[c]; if (!m) throw new Error(`${pre}: no category for ${c}`); return Object.keys(m).sort((a, b) => m[b] - m[a])[0]; };
  // A why is written "hint | next step | reason"; the app numbers the steps and shows the reason last.
  const lay = w => { const l = w.split(' | '); return l.length < 2 ? w : l.slice(0, -1).join('\n') + '\nWhy this answer? ' + l[l.length - 1]; };
  const put = (c, o) => { if (!/ \| /.test(o.why)) throw new Error(pre + (n + 1) + ': the explanation needs a hint'); o.why = lay(o.why); const code = `ELA.${g}.${c}`, low = 'K12'.includes(g) && !c.startsWith('C.');
    NEW.push({ id: pre + String(++n).padStart(4, '0'), cat: catOf(code, o.tag), align: { 'FL-BEST': code }, think: true, ...(o.psg || low ? {} : { practice: true }), ...o }); };
  const turn = (l, k) => { const a = l.slice(1), at = k % l.length; a.splice(at, 0, l[0]); return [a, at]; };
  const mc = (c, diff, stem, choices, why, x = {}) => put(c, { type: 'mc', diff, stem, choices, answer: 0, why, ...x });
  const two = (c, a, b, why, x = {}) => put(c, { type: 'ebsr', diff: 3, stem: 'This question has two parts. Answer Part A, then Part B.',
    parts: [a, b].map(([stem, l], i) => { const [choices, answer] = turn(l, n + i * 2 + stem.length); return { type: 'mc', stem, choices, answer }; }), why, ...x });
  // pick: right answers first (r of them), then the others
  const pick = (c, diff, stem, r, l, why, x = {}) => { const by = l.map((t, i) => [t, i < r]), s = n * 7 + stem.length; const mixd = by.map((v, i) => [v, (i * 5 + s) % 17 * 10 + i]).sort((p, q) => p[1] - q[1]).map(v => v[0]);
    put(c, { type: 'multi', n: r, diff, stem, choices: mixd.map(v => v[0]), answer: mixd.map((v, i) => v[1] ? i : -1).filter(i => i >= 0), why, ...x }); };
  const pass = (id, diff, title, paras, x = {}) => { if (B.passages[id]) throw new Error('passage id used twice: ' + id); // "A Heading\nThe text ..." is a heading and its paragraph; a poem keeps its line breaks (poem: true).
    if (!x.poem) paras = paras.flatMap(q => { const m = /^([^\n]{3,48})\n([^\n]{50,})$/.exec(q); return m ? ['## ' + m[1], m[2]] : [q]; });
    B.passages[id] = { diff, title, ...x, paras }; };
  build({ mc, two, pick, pass });
  B.items.push(...NEW);
};
