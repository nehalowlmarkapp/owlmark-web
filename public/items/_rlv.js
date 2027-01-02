/* Helper for reading and language questions written for one level (2026-12-31). Holds no questions.
   OWL_READ_LV(grades, id mark, build) adds every question to each grade named, for topic practice only (they need no passage).
   q(topic, level 1..5, stem, choices, why, extra): the right choice is written first and the app mixes the choices.
   m(topic, level, stem, how many are right, choices, why, extra): choose two or three; the right ones are written first.
   two(topic, level, [Part A, choices], [Part B, choices], why, extra): two parts, the right choice first in each.
   A why is written "hint | next step | reason". paper(title, small line, paragraphs, note) draws a notice, a letter or a draft.
   it.lh is the level (see zz-levels.js); the build drops it. Loaded after the note-*.js files, before std-own.js. */
window.OWL_READ_LV = (grades, pre, build) => { for (const g of grades){
  const B = (window.OWL_BANK || {})['R' + g]; if (!B) continue; let n = 0; const NEW = [];
  const fl = (code, cat, cc, tag, x = {}) => ({ cat, align: { 'FL-BEST': `ELA.${g}.${code}`, CCSS: cc.replace(/#/g, g) }, practice: true, ...(tag ? { tag } : {}), ...x });
  const own = (id, cat, cc, x = {}) => ({ cat, align: { 'FL-BEST': `OWN.R${g}.${id}`, CCSS: cc.replace(/#/g, g) }, practice: true, topicOnly: true, ...x });
  const T = { story: fl('R.1.1', 'lit', 'RL.#.3'), theme: fl('R.1.2', 'lit', 'RL.#.2'), poetry: fl('R.1.4', 'lit', 'RL.#.5'), main: fl('R.2.2', 'inf', 'RI.#.2'), struct: fl('R.2.1', 'inf', 'RI.#.5'),
    author: fl('R.2.4', 'inf', 'RI.#.8'), purpose: fl('R.2.3', 'inf', 'RI.#.6'), fig: fl('R.3.1', 'voc', 'L.#.5a', 'fig'), rhet: fl('R.3.4', 'inf', 'RI.#.6', 'rhet'), ctx: fl('V.1.3', 'voc', 'L.#.4a', 'ctx'),
    words: fl('V.1.3', 'voc', 'L.#.4a, L.#.5c', 'wrd'), roots: fl('V.1.2', 'voc', 'L.#.4b', 'root'), punct: fl('C.3.1', 'lang', 'L.#.2', 'punct'), gram: fl('C.3.1', 'lang', 'L.#.1', 'gram'),
    revise: fl('C.1.5', 'write', 'W.#.5', 'rev', { topicOnly: true }), research: fl('C.4.1', 'research', 'W.#.8', 'res', { topicOnly: true }), hear: own('hear', 'listen', 'SL.#.2', { tp: 'hear' }),
    cite: own('cite', 'inf', 'RI.#.1'), media: own('media', 'inf', 'RI.#.7'), essay: own('essay', 'lang', 'W.#.2'), narr: own('narr', 'lang', 'W.#.3'), sent: own('sent', 'inf', 'L.#.1i'),
    accounts: own('accounts', 'inf', 'RI.#.6'), ideas: own('ideas', 'inf', 'RI.#.3'), psnd: own('psnd', 'pa', 'RF.1.2'), wread: own('wread', 'phon', 'RF.3.3'),
    // Kindergarten to grade 2
    syn: fl('V.1.3', 'voc', 'L.#.5'), ant: fl('V.1.3', 'voc', 'L.#.5'), afx: fl('V.1.2', 'voc', 'L.#.4b'), vt: fl('F.1.3', 'voc', 'RF.#.3', 'vt'), dec: fl('F.1.3', 'voc', 'RF.#.3', 'dec'), spell: fl('F.1.3', 'voc', 'L.#.2', 'spell') };
  // Kindergarten and grade 1: their own topics, and the areas their older questions use
  if (/^[K1]$/.test(g)) Object.assign(T, { rhyme: fl('F.1.2', 'pa', 'RF.#.2'), vowels: fl('F.1.2', 'pa', 'RF.#.2'), parts: fl('F.1.2', 'pa', 'RF.#.2'), sounds: fl('F.1.2', 'pa', 'RF.#.2'), snd: fl('F.1.2', 'pa', 'RF.#.2', 'snd'),
    letters: fl('F.1.3', 'ph', 'RF.#.3', 'let'), digraph: fl('F.1.3', 'ph', 'RF.#.3'), longv: fl('F.1.3', 'ph', 'RF.#.3'), dec: fl('F.1.3', 'ph', 'RF.#.3', 'dec'), spell: fl('F.1.3', 'ph', 'L.#.2d', 'spell'), sight: fl('F.1.4', 'ph', 'RF.#.3'),
    endings: fl('V.1.2', 'voc', 'L.#.4'), opp: fl('V.1.3', 'voc', 'L.#.5'), group: fl('V.1.3', 'voc', 'L.#.5'), story: fl('R.1.1', 'comp', 'RL.#.3'), theme: fl('R.1.2', 'comp', 'RL.#.2'), poetry: fl('R.1.4', 'comp', 'RL.#.4'),
    main: fl('R.2.2', 'comp', 'RI.#.2'), struct: fl('R.2.1', 'comp', 'RI.#.5'), fo: fl('R.2.4', 'comp', 'RI.#.8', 'fo') });
  const lay = w => { const l = w.split(' | '); if (l.length < 3) throw new Error(`r${g}${pre}-${n + 1}: the explanation needs a hint, a step and a reason`); return l.slice(0, -1).join('\n') + '\nWhy this answer? ' + l[l.length - 1]; };
  const put = (t, v, o) => { if (!T[t]) throw new Error('no topic ' + t); NEW.push({ id: `r${g}${pre}-${String(++n).padStart(4, '0')}`, ...T[t], diff: [1, 2, 3, 3, 5][v - 1], ...(v > 3 ? { think: true } : {}), lh: v, ...o, why: lay(o.why) }); };
  const mix = (l, r, s) => l.map((c, i) => [c, i < r, (i * 7 + s * 5 + 3) % 13 * 10 + i]).sort((a, b) => a[2] - b[2]);
  const q = (t, v, stem, choices, why, x = {}) => put(t, v, { type: 'mc', stem, choices, answer: 0, why, ...x });
  const m = (t, v, stem, r, l, why, x = {}) => { const s = mix(l, r, n + stem.length); put(t, v, { type: 'multi', n: r, stem, choices: s.map(c => c[0]), answer: s.map((c, i) => c[1] ? i : -1).filter(i => i >= 0), why, ...x }); };
  const two = (t, v, a, b, why, x = {}) => put(t, v, { type: 'ebsr', stem: 'This question has two parts. Answer Part A, then Part B.', parts: [a, b].map(([stem, l], j) => { const s = mix(l, 1, n * 3 + j + stem.length); return { type: 'mc', stem, choices: s.map(c => c[0]), answer: s.findIndex(c => c[1]) }; }), why, ...x });
  const paper = (t, s, paras, note) => ({ fig: { k: 'paper', t, s, paras, ...(note ? { n: note } : {}) } }), card = (t, s, rows, note, h) => ({ fig: { k: 'card', ...(rows.some(l => l.slice(1).some(x => String(x).length > 20)) ? { w: 1 } : {}), t, s, rows, ...(note ? { n: note } : {}), ...(h ? { h } : {}) } });
  build({ g: +g || 0, q, m, two, paper, card });
  const had = new Set(B.items.map(i => i.id)); for (const it of NEW) if (had.has(it.id)) throw new Error('id used twice: ' + it.id);
  B.items.push(...NEW); } };
