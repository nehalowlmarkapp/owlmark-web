/* State test practice: shared helpers and the registry of named state tests.
   A child's state (from the parent account) picks a named practice test, such as Texas STAAR, that matches that
   test's length, question mix by reporting category, timing and question types. Questions come from the
   existing Owlmark banks (re-sorted into the state's reporting categories) plus state-only question sets
   (for example Texas personal financial literacy). Blueprints are checked against each state education
   department's published test design; see the comment above each state in state-tests.js.
   Practice only: Owlmark is not affiliated with or endorsed by any state education agency or test vendor. */
{
const ST = window.OWL_STATE = window.OWL_STATE || { tests: {}, items: {}, passages: {}, lazy: {} };
// Notes that rules make once from the questions that are loaded (which question opens a set, which sets have a simulation...). On our server many
// banks take turns, so src/pick-rules.js empties and refills them (OWL_MEMOS). Use OWL_MEMO() for every such note, never a plain {}.
const MEMOS = window.OWL_MEMOS = window.OWL_MEMOS || []; window.OWL_MEMO = window.OWL_MEMO || (() => { const o = {}; MEMOS.push(o); return o; });

// Seeded random numbers, so a generated question id always means the same question.
const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
let R = rng('owl-state');
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = a => a[Math.floor(R() * a.length)];
const pickN = (a, n) => { const c = a.slice(), o = []; while (o.length < n && c.length) o.push(c.splice(Math.floor(R() * c.length), 1)[0]); return o; };
const fix = x => +(+x).toFixed(6);
const N = x => { x = fix(x); const s = Number.isInteger(x) ? Math.abs(x).toLocaleString('en-US') : String(Math.abs(x)); return (x < 0 ? '−' : '') + s; };
const $ = x => (x < 0 ? '−' : '') + '$' + (Number.isInteger(+x) ? Math.abs(+x).toLocaleString('en-US') : Math.abs(+x).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const $2 = x => (x < 0 ? '−' : '') + '$' + Math.abs(+x).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const NAMES = ['Ava', 'Leo', 'Mia', 'Sam', 'Zoe', 'Eli', 'Nia', 'Omar', 'Ivy', 'Max', 'Lila', 'Ben', 'Rosa', 'Kai', 'Jada', 'Theo', 'Ana', 'Jay', 'Lucy', 'Dev', 'Maya', 'Luis', 'Grace', 'Ravi'];

/* add(key, meta, count, fn): adds up to count questions to the state-only list ST.items[key] (key like 'TX-3' or 'TX-R3').
   meta = { id, cat, code (state standard code), std ('TEKS'), diff }.
   fn() returns { s: stem, a: answer, d: [distractors] (3 or more), entry: true for a typed number, u: unit,
   w: explanation steps joined by \n, last line may start with "Why", multi: [indexes] for select-all }.
   Multiple choice always ends up with 4 or more choices in a seeded random order. */
function add(key, meta, count, fn){
  const list = ST.items[key] = ST.items[key] || [];
  R = rng('owl-' + key + '-' + meta.id); const seen = new Set();
  for (let i = 0, tries = 0; i < count && tries < count * 40; tries++){
    const q = fn(meta.diff); if (!q) continue;
    const sig = q.s + '|' + q.a; if (seen.has(sig)) continue;
    const id = `${key.toLowerCase()}-${meta.id}-${String(i + 1).padStart(2, '0')}`;
    const align = { [meta.std || 'STATE']: meta.code };
    let it;
    if (q.entry){ it = { id, cat: meta.cat, type: 'entry', diff: meta.diff, align, stem: q.s, answer: fix(q.a), unit: q.u || '', why: q.w }; }
    else if (q.multi){ // select-all: q.c = all choices in order, q.multi = indexes that are right
      const order = pickN(q.c.map((_, j) => j), q.c.length);
      it = { id, cat: meta.cat, type: 'multi', diff: meta.diff, align, stem: q.s, choices: order.map(j => q.c[j]), answer: order.map((j, k) => q.multi.includes(j) ? k : -1).filter(k => k >= 0), why: q.w };
    }
    else {
      const f = q.f || (x => typeof x === 'number' ? N(x) : String(x)), ans = f(q.a), ds = [];
      for (const d of q.d || []){ if (d == null || (typeof d === 'number' && !isFinite(d))) continue; const s = f(d); if (s !== ans && !ds.includes(s)) ds.push(s); }
      if (typeof q.a === 'number') for (let k = 1; ds.length < 3 && k < 40; k++) for (const c of [q.a + k * (q.step || 1), q.a - k * (q.step || 1)]){ const s = f(fix(c)); if (c >= 0 && ds.length < 3 && s !== ans && !ds.includes(s)) ds.push(s); }
      if (ds.length < 3) continue;
      const choices = pickN(ds, Math.max(3, Math.min(ds.length, q.nC ? q.nC - 1 : 3))), pos = Math.floor(R() * (choices.length + 1)); choices.splice(pos, 0, ans);
      it = { id, cat: meta.cat, type: 'mc', diff: meta.diff, align, stem: q.s, choices, answer: pos, why: q.w, fixed: true };
    }
    if (q.fig) it.fig = q.fig;
    if (q.psg) it.psg = q.psg;
    seen.add(sig); list.push(it); i++;
  }
}
/* Hand-written questions and passages. put(key, passages, items): passages = { id: { title, paras, by?, intro?, diff } },
   items in the usual bank format (correct choice first is fine: they are shuffled here with a fixed seed). */
function put(key, passages, items){
  Object.assign(ST.passages, passages || {});
  const list = ST.items[key] = ST.items[key] || [];
  for (const it of items){
    if ((it.type || 'mc') === 'mc' && !it.fixed){ R = rng('owl-' + it.id); const order = pickN(it.choices.map((_, j) => j), it.choices.length);
      const last = it.choices.findIndex(c => /^Make no change/.test(c)); if (last >= 0){ order.splice(order.indexOf(last), 1); order.push(last); } // like test day, "Make no change" is always the last choice
      it.answer = order.indexOf(it.answer); it.choices = order.map(j => it.choices[j]); it.fixed = true; }
    list.push(it);
  }
}
/* Pool 'MR' (math reasoning): "Is this answer correct?" questions built from existing multiple-choice math
   questions, for tests that report a reasoning category (Smarter Balanced Claim 3, and others). Half show a
   wrong answer (a real distractor), half a right one. The explanation solves the problem first, step by step. */
ST.lazy.MR = gk => {
  const b = window.OWL_BANK[gk]; if (!b) return [];
  const out = [], short = c => typeof c === 'string' && c.length <= 24;
  const src = b.items.filter(it => (it.type || 'mc') === 'mc' && !it.practice && !it.psg && it.choices && it.choices.length >= 4 && it.choices.every(short) && /\d/.test(it.choices[it.answer]) && it.why && it.stem.length < 220);
  R = rng('owl-mr-' + gk);
  const step = Math.max(1, Math.floor(src.length / 160));
  for (let i = 0; i < src.length; i += step){
    const it = src[i], who = pick(NAMES), right = it.choices[it.answer], wrong = it.choices.filter((_, j) => j !== it.answer), ok = R() < .5, shown = ok ? right : pick(wrong);
    const yes = `Yes. ${right} is correct.`, no = x => `No. The answer is ${x}.`;
    const choices = ok ? [yes, ...pickN(wrong, 3).map(no)] : [no(right), `Yes. ${shown} is correct.`, ...pickN(wrong.filter(x => x !== shown), 2).map(no)];
    if (new Set(choices).size < 4) continue;
    const order = pickN([0, 1, 2, 3], 4);
    const steps = String(it.why).split('\n').filter(l => !/^Why\b/.test(l.trim()));
    out.push({ id: 'mr-' + it.id, cat: it.cat, type: 'mc', diff: Math.min(3, (it.diff || 2) + 1), align: { ...it.align }, reason: true, fig: it.fig, fixed: true,
      stem: `${who} answered this question: "${it.stem}" ${who}'s answer is ${shown}. Is ${who} correct?`,
      choices: order.map(j => choices[j]), answer: order.indexOf(0),
      why: `Solve the problem yourself first.\n${steps.join('\n')}\nThe correct answer is ${right}. ${who} answered ${shown}, so ${who} is ${ok ? 'correct' : 'not correct'}.\nWhy solve it yourself? To decide whether someone's answer is right, you need to know the answer and how to get it.` });
  }
  return out;
};
/* Pool 'SR' (short written response): one 2-point written-response prompt for each single reading passage in
   the bank, shown with the passage (New York 2-credit questions, PSSA Grade 3 short answers). Not scored by the
   app; the parent report shows the answer and a checklist. solo: it is its own test unit, apart from the
   passage's multiple-choice questions. */
ST.lazy.SR = gk => {
  const b = window.OWL_BANK[gk]; if (!b || !b.passages) return [];
  const uses = {};
  for (const it of b.items) if (!it.practice && typeof it.psg === 'string'){ const u = uses[it.psg] = uses[it.psg] || {}; u[it.cat] = (u[it.cat] || 0) + 1; }
  const out = [];
  for (const [pid, u] of Object.entries(uses)){
    const p = b.passages[pid]; if (!p) continue;
    R = rng('owl-sr-' + gk + pid);
    const kind = p.poem ? 'poem' : (u.inf || 0) > (u.lit || 0) ? 'inf' : 'lit', T = `"${p.title}"`;
    const asks = { lit: [`What lesson does the main character learn in ${T}?`, `How does the main character change from the beginning to the end of ${T}?`, `What is a theme of ${T}?`],
      inf: [`What is the central idea of ${T}?`, `Why did the author write ${T}?`, `How does the author support the main idea of ${T}?`],
      poem: [`What message does the speaker share in ${T}?`, `How does the poet help the reader picture the topic of ${T}?`] }[kind];
    out.push({ id: `sr-${gk.toLowerCase()}-${pid}`, cat: 'resp', type: 'write', solo: true, diff: (p.diff || 2), psg: pid, align: { CCSS: `${kind === 'inf' ? 'RI' : 'RL'}.${gk.slice(1)}.${kind === 'inf' ? 2 : 2}, W.${gk.slice(1)}.9` },
      stem: `${pick(asks)} Use two details from the ${kind === 'inf' ? 'article' : kind === 'poem' ? 'poem' : 'story'} to support your answer.`,
      plan: ['Answer the question in your first sentence.', 'Give two details from the text.', 'Explain how each detail supports your answer.'], len: 'Write 3 to 5 sentences.',
      rubric: ['Answers the question clearly in a complete sentence', 'Uses two details from the text that fit the answer', 'Explains how the details support the answer', 'Uses correct capitals, punctuation and spelling'] });
  }
  return out;
};
/* maker(o): short writers for hand-written math sets (items/tx-math7.js, items/ok-math7.js). o = { id: prefix for question ids,
   std: name of the state standards ('TEKS', 'OAS'), cat(code) -> report category }. Every writer takes the standard's code and
   the difficulty first. Explanations are lines: the first is the hint, the last starts with "Why". Problems go to bad (keep it empty). */
function maker(o){
  const out = [], bad = []; let n = 0;
  const base = (code, diff, x) => ({ id: `${o.id}-${String(++n).padStart(4, '0')}`, cat: o.cat(code), diff, noF: true, align: { [o.std]: code }, ...x });
  const push = it => { const ls = String(it.why).split('\n');
    if (ls.length < 3 || !/^Why/.test(ls[ls.length - 1])) bad.push(it.id + ': explanation');
    if (it.choices && new Set(it.choices).size !== it.choices.length) bad.push(it.id + ': repeated choice ' + it.choices.join(' / '));
    if (/NaN|undefined|Infinity/.test(JSON.stringify(it))) bad.push(it.id + ': bad value');
    out.push(it); };
  // Multiple choice. fn(...row) gives { s, a, d: [3 wrong], u: unit, f: number format, w: [steps], y: why line, fig }.
  const MC = (code, diff, rows, fn) => rows.forEach(r => { const q = fn(...r), f = x => typeof x === 'number' ? (q.f ? q.f(fix(x)) : N(fix(x)) + (q.u ? ' ' + q.u : '')) : x;
    push(base(code, diff, { type: 'mc', stem: q.s, choices: [q.a, ...q.d].map(f), answer: 0, why: q.w.concat(q.y).join('\n'), ...(q.fig ? { fig: q.fig } : {}) }));
    if (q.d.length !== 3) bad.push(out[out.length - 1].id + ': needs 4 choices'); });
  const ALL = (code, diff, stem, rows, w, y, fig) => { push(base(code, diff, { type: 'multi', stem, choices: rows.map(r => r[0]), answer: rows.map((r, i) => r[1] ? i : -1).filter(i => i >= 0), why: w.concat(y).join('\n'), ...(fig ? { fig } : {}) })); };
  const DROP = (code, diff, stem, text, opts, answer, w, y, fig) => { push(base(code, diff, { type: 'drop', stem, text, opts, answer, why: w.concat(y).join('\n'), ...(fig ? { fig } : {}) })); answer.forEach((a, i) => { if (!opts[i].includes(a) || new Set(opts[i]).size !== opts[i].length) bad.push(out[out.length - 1].id + ': drop-down ' + i); }); };
  const TWO = (code, diff, stem, A, B, w, y, fig) => push(base(code, diff, { type: 'ebsr', points: 2, stem: stem + ' This question has two parts. Answer Part A, then Part B.', parts: [A, B].map(p => { const c = p.d.slice(); c.splice(p.at, 0, p.a); if (new Set(c).size !== 4) bad.push('two-part choices: ' + c.join(' / ')); return { type: 'mc', stem: p.s, choices: c, answer: p.at, fixed: true }; }), why: w.concat(y).join('\n'), ...(fig ? { fig } : {}) }));
  const GRID = (code, diff, stem, opts, rows, w, y, fig) => push(base(code, diff, { type: 'match', grid: true, stem, opts, rows: rows.map(r => [r[0]]), answer: rows.map(r => r[1]), why: w.concat(y).join('\n'), ...(fig ? { fig } : {}) }));
  return { MC, ALL, DROP, TWO, GRID, out, bad };
}
ST.lib = { maker, add, put, rng, ri, pick, pickN, fix, N, $, $2, NAMES, rand: () => R() };

/* profile(state, subject, grade): the named practice test for this child, or null (no state test for this
   grade or subject yet: the child keeps Common Core practice). Returned object:
   { key, short, test, about, minutes (0 = no time limit), timeNote, len (full-test length), mix (questions per
     category), cats ({key: name}), cat(item) -> category key, onTest(item) -> may this question appear on a full
     test, extra (state-only questions), nonMC (share of non-multiple-choice questions on test day), tips, note } */
ST.profile = (state, subject, grade) => {
  const T = ST.tests[state]; if (!T || !T[subject]) return null;
  const s = T[subject], g = s.grades && s.grades[grade]; if (!g) return null;
  const gk = `${subject === 'read' ? 'R' : subject === 'sci' ? 'S' : subject === 'soc' ? 'H' : subject === 'civ' ? 'V' : subject === 'socde' ? 'HD' : subject === 'socfl' ? 'HF' : subject === 'socga' ? 'HG' : subject === 'socin' ? 'HI' : subject === 'socky' ? 'HK' : subject === 'socla' ? 'HL' : subject === 'socmd' ? 'HM' : subject === 'socmi' ? 'HN' : subject === 'soctn' ? 'HT' : subject === 'socva' ? 'HV' : subject === 'socwi' ? 'HW' : ''}${grade}`;
  for (const p of s.pools || []) if (!ST.items[`${p}-${gk}`] && ST.lazy[p]) ST.items[`${p}-${gk}`] = ST.lazy[p](gk) || []; // pools built from the banks on first use
  const extra = [state].concat(s.pools || []).flatMap(p => ST.items[`${p}-${gk}`] || []); // the state's own questions plus shared pools (W = writing)
  return { key: state, name: T.name, grade, ...s, ...g, extra, grades: undefined };
};
}
