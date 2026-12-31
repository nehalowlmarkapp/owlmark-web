// THE LEVEL RULES. They live only here, on our server, and never go to a browser (Nehal 2026-12-30: "Move rules to server side").
// The browser sends which answers were right or wrong (no name, no account, no question text) and gets back how hard the next question should be.
// Nothing is saved or logged. Do not import this file from public/, and do not copy a rule back into app.js.
//
// The five levels: 1 extra easy, 2 easy, 3 medium, 4 hard, 5 extra hard. tools/build-site.cjs works the level of every question out with qLv
// and writes it into the bank (it.lv). It comes from three marks: the difficulty the question was written with (diff 1 to 5), whether it is a
// one-step question or a thinking question, and how many steps its solution has. Children and parents never see these words on a question.
// Reading, grades 3 to 8, has no one-step or thinking marks, so the question itself says it. Easy: the answer stands in one place (what a word
// means there, one sentence to correct, a fact the text or speaker states). Extra hard: a hard question about two texts, or one with two answers.
const inOne = it => { const c = String((it.align || {}).CCSS || ''); return !!it.psg && (/^L\.[3-8]\.[124]/.test(c) || (/^(RL|RI|SL)\.[3-8]\.[123]\b/.test(c) && /^According to (the|paragraph|"|Text \d, (?!which TWO))/.test(it.stem || ''))); };
const inTwo = it => !!it.psg && /^(RL|RI|SL|W|L)\.[3-8]\./.test(String((it.align || {}).CCSS || '')) && (Array.isArray(it.psg) && it.psg.length > 1 || it.type === 'multi' || it.type === 'ebsr');
export const qLv = it => { if (it.lh) return it.lh; /* set by hand, items/zz-levels.js */ const d = it.diff || 2, steps = (String(it.why || '').match(/(^|\n)Step \d+:/g) || []).length;
  return d <= 1 ? 1 : d === 2 ? (it.one || it.ez || inOne(it) ? 2 : 3) : d === 3 ? (it.think ? 4 : 3) : d >= 5 || steps >= 4 || inTwo(it) ? 5 : 4; };

/* THE 10-QUESTION PRACTICE (Nehal 2026-12-30): "two right in a row moves up a level, and one miss moves down a level. A right answer on the
   second try holds the level. Reading changes level between passages, not inside one." It has three versions:
   - free quick practice: starts easy for everybody; a child who gets all right meets 3 easy, 3 medium and 4 hard questions (PATH);
   - topic practice: easy for a new skill, then by the scores on that skill (under 60% easy, 60 to 79% the same start, 80% or more one level up);
   - daily 10: the same, by the scores in the subject; the questions on weak skills have a ladder of their own that starts easy.
   The weekly 20 uses the same steps, with at most WK_TOP extra hard questions. No level is saved: it is worked out again from the answers. */
const LV0 = 2, WK_TOP = 5, PATH = i => i < 3 ? 2 : i < 6 ? 3 : 4, clamp = x => Math.max(1, Math.min(5, x));
// q: the questions so far, [result, level, text]. result 0 wrong, 1 right, 2 right on the second try, 3 not scored. text: the same number for
// neighbours about one passage or investigation, 0 for a question that stands alone.
const groupEnd = (q, i) => { let j = i + 1; if (q[i][2]) while (j < q.length && q[j][2] === q[i][2]) j++; return j; };
// The level after the questions q, for a set that started at level L. path(i): the highest level at place i of the set, for the free practice.
function after(L, q, path) {
  let run = 0; const top = i => path ? path(i) : 5;
  for (let i = 0; i < q.length;) {
    const k = q[i][2], j = groupEnd(q, i), from = L;
    for (; i < j; i++) { const r = q[i][0]; if (r === 3) continue;
      if (r === 2) run = 0; else if (r === 1) { if (++run === 2) { L++; run = 0; } } else { L = Math.min(L, top(i)) - 1; run = 0; }
      L = clamp(L); }
    if (k) { L = Math.max(Math.min(from, top(j - 1)) - 1, Math.min(from + 1, L)); run = 0; } // one text moves the level by one step at most
    L = Math.max(1, L); }
  return L;
}
// Where a set starts: easy the first time, then step by step with the scores of the sets before it (h: shares of right answers, oldest first).
const start = h => h.reduce((L, p) => p < .6 ? LV0 : p >= .8 ? Math.min(4, L + 1) : L, LV0);

/* THE FULL-LENGTH TEST (Nehal 2026-12-30: "we have to make sure adaptive is applicable based on states' manuals"). The state's plan picks the topic first,
   then this says how hard the next question should be. Sources for each state: tools/compare-facts.json and the notes in items/state-sci.js.
   cat: question by question (a reading text or a science set as one step). group: after each group of four questions or each text (New Jersey). stage: the level changes only between the parts of the test.
   form: one of three forms, from the scores the child already has. same: one mix of levels for everybody, also where no document says how the test works. */
const CAT = 'AK AR CA CT DE DC FL HI ID IN ME MI MN NE NV NH ND OR SD UT VT VA WA WV WY'.split(' '), STAGE = { MD: 3, IA: 2 }, SCI_CAT = 'FL HI ID IN MT OR SD UT VT WV WY'.split(' ');
const MIX = { 1: .05, 2: .3, 3: .35, 4: .2, 5: .1 }; // same test for everybody: 5, 30, 35, 20, 10 percent (Nehal 2026-12-30); no state publishes such numbers
const kindOf = (s, u, star) => star ? 'cat' : u === 'sci' ? (SCI_CAT.includes(s) ? 'cat' : s === 'NC' || s === 'IA' ? 'stage' : 'same')
  : u !== 'math' && u !== 'read' ? (u === 'socfl' ? 'cat' : 'same') : CAT.includes(s) ? 'cat' : s === 'NJ' ? 'group' : STAGE[s] ? 'stage' : s === 'NC' ? 'form' : 'same';
// The level wanted for the next question, 1 to 5 with halves. n = the length of the test. h here: [right, asked] of each earlier set.
function full(kind, { s, u, star, n, h, q }) {
  const first = star ? 2 : 3;
  if (kind === 'cat' || kind === 'group') { let L = first; // half a level up for a right answer, half a level down for a miss; one text moves it by one level at most
    for (let i = 0; i < q.length;) { const k = q[i][2]; let j = groupEnd(q, i); const g4 = kind === 'group' && !k; if (g4) { if (i + 4 > q.length) break; j = i + 4; }
      const from = L; for (; i < j; i++) if (q[i][0] !== 3) L = clamp(L + (q[i][0] ? .5 : -.5)); if (k || g4) L = Math.max(from - 1, Math.min(from + 1, L)); }
    return L; }
  if (kind === 'stage') { const parts = u === 'read' && s === 'IA' ? 3 : STAGE[s] || 2, size = Math.ceil(n / parts); let L = first; if (!size) return L;
    for (let p = 1; p * size <= q.length && p < parts; p++) { const l = q.slice((p - 1) * size, p * size).filter(x => x[0] !== 3), ok = l.length ? l.filter(x => x[0]).length / l.length : .5; L = clamp(L + (ok >= .65 ? 1 : ok < .4 ? -1 : 0)); }
    return L; }
  if (kind === 'form') { const m = h.reduce((a, x) => a + x[1], 0), ok = m ? h.reduce((a, x) => a + x[0], 0) / m : .7; return m < 20 ? 3 : ok >= .8 ? 3.8 : ok < .6 ? 2.2 : 3; }
  // Same mix for everybody: the level that is furthest behind its share.
  const c = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }; let all = 0; for (const x of q) if (x[0] !== 3) { c[x[1]]++; all++; }
  return +Object.keys(MIX).sort((a, b) => (c[a] - MIX[a] * (all + 1)) - (c[b] - MIX[b] * (all + 1)) || Math.abs(a - 3) - Math.abs(b - 3))[0];
}
// How far a question is from the wanted level, for each kind of question: place = level - 1 + 5 if it is a thinking question + 10 if one-step + 20 if a reserve copy.
function offs(L) { const o = [];
  for (let c = 0; c < 40; c++) { const v = c % 5 + 1; o.push(+(Math.abs(v - L) + 4 * Math.max(0, v - L - 1) /* never two levels too hard while anything else is left */
    + (c / 5 & 1 ? [0, .6, .5, 0, -.2, -.2][L] : 0) + (c / 10 & 1 ? [0, 0, 0, .5, 1, 1.5][L] : 0) + (c >= 20 ? [0, .3, .4, 1.2, 2, 2][L] : 0)).toFixed(2)); }
  return o; }
// b = { k: free | set | week | full, s: state, u: subject, y: 1 for a K-2 bank with the short adaptive test, n: length, h: earlier scores, z: 1 for a weak skill, q }
export function nextLevel(b) {
  const q = b.q, h = b.h;
  if (b.k === 'full') { const kind = kindOf(b.s, b.u, b.y), L = full(kind, { s: b.s, u: b.u, star: b.y, n: b.n, h, q }); return { L, e: L < 2.6 && kind !== 'same' ? 1 : 0, m: kind === 'same' ? 1 : 0 }; }
  if (b.k === 'free') return { L: Math.min(PATH(q.length), after(LV0, q, PATH)) };
  let L = after(b.z ? LV0 : start(h), q); if (b.k !== 'week') return { L, o: offs(L) };
  const n5 = q.filter(x => x[1] === 5).length, top = n5 >= WK_TOP; L = Math.min(top ? 4 : 5, L); return { L, o: offs(L), top: top ? 1 : 0, room: WK_TOP - n5 };
}
// POST /api/next. No sign-in, no database. Anything that does not look like our own request is refused.
export async function next(req, json, fail) {
  const t = await req.text(); if (t.length > 6000) return fail(413, 'Too long.');
  let b; try { b = JSON.parse(t); } catch (e) { b = null; }
  const num = (x, a, z) => typeof x === 'number' && x >= a && x <= z, pair = b && b.k === 'full';
  if (!b || typeof b !== 'object' || !['free', 'set', 'week', 'full'].includes(b.k) || !Array.isArray(b.q) || b.q.length > 150 || !b.q.every(x => Array.isArray(x) && [0, 1, 2, 3].includes(x[0]) && Number.isInteger(x[1]) && num(x[1], 1, 5) && Number.isInteger(x[2]) && num(x[2], 0, 150))) return fail(400, 'Bad request.');
  const h = Array.isArray(b.h) ? b.h.slice(-12).filter(x => pair ? Array.isArray(x) && num(x[0], 0, 200) && num(x[1], 1, 200) : num(x, 0, 1)) : [];
  return json(nextLevel({ k: b.k, s: String(b.s || 'FL').slice(0, 2), u: String(b.u || 'math').slice(0, 8), y: b.y ? 1 : 0, n: num(b.n, 0, 200) ? b.n : 0, z: b.z ? 1 : 0, h, q: b.q }), 200, { 'cache-control': 'no-store' });
}
