// HOW THE QUESTIONS ARE PICKED. This file lives only on our server (Nehal, 2026-12-30, "Move the picking of questions to our server too?": yes).
// The page gets the questions a child is on, one step at a time, and nothing about how they were chosen. Never copy anything from here into public/.
// It is not a module: tools/build-site.cjs puts it together with the test rules (engine) and with the parts of public/app.js that both sides
// need (between the marks "both" and "end" there), writes src/pick-engine.js, and src/pick.js answers the page's requests with it.
// Everything in here runs without waiting for anything, so the variables below belong to one request at a time.
let bank, cats, sets, items, st = null, fam = { hist: {} }, curPart = null, lvO = null, seenNow = new Set();
const PACKS = window.OWL_PACKS || null, LESSONS = window.OWL_LESSONS || {};
const curState = () => (st && st.home) || '', pageState = curState;
const correct = (it, a) => a === 1; // the page says which answers were right
const seenGet = () => new Set(seenNow); // questions this child has had before, oldest first
const subjOfResult = () => st.subject; // the page sends only the scores of this subject and grade
const planNow = () => ({ n: st.pw || 1 }), plGet = () => ({}); // the week of the plan the family is in
const qLv = it => it.lv || 3; // written into the bank by tools/build-site.cjs
// The level for the next question (src/levels.js), from the answers so far.
function lvAsk(b){ const r = b ? nextLevel(b) : { L: st.lvN || (st.mode === 'full' ? 3 : 2), room: 1 }; if (b) st.lvN = r.L;
  lvO = r.o || Array.from({ length: 40 }, (_, c) => { const d = c % 5 + 1 - r.L; return d > 0 ? 3 * d : -d; }); return r; }
// Authors write the correct choice first; shuffled banks reorder choices with a fixed seed per item,
// so positions vary but stay the same on every visit (saved answers still line up).
// Formula questions (perimeter, area, volume, circles): the explanation starts with the formula in words,
// then puts in the numbers (Nick, 2026-12-16). Skipped when the explanation already states it.
const FORMULAS = [
  [/perimeter/i, /square(?! (units?|feet|foot|inch(es)?|meters?|centimeters?|kilometers?|yards?|miles?|cm|m|ft|in)\b)/i, 'Perimeter of a square = side + side + side + side = 4 × side'],
  [/perimeter/i, /rectang|garden|yard|room|field|fence|frame|rug|poster|pool|park|playground|table|board/i, 'Perimeter of a rectangle = length + width + length + width = (2 × length) + (2 × width)'],
  [/perimeter/i, /triangle/i, 'Perimeter of a triangle = side + side + side'],
  [/perimeter/i, /./, 'Perimeter = add the lengths of all the sides'],
  [/circumference/i, /./, 'Circumference = π × diameter (or 2 × π × radius)'],
  [/\barea\b/i, /circle|circular|\bround (?!up|down)|π/i, 'Area of a circle = π × radius × radius'],
  [/\barea\b/i, /triangle/i, 'Area of a triangle = 1/2 × base × height'],
  [/\barea\b/i, /parallelogram/i, 'Area of a parallelogram = base × height'],
  [/\barea\b/i, /trapezoid/i, 'Area of a trapezoid = 1/2 × (base 1 + base 2) × height'],
  [/\barea\b/i, /square(?! (units?|feet|foot|inch(es)?|meters?|centimeters?|kilometers?|yards?|miles?|cm|m|ft|in)\b)/i, 'Area of a square = side × side'],
  [/\barea\b/i, /rectang|garden|yard|room|floor|rug|wall|field|poster|board|patio|park|table/i, 'Area of a rectangle = length × width'],
  [/volume/i, /cube(?!s)/i, 'Volume of a cube = side × side × side'],
  [/volume/i, /cylinder/i, 'Volume of a cylinder = π × radius × radius × height'],
  [/volume/i, /cone/i, 'Volume of a cone = 1/3 × π × radius × radius × height'],
  [/volume/i, /sphere|ball/i, 'Volume of a sphere = 4/3 × π × radius × radius × radius'],
  [/volume/i, /box|prism|tank|container|aquarium|crate/i, 'Volume of a box = length × width × height'],
];
function formulaOf(it){
  if (st.subject === 'read' || it.psg || it.noF || it.hint || it.cn) return '';   // hint, cn: written by hand, with its own steps. // noF: the explanation already starts with the right formula (items/tx-math7.js)
  const stem = String(it.stem || '').replace(/<[^>]+>/g, ''), why = String(it.why || '');
  if (/small square|unit squares?|count the squares|tiles?\b|which (shape|figure)|true|estimate/i.test(stem)) return '';
  // The formula only helps when the question asks to FIND the area, perimeter or volume from side lengths. Skip questions that
  // give it (find a side, a root), split it into equal parts (fractions) or are about another skill (scientific notation).
  if (/shaded|area of an? [a-z]+ is\b|larger area|which rule/i.test(stem)) return ''; // about a part of a shape, or the area is given
  if (/(area|volume|perimeter|circumference) (of|is|=) (about |exactly )?[\d√]|has an? (area|volume|perimeter) of|equal area|fraction of|scientific notation|× 10|how long is each (side|edge)|side length is/i.test(stem)) return '';
  // Grade 4 and up: only when the question itself asks for the area, volume or way around, and no other idea is needed first (surface area,
  // a scale factor, a cut, a claim to test). A formula for the wrong shape in front of good steps does more harm than no formula.
  if (+st.grade >= 4){ const ask = (stem.match(/[^.?!]*\?/g) || [stem]).join(' ');
    if (!/perimeter|circumference|\barea\b|volume/i.test(ask) || /surface area|\blabel|crust|\bnet\b|\bpath\b|cut|similar|dilat|enlarge|scale|congruent|claim|says|pyramid|slice|same (base|area|volume|perimeter)|doubled|triple|twice|as large|as long|symmetry|polygon|expression|stone|\brock\b|unit cube|layer|cubes\b|third side|diagonal|corners?\b|vertices|mistake|forget|wrong|moved|which question|describes|floor plan|largest|table shows|\blines? |function|\bprism.{0,40}triang|triang.{0,20}\bprism|\bends? with\b/i.test(stem)) return ''; }
  if ((stem.match(/rectang|triangle|circle|semicircle|square(?! (units?|feet|foot|inch(es)?|meters?|centimeters?|yards?|cm|m|ft|in)\b)|trapezoid|parallelogram/gi) || []).map(w => w.toLowerCase().slice(0, 5)).filter((w, i, a) => a.indexOf(w) === i).length > 1) return ''; // composite shapes: no single formula
  const f = FORMULAS.find(([a, b]) => a.test(stem) && b.test(stem)); if (!f) return '';
  // Already there? ("Area = length × width", "C = π × d", "P = 2 × (l + w)")
  // Already stated near the top ("Area = 1/2 × base × height"): keep the explanation, still lead the hint with the formula.
  const has = /(perimeter|area|volume|circumference|\b[PAVC])\s*=\s*(\(?\s*)?(1\/2|1\/3|4\/3|π|pi|2\s*×|side|length|base|l\b|s\b|b\b)/i.test(why.split('\n').slice(0, 3).join(' '));
  // Grade 4 and up: also when the first lines name the shape ("Area of a parallelogram = base × height"), so the same line does not come twice.
  const named = +st.grade >= 4 && /(perimeter|area|volume|circumference) of (a|an|the) [a-z ]{3,24}=\s*(\(?\s*)?(1\/2|1\/3|4\/3|½|⅓|π|pi\b|2\s*×|side|length|base|area of the base)/i.test(why.split('\n').slice(0, 2).join(' '));
  return has || named ? { f: f[2], has: true } : f[2];
}
function withFormula(it){ const f = formulaOf(it); const y = String(it.why || ''), own = +st.grade >= 4 && /^Step 1:/.test(y);   // steps with numbers of their own: the formula becomes Step 1
  return !f ? it : f.has ? { ...it, formula: f.f } : { ...it, formula: f, why: own ? `Step 1: Start with the formula: ${f}.\n` + y.replace(/^Step (\d+):/gm, (m, n) => `Step ${+n + 1}:`) : `Start with the formula: ${f}.\n` + y }; }
function mix(it, sh = bank.shuffle){
  if (!sh || it.type !== 'mc' || it.fixed) return it;
  let h = 2166136261; for (const ch of it.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const order = it.choices.map((_, j) => j);
  for (let j = order.length - 1; j > 0; j--){ const k = Math.floor(rnd() * (j + 1)); [order[j], order[k]] = [order[k], order[j]]; }
  const traps = it.traps ? Object.fromEntries(order.map((o, j) => [j, it.traps[o]]).filter(x => x[1])) : undefined;
  return { ...it, choices: order.map(o => it.choices[o]), answer: order.indexOf(it.answer), traps };
}
/* Science weekly and topic practice also use questions that are not on the child's state test, and a state's own sorting is written for its
   test questions only (Beta8 tester, 2026-12-27: genes and natural selection were reported under Physical Science in Massachusetts).
   So a question that is not on the test keeps the state's category only when that category belongs to the question's own science. */
const SCI_HOME = { me: 'ps', fme: 'ps', ps: 'ps', oe: 'ls', ls: 'ls', es: 'es' }, SCI_NAMES = { ps: 'Physical science', ls: 'Life science', es: 'Earth and space science' };
const sciOf = name => /life|living|organism/i.test(name) ? 'ls' : /earth|space|universe/i.test(name) ? 'es' : /physical|matter|force|motion|energy|wave|electric/i.test(name) ? 'ps' : '';
function sciLabel(cats){
  const names = { ...cats };
  return (it, c) => { const home = SCI_HOME[it.cat]; if (!home || (names[c] && ['', home].includes(sciOf(names[c])))) return c;
    const same = Object.keys(names).find(k => sciOf(names[k]) === home && /^(practices in )?(physical|life|earth)/i.test(names[k])); if (same) return same;
    cats['x' + home] = SCI_NAMES[home]; return 'x' + home; };
}
function setup(g){
  if (st && SUBJ[st.subject] && SUBJ[st.subject].only && !hasSubj(st.subject, curState(), g)) st.subject = 'math'; // e.g. the state was changed to one without a science test
  bank = BANK[bkey(g)] || BANK['3']; prof = stateProf(g); cats = Object.fromEntries(Object.entries((prof ? prof.cats : bank.cats) || {}).map(([k, v]) => [k, PLAIN_CAT[v] || v]));
  const sciCat = prof && st.subject === 'sci' ? sciLabel(cats) : null;
  // onTest and cat look at the question as written (its own category), before it is re-sorted into the state's categories.
  // Alternates (items/rich-lr.js): a profile with alt: true gets the richer version of a question and not its plain twin; other states the reverse.
  const every = (prof ? bank.items.concat((prof.extra || []).filter(i => prof.alt ? !i.twin : !i.alt)) : bank.items).map(i => withFormula(mix({ type: 'mc', ...i, ...(prof ? { own: i.cat, ...(on => ({ cat: sciCat && !on ? sciCat(i, prof.cat(i, g)) : prof.cat(i, g), onT: on }))(prof.onTest ? !!prof.onTest(i, g) : !i.practice) } : {}) }))),
    all = every.filter(i => !i.explain && !i.pt && !i.rsv && (prof ? i.onT && !i.topicOnly : !i.practice && !i.gap && !(window.OWL_OWN_OFF && /^(math|read)$/.test(st.subject) && OWL_OWN_OFF(i, SUBJ[st.subject].pre + g, curState())))); // i.gap: a skill Florida's grade does not teach (items/_gap.js); practice-only questions appear in topic sets, not tests
  // full test: round-robin across categories so topics are mixed like test day
  const grp = Object.keys(cats).filter(c => !SCI_NAMES[c.slice(1)]).map(c => all.filter(i => i.cat === c)), full = [];
  for (let k = 0; k < all.length && full.length < all.length; k++) grp.forEach(x => x[k] && full.push(x[k]));
  if (full.length < all.length) all.forEach(i => { if (!full.includes(i)) full.push(i); }); // a question whose category has no name here (never loop on it: 2026-12-30)
  const flagged = all.filter(i => i.sample);
  const lenS = (prof && prof.sampleLen) || (bank.len && bank.len.sample) || (flagged.length || 10), lenF = Math.min(all.length, (prof && prof.len) || (bank.len && bank.len.full) || all.length);
  sets = { sample: full.slice(0, lenS), weekly: full.slice(0, Math.min(WEEKLY_N, lenF)), full: full.slice(0, lenF) };
  byId = Object.fromEntries(every.map(i => [i.id, i]));
  // Adaptive units: a standalone question, or all questions that share a reading passage (kept in order).
  const seen = {}, lead = new Set(); units = [];
  // What a full test is made from, whatever mode is open now: the chooser names its written answers before a test starts.
  fullLead = all.filter(i => { const k = i.psg ? [].concat(i.psg).join('+') + (i.solo ? '#' + i.id : '') : i.id; return !lead.has(k) && lead.add(k); });
  // prof.fullOnly: questions kept for full-length tests (a Civics task set of 11 questions would swallow a quick sample).
  const pool = st.mode !== 'full' && prof && prof.fullOnly ? all.filter(i => !prof.fullOnly(i)) : all;
  for (const it of pool){
    if (it.psg){ const key = [].concat(it.psg).join('+') + (it.solo ? '#' + it.id : ''), p0 = [].concat(it.psg)[0];
      if (!seen[key]){ seen[key] = { ids: [], cat: it.cat, diff: (psgOf(p0) && psgOf(p0).diff) || it.diff || 2, words: psgWords(it.psg) }; units.push(seen[key]); }
      seen[key].ids.push(it.id); }
    else units.push({ ids: [it.id], cat: it.cat, diff: it.diff || 2 });
  }
  share = {}; for (const u of units) share[u.cat] = (share[u.cat] || 0) + u.ids.length;
  if (bank.mix) share = { ...bank.mix }; // banks with generated questions keep their test blueprint
  if (prof && prof.mix) share = { ...prof.mix }; // state test blueprint
  // Florida reading, grades 3 to 8 (FLDOE "Test Design Summary and Blueprint: FAST ELA Reading", updated December 1, 2026): prose and poetry 25-35%,
  // informational text 25-35%, reading across genres and vocabulary 35-50%. Without this the bank's own mix gave the last part 11 to 28%.
  flRead = !prof && !bank.mix && st.subject === 'read' && +st.grade >= 3 && !!share.voc; if (flRead) share = { lit: 11, inf: 11, voc: 14 };
  // Math performance tasks (items/m-perf.js; Smarter Balanced states): one whole task ends a full-length test. Its questions
  // come out of the length and the category counts, so the questions before it are fewer.
  const pt = {}; if (prof && prof.perf) every.forEach(i => { if (i.pt) (pt[i.psg] = pt[i.psg] || []).push(i.id); });
  fullTasks = Object.values(pt).map(ids => ({ ids })); tasks = st.mode === 'full' ? fullTasks : [];
  if (tasks.length) tasks[0].ids.forEach(id => { const c = byId[id].cat; if (share[c] > 1) share[c]--; });
  // Stretch: when a child aces hard questions in an area, offer easy or medium questions from the next grade.
  sunits = []; stretchGrade = null;
  const order = ALLG, nx = order[order.indexOf(g) + 1], map = STRETCH[g];
  if (!prof && st.subject === 'math' && nx && BANK[nx] && map && !bank.items.some(i => i.psg)){
    stretchGrade = nx;
    for (const it of PACKS ? bank.nx || [] : BANK[nx].items){
      const to = Object.keys(map).filter(c => map[c] === it.cat);
      if (!to.length || it.psg || it.rsv || it.topicOnly || it.gap || (it.diff || 2) > 2 || byId[it.id]) continue;
      const c = to[sunits.filter(u => to.includes(u.cat)).length % to.length]; // share one next-grade area between two areas
      byId[it.id] = { ...mix({ type: 'mc', ...it }, BANK[nx].shuffle), cat: c, stretch: nx };
      // K-2 tests are all multiple choice, so their bonus questions are too: a bare answer box with no choices can look broken to a Grade 2 child (likely cause of a 2026-12-21 family report).
      // The others stay in byId so a practice already in progress can still show them.
      if (bank.style === 'star' && (it.type || 'mc') !== 'mc') continue;
      sunits.push({ ids: [it.id], cat: c, diff: 4, stretch: true });
    }
  }
}
// Which next-grade area feeds each area's stretch questions.
const STRETCH = {
  K: { num: 'num', alg: 'alg', geo: 'geo' }, 1: { num: 'num', alg: 'alg', geo: 'geo' },
  2: { num: 'add', alg: 'mult', geo: 'geo' }, 3: { add: 'whole', mult: 'whole', frac: 'fd', geo: 'geo' },
  4: { whole: 'whole', fd: 'fd', geo: 'geo' }, 5: { whole: 'nso', fd: 'nso', alg: 'ar', geo: 'gdp' },
  6: { nso: 'nsa', ar: 'prop', gdp: 'geo' }, 7: { nsa: 'alg', prop: 'lin', geo: 'geo', dp: 'nsp' }
};
let sunits = [], stretchGrade = null;

/* Adaptive engine, modeled on how FLDOE describes FAST (CAT FAQs): the blueprint picks the area, and one overall
   level (1 easy, 2 medium, 3 hard, 4 challenge) picks the difficulty. The level follows the child's results on the
   whole test, not on each area. It starts at 2 (medium) in Grades 3-8 and at 1 (easy) in K-2 (Star tests start easy).
   After each question (or passage set) the level goes up if most answers were right and down if not.
   Per-area levels are still kept for the parent report. */
let flRead = false, byId = {}, units = [], share = {}, tasks = [], fullLead = [], fullTasks = [];
const unitOf = id => units.find(u => u.ids.includes(id)) || sunits.find(u => u.ids.includes(id));
// FAST Grades 3-8 never go above grade level (CAT FAQ #5), so full tests there have no challenge questions.
// K-2 Star tests do reach above grade, and weekly practice keeps them too.
// Kindergarten quick samples stay on grade: a first-time 5-year-old should not meet Grade 1 questions.
const stretchOk = () => (st.mode !== 'full' || bank.style === 'star') && !(st.grade === 'K' && st.mode === 'sample');
function levels(seq, ans){
  const lv = {}, done = new Set(), topAll = sunits.length && stretchOk() ? 4 : 3;
  lv._all = bank.style === 'star' ? 1 : 2;
  for (const id of seq){
    const u = unitOf(id); if (!u || done.has(u)) continue;
    const got = u.ids.filter(x => seq.includes(x)); if (got.length < u.ids.length && !slotsOf()) continue; // with slots a test asks only some of a set's questions
    done.add(u);
    const ok = got.filter(x => correct(byId[x], ans[x])).length / got.length;
    const cur = lv[u.cat] || 2;
    const top = sunits.some(x => x.cat === u.cat) ? 4 : 3;
    lv[u.cat] = Math.max(1, Math.min(top, cur + (ok >= .5 ? 1 : -1)));
    lv._all = Math.max(1, Math.min(topAll, lv._all + (ok >= .5 ? 1 : -1)));
  }
  return lv;
}
// Long passage sets first in full-length reading tests (tester feedback 2026-12-17: passages shorter than the real test).
// Words per passage set (paired texts added together); FLDOE allows up to 700 / 900 / 1,000 words per text in G3 / G4 / G5,
// and released FAST passages run about 450-950. Long sets are in items/r35-long.js.
const LONG_W = { 3: 450, 4: 550, 5: 585 };
// How hard the text itself reads, against the child's grade: -0.7 (well below) to 0.6 (well above). Words per sentence and syllables per word
// (the Flesch-Kincaid formula); poems and very short texts count as 0, because the formula does not work there.
const syllables = w => { w = w.toLowerCase().replace(/[^a-z]/g, ''); if (!w) return 0; const m = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '').match(/[aeiouy]{1,2}/g); return m ? m.length : 1; };
const txtGrade = {}, txtLv = psg => { const l = [].concat(psg).map(k => { if (txtGrade[k] !== undefined) return txtGrade[k];
    const p = psgOf(k) || {}, t = (p.paras || []).join(' ').replace(/<[^>]+>/g, ' '), s = (t.match(/[.!?]+/g) || []).length, w = t.split(/\s+/).filter(Boolean), y = w.reduce((a, x) => a + syllables(x), 0);
    return txtGrade[k] = p.poem || p.lines || w.length < 60 || !s || w.length / s > 32 ? null : .39 * w.length / s + 11.8 * y / w.length - 15.59; }).filter(x => x !== null);
  return l.length && +st.grade >= 3 ? Math.max(-.7, Math.min(.6, (l.reduce((a, b) => a + b, 0) / l.length - st.grade + 1) / 4)) : 0; };
const psgWords = p => [].concat(p).reduce((n, k) => n + (((psgOf(k) || {}).paras) || []).join(' ').replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length, 0);
// Unseen questions about unseen texts first, then unseen questions, then anything: a text read in weekly practice does not
// come back in a full test while another is free, even with other questions (beta tester, 2026-12-23).
const prefer = (list, seen) => { const n = list.filter(u => !u.ids.some(id => seen.has(id))); if (!n.length) return list;
  const read = new Set(); seen.forEach(id => { const i = byId[id]; if (i && i.psg) [].concat(i.psg).forEach(k => read.add(k)); });
  const m = read.size ? n.filter(u => ![].concat(byId[u.ids[0]].psg || []).some(k => read.has(k))) : n; return m.length ? m : n; };
// A question rich enough for a full-length test: a multi-step story, a two-part or multi-format item, or one read from a figure.
const isOpen = it => !!(it.eqn || it.rule || it.type === 'bars' || (it.type === 'plot' && it.answer && it.answer.shape));
const isWordy = it => String(it.stem || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length >= 35;
// Arithmetic that is unreasonable by hand: work with pi, or multiplying or dividing by numbers of three or more digits.
const calcHeavy = it => { if (it._ch !== undefined) return it._ch; const w = String(it.why || ''), sig = x => x.replace(/[^\d]/g, '').replace(/^0+|0+$/g, '').length;
  let hv = /π|3\.14|∛/.test((it.stem || '') + w); for (const m of w.matchAll(/([\d.,]*\d)\s*([×÷])\s*([\d.,]*\d)/g)) if (m[2] === '×' ? sig(m[1]) + sig(m[3]) >= 5 : sig(m[3]) >= 3) hv = true;
  Object.defineProperty(it, '_ch', { value: hv }); return hv; };
const fullRich = it => isRich(it) || isOpen(it) || (it.points || 1) > 1 || ['ebsr', 'multi', 'match', 'drop', 'drag', 'plot', 'shade', 'bars', 'write'].includes(it.type) || !!it.fig;
// An item can name its own pattern (it.tk, the table-and-graph tasks in m-data.js): its variants tell different stories, so their first words differ.
const tmplKey = it => it.tk ? it.tk + '|' + it.type : String(it.stem || '').replace(/<[^>]+>/g, ' ').replace(/[0-9][0-9,.\/]*/g, '#').replace(/\b[A-Z][a-z]+('s)?\b/g, 'N').toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 70) + '|' + it.type;
// Short tests (prof.slots; California's adjusted form): for each area, the passage sets a full test uses, in order. A slot
// says how many questions are asked about that set (n) and, for reading, whether it is a story or poem (lit) or an article (inf).
// Real tests ask about 4 questions per passage; our sets have up to 13, so only some of each set's questions are asked.
const slotsOf = () => prof && prof.slots && st.mode === 'full' ? prof.slots[st.grade] : null;
const setKind = u => u.ids.some(id => byId[id].own === 'inf') ? 'inf' : u.ids.some(id => byId[id].own === 'lit') ? 'lit' : '';
function askFrom(u, n){
  if (u.ids.length <= n) return u.ids;
  const seen = seenGet(), off = (st.t0 | 0) >>> 0, turn = u.ids.map((id, i) => u.ids[(i + off) % u.ids.length]).sort((a, b) => seen.has(a) - seen.has(b)), out = [];
  const add = (max, test) => { for (const id of turn) if (out.length < max && !out.includes(id) && test(byId[id])) out.push(id); };
  add(Math.ceil(n / 2), it => it.type !== 'mc'); // the richer kinds first, up to half
  add(n, it => it.own !== 'voc' || !out.some(id => byId[id].own === 'voc')); // then the rest, with one word-meaning question at most
  add(n, () => true);
  return u.ids.filter(id => out.includes(id)); // asked in the order they were written
}
// The performance task that will end this test (the same one each time it is asked during the test).
const nextTask = () => { const c = prefer(tasks, seenGet()); return c[((st.t0 | 0) >>> 0) % c.length]; };
function extend(){
  if (st.mode === 'topic' || st.mode === 'recheck') return false;
  if (st.mode === 'weekly' && st.wq && st.seq.length < st.wq.length) return wkNext();
  const target = st.mode === 'weekly' && st.wn ? st.wn : (sets[st.mode] || sets.sample).length;
  const extra = st.seq.filter(id => byId[id] && byId[id].stretch).length; // challenge questions are extra, not part of the scored length
  if (st.seq.length - extra >= target) return false;
  if (tasks.length && st.seq.length - extra >= target - tasks[0].ids.length){ // time for the performance task
    if (st.seq.some(id => byId[id] && byId[id].pt)) return false;
    st.seq.push(...nextTask().ids); return true; }
  const used = new Set(st.seq), lv = levels(st.seq, st.ans);
  const capped = prof && prof.cap && st.mode === 'full' ? prof.cap.filter(x => st.seq.filter(id => byId[id] && x.test(byId[id])).length >= x.n) : []; // state tests: no more essays than test day has
  let free = units.filter(u => !u.ids.some(id => used.has(id)) && !capped.some(x => x.test(byId[u.ids[0]])));
  const slots = slotsOf(), slot = {};
  if (slots){
    for (const c of Object.keys(slots)) slot[c] = slots[c][new Set(st.seq.filter(id => byId[id] && byId[id].cat === c && byId[id].type !== 'write').map(unitOf)).size];
    const isXlSet = u => [].concat(byId[u.ids[0]].psg || []).some(k => (psgOf(k) || {}).xl); // very long texts written for 12 questions
    free = free.filter(u => { const s = slot[u.cat], it = byId[u.ids[0]]; return it.type === 'write' ? u.cat === 'write' : s && u.ids.length >= s.n && !!it.psg === s.n > 1 && (!s.kind || setKind(u) === s.kind) && !isXlSet(u); });
  }
  const size = u => slots && slot[u.cat] ? Math.min(u.ids.length, slot[u.cat].n) : u.ids.length;
  // K-2 word questions (items/k2-words.js): one question can show the spelling another one asks for, so each word comes up once.
  const words = new Set(st.seq.map(id => byId[id] && byId[id].word).filter(Boolean)), newW0 = words.size ? free.filter(u => !words.has(byId[u.ids[0]].word)) : free;
  if (newW0.length) free = newW0;
  if (!free.length) return false;
  // State reading shape (prof.shape; Texas STAAR blueprint: two single reading passages + one paired passage, and a constant
  // maximum reading load for the whole test). Once the shape is filled, another passage set is allowed only while the reading
  // part is still more than 4 questions short. A short written answer is about a passage already in the test.
  const sh = prof && prof.shape && st.mode === 'full' && st.subject === 'read' ? prof.shape : null;
  if (sh){
    const isSet = it => !!(it && it.psg && it.type !== 'write' && it.cat === sh.cat), kOf = it => [].concat(it.psg).join('+');
    const setsIn = new Set(st.seq.map(id => byId[id]).filter(isSet).map(kOf)), psgIn = new Set(); st.seq.forEach(id => [].concat((byId[id] || {}).psg || []).forEach(k => psgIn.add(k)));
    let singles = 0, pairs = 0, wordsIn = 0; setsIn.forEach(k => k.includes('+') ? pairs++ : singles++); psgIn.forEach(k => { wordsIn += psgWords(k) || 0; });
    const max = (sh.max || {})[st.grade] || 1e9, need = (sh.read || {})[st.grade] || 0, readN = st.seq.filter(id => byId[id] && byId[id].cat === sh.cat).length;
    const full = singles >= sh.singles && pairs >= sh.pairs, more = full && readN < need - 4;
    const newW = it => [].concat(it.psg).filter(k => !psgIn.has(k)).reduce((a, k) => a + (psgWords(k) || 0), 0);
    const sets = free.filter(u => isSet(byId[u.ids[0]])), rest = free.filter(u => !isSet(byId[u.ids[0]]));
    let okSets = sets.filter(u => { const pr = Array.isArray(byId[u.ids[0]].psg); return more || (pr ? pairs < sh.pairs && singles > 0 : singles < sh.singles && (singles === 0 || pairs >= sh.pairs)); }); // order: single, pair, single
    if (okSets.length){ const fit = okSets.filter(u => wordsIn + newW(byId[u.ids[0]]) <= max); okSets = fit.length ? fit : [okSets.slice().sort((a, b) => newW(byId[a.ids[0]]) - newW(byId[b.ids[0]]))[0]];
      const top = Math.max(...okSets.map(u => u.ids.length)), big = okSets.filter(u => u.ids.length >= (!singles && !more ? Math.min(top, 10) : 7)); if (big.length) okSets = big; } // the first single is a long set where the grade has one
    const sa = rest.filter(u => { const it = byId[u.ids[0]]; return it.type === 'write' && typeof it.psg === 'string' && it.cat === sh.cat; }), saIn = sa.filter(u => psgIn.has(byId[u.ids[0]].psg));
    const rest2 = saIn.length ? rest.filter(u => !sa.includes(u) || saIn.includes(u)) : rest;
    const f2 = okSets.concat(rest2); if (f2.length) free = f2;
  }
  // Forced state quotas (Oklahoma short answers mid-test, the essay near the end): once due, the next question is one of these.
  // An essay about two texts goes in the same test as the questions on those texts: if a paired set is already in this test, its
  // own essay is chosen; a grade-level paired essay whose texts are not in the test waits while another essay is free.
  const pkey = it => Array.isArray(it.psg) ? it.psg.join('+') : '', pairsIn = new Set(st.seq.map(id => byId[id]).filter(it => it && it.type !== 'write' && Array.isArray(it.psg)).map(pkey));
  const pairPref = list => { const mine = list.filter(u => { const it = byId[u.ids[0]]; return it.type === 'write' && pairsIn.has(pkey(it)); }); if (mine.length) return mine;
    const rest = list.filter(u => { const it = byId[u.ids[0]]; return !(it.type === 'write' && it.lvl && Array.isArray(it.psg)); }); return rest.length ? rest : list; };
  // Written answers still owed by a state quota keep their place, so the test ends on its named length with every written answer in it.
  const isW = it => !!it && it.type === 'write', owed = st.mode === 'full' && st.subject === 'read' && free.some(u => isW(byId[u.ids[0]])) ? Math.max(0, writeN() - st.seq.filter(id => isW(byId[id])).length) : 0;
  const left = target - (st.seq.length - extra) - owed, wrote = x => st.seq.filter(id => byId[id] && x.test(byId[id])).length;
  const wq = owed && left <= 0 ? ((prof && prof.quota) || []).find(x => free.some(u => isW(byId[u.ids[0]]) && x.test(byId[u.ids[0]])) && wrote(x) < x.n) || { test: isW } : null;
  const fq = wq || (prof && prof.quota && st.mode === 'full' && prof.quota.find(x => x.force && st.seq.length >= (x.from || 0) && wrote(x) < x.n));
  // A forced quota marked inMix (Georgia grade 8 science two-point questions) takes its question from a category that still has
  // room in the blueprint mix, so a forced question never pushes one category over its count.
  if (fq){ let fc = free.filter(u => fq.test(byId[u.ids[0]]));
    if (fq.inMix){ const a0 = {}; st.seq.forEach(id => { const c0 = byId[id].cat; a0[c0] = (a0[c0] || 0) + 1; }); const ok = fc.filter(u => (a0[u.cat] || 0) < (share[u.cat] || 0)); if (ok.length) fc = ok; }
    // prof.wantSet (science sets with a simulation in Connecticut, Minnesota and Oregon, whose sets all come from forced
    // quotas): until the test has such a set, a forced set is one of that kind the child has not seen, when one fits.
    const sn1 = seenGet(); let c = pairPref(prefer(fc, sn1));
    if (prof.wantSet && !st.seq.some(id => byId[id] && prof.wantSet(byId[id]))){ const isNew = u => !u.ids.some(id => sn1.has(id)), anyNew = c.some(isNew), w = c.filter(u => (isNew(u) || !anyNew) && prof.wantSet(byId[u.ids[0]])); if (w.length) c = w; }
    if (c.length){ st.seq.push(...c[((st.t0 | 0) >>> 0) % c.length].ids); return true; } }
  // Written "explain your reasoning" math questions, in states whose test has them (prof.explain per full test): spread
  // through the middle and end of the test. Not scored by the app; shown on the report with a checklist.
  if (prof && prof.explain && st.mode === 'full' && st.subject === 'math'){
    const xn = st.seq.filter(id => byId[id] && byId[id].explain).length, n = st.seq.length - extra;
    if (xn < prof.explain && n >= Math.floor(target * (xn + 1) / (prof.explain + 1)) && !(byId[st.seq[st.seq.length - 1]] || {}).explain){
      const sn = seenGet(), xp = Object.values(byId).filter(i => i.explain && !used.has(i.id)), fresh = xp.filter(i => !sn.has(i.id)), c = fresh.length ? fresh : xp;
      if (c.length){ st.seq.push(c[(((st.t0 | 0) >>> 0) + xn * 7) % c.length].id); return true; } } }
  // With 1 or 2 questions left, ask questions that stand alone, not a whole new passage for one question.
  if (left < 3 && !slots){ const alone = free.filter(u => u.ids.length === 1 && !byId[u.ids[0]].psg && byId[u.ids[0]].type !== 'write' && share[u.cat]); if (alone.length) free = alone; }
  const asked = {}; st.seq.forEach(id => { if (st.mode === 'full' && byId[id].stretch) return; const c = byId[id].cat; asked[c] = (asked[c] || 0) + 1; }); // bonus questions do not count for a part of the plan
  // Near the end, prefer a passage short enough to keep the test within 4 questions of its length (FAST: 36-40).
  const room = target - (st.seq.length - extra) + (prof && prof.slack != null && st.mode === 'full' ? prof.slack : 4), // prof.exact (Arkansas K-2): a passage must also fit in what its own category still has to ask, so every part keeps its length.
    exact = prof && prof.exact && st.mode === 'full', over = u => Math.max(0, size(u) - (exact ? Math.min(room, (share[u.cat] || 0) - (asked[u.cat] || 0)) : room));
  // Units held for later by a state quota (an essay that waits for the end) do not make their category eligible yet.
  const held0 = prof && prof.quota && st.mode === 'full' ? prof.quota.filter(x => x.from && st.seq.length < x.from) : [];
  const avail = free.filter(u => !held0.some(x => x.test(byId[u.ids[0]]))), pool0 = avail.length ? avail : free;
  const fits = pool0.filter(u => !over(u));
  const catsFree = [...new Set((fits.length ? fits : pool0).map(u => u.cat))];
  // The no-calculator part of a two-part math test: some states ask only certain categories there.
  const cp = calcPlan(), offNow = calcOffAt(st.seq.length) && !!cp, cOnly = offNow && cp.cats ? catsFree.filter(c => cp.cats.includes(c)) : [];
  // One-task samples (prof.sampleLen; Massachusetts science): start with the category the child has seen least, so samples rotate
  // through Earth, Life, Physical and Technology/Engineering tasks and do not always open with the first category.
  const sn0 = prof && prof.sampleLen && st.mode === 'sample' ? seenGet() : null, seenIn = c => sn0 ? units.filter(u => u.cat === c).reduce((n, u) => n + u.ids.filter(id => sn0.has(id)).length, 0) : 0;
  // Questions a state quota brings later (Iowa: nine language questions at the end) keep their places, or word questions on the
  // passages would use them up and the part would run over (2026-12-30: 19 of 14 in Iowa).
  const owe = {}; if (st.mode === 'full' && st.subject === 'read' && prof && prof.mix && !prof.xl && !slots && !sh && prof.quota){ const m = new Map(); for (const x of prof.quota) if (x.force && x.cat && x.test) m.set(x.test, { cat: x.cat, n: Math.max(x.n, (m.get(x.test) || { n: 0 }).n) });
    for (const [t, x] of m) owe[x.cat] = (owe[x.cat] || 0) + Math.max(0, x.n - st.seq.filter(id => byId[id] && t(byId[id])).length); }
  const cat = (cOnly.length ? cOnly : catsFree).sort((a, b) => ((asked[a] || 0) + (owe[a] || 0)) / share[a] - ((asked[b] || 0) + (owe[b] || 0)) / share[b] || seenIn(a) - seenIn(b) || Object.keys(cats).indexOf(a) - Object.keys(cats).indexOf(b))[0];
  const smp = st.mode === 'sample', ful = st.mode === 'full', lvR = ful || smp ? lvAsk(lvBody(st.seq.length)) : null, want = lvR ? lvR.L : lv._all;
  const last = byId[st.seq[st.seq.length - 1]];
  if ((ful ? want >= 4.5 : want === 4) && !smp && stretchOk() && extra < Math.ceil(target / 6) && !(last && last.stretch)){
    const s = prefer(sunits.filter(u => u.cat === cat && !used.has(u.ids[0])), seenGet());
    if (s.length){ let h2 = (st.t0 | 0) ^ st.seq.length; const pk = s[Math.abs(h2) % s.length]; st.seq.push(...pk.ids); return true; }
  }
  let h = (st.t0 | 0) ^ st.seq.length * 2654435761; const jitter = id => { let x = h; for (const ch of id) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return ((x >>> 0) % 1000) / 1e4; };
  // State tests with a set share of non-multiple-choice questions (STAAR: about 1 in 4): prefer those while below the share.
  // Above the share by more than 15 points, prefer multiple choice instead (some banks are mostly typed answers).
  const nmN = st.seq.filter(id => byId[id] && byId[id].type !== 'mc').length, nmT = prof && prof.nonMC && !prof.kinds && st.mode === 'full' ? prof.nonMC : 0;
  // FAST math (2025 released tests): about half multiple choice, a quarter typed answers, a fifth multiselect / table / drop-down.
  // Prefer the kind of question furthest below its share, when one is within a level of the wanted difficulty.
  const kindOf = u => { const t = byId[u.ids[0]].type; return t === 'mc' ? 'mc' : t === 'entry' ? 'entry' : 'tei'; };
  // State profiles can set their own mix (prof.kinds; STAAR 2026 released tests: mostly multiple choice, drag-and-drop the most common other kind, few typed answers).
  const MIX = st.mode !== 'full' || st.subject !== 'math' ? null : prof && prof.kinds ? prof.kinds : !nmT && bank.style === 'fast' ? { mc: .5, entry: .28, tei: .22 } : null;
  const kN = {}; if (MIX) st.seq.forEach(id => { const k = kindOf({ ids: [id] }); kN[k] = (kN[k] || 0) + 1; });
  const need = MIX ? Object.keys(MIX).sort((a, b) => ((kN[a] || 0) - MIX[a] * (st.seq.length + 1)) - ((kN[b] || 0) - MIX[b] * (st.seq.length + 1)))[0] : null;
  const kpen = u => MIX && kindOf(u) !== need ? (prof && prof.kinds ? 2.1 : 1.1) : 0; // a needed kind one level off beats another kind at the exact level
  const mcShare = u => u.ids.filter(id => byId[id].type === 'mc').length / u.ids.length; // passage sets count by their share of multiple choice
  const nmc = !nmT ? () => 0 : nmN < nmT * (st.seq.length + 1) ? mcShare : nmN > (nmT + .15) * (st.seq.length + 1) ? (u => 1 - mcShare(u)) : () => 0;
  // State quotas inside a category (STAAR: some category-4 questions are personal financial literacy).
  const q = prof && prof.quota && st.mode === 'full' && prof.quota.find(x => x.cat === cat && (!x.from || st.seq.length >= x.from) && st.seq.filter(id => byId[id] && x.test(byId[id])).length < x.n);
  const held = prof && prof.quota && st.mode === 'full' ? prof.quota.filter(x => x.from && st.seq.length < x.from) : []; // e.g. the essay waits for the end of the test
  const inCat0 = free.filter(u => u.cat === cat), inCat1 = inCat0.filter(u => !held.some(x => x.test(byId[u.ids[0]]))), inCat = inCat1.length ? inCat1 : inCat0, qs = q ? pairPref(inCat.filter(u => q.test(byId[u.ids[0]]))) : [];
  // Reading: a child who has seen every set that opens with this part gets a new set with such questions further inside, before an old
  // set comes back (2026-12-30: some states repeated a passage in the second or third full test while many sets were still new).
  const sn2 = st.mode === 'full' && st.subject === 'read' && !slots && !sh && !qs.length ? seenGet() : null, newU = u => !u.ids.some(id => sn2.has(id)) && ![].concat(byId[u.ids[0]].psg || []).some(k => sawP.has(k)), sawP = new Set();
  if (sn2) sn2.forEach(id => { const i = byId[id]; if (i && i.psg) [].concat(i.psg).forEach(k => sawP.add(k)); });
  const inside = sn2 && sn2.size && !inCat.some(newU) ? pool0.filter(u => u.ids.length > 1 && newU(u) && !over(u) && u.ids.some(id => byId[id].cat === cat)) : [];
  const lw = st.mode === 'full' && st.subject === 'read' && LONG_W[st.grade], smpAll = smp && !(prof && prof.sampleLen) ? free.filter(u => share[u.cat] && byId[u.ids[0]].type !== 'write') : [],
    pool1 = smpAll.length ? smpAll : prefer(qs.length ? qs : inside.length ? inside : inCat, seenGet());
  const long0 = lw ? pool1.filter(u => (u.words || 0) >= lw && !over(u)) : [], longL = long0.filter(u => byId[u.ids[0]].lvl), long1 = longL.length ? longL : long0; // long sets written at grade level (items/r5-level.js) go first
  // Grades 6-8: passage sets written at grade reading level (items with lvl: true, items/r8-level.js) go first in full tests.
  const lvl0 = !long1.length && st.mode === 'full' && st.subject === 'read' && +st.grade >= 6 ? pool1.filter(u => byId[u.ids[0]].lvl && !over(u)) : [];
  // Every grade 6-8 full reading test gets one paired-text set with cross-text questions (state practice tests in CA, NH, CO, WY
  // all have them; outside tester's list, 2026-12-22): until one is in the test, a paired set written at grade level goes first.
  const isPair = u => Array.isArray(byId[u.ids[0]].psg) && byId[u.ids[0]].type !== 'write', hasPair = st.seq.some(id => byId[id] && Array.isArray(byId[id].psg) && byId[id].type !== 'write');
  const pair0 = hasPair ? [] : lvl0.filter(isPair), lvl1 = pair0.length ? pair0 : lvl0;
  // Full-length math tests are built from the richer questions (Nick, 2026-12-20: official practice tests are mostly multi-step
  // stories, two-part and multi-format items; ours were half one-line computations). A plain one-liner is allowed for about
  // 1 question in 7, like the few short items on real tests; past that a richer question up to a level away wins. The same
  // question pattern (same wording with other numbers or names) is not used twice in a test while another pattern is free.
  const fullM = st.mode === 'full' && st.subject === 'math';
  const plainN = fullM ? st.seq.filter(id => byId[id] && !fullRich(byId[id])).length : 0, tk = fullM ? new Set(st.seq.map(id => byId[id] && tmplKey(byId[id]))) : null,
    tkOld = fullM ? new Set([...seenGet()].slice(-80).map(id => byId[id] && tmplKey(byId[id]))) : null; // patterns from the latest practice sets: another pattern goes first, so a test is not a repeat of them
  // Two-part tasks worth 2 points (items/m-tasks.js, m-two.js): about 1 question in 5, spread through the test.
  // A state profile can ask for fewer (prof.two = share of the test).
  const twoN = fullM ? st.seq.filter(id => byId[id] && (byId[id].points || 1) > 1).length : 0, twoDue = twoN < Math.floor((st.seq.length + 2) * (prof && prof.two || .2));
  // Open questions (build an equation, more than one right answer, draw a shape, build a graph; items/m-open.js): about
  // 1 question in 8 where the grade has them, spread through the test.
  const openN = fullM ? st.seq.filter(id => byId[id] && isOpen(byId[id])).length : 0, openDue = openN < Math.floor((st.seq.length + 4) / 8);
  // States whose tests have almost no typed answers (Texas: 1 or 2 equation-editor questions) get at most one typed open question.
  const fewTyped = fullM && prof && prof.kinds && prof.kinds.entry < .06, typedN = fewTyped ? st.seq.filter(id => byId[id] && byId[id].type === 'entry').length : 0;
  // Grades 6-8 (state practice tests compared 2026-12-22): about 1 select-all question in 12, and 1 longer story in 4
  // (more where the state's own questions are wordy: prof.wordy).
  const multiN = fullM ? st.seq.filter(id => byId[id] && byId[id].type === 'multi').length : 0, multiDue = multiN < Math.floor((st.seq.length + 8) / 12);
  const wordyN = fullM ? st.seq.filter(id => byId[id] && isWordy(byId[id])).length : 0, wordyDue = wordyN < (prof && prof.wordy || .25) * (st.seq.length + 1);
  // Skills are spread through a full math test (2026-12-27, measured against the 2025 and 2026 MCAS forms, where each
  // standard has 1 or 2 of the 40 questions): inside a reporting category the richest questions used to win every time, so
  // some skills came up four times a test (graphs, money) and others never did (liquid volume and mass, volume, area).
  // Each question already in the test from the same benchmark now counts against another one from it.
  const skillOf = it => it && it.align && (it.align['FL-BEST'] || it.align.CCSS) || '', skillN = {};
  if (fullM) st.seq.forEach(id => { const c = skillOf(byId[id]); if (c) skillN[c] = (skillN[c] || 0) + 1; });
  // The task at the end is about one or two skills, up to five questions: the questions before it leave those skills alone,
  // and ask less about the skills next to them (before 2026-12-30, 7 of 22 questions in a short grade 3 test were about time).
  const taskNear = {}; if (fullM && tasks.length) nextTask().ids.forEach(id => { const c = skillOf(byId[id]); if (c){ skillN[c] = (skillN[c] || 0) + 1; const r = c.replace(/\.[^.]*$/, ''); taskNear[r] = (taskNear[r] || 0) + .25; } });
  // Thinking questions lead; one-step warm-ups are at most about 1 in 10 of a full test and 2 in 10 of a short one.
  const oneN = st.seq.filter(id => byId[id] && byId[id].one).length, oneMax = Math.floor((st.seq.length + 1) * (fullM ? .1 : .2)), thinkN = st.seq.filter(id => byId[id] && byId[id].think).length, thinkDue = thinkN < (st.seq.length + 1) * (fullM ? .45 : .5);
  const low = ful && want < 2.6, tpen = it => (it.one && oneN >= oneMax && !low ? 4 : 0) - (it.think && thinkDue && !(ful && want < 3.4) ? 1.6 : 0); // a child who needs easier questions gets them in a full test too
  const shAll = Object.values(share).reduce((a, b) => a + b, 0) || 1, catPen = u => 1.4 * Math.max(0, (asked[u.cat] || 0) + .5 - (share[u.cat] || 0) / shAll * target); // free practice: any area at the right level, spread like the state's plan
  const rpen = u => { if (smp) return smpAll.length ? catPen(u) + (tkS.has(tmplKey(byId[u.ids[0]])) ? 2 : 0) : 0; if (!fullM) return tpen(byId[u.ids[0]]); const it = byId[u.ids[0]], two = (it.points || 1) > 1;
    return tpen(it) + .9 * (skillN[skillOf(it)] || 0) + (taskNear[skillOf(it).replace(/\.[^.]*$/, '')] || 0) + (isOpen(it) ? (openDue && !(fewTyped && typedN && it.type === 'entry') ? -1.2 : 1.2) : 0) + (fullRich(it) || low ? 0 : plainN >= Math.floor((st.seq.length + 1) / 7) ? 1.6 : 0) + (tk.has(tmplKey(it)) ? 3 : tkOld.has(tmplKey(it)) ? .9 : 0) + (two ? (twoDue ? -1.2 : 1.2) : 0)
      + (+st.grade >= 6 ? (it.type === 'multi' ? (multiDue ? -1.3 : .8) : 0) + (isWordy(it) ? (wordyDue ? -.9 : 0) : 0) : 0) // grades 6-8: select-all and longer stories
      + (offNow && calcHeavy(it) ? 4.5 : 0); }; // nothing that really needs a calculator in the no-calculator part
  // One long passage set per test where the state's design has one (Massachusetts and Rhode Island: a long set with 12 questions).
  // Passages flagged xl: true (about 1,300+ words, 12 questions; items/r34-level.js and r5- to r8-level.js) go first until the test has one.
  const isXl = it => { const k = it && [].concat(it.psg || [])[0], q = k && psgOf(k); return !!(q && q.xl); };
  const xl1 = prof && prof.xl && st.mode === 'full' && st.subject === 'read' && !st.seq.some(id => isXl(byId[id])) ? pool1.filter(u => isXl(byId[u.ids[0]]) && !over(u)) : [];
  // One long (xl) set per test: once the test has one, the other xl sets wait for a later test.
  const hasXl = st.mode === 'full' && st.subject === 'read' && st.seq.some(id => isXl(byId[id])), plan = st.mode === 'full' && st.subject === 'read' && (flRead || !prof && /^[K12]$/.test(st.grade) || prof && prof.mix && !prof.xl) && !slots && !sh, // a test with a planned number of questions for each part
    nx = l => hasXl || (plan && (share[cat] || 0) - (asked[cat] || 0) < 10) ? l.filter(u => !isXl(byId[u.ids[0]])) : l; // no 12-question set for a part that needs only a few more
  // Which questions of a set still have room in the plan, and how many of its first 5 questions would not (fewer is better).
  const roomIn = ids => { const a = { ...asked }; for (const k in owe) a[k] = (a[k] || 0) + owe[k]; return ids.filter(id => { const c = byId[id].cat; return (a[c] = (a[c] || 0) + 1) <= (share[c] || 0); }); };
  // The plan comes before the level (Nehal 2026-12-30: "we still have to make sure the blueprints are followed for each grade and state").
  // Early in the test, a part that would run far ahead of its pace waits: otherwise one rich set uses up its places and later sets go over.
  const paceN = u => { if (!plan || u.ids.length < 2) return 0; const c = {}, n = st.seq.length + Math.min(6, u.ids.length); u.ids.forEach(id => { const k = byId[id].cat; c[k] = (c[k] || 0) + 1; }); return Object.keys(c).reduce((m, k) => m + Math.max(0, (asked[k] || 0) + c[k] - (share[k] || 0) * n / target - 2), 0); };
  const outN = u => u.ids.length < 2 ? 0 : plan ? Math.max(0, Math.min(4, u.ids.length) - roomIn(u.ids).length) : ful && st.subject === 'sci' ? Math.max(0, u.ids.length - roomIn(u.ids).length) : 0;
  const planIds = l => { const xl = isXl(byId[l[0]]), least = xl ? 6 : 4, most = xl ? 8 : 7, a = { ...asked }, out = new Set(), off = id => Math.abs(qLv(byId[id]) - want), near = l.map((id, i) => [id, off(id) + i / 100 - (flRead && byId[id].cat === 'voc' ? 9 : 0)]).sort((x, y) => x[1] - y[1]).map(x => x[0]); for (const k in owe) a[k] = (a[k] || 0) + owe[k];
    // Florida: word meanings, figurative language and comparing texts are 35 to 50% of the test and the hardest part to fill, so they come first.
    for (const id of near){ const c = byId[id].cat; if (out.size < most && (a[c] || 0) < (share[c] || 0)){ out.add(id); a[c] = (a[c] || 0) + 1; } }
    // Do not leave one to three questions of the plan for a text of its own: give back a few here, or take them along.
    const cs = new Set(l.map(id => byId[id].cat)), gap = [...cs].reduce((n, c) => n + Math.max(0, (share[c] || 0) - (a[c] || 0)), 0);
    if (gap > 0 && gap < 4){ const back = 4 - gap; if (out.size - back >= least) for (const id of [...out].slice(-back)) out.delete(id); else for (const id of near) if (!out.has(id) && (a[byId[id].cat] || 0) < (share[byId[id].cat] || 0) && out.size < most + gap){ out.add(id); a[byId[id].cat] = (a[byId[id].cat] || 0) + 1; } }
    for (const id of near) if (out.size < least) out.add(id);
    return l.filter(id => out.has(id)); };
  const easyT = ful && st.subject === 'read' && !!lvR.e; // a child who needs easier texts does not get the long or grade-level ones first
  const longN = easyT ? [] : nx(long1), lvlN = easyT ? [] : nx(lvl1), poolN = nx(pool1);
  // Free quick practice goes by the five levels (lvAfter) and by short texts; a text brings three or four questions, so that the level can change between texts.
  const smpN = smp && !(prof && prof.sampleLen) ? (left > 4 ? 3 : left) : 0, lvIds = u => smpN && u.ids.length > smpN ? u.ids.slice().sort((x, y) => Math.abs(qLv(byId[x]) - want) - Math.abs(qLv(byId[y]) - want)).slice(0, smpN) : u.ids;
  // One question on a text that is not in the test yet is a lot of reading for one answer: such a text comes last.
  const textIn = new Set(ful && st.subject === 'read' ? st.seq.flatMap(id => [].concat((byId[id] || {}).psg || [])) : []), loneT = u => { const it = byId[u.ids[0]]; return u.ids.length === 1 && it.psg && it.type !== 'write' && ![].concat(it.psg).some(k => textIn.has(k)) ? 7 : 0; };
  const fulD = u => { const l = (plan && u.ids.length > 4 ? planIds(u.ids) : u.ids).filter(id => byId[id].type !== 'write'), m = l.length ? l.reduce((n, id) => n + qLv(byId[id]), 0) / l.length + (st.subject === 'read' && byId[l[0]].psg ? txtLv(byId[l[0]].psg) : 0) : want; return 1.5 * Math.abs(m - want) + 2 * Math.max(0, m - want - 1) + (st.subject === 'read' ? loneT(u) : 0); };
  const lvD = u => { if (ful) return fulD(u); if (!smp) return Math.abs(u.diff - want); const l = lvIds(u).filter(id => byId[id].type !== 'write'), m = l.length ? l.reduce((n, id) => n + qLv(byId[id]), 0) / l.length : 3;
    return 2 * Math.abs(m - want) + 4 * Math.max(0, m - want - .7) + (smpN && u.words > 350 ? Math.min(1.5, (u.words - 350) / 400) : 0) + (l.length ? 0 : 6) + (smpAll.length && u.ids.some(id => smpSeen.has(id)) ? 3.2 : 0) + (u.ids.some(id => byId[id].rsv) ? (want > 2 ? 1.5 : .6) : 0); };
  const smpSeen = smp ? seenGet() : null; // a question one level off comes before one the child has answered; one two levels off does not
  const tkS = smp ? new Set(st.seq.map(id => byId[id] && tmplKey(byId[id]))) : new Set();
  const pick = (xl1.length ? xl1 : longN.length ? longN : lvlN.length ? lvlN : poolN.length ? poolN : pool1).sort((a, b) => over(a) - over(b) || (plan ? 0 : nmc(a) - nmc(b)) || (plan ? 3 * nmc(a) - 3 * nmc(b) : 0) + (lvD(a) + kpen(a) + rpen(a) + 4 * outN(a) + 2 * paceN(a)) - (lvD(b) + kpen(b) + rpen(b) + 4 * outN(b) + 2 * paceN(b)) || jitter(a.ids[0]) - jitter(b.ids[0]))[0];
  // The test ends on its named length: the last passage sets ask only as many of their questions as still fit, and no set
  // leaves just 1 or 2 questions over for one more passage (beta tester, 2026-12-23: "labelled 39, presented 41").
  const single = free.some(u => u !== pick && u.ids.length === 1 && !byId[u.ids[0]].psg && byId[u.ids[0]].type !== 'write' && share[u.cat]);
  let ask = size(pick); if (ask > 1 && !byId[pick.ids[0]].pt){ if (ask > left) ask = Math.max(1, left); else if (!single && left - ask > 0 && left - ask < 3 && ask > 4) ask -= 3 - (left - ask); }
  let ids = ask < pick.ids.length && byId[pick.ids[0]].type !== 'write' ? askFrom(pick, ask) : pick.ids;
  if (smpN && pick.ids.length > smpN){ const k = lvIds(pick); ids = pick.ids.filter(id => k.includes(id)); }
  // A passage set carries questions for more than one part of the state's plan. Questions for a part that already has its number are
  // left out, as long as the passage keeps at least 5 questions (a very long one 8). Main-features review, 2026-12-29: some reading
  // tests had twice the planned questions in one part. Sets a state asks for as a whole stay together.
  // A set with one kind of question (listening, research) asks only as many as the state's plan still has for it (Wyoming listening: 0 to 6% of the test, so 2 questions, not 4).
  if (plan && ids.length > 1 && ids.every(id => byId[id].cat === byId[ids[0]].cat)){ const c = byId[ids[0]].cat, r = (share[c] || 0) - (asked[c] || 0) - (owe[c] || 0); if (r >= 2 && r < ids.length || c === 'listen' && r === 1) ids = askFrom(pick, r); else if (r - ids.length === 1 && ids.length > 3) ids = askFrom(pick, ids.length - 1); } // never leave a new text for one question
  // Which of its questions: the ones nearest the wanted level first (2026-12-30), so that a text with easy and hard questions fits both children.
  if (plan && ids.length > 4) ids = planIds(ids);
  // One or two questions left for the end of the test, and no question without a text to fill them: this text takes them along.
  if (plan && byId[ids[0]].psg && byId[ids[0]].type !== 'write' && !single && left - ids.length > 0 && left - ids.length < 3){
    const k = new Set(ids), room = id => (asked[byId[id].cat] || 0) + ids.filter(x => byId[x].cat === byId[id].cat).length < (share[byId[id].cat] || 0) ? 0 : 3;
    const more = pick.ids.filter(id => !k.has(id) && byId[id].type !== 'write').sort((x, y) => room(x) + Math.abs(qLv(byId[x]) - want) - room(y) - Math.abs(qLv(byId[y]) - want)).slice(0, left - ids.length); more.forEach(id => k.add(id));
    if (more.length) ids = pick.ids.filter(id => k.has(id)); }
  // Tests without a plan by kind of text (Massachusetts, Rhode Island and more): a long set asks at most 12 questions, another text at most 9, or what the part still needs.
  // Texas (shape): two single texts and one pair share the reading questions, so that the first two texts do not use them all up.
  if (ful && st.subject === 'read' && !plan && !slots && ids.length > 5 && byId[ids[0]].psg && byId[ids[0]].type !== 'write'){
    const c = byId[ids[0]].cat, same = ids.every(id => byId[id].cat === c), r = same ? (share[c] || 0) - (asked[c] || 0) : 0; let max = isXl(byId[ids[0]]) ? 12 : r > 4 && r < 12 ? r : 9;
    if (sh && same && c === sh.cat){ const got = new Set(st.seq.map(id => byId[id]).filter(x => x && x.psg && x.type !== 'write' && x.cat === c).map(x => [].concat(x.psg).join('+'))).size, of = sh.singles + sh.pairs - got, wait = got < 1 ? 2 : got < 2 ? 1 : 0; // one or two places wait for the short answer and the dictionary question
      max = of > 0 ? Math.max(5, Math.min(10, Math.ceil((r - wait) / of))) : Math.max(5, r); }
    if (ids.length > max){ const k = new Set(ids.map((id, i) => [id, Math.abs(qLv(byId[id]) - want) + i / 100]).sort((x, y) => x[1] - y[1]).slice(0, max).map(x => x[0])); ids = ids.filter(id => k.has(id)); } }
  st.seq.push(...ids);
  return true;
}

let simList = [], simFrom = null;
function simSets(){
  if (simFrom === byId) return simList;
  const by = new Map(), bare = n => n.replace(/^(The|A|An) /, '');
  if (st.subject === 'sci') for (const it of Object.values(byId)) if (it.psg && !it.stretch && !it.pt){ const k = setKey(it); if (!by.has(k)) by.set(k, []); by.get(k).push(it); }
  simFrom = byId;
  return simList = [...by].filter(([k, its]) => psgOf(k) && its.filter(isSimQ).length >= 2)
    .map(([k, its]) => ({ id: 'sim-' + k, name: String(psgOf(k).title || 'Investigation').replace(/^Task:\s*/, ''), sim: k, codes: [], onT: its.some(i => i.onT) }))
    .sort((a, b) => b.onT - a.onT || bare(a.name).localeCompare(bare(b.name)));
}
/* Marks from items/_tidy.js: it.one = a one-step warm-up, it.rsv = a reserve copy, it.think = a hand-written thinking question.
   Reserve copies are left out unless deep is asked for: a child who needs more basic practice, or who has finished the rest of a skill. */
const topicPool = (t, deep = false) => t.sim ? Object.values(byId).filter(it => !it.stretch && !it.pt && setKey(it) === t.sim) : Object.values(byId).filter(it => !it.stretch && !it.reason && !it.pt && !it.tst && (deep || !it.rsv) && TOPICS.match(t, it)); // reasoning questions built for state tests stay on tests
// Question "families": the same stem with only numbers or names changed (e.g. five picture graphs about books read).
// spread() picks unseen questions first but keeps any one family to as few repeats as the pool allows.
const stemFam = it => String(it.q || it.stem || '').replace(/<[^>]+>/g, '').replace(/[−-]?\d[\d.,/]*/g, '#').replace(/\b[A-Z][a-z]+\b/g, 'N').slice(0, 40);
// A "rich" question tells a story in several sentences or uses a table/graph with a question about it.
const isRich = it => { const t = String(it.stem || '').replace(/<[^>]+>/g, ''); return (t.match(/[.?!](\s|$)/g) || []).length >= 3 || t.split(/\s+/).length >= 28 || /^g[K1-8](r|ops)-/.test(it.id); };
// A story question told twice in one set feels padded even when its numbers differ. Two stories repeat each other
// when they share most of their words (numbers and names left out). Short drills ("8 + 5 = ?") are not stories.
const STORY = new WeakMap();
function storyWords(it){
  let w = STORY.get(it); if (w !== undefined) return w;
  const l = String(it.q || it.stem || '').replace(/<[^>]+>/g, ' ').replace(/[A-Z][a-z]+/g, (m, i, s) => /^\S\s$/.test(s.slice(Math.max(0, i - 2), i)) ? ' ' : m).toLowerCase().match(/[a-z]{3,}/g) || [];
  w = l.length >= 9 ? new Set(l) : null; STORY.set(it, w); return w;
}
function sameStory(a, b){
  if (a.passage || b.passage) return false; // questions about one text belong together
  if (a.word && b.word) return a.word === b.word; // K-2 word questions (items/k2-words.js): never the same word twice in a set
  const A = storyWords(a), B = storyWords(b); if (!A || !B) return false;
  let n = 0; A.forEach(x => { if (B.has(x)) n++; }); return n / (A.size + B.size - n) >= .6;
}
// What a question asks for: its last sentence without numbers, names and quotes. "Which appeal does this sentence use?"
// about five different sentences is still the same task five times. A few tasks are worded many ways, so they get one name.
const TASKS = [[/\b(appeals?|ethos|pathos|logos)\b/i, 'appeal'], [/\blinear\b/i, 'linear'], [/\b(domain|range) of the function/i, 'domain']];
const askOf = it => { const t = String(it.stem || '').replace(/<[^>]+>/g, ' '), c = TASKS.find(([re]) => re.test(t)); if (c) return c[1]; if (it.psg) return null;
  const l = t.replace(/"[^"]*"|\{[^}]*\}/g, ' ').split(/[.?!:]\s+/).map(x => x.trim()).filter(Boolean).pop() || ''; return l.replace(/\b[A-Z][a-z]+\b/g, 'N').replace(/[^A-Za-z ]+/g, ' ').replace(/\s+/g, ' ').trim() || null; };
const askedN = (told, it) => { const k = askOf(it); return k ? told.filter(x => askOf(x) === k).length : 0; };
// Picks n from a sorted list: a story already told in this set comes last, then questions seen before, then a task
// already asked in this set (the most asked last), then list order. cap = the most times one task may be asked.
/* Grades 6 to 8 also hold question makers shared with grades 3 to 5 (prefixes like "washable", its/it's, "Marcus, pass the salt").
   They stay for topic review, but mixed sets reach for the grade's own ones first. */
const OWN68 = new Set(['appeal', 'device', 'conn', 'root68', 'case', 'intens', 'struct', 'mod', 'verbal', 'voice', 'mood', 'nonr', 'coord', 'dash', 'perf']);
const belowLv = it => { const m = /^r([678])lang-([A-Za-z0-9]+)-/.exec(it.id); return !!m && (!OWN68.has(m[2]) || (m[1] === '8' && (m[2] === 'case' || m[2] === 'intens'))); };
function pickFresh(list, n, seen, told, used = new Set(), cap = 99){
  const out = [];
  while (out.length < n){
    let best = null, bs = Infinity;
    for (const it of list){ if (used.has(it.id) || (cap < 99 && askedN(told, it) >= cap)) continue;
      const v = (told.some(x => sameStory(x, it)) ? 20 : 0) + (seen.has(it.id) ? 10 : 0) + (belowLv(it) ? 6 : 0) + Math.min(9, askedN(told, it)); if (v < bs){ best = it; bs = v; if (!v) break; } }
    if (!best) break;
    used.add(best.id); told.push(best); out.push(best);
  }
  return out;
}
function spread(sorted, n, seen, cnt = {}, told = [], onlyNew = false){
  const again = it => told.some(x => sameStory(x, it));
  const out = [], pass = list => { for (let cap = 1; out.length < n && cap <= n; cap++) for (const it of list){ if (out.length >= n) break; const f = stemFam(it); if (!out.includes(it) && (cnt[f] || 0) < cap && (!fresh || !again(it))){ cnt[f] = (cnt[f] || 0) + 1; out.push(it); told.push(it); } } };
  let fresh = true; // new stories first (even a story seen in an earlier set beats telling one twice in this set)
  pass(sorted.filter(it => !seen.has(it.id))); pass(sorted.filter(it => seen.has(it.id)));
  if (out.length < n && !onlyNew){ fresh = false; pass(sorted); }
  return out;
}
/* A simulation is worth opening when several questions use it, as on the state tests (Beta8 tester, 2026-12-27). In mixed practice the
   first simulation that comes up brings 3 or 4 of its questions, asked one after another in the order they were written. Any other
   simulation picked for one lone question gives its place up. n = questions kept together, spare = questions that can fill a gap. */
function chainSims(seq, n, len, spare = [], kinds = 1){
  const has = seq.filter(id => isSimQ(byId[id]) && byId[id].psg); if (!has.length) return seq;
  const seen = seenGet(), ok = it => !it.stretch && !it.reason && !it.pt && it.type !== 'write', keep = [];
  for (const id of has){ const k = setKey(byId[id]); if (keep.length < kinds && !keep.some(b => b.k === k)){ const all = Object.values(byId).filter(it => ok(it) && setKey(it) === k); // the set's simulation questions come first, then others about the same investigation
    const pick = all.slice().sort((a, b) => isSimQ(b) - isSimQ(a) || seq.includes(b.id) - seq.includes(a.id) || seen.has(a.id) - seen.has(b.id)).slice(0, n); if (pick.length >= 3) keep.push({ k, at: id, ids: all.filter(it => pick.includes(it)).map(it => it.id) }); } }
  if (!keep.length) return seq;
  const block = new Set(keep.flatMap(b => b.ids)), out = [];
  for (const id of seq){ const b = keep.find(x => x.at === id); if (b) out.push(...b.ids); else if (!has.includes(id) && !block.has(id)) out.push(id); }
  // The places come first from questions on the same skill, so one skill does not fill the set.
  const tOf = id => (topicsFor().find(t => TOPICS.match(t, byId[id])) || {}).id, bt = new Set([...block].map(tOf));
  for (const same of [true, false]) for (let i = out.length - 1; i >= 0 && out.length > len; i--) if (!block.has(out[i]) && (!same || bt.has(tOf(out[i])))) out.splice(i, 1);
  for (const id of spare) if (out.length < len && !out.includes(id) && !isSimQ(byId[id])) out.push(id);
  return out;
}
/* How a child is doing: 3 = most answers right, 1 = most wrong, 2 = in between or not known yet. Looks at the last sets on this skill first
   (at least 10 answers), then at the last results in the subject. */
function levelOf(kid, subj, g, tid){
  const all = ((fam.hist || {})[kid] || []).filter(x => subjOfResult(x) === subj && x.grade === g && x.n > 0 && x.got >= 0).sort((x, y) => (x.t1 || x.t0 || 0) - (y.t1 || y.t0 || 0));
  for (const [l, least] of [[tid ? all.filter(x => x.mode === 'topic:' + tid).slice(-2) : [], 10], [all.slice(-6), 20]]){ const n = l.reduce((a, x) => a + x.n, 0); if (n >= least){ const p = l.reduce((a, x) => a + x.got, 0) / n; return p >= .8 ? 3 : p < .5 ? 1 : 2; } }
  return 2;
}
/* A topic set for a skill that has thinking questions (Nehal, 2026-12-28: old easy questions "keep popping up in bunch").
   New and multi-step questions come first. One-step warm-ups: at most 1 of 10 (2 in K to 2), none for a child who is doing well, up to 5 for a
   child who needs the basics. Reserve copies fill a place only when nothing better is new. */
function thinkSeq(t, all, seen, j){
  const lv = levelOf(st.kid, st.subject, st.grade, t.id), ok = it => !seen.has(it.id), cnt = {}, told = [], out = [];
  const inv = st.subject === 'sci' && all >= 8 ? oneSet(t, lv === 1 ? 3 : 4, seen, j) : [], want = all - inv.length; told.push(...inv);
  const pool = topicPool(t, true).filter(x => !inv.length || !x.psg).sort((a, b) => j(a.id) - j(b.id)), part = f => pool.filter(f);
  const T = part(it => it.think), M = part(it => !it.think && !it.one && !it.rsv), O = part(it => it.one && !it.rsv), RM = part(it => it.rsv && !it.one), RO = part(it => it.rsv && it.one);
  const near = l => l.slice().sort((a, b) => Math.abs((a.diff || 2) - (lv === 1 ? 2 : lv + 1)) - Math.abs((b.diff || 2) - (lv === 1 ? 2 : lv + 1)) || j(a.id) - j(b.id));
  const add = (l, n) => { n = Math.min(n, want - out.length); if (n > 0) out.push(...spread(l.filter(x => !out.includes(x) && ok(x)), n, seen, cnt, told, true)); };
  const share = n => Math.round(want * n / 10), warm = share(lv === 3 ? 0 : lv === 2 ? (+st.grade >= 3 ? 1 : 2) : 5);
  add(O, warm); add(near(T), share([0, 3, 6, 8][lv])); add(near(M.filter(x => !x.psg)), want); add(near(T), want); add(near(M), want);
  if (lv === 1) add(RO, share(2)); add(RM, want); add(O, share(lv === 1 ? 5 : 4) - out.filter(x => x.one).length);
  // Everything better has been seen: the thinking questions come round again before a fifth warm-up does (a sixth, for a child who needs the basics).
  if (out.length < want) out.push(...spread(near(T.concat(M)).filter(x => !out.includes(x)), want - out.length, new Set(), cnt, told));
  if (out.length < want) out.push(...spread(pool.filter(x => !out.includes(x)), want - out.length, seen, cnt, told));
  // A small skill can run out of different-looking questions: fill the set with what is left, warm-ups last.
  if (out.length < want) out.push(...near(T.concat(M)).concat(RM, O).filter(x => !out.includes(x)).slice(0, want - out.length));
  const seq = out.slice(0, want).sort((a, b) => (b.one || 0) - (a.one || 0) || (a.diff || 2) - (b.diff || 2) || j(a.id) - j(b.id));
  if (inv.length) seq.splice(Math.floor(seq.length / 2), 0, ...inv); // single questions, the investigation, then the hardest ones
  return seq.map(i => i.id);
}
/* One investigation for a science topic set: n questions on the same text and data, one after the other in the order they were written, with
   the simulation questions first in line. A set the child has not seen comes first. Written answers stay in the tests, where a parent scores them. */
function oneSet(t, n, seen, j){
  const by = new Map(), mine = {}, topic = topicPool(t);
  for (const it of topic) if (it.psg){ const k = setKey(it); mine[k] = (mine[k] || 0) + 1; }
  for (const it of Object.values(byId)) if (it.psg && mine[setKey(it)] > 1 && !it.stretch && !it.reason && !it.pt && it.type !== 'write'){ const k = setKey(it), l = by.get(k) || by.set(k, []).get(k); if (!l.some(x => x.stem === it.stem && (x.parts || [{}])[0].stem === (it.parts || [{}])[0].stem)) l.push(it); }
  const gs = [...by.entries()].map(([k, l]) => ({ l, k, f: l.filter(x => !seen.has(x.id)) })).filter(g => g.f.length >= 3).sort((a, b) => (b.f.length === b.l.length) - (a.f.length === a.l.length) || j(a.k) - j(b.k));
  if (!gs.length) return [];
  const own = new Set(topic.map(x => x.id)), g = gs[0], pick = g.f.slice().sort((a, b) => !!isSimQ(b) - !!isSimQ(a) || own.has(b.id) - own.has(a.id) || j(a.id) - j(b.id)).slice(0, n);
  return g.f.filter(x => pick.includes(x));
}
/* Mixed sets (weekly practice): warm-ups past the limit give their place to a thinking or multi-step question on the same skill. */
function thinWarm(ids, max = Math.round(ids.length / 5)){
  if (!ids.some(id => byId[id] && byId[id].one)) return ids;
  const seen = seenGet(), used = new Set(ids), ts = topicsFor(), told = ids.map(id => byId[id]).filter(Boolean), lv = levelOf(st.kid, st.subject, st.grade); let n = 0; if (lv === 1) max *= 2;
  return ids.map(id => { const it = byId[id]; if (!it || !it.one || ++n <= max) return id;
    const t = ts.find(t => TOPICS.match(t, it)), c = t ? topicPool(t).filter(x => !x.one && !x.psg && !used.has(x.id) && !told.some(y => y !== it && sameStory(y, x))).sort((a, b) => seen.has(a.id) - seen.has(b.id) || !!b.think - !!a.think || told.filter(y => stemFam(y) === stemFam(a)).length - told.filter(y => stemFam(y) === stemFam(b)).length || mixId(a.id) - mixId(b.id))[0] : null;
    if (!c) return id; used.add(c.id); told.push(c); return c.id; });
}
/* Skills practiced on passages: a set stays with three to five texts and asks a few questions about each, one text after the other, so a child
   digs into a text and does not read ten of them for ten questions. New questions and thinking questions come first. */
function passSeq(t, want, seen, j){
  const lv = levelOf(st.kid, st.subject, st.grade, t.id), goal = lv === 1 ? 1.7 : lv === 3 ? 3 : 2.6, by = new Map(), out = [];
  for (const it of topicPool(t)) if (it.psg){ const k = String(it.psg); if (!by.has(k)) by.set(k, []); by.get(k).push(it); }
  const off = l => Math.abs(l.reduce((a, x) => a + (x.diff || 2), 0) / l.length - goal), fresh = l => l.filter(x => !seen.has(x.id));
  const gs = [...by.entries()].map(([k, l]) => { const f = fresh(l); return { l, f, s: (f.length ? 0 : 100) + (f.length < 2 ? 2 : 0) + off(f.length ? f : l) * 2 - (lv > 1 && f.some(x => x.think) ? 2 : 0) + j(k) / 7e5 }; }).sort((a, b) => a.s - b.s);
  const take = (g, l, n) => { const q = l.filter(x => !out.includes(x)).sort((a, b) => (b.think || 0) - (a.think || 0) || Math.abs((a.diff || 2) - goal) - Math.abs((b.diff || 2) - goal) || j(a.id) - j(b.id)).slice(0, n); out.push(...q); };
  for (const g of gs) if (out.length < want) take(g, g.f.length ? g.f : g.l, Math.min(4, want - out.length));
  for (const g of gs) if (out.length < want) take(g, g.l, want - out.length);
  if (out.length < want) out.push(...topicPool(t).filter(x => !out.includes(x)).sort((a, b) => seen.has(a.id) - seen.has(b.id) || j(a.id) - j(b.id)).slice(0, want - out.length));
  // easier texts first, and inside a text easier questions first
  const ks = [...new Set(out.map(x => String(x.psg || x.id)))], avg = k => { const l = out.filter(x => String(x.psg || x.id) === k); return l.reduce((a, x) => a + (x.diff || 2), 0) / l.length; };
  ks.sort((a, b) => avg(a) - avg(b));
  return ks.flatMap(k => out.filter(x => String(x.psg || x.id) === k).sort((a, b) => (a.diff || 2) - (b.diff || 2) || j(a.id) - j(b.id))).map(x => x.id);
}
const mixId = id => { let x = st.t0 | 0; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
function topicSeq(t){
  if (t.sim) return topicPool(t).map(i => i.id);
  const want = st.planDay ? PLAN_DAY_N : TOPIC_N, seen = seenGet(), h = st.t0 | 0;
  const j = id => { let x = h; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0) % 1e6; };
  if (!curPart && topicPool(t).filter(it => it.psg).length > topicPool(t).length * .8) return passSeq(t, want, seen, j);
  if (!curPart && topicPool(t).some(it => it.think)) return thinkSeq(t, want, seen, j);
  // About 6 of every 10 are story or multi-step questions when the topic has them (Nick, 2026-12-16: "too simplistic").
  // A lesson part with a pattern puts its matching questions first (when there are enough of them).
  const pr = curPart && curPart.id === t.id && curPart.re, inPart = it => pr && pr.test(it.stem || '') ? 0 : 1, base = topicPool(t), fit = pr ? base.filter(x => !inPart(x)).length : 0;
  const pool = (fit >= want ? base.filter(x => !inPart(x)) : base).sort((a, b) => (fit >= 4 ? inPart(a) - inPart(b) : 0) || seen.has(a.id) - seen.has(b.id) || belowLv(a) - belowLv(b) || j(a.id) - j(b.id)), rich = pool.filter(isRich), cnt = {}, told = [];
  const r1 = spread(rich, Math.min(rich.length, Math.ceil(want * 0.6)), seen, cnt, told, true), pick = r1.concat(spread(pool.filter(x => !r1.includes(x)), want - r1.length, seen, cnt, told));
  return chainSims(pick.sort((a, b) => (a.diff || 2) - (b.diff || 2) || j(a.id) - j(b.id)).map(i => i.id), 4, want, pool.map(i => i.id));
}
// The answers of these questions as the server wants them: [0 wrong, 1 right, 2 right on the second try, 3 not scored; level; number of the text or 0].
function lvList(ids, full){
  let g = 0, last = ''; return ids.map(id => { const it = byId[id], k = it && it.psg ? setKey(it) : ''; if (k && k !== last) g++; last = k;
    const no = !it || it.type === 'write' || (full && it.stretch), ok = !no && correct(it, st.ans[id]); return [no ? 3 : !ok ? 0 : !full && st.try1 && st.try1[id] !== undefined ? 2 : 1, it ? qLv(it) : 3, k ? g : 0]; });
}
// Earlier scores that decide where a set starts: the same skill, or the whole subject.
function lvHist(tid){
  return ((fam.hist || {})[st.kid] || []).filter(x => subjOfResult(x) === st.subject && x.grade === st.grade && x.n >= 5 && x.got >= 0 && (!tid || x.mode === 'topic:' + tid)).sort((x, y) => (x.t1 || x.t0 || 0) - (y.t1 || y.t0 || 0)).slice(-12);
}
const lvWeak = id => (st.dpart || {})[id] === 'fix';
// The request for place at of the set that is open, or null when that place needs none.
function lvBody(at){
  const b = { k: '', s: curState() || 'FL', u: st.subject, h: st.lvh || [], q: [] };
  if (st.mode === 'topic'){
    if (!st.lv0 || at >= st.seq.length || at < (st.lvEnd || 0)) return null;
    const one = st.daily ? null : topicOf(), done = st.seq.slice(0, at); if (!st.daily && (!one || one.sim)) return null;
    b.k = 'set'; const w = st.daily && lvWeak(st.seq[at]); if (w){ b.z = 1; b.h = []; } b.q = lvList(st.daily ? done.filter(id => lvWeak(id) === w) : done); return b; }
  if (at < st.seq.length) return null;
  if (st.mode === 'weekly'){ if (!st.wq || at >= st.wq.length) return null; b.k = 'week'; b.q = lvList(st.seq); return b; }
  if (st.mode !== 'sample' && st.mode !== 'full') return null;
  const n = (sets[st.mode] || sets.sample).length; if (st.seq.filter(id => !(byId[id] || {}).stretch).length >= n) return null;
  b.k = st.mode === 'full' ? 'full' : 'free'; b.q = lvList(st.seq, st.mode === 'full'); if (b.k === 'free') return b;
  b.n = n; if (bank.style === 'star') b.y = 1; if (b.s === 'NC') b.h = lvHist(null).map(x => [x.got, x.n]); return b; // NC picks a form from earlier scores
}
const lvOff = it => lvO[qLv(it) - 1 + (it.think ? 5 : 0) + (it.one ? 10 : 0) + (it.rsv ? 20 : 0)];
// Fills places a to b (b not included) of the set that is open with questions near level L. Nothing before place a is touched.
function lvFill(a, b, L, set){
  const one = st.mode === 'topic' && !st.daily ? topicOf() : null; if (one && one.sim) return;
  const seen = seenGet(), seq = st.seq, was = seq.slice(), h = (st.t0 | 0) + a, ts = one ? null : topicsFor();
  const rnd = id => { let x = h; for (const c of String(id)) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0) % 1000 / 1000; };
  const told = seq.slice(0, a).map(id => byId[id]).filter(Boolean), ok = it => it.type !== 'write';
  const like = n => .9 * n + Math.max(0, n - 1); // the same question with other numbers: a third one costs as much as a step up in level
  const cost = it => lvOff(it) + (seen.has(it.id) ? 2.5 : 0) + (told.some(x => x !== it && sameStory(x, it)) ? 5 : 0) + like(told.filter(x => x !== it && !x.psg && stemFam(x) === stemFam(it)).length) + .3 * Math.min(4, askedN(told, it)) + (belowLv(it) ? .8 : 0) + .4 * rnd(it.id);
  if (one){
    const asked = new Set(seq.slice(0, a)), base = topicPool(one, true).filter(it => ok(it) && !asked.has(it.id)), n = b - a, got = [];
    const pr = curPart && curPart.id === one.id && curPart.re, fit = pr ? base.filter(x => pr.test(x.stem || '')) : [], pool = fit.length >= seq.length - a ? fit : base;
    const l0 = Object.values(byId), texty = !curPart && topicPool(one).filter(it => it.psg).length > topicPool(one).length * .8;
    // The questions of one text (or one science investigation) stay together: the best text for this level, then the next one.
    const fromTexts = (list, least) => { const by = new Map(); for (const it of list) if (it.psg){ const k = setKey(it); (by.get(k) || by.set(k, []).get(k)).push(it); }
      const read = new Set([...asked].map(id => byId[id]).filter(x => x && x.psg).map(setKey)), lastK = a && byId[seq[a - 1]] && byId[seq[a - 1]].psg ? setKey(byId[seq[a - 1]]) : '';
      while (got.length < n){ const need = n - got.length; let best = null;
        for (const [k, l] of by){ const c = l.filter(x => !got.includes(x)).sort((x, y) => cost(x) - cost(y)).slice(0, Math.min(need, 4)); if (c.length < least) continue;
          const v = c.reduce((m, x) => m + cost(x), 0) / c.length + (need - c.length) * .45 + (read.has(k) && k !== lastK ? 2 : 0) + .4 * rnd(k); if (!best || v < best.v) best = { v, c, k }; }
        if (!best) return; got.push(...best.c.sort((x, y) => (st.subject === 'sci' ? 0 : qLv(x) - qLv(y)) || l0.indexOf(x) - l0.indexOf(y))); told.push(...best.c); by.delete(best.k); } };
    if (texty) fromTexts(pool, 1);
    else if (set){ // the middle of a science set is one investigation, as on the state tests
      const mine = {}; for (const it of pool) if (it.psg) mine[setKey(it)] = (mine[setKey(it)] || 0) + 1;
      fromTexts(l0.filter(it => it.psg && mine[setKey(it)] > 1 && !asked.has(it.id) && !seen.has(it.id) && !it.stretch && !it.reason && !it.pt && ok(it)), 3); if (!got.length) return 0;
      // Too hard right now: ask single questions and look again after the next answer, as long as this skill has enough single ones near the child's level.
      if (got.reduce((m, x) => m + qLv(x), 0) > got.length * (L + 1) && pool.filter(it => !it.psg && qLv(it) <= L + 1).length >= seq.length - a) return 0; }
    const lone = pool.filter(it => !it.psg), rest = lone.length >= n ? lone : pool.filter(it => !isSimQ(it));
    while (got.length < n){ let best = null, bv = Infinity; for (const it of rest.length > got.length ? rest : pool) if (!got.includes(it)){ const v = cost(it) + (it.psg ? .8 : 0); if (v < bv){ bv = v; best = it; } } if (!best) break; got.push(best); told.push(best); }
    if (got.length < n) return 0;
    if (!got.some(x => x.psg)) got.sort((x, y) => qLv(x) - qLv(y) || rnd(x.id) - rnd(y.id));
    const ids = got.map(x => x.id), out = seq.slice(0, a).concat(ids), spare = seq.slice(a).filter(id => !ids.includes(id)); // the places after this group are filled again when it is over
    st.seq = out.concat(spare.slice(0, seq.length - out.length));
  } else for (let i = a; i < b; i++){ // daily and weekly mixes: each place keeps its skill
    const it = byId[seq[i]]; if (!it || !ok(it) || isSimQ(it)){ if (it) told.push(it); continue; }
    const t = ts.find(x => st.daily ? x.id === (st.dtop || {})[it.id] : TOPICS.match(x, it)); if (!t){ told.push(it); continue; }
    const key = it.psg ? setKey(it) : '', others = new Set(seq.filter((id, k) => k !== i && byId[id] && byId[id].psg).map(id => setKey(byId[id]))), used = new Set(seq.filter((_, k) => k !== i));
    const th = x => THEMES.findIndex(re => re.test(`${x.stem || ''} ${x.text || ''}`)), many = k => k >= 0 && seq.filter((id, m) => m !== i && byId[id] && th(byId[id]) === k).length >= THEME_MAX;
    const no5 = x => set === 5 && qLv(x) === 5; let best = it, bv = no5(it) ? 1e9 : cost(it) - .05;
    for (const x of topicPool(t, L <= 2)){ if (used.has(x.id) || no5(x) || !ok(x) || isSimQ(x) || (key && others.has(key) ? !x.psg || setKey(x) !== key : x.psg && others.has(setKey(x))) || (st.subject === 'sci' && many(th(x)))) continue; const v = cost(x) + (x.psg && !it.psg ? .8 : 0); if (v < bv){ bv = v; best = x; } }
    told.push(best); if (best === it) continue;
    seq[i] = best.id; for (const m of [st.dpart, st.dtop]) if (m && m[it.id] !== undefined){ m[best.id] = m[it.id]; delete m[it.id]; }
  }
  items = st.seq.map(id => byId[id]).filter(Boolean); return b - a;
}
// Picks the next question, text or investigation of a topic set or a daily 10. Called when the set starts and after each checked answer.
function lvNext(at){
  const b = st.mode === 'topic' ? lvBody(at) : null; if (!b) return;
  const one = st.daily ? null : topicOf(), done = st.seq.slice(0, at), left = st.seq.length - at, L = lvAsk(b).L; let n = 1, got = 0;
  if (!st.daily){ const tp = topicPool(one); if (!curPart && tp.filter(it => it.psg).length > tp.length * .8) n = left > 4 ? 3 : left; }
  if (one && st.subject === 'sci' && at >= 3 && left > 3 && !curPart && !done.some(id => byId[id] && byId[id].psg)) got = lvFill(at, at + 3, L, 1);
  if (!got) got = lvFill(at, at + n, L);
  st.lvEnd = at + (got || n);
}
/* THE WEEKLY 20 (Nehal 2026-12-30): the same rule as the daily 10, with no hints and a limit on the hardest questions. The whole set is planned at
   the start (st.wq: which skill each place is for), and each question is chosen when the child gets to it. A changed answer counts from the next
   new question on. Reading asks 3 or 4 questions on each text (st.wt: [place, how many]); before, it had up to 14 texts with one question each. */
// Which questions (so which skills) the set is planned with: the last plan weeks, or the state's own mix of topics in a subject without a weekly plan (social studies).
function wkPlan(){ const l = weeklySeq(st.wn || WEEKLY_N); if (l.length) return l; st.wq = null; st.seq = []; while (extend()); const ids = st.seq.filter(id => !byId[id].stretch); st.seq = []; return ids; }
function wkStart(ids){
  st.wt = [];
  if (st.subject === 'read'){ const txt = ids.filter(id => byId[id].psg), lone = ids.filter(id => !byId[id].psg);
    if (txt.length > 1){ const n = Math.ceil(txt.length / 4), out = [];
      for (let b = 0; b < n; b++){ out.push(...lone.slice(Math.round(lone.length * b / (n + 1)), Math.round(lone.length * (b + 1) / (n + 1)))); const m = Math.floor(txt.length / n) + (b < txt.length % n ? 1 : 0); st.wt.push([out.length, m]); out.push(...Array(m).fill(null)); }
      out.push(...lone.slice(Math.round(lone.length * n / (n + 1)))); let k = 0; ids = out.map(id => id === null ? txt[k++] : id); } }
  st.wq = ids; st.seq = []; st.lv0 = 1; st.lvh = lvHist(null).map(x => +(x.got / x.n).toFixed(2));
}
// The best text for this level with n questions, most of them on the skills of these plan weeks.
function wkText(a, n, L, top, room){ // room: how many more extra hard questions this practice may have
  const seen = seenGet(), used = new Set(st.seq), h = (st.t0 | 0) + a, ts = weeklyTopics().map(o => ({ ...o, t: topicsFor().find(x => x.id === o.id) })).filter(o => o.t);
  const rnd = id => { let x = h; for (const c of String(id)) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0) % 1000 / 1000; };
  const read = new Set(st.seq.flatMap(id => [].concat((byId[id] || {}).psg || []))), core = topicsFor(), by = new Map();
  for (const it of Object.values(byId)) if (it.psg && it.type !== 'write' && !it.stretch && !it.reason && !it.pt && !it.tst && (L <= 2 || !it.rsv) && !used.has(it.id) && ![].concat(it.psg).some(k => read.has(k) || (psgOf(k) || {}).xl) && !(top && qLv(it) === 5)){ const k = [].concat(it.psg).join('+'); (by.get(k) || by.set(k, []).get(k)).push(it); }
  const old = new Set([...seen].map(id => byId[id]).filter(x => x && x.psg).flatMap(x => [].concat(x.psg))), have = {}; for (const id of st.seq){ const t = byId[id] && ts.find(o => TOPICS.match(o.t, byId[id])); if (t) have[t.id] = (have[t.id] || 0) + 1; }
  let best = null, bv = Infinity;
  for (const [k, l] of by){ const cost = it => { const o = ts.find(x => TOPICS.match(x.t, it)); return lvOff(it) + (seen.has(it.id) ? 2.5 : 0) + (o ? .15 * (have[o.id] || 0) - (o.cur ? .5 : 0) : core.some(x => TOPICS.match(x, it)) ? 1.2 : 2.5) + (belowLv(it) ? .8 : 0); };
    const c = []; for (const it of l.map(it => [cost(it), it]).sort((x, y) => x[0] - y[0]).map(x => x[1])) if (c.length < n && !c.some(x => stemFam(x) === stemFam(it)) && (qLv(it) < 5 || c.filter(x => qLv(x) === 5).length < room)) c.push(it); if (c.length < Math.min(n, 2)) continue;
    const v = c.reduce((m, x) => m + cost(x), 0) / c.length + (n - c.length) * .8 + (k.split('+').some(x => old.has(x)) ? 1.5 : 0) + (k.includes('+') && L <= 2 ? .6 : 0) + .5 * rnd(k); if (v < bv){ bv = v; best = c; } }
  const l0 = Object.values(byId); return best ? best.sort((x, y) => l0.indexOf(x) - l0.indexOf(y)).map(x => x.id) : [];
}
function wkNext(){
  const a = st.seq.length; if (!st.wq || a >= st.wq.length) return false;
  const r = lvAsk(lvBody(a)), L = r.L, top = !!r.top, blk = (st.wt || []).find(b => b[0] === a);
  const ids = blk ? wkText(a, blk[1], L, top, r.room) : [], n = blk ? Math.max(1, ids.length) : 1;
  st.seq = st.seq.concat(ids, st.wq.slice(a + ids.length));
  if (!ids.length) lvFill(a, a + 1, L, top ? 5 : 0);
  else if (n < blk[1]) st.wt.push([a + n, blk[1] - n]); // a short text: the rest of its places go to another one
  st.wq = st.seq; st.seq = st.wq.slice(0, a + n); items = st.seq.map(id => byId[id]).filter(Boolean); return true;
}
// Share out the 20: the current week's topics count double.
function weeklyShare(ts, N){
  const wt = ts.map(o => o.cur ? 2 : 1), tot = wt.reduce((a, b) => a + b, 0), want = ts.map((_, i) => Math.floor(N * wt[i] / tot));
  for (let i = 0; want.reduce((a, b) => a + b, 0) < N; i = (i + 1) % ts.length) want[i]++;
  return want;
}
const THEME_MAX = 3, THEMES = [/fossil|trilobite|dinosaur/i, /volcan|\blava\b|magma/i, /earthquake/i, /\bmoons?\b|eclipse/i, /magnet/i, /\bramps?\b|roller coaster/i, /\bpeas?\b/i];
function weeklySeq(N = WEEKLY_N){
  // Science: no topic gets more than 3 of the 20 (Beta8 tester, 2026-12-27), which takes at least 7 topics, so older plan weeks add some,
  // then grade 8's review topics from grades 6 and 7. Never a topic the plan has not reached: with fewer than 7 topics the limit is the smallest that fills the set.
  const sci = st.subject === 'sci', pl0 = planOf(), least = Math.ceil(N / 3), ts0 = weeklyTopics(pl0, pl0 && plGet(), sci ? least : 5);
  if (sci && ts0.length && ts0.length < least){ const mix = id => [...id + (st.t0 | 0)].reduce((x, c) => Math.imul(x ^ c.charCodeAt(0), 16777619), 7) >>> 0;
    for (const t of topicsFor().filter(t => /^Grade \d review/.test(t.name) && !ts0.some(o => o.id === t.id) && topicPool(t).length >= 10).sort((a, b) => mix(a.id) - mix(b.id)).slice(0, least - ts0.length)) ts0.push({ id: t.id, cur: false }); }
  const ts = ts0.map(o => ({ ...o, t: topicsFor().find(t => t.id === o.id) })).filter(o => o.t), top = Math.max(1, Math.ceil(N / Math.max(1, ts.length)), Math.min(3, N));
  if (!ts.length) return [];
  const seen = seenGet(), h = st.t0 | 0, j = id => { let x = h; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0) % 1e6; };
  const pools = ts.map(o => topicPool(o.t).sort((a, b) => seen.has(a.id) - seen.has(b.id) || j(a.id) - j(b.id)));
  const want = weeklyShare(ts, N);
  if (sci) for (let i = 0; i < want.length; i++) while (want[i] > top){ const k = want.indexOf(Math.min(...want)); if (want[k] >= top) break; want[i]--; want[k]++; }
  const used = new Set(), told = [], lists = pools.map((p, i) => pickFresh(p, want[i], seen, told, used, 3));
  // Top up from any topic with questions left, then interleave so topics are mixed.
  for (const cap of [3, 99]) for (let i = 0, k = 0; lists.reduce((a, l) => a + l.length, 0) < N && k < ts.length * N; k++, i = (i + 1) % ts.length){ const [it] = pickFresh(pools[i], 1, seen, told, used, cap); if (it) lists[i].push(it); }
  const seq = []; for (let r = 0; seq.length < N && lists.some(l => l[r]); r++) lists.forEach(l => { if (l[r] && seq.length < N) seq.push(l[r].id); });
  if (st.subject !== 'sci') return seq;
  // Science: at most 3 questions about one scene (fossils, volcanoes...) while other questions are left (Beta8 tester, 2026-12-27: 7 of 20 on fossils).
  const themeOf = it => { const x = `${it.stem || ''} ${it.text || ''} ${it.psg ? (psgOf(setKey(it)) || {}).title || '' : ''}`, i = THEMES.findIndex(re => re.test(x)); return i; }, count = {};
  const rest = []; for (let r = 0; pools.some(p => p[r]); r++) pools.forEach(p => { if (p[r] && !used.has(p[r].id)) rest.push(p[r]); });
  const poolOf = it => pools.findIndex(p => p.includes(it)), per = {}; for (const id of seq){ const p = poolOf(byId[id]); per[p] = (per[p] || 0) + 1; }
  const room = x => (per[poolOf(x)] || 0) < top;
  for (let i = 0; i < seq.length; i++){ const th = themeOf(byId[seq[i]]); if (th < 0) continue; if ((count[th] || 0) < THEME_MAX){ count[th] = (count[th] || 0) + 1; continue; }
    const k = rest.findIndex(x => { const y = themeOf(x); return !seen.has(x.id) && room(x) && (y < 0 || (count[y] || 0) < THEME_MAX) && askedN(told, x) < 3 && !told.some(z => sameStory(z, x)); });
    if (k >= 0){ const [x] = rest.splice(k, 1), y = themeOf(x); if (y >= 0) count[y] = (count[y] || 0) + 1; told.push(x); per[poolOf(byId[seq[i]])]--; per[poolOf(x)] = (per[poolOf(x)] || 0) + 1; seq[i] = x.id; } }
  // One simulation with 3 or 4 of its questions, in the middle of the set, when this week's topics have one.
  if (!seq.some(id => isSimQ(byId[id]) && byId[id].psg) && !(prof && prof.simFixed)){ const x = pools.flat().filter(it => isSimQ(it) && it.psg && it.type !== 'write').sort((a, b) => seen.has(a.id) - seen.has(b.id) || j(a.id) - j(b.id))[0]; if (x && seq.length >= 8) seq.splice(seq.length >> 1, 1, x.id); }
  const out = chainSims(seq, 3, N, rest.sort((a, b) => room(b) - room(a)).map(i => i.id));
  // The simulation's questions can push their topic over the limit again: trade the skill's other questions for ones on skills with room.
  { const by = {}; for (const id of out){ const p = poolOf(byId[id]); by[p] = (by[p] || 0) + 1; }
    const themes = {}; for (const id of out){ const y = themeOf(byId[id]); if (y >= 0) themes[y] = (themes[y] || 0) + 1; }
    for (let i = out.length - 1; i >= 0; i--){ const o = byId[out[i]], p = poolOf(o); if (by[p] <= top || (o.psg && out.some(id => isSimQ(byId[id]) && setKey(byId[id]) === setKey(o)) && (isSimQ(o) || out.filter(id => setKey(byId[id]) === setKey(o)).length <= 3))) continue;
      const ok = c => !out.includes(c.id) && !isSimQ(c) && !((themes[themeOf(c)] || 0) >= THEME_MAX) && !out.some(id => sameStory(byId[id], c));
      const x = pools.map((l, k) => [l, k]).sort((a, b) => (by[a[1]] || 0) - (by[b[1]] || 0)).filter(([, k]) => (by[k] || 0) < top).map(([l]) => l.find(ok) || l.find(c => !out.includes(c.id) && !isSimQ(c))).filter(Boolean).sort((a, b) => seen.has(a.id) - seen.has(b.id))[0]; if (!x) continue;
      const y0 = themeOf(o), y1 = themeOf(x); if (y0 >= 0) themes[y0]--; if (y1 >= 0) themes[y1] = (themes[y1] || 0) + 1; by[p]--; const q = poolOf(x); by[q] = (by[q] || 0) + 1; out[i] = x.id; } }
  return out;
}
const writeN = () => { if (!prof) return 0; if (prof.writeN) return prof.writeN; // a profile whose written answers sit inside its sets states the count (Colorado science)
  if (st.subject === 'math') return prof.explain || (fullTasks.length ? Math.max(...fullTasks.map(taskW)) : 0);
  const W = fullLead.filter(i => i.type === 'write'); if (!W.length) return 0;
  // Quotas about the same questions (1 by question 12, 2 by question 26) count once; quotas about different ones add up.
  const by = {}; (prof.quota || []).forEach(x => { const m = fullLead.filter(x.test); if (m.length && m.every(i => i.type === 'write')){ const k = m.map(i => i.id).join(); by[k] = Math.max(by[k] || 0, x.n); } });
  const n = Math.max((prof.mix && prof.mix.resp) || 0, Object.values(by).reduce((a, v) => a + v, 0));
  return Math.min(n, ...(prof.cap || []).filter(x => W.every(x.test)).map(x => x.n)); };
const taskW = t => t.ids.filter(id => byId[id].type === 'write').length;
const writeTxt = () => { const n = writeN(), lo = st.subject === 'math' && !(prof && prof.explain) && fullTasks.length ? Math.min(...fullTasks.map(taskW)) : n; return lo < n ? `${lo} or ${n}` : String(n); };
// How hard the questions of a weekly practice were, in words for the parent (Nehal 2026-12-30): the level most questions came from when it holds
// at least 8 of 20, else the two biggest ones. It is worked out from the questions asked and is not saved with the score.
const LV_NAME = ['', 'very easy', 'easy', 'medium', 'hard', 'very hard'];
function lvSay(ids){
  const n = [0, 0, 0, 0, 0, 0]; let all = 0; for (const id of ids) if (byId[id] && byId[id].type !== 'write' && !byId[id].stretch){ n[qLv(byId[id])]++; all++; }
  const o = [1, 2, 3, 4, 5].filter(v => n[v]).sort((a, b) => n[b] - n[a] || b - a); if (!o.length) return '';
  return o.length === 1 || (n[o[0]] >= all * .4 && n[o[0]] > n[o[1]]) ? `mostly ${LV_NAME[o[0]]} questions` : `a mix of ${LV_NAME[Math.min(o[0], o[1])]} and ${LV_NAME[Math.max(o[0], o[1])]} questions`;
}
/* The daily 10. p: the topics for a warm-up review (fresh), to fix (fix) and new this week (now), worked out on the child's page from the scores.
   10 questions: 3 review, 4 fix, 3 new when all three are there. */
const DAILY_N = 10;
function dailySeq(p){
  Object.assign(st, { dpart: {}, dtop: {} });
  const seen = seenGet(), used = new Set(), fams = {}, h = st.t0 | 0;
  const j = id => { let x = h; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0) % 1e6; };
  // Share the 10 out over the parts this child has.
  const W = { fresh: 3, fix: 4, now: 3 }, have = Object.keys(W).filter(x => p[x].length), tot = have.reduce((a, x) => a + W[x], 0), want = {};
  let rest = DAILY_N; have.forEach((x, i) => { want[x] = i === have.length - 1 ? rest : Math.round(DAILY_N * W[x] / tot); rest -= want[x]; });
  const seq = [], told = [];
  // Start level from the child's last results in this subject and grade (at least 20 answers): a child who gets most
  // right starts on hard questions, a child who misses most starts on easy ones. No results yet: medium, and
  // lvNext() then changes the level after each answer. A question family (same question, other numbers) is used at most
  // twice before the level is looked at, so a set never becomes five look-alike questions.
  const rec = (fam.hist[st.kid] || []).filter(x => x.n > 0 && x.got >= 0).slice(-6);
  const recN = rec.reduce((n, x) => n + x.n, 0), acc = recN >= 20 ? rec.reduce((n, x) => n + x.got, 0) / recN : null;
  const lvOf = part => acc === null ? 2 : acc >= .85 ? 3 : acc >= .7 ? (part === 'now' ? 2 : 3) : acc < .5 ? 1 : 2;
  const take = (part, ts, n) => {
    const out = [];
    for (let i = 0; out.length < n && ts.length && i < n * 3; i++){
      const t = ts[i % ts.length], lv = lvOf(part), nT = told.filter(x => x.think).length, nO = told.filter(x => x.one).length;
      const extra1 = x => x.one && nO >= (lv === 1 ? 5 : lv === 2 ? 2 : 0) ? 1 : 0, rk = x => x.think ? (nT < (lv === 1 ? 2 : lv === 2 ? 5 : 8) ? 2 : 0) : isRich(x) ? 1 : 0; // warm-ups past the limit go last; thinking questions lead
      const fc = x => fams[stemFam(x)] || 0;
      const far2 = x => Math.abs((x.diff || 2) - lv) >= 2 ? 1 : 0; // no easy questions for a child on hard, no hard ones for a child on easy
      const it = topicPool(t).filter(x => !used.has(x.id)).map(x => [x, told.some(y => sameStory(y, x)) ? 1 : 0]).sort(([a, ra], [b, rb]) => ra - rb || extra1(a) - extra1(b) || seen.has(a.id) - seen.has(b.id) || far2(a) - far2(b) || askedN(told, a) - askedN(told, b) || rk(b) - rk(a) || (fc(a) >= 2) - (fc(b) >= 2) || Math.abs((a.diff || 2) - lv) - Math.abs((b.diff || 2) - lv) || fc(a) - fc(b) || j(a.id) - j(b.id)).map(x => x[0])[0];
      if (it){ used.add(it.id); told.push(it); fams[stemFam(it)] = fc(it) + 1; out.push(it); st.dpart[it.id] = part; st.dtop[it.id] = t.id; }
    }
    return out.sort((a, b) => (a.diff || 2) - (b.diff || 2)).map(x => x.id);
  };
  for (const part of have) seq.push(...take(part, p[part], want[part]));
  if (seq.length < DAILY_N) seq.push(...take('now', topicsCore(), DAILY_N - seq.length));
  st.seq = chainSims(seq.slice(0, DAILY_N), 3, DAILY_N);
  { const s0 = seq.find(id => isSimQ(byId[id]) && byId[id].psg && st.dpart[id]); st.seq.forEach(id => { if (!st.dpart[id] && s0){ st.dpart[id] = st.dpart[s0]; st.dtop[id] = st.dtop[s0]; } }); }
}
// The re-check after a full test: two new plain questions on a skill, same standard and close in difficulty to the missed ones, one typed and one multiple choice when possible.
const lpPlain = it => it.type === 'mc' || (it.type === 'entry' && !it.eqn && !it.rule && !it.expr);
function lpPick(x, used){
  const code = it => (it.align || {})['FL-BEST'] || Object.values(it.align || {})[0], codes = new Set(x.m.map(code)), d = x.m.reduce((s, i) => s + (i.diff || 2), 0) / x.m.length, seen = seenGet();
  const pool = topicPool(x.t).filter(it => lpPlain(it) && !used.has(it.id) && !x.m.some(m => sameStory(m, it))), out = [];
  const cost = it => (seen.has(it.id) ? 40 : 0) + (codes.has(code(it)) ? 0 : 10) + Math.abs((it.diff || 2) - d) * 3 + (out[0] ? (out[0].type === it.type ? 2 : 0) + (stemFam(out[0]) === stemFam(it) || sameStory(out[0], it) ? 5 : 0) : 0);
  while (out.length < 2){ const c = pool.filter(it => !out.includes(it)).map(it => [cost(it), Math.random(), it]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0]; if (!c) break; out.push(c[2]); }
  return out.map(it => it.id);
}
// Questions that work on paper: no passage, no "click" or "drag", and an answer you can write, circle or check.
const WS_T = new Set(['mc', 'multi', 'entry', 'ebsr', 'match']);
// Kindergarten to grade 2: "say" only tells the voice how to read "5 + 7 = ?", so those print. A picture question about colors does not: printers may use gray.
const wsOk = (it, k2) => WS_T.has(it.type || 'mc') && !it.psg && !it.reason && !it.pt && !it.stretch && (k2 ? !(it.fig && /\b(colou?rs?|red|blue|green|yellow|orange|purple|pink|brown)\b/i.test([it.stem, ...(it.choices || [])].join(' '))) : !it.say) && !/\b(click|drag|tap|type|drop-?down|menu|on-?screen|keyboard|listen)\b/i.test([it.stem, ...(it.parts || []).map(x => x.stem)].join(' '));
// A worksheet. q.l: topics in the order they matter (missed today, to fix, new, review); q.w: the topics of the last plan weeks for the weekly sheet; q.used: questions printed before.
function sheetPick(q){
  const k2 = /^[K12]$/.test(st.grade), ts = topicsFor(), all = Object.values(byId).filter(it => ownIds.has(it.id) && !it.rsv && wsOk(it, k2)), pool = t => all.filter(it => TOPICS.match(t, it)), N = q.kind === 'any' ? st.grade === 'K' ? 12 : WEEKLY_N : k2 ? 8 : DAILY_N;
  const list = [...new Set(q.l)].map(id => ts.find(t => t.id === id)).filter(t => t && pool(t).length >= 4).slice(0, 4);
  if (!list.length) list.push(...ts.filter(t => pool(t).length >= 4).slice(0, 3));
  // The weekly sheet is the weekly practice test on paper: as many questions, from the same topics in the same shares (Nehal 2026-12-24).
  let turns = list;
  if (q.kind === 'any'){ const wt = q.w.map(([id, cur]) => ({ id, cur: !!cur, t: ts.find(t => t.id === id) })).filter(o => o.t && pool(o.t).length >= 4);
    if (wt.length){ const want = weeklyShare(wt, N); turns = []; for (let r = 0; turns.length < N; r++) wt.forEach((o, i) => { if (r < want[i]) turns.push(o.t); }); } }
  if (!turns.length) return [];
  const seen = seenGet(), old = new Set(q.used), h = st.t0 | 0, j = id => { let x = h; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0) % 1e6; };
  const told = [], fams = {}, types = {};
  for (let i = 0; told.length < N && i < N * 4; i++){
    const fc = x => fams[stemFam(x)] || 0, tc = x => types[x.type || 'mc'] || 0, warm = x => x.one && told.filter(y => y.one).length >= N / 5 ? 1 : 0, th = x => x.think && told.filter(y => y.think).length < N * .4 ? 1 : 0;
    const it = pool(turns[i % turns.length]).filter(x => !told.includes(x)).map(x => [x, told.some(y => sameStory(y, x)) ? 1 : 0]).sort(([a, ra], [b, rb]) => old.has(a.id) - old.has(b.id) || seen.has(a.id) - seen.has(b.id) || ra - rb || warm(a) - warm(b) || fc(a) - fc(b) || th(b) - th(a) || isRich(b) - isRich(a) || Math.abs((a.diff || 2) - 2) - Math.abs((b.diff || 2) - 2) || tc(a) - tc(b) || j(a.id) - j(b.id)).map(x => x[0])[0];
    if (it){ told.push(it); fams[stemFam(it)] = fc(it) + 1; types[it.type || 'mc'] = tc(it) + 1; }
  }
  if (k2) told.sort((a, b) => (a.diff || 2) - (b.diff || 2) || !!a.think - !!b.think); // little ones start with the easy questions
  return told.map(x => x.id);
}
/* ---------- What src/pick.js calls ---------- */
// One bank with one state's own questions, for one kind of account, is made ready once and kept (a few of them) while this copy of the server lives.
const READY = new Map(), putBy = [], READY_MAX = 4; let ownIds = new Set(); // ownIds: the bank's own questions, without a state's extra ones
const KEEP = () => ({ k: bankKey(), bank, prof, cats, sets, byId, units, share, tasks, fullLead, fullTasks, sunits, stretchGrade, flRead, items: bank.items, nx: bank.nx, passages: bank.passages, shared: STATE.passages, pools: STATE.items, win: putBy.map(p => { const [n, x] = p.split('~'); return [n, x, window[n][x]]; }), lessons: LESSONS[bankKey()] });
// The test rules look some things up once and keep them (window.OWL_MEMO in items/state-core.js), and they look in the bank that is loaded. One copy of
// the server serves many families, so every bank here has its own notes, and only its own questions are loaded while it is used.
let inUse = null; const memos = () => window.OWL_MEMOS || [];
function away(){ if (!PACKS) return; if (inUse){ inUse.memo = memos().map(o => ({ ...o })); BANK[inUse.k].items = []; BANK[inUse.k].nx = []; } memos().forEach(o => { for (const x in o) delete o[x]; });
  for (const p of putBy.splice(0)){ const [n, x] = p.split('~'); if (window[n]) delete window[n][x]; } STATE.items = {}; inUse = null; }
function take1(c){ if (c !== inUse){ away(); if (PACKS){ BANK[c.k].items = c.items; BANK[c.k].nx = c.nx; STATE.items = c.pools; for (const [n, x, l] of c.win){ (window[n] = window[n] || {})[x] = l; putBy.push(n + '~' + x); } memos().forEach((o, i) => Object.assign(o, (c.memo || [])[i])); } inUse = c; }
  ({ bank, prof, cats, sets, byId, units, share, tasks, fullLead, fullTasks, sunits, stretchGrade, flRead } = c); if (PACKS){ bank.passages = c.passages; STATE.passages = c.shared; LESSONS[bankKey()] = c.lessons; } }
const readyKey = (T, m) => [T.t, T.p, T.k, T.s, m === 'full' ? 1 : 0].join('|');
// d: the files of this bank as src/pick.js read them, { bank, pools } (nothing on a test page that has all questions).
function load(k, d){
  away(); if (!PACKS) return;
  STATE.passages = Object.assign({}, d.bank.shared); const B = BANK[k]; B.items = d.bank.items; B.passages = d.bank.passages || {}; B.nx = d.bank.nx || []; LESSONS[k] = d.bank.lessons || {};
  for (const [p, x] of Object.entries(d.pools || {})){
    // "TOP.NE-S8": more questions of this bank for one state's quick sample (tools/build-site.cjs says why).
    if (p.startsWith('TOP.')){ const has = new Set(B.items.map(i => i.id)); B.items = B.items.concat(x.items.filter(i => !has.has(i.id))); }
    else { const [n, y] = p.split('~'); if (y){ (window[n] = window[n] || {})[y] = x.items; putBy.push(p); } else STATE.items[p] = x.items; }
    Object.assign(STATE.passages, x.passages); }
}
// Makes the bank of T ready for a practice of kind m. Returns false when its files are needed first (d missing).
function ready(T, m, d){
  const key = readyKey(T, m); let c = READY.get(key);
  if (!c){ if (PACKS && !d) return false; load(T.k, d); setup(T.g); c = KEEP(); c.h = null; c.own = new Set(bank.items.map(i => i.id)); inUse = c; READY.set(key, c); while (READY.size > READY_MAX) READY.delete(READY.keys().next().value); }
  else { READY.delete(key); READY.set(key, c); take1(c); }
  ownIds = c.own; return c;
}
// The list of questions a child has had comes as four letters for each (the page sends no ids): h4 is the same sum as in app.js.
const A64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', h4 = id => { let x = 2166136261; for (let i = 0; i < id.length; i++) x = Math.imul(x ^ id.charCodeAt(i), 16777619); x = (x ^ (x >>> 13)) >>> 0; return A64[x & 63] + A64[x >>> 6 & 63] + A64[x >>> 12 & 63] + A64[x >>> 18 & 63]; };
function seenSet(c, s){ if (!s){ seenNow = new Set(); return; } if (!c.h){ c.h = new Map(); for (const id in c.byId) c.h.set(h4(id), id); } const l = []; for (let i = 0; i + 4 <= s.length; i += 4){ const id = c.h.get(s.substr(i, 4)); if (id) l.push(id); } seenNow = new Set(l); }
const histSet = l => { fam = { hist: { k: (l || []).map(([mode, got, n, t]) => ({ mode, got, n, t1: t, t0: t, grade: st.grade })) } }; };
// What the page needs to know about a practice before any question is asked.
function meta(T){
  const cc = {}; for (const t of topicsFor()) if (!ccEntry(t)){ const l = [...new Set(topicPool(t).flatMap(it => String((it.align && it.align.CCSS) || '').split(', ')).filter(Boolean))].sort().slice(0, 4).join(', '); if (l) cc[t.id] = l; }
  const nameOf = it => (topicsFor().find(x => TOPICS.match(x, it)) || {}).name;
  return { len: [sets.sample.length, sets.weekly.length, sets.full.length], fn: T.t !== 'full' ? (prof && prof.len) || (bank.len && bank.len.full) || sets.full.length : sets.full.length, wn: writeN(), wt: writeTxt(), pt: fullTasks.length ? fullTasks[0].ids.length : 0, cc,
    sims: simSets().map(t => ({ id: t.id, name: t.name, sim: t.sim, codes: [], onT: !!t.onT, q: [...new Set(topicPool(t).map(nameOf).filter(Boolean))].join(' ') })) };
}
// A question as the page gets it: without the marks that say how hard it is or how it was chosen.
const HIDE = new Set('lv diff think rsv ez more tst wk pool own alt twin gap topicOnly sample onT tk lvl solo reason stem0 src'.split(' '));
const cook = it => { const o = {}; for (const f in it) if (!HIDE.has(f) && it[f] !== undefined && !(f === 'one' && it.type !== 'drag')) o[f] = it[f]; const cc = ccOfIt(it); if (cc) o.cc = cc; return o; };
const cookP = p => { const { diff, xl, lvl, ...o } = p; return o; };
const ccOfIt = it => { if (it.align && it.align.CCSS) return it.align.CCSS; const k = bankKey(), t = CCSS[k] && (TOPICS[k] || []).find(t => TOPICS.match(t, it)); return t && CCSS[k][t.id] ? CCSS[k][t.id].cc.join(', ') || 'Extra practice' : ''; };
function pack(ids, had = []){
  const got = new Set(had.flatMap(id => [].concat((byId[id] || {}).psg || []))), o = { items: [], psg: {}, cats };
  for (const id of ids){ const it = byId[id]; if (!it) continue; o.items.push(cook(it)); for (const p of [].concat(it.psg || [])) if (!got.has(p) && psgOf(p)){ got.add(p); o.psg[p] = cookP(psgOf(p)); } }
  return o;
}
// T: what src/pick.js seals into the ticket the page keeps. k bank, s state, t and p kind of account, u subject, g grade, m kind of practice.
const stOf = T => { st = { kid: 'k', home: T.s, subject: T.u, grade: T.g, mode: T.m, topic: T.tp || null, daily: T.d || 0, planDay: T.pd || null, wn: T.wn || null, t0: T.t0, seq: [], ans: {}, try1: {}, pw: T.pw || 1, lvN: T.lN || 0, lv0: T.l0 || 0, lvEnd: T.le || 0, lvh: T.lh || [], dpart: T.dp || {}, dtop: T.dt || {}, wq: null, wt: T.wt || null }; histSet(T.hr); curPart = null; return st; };
function keep(T, r){
  const wk = T.m === 'weekly' && st.wq; Object.assign(T, { q: wk ? st.wq : st.seq, r, lN: st.lvN, l0: st.lv0, le: st.lvEnd, lh: st.lvh });
  if (st.daily){ T.dp = st.dpart; T.dt = st.dtop; } if (wk) T.wt = st.wt; return T;
}
const target = () => st.mode === 'weekly' && st.wq ? st.wq.length : (sets[st.mode] || sets.sample).length;
// Where the practice stands: n = how many questions it will have, end = all of them are out.
function where(T){
  if (st.mode === 'topic' || st.mode === 'recheck') return { n: st.seq.length, end: T.r >= st.seq.length ? 1 : 0 };
  const ex = st.seq.filter(id => byId[id] && byId[id].stretch).length, n = target(), inn = new Set(st.seq);
  return { n, end: st.seq.length - ex >= n || !(st.mode === 'weekly' && st.wq) && !units.some(u => !u.ids.some(id => inn.has(id))) ? 1 : 0 };
}
const daily2 = ids => st.daily ? { dp: Object.fromEntries(ids.map(id => [id, st.dpart[id]])), dt: Object.fromEntries(ids.map(id => [id, st.dtop[id]])) } : {};
function part(T){ if (!T.cp || !T.tp) return; const [i, tid] = [T.cp - 1, T.tp], L = lessonParts((LESSONS[T.k] || {})[tid])[i]; if (L) curPart = { id: tid, i, re: L.re ? new RegExp(L.re, 'i') : null }; }
// The first question (or the first text with its questions).
function start(T, c, q){
  stOf(T); histSet(q.hist); seenSet(c, q.seen); part(T); if (T.s === 'NC' && T.m === 'full') T.hr = q.hist;
  if (T.m === 'topic'){
    if (T.d){ const f = l => (l || []).map(id => topicsFor().find(t => t.id === id)).filter(Boolean), p = { fresh: f(q.p.fresh), fix: f(q.p.fix), now: f(q.p.now) }; dailySeq(p); }
    else { const t = topicOf(); st.seq = t ? topicSeq(t) : []; }
    if (!st.seq.length) return null;
    st.lv0 = 1; st.lvh = lvHist(st.daily ? null : st.topic).map(x => +(x.got / x.n).toFixed(2)); st.lvEnd = 0; st.lvN = 0; lvNext(0);
    const one = !st.daily && topicOf(), r = one && one.sim ? st.seq.length : Math.min(st.seq.length, Math.max(1, st.lvEnd || 0));
    keep(T, r); return reply(T, 0, r);
  }
  st.lvN = 0; if (T.m === 'weekly') wkStart(thinWarm(wkPlan())); extend(); if (!st.seq.length) return null;
  keep(T, st.seq.length); return reply(T, 0, st.seq.length);
}
const reply = (T, a, b) => { const ids = st.seq.slice(a, b); return { add: ids, ...pack(ids, st.seq.slice(0, a)), ...daily2(ids), ...where(T) }; };
function back(T, q){ stOf(T); part(T); const wk = T.m === 'weekly' && T.l0; st.seq = wk ? T.q.slice(0, T.r) : T.q.slice(); if (wk) st.wq = T.q.slice();
  const l = (q && q.ans) || []; T.q.slice(0, T.r).forEach((id, i) => { if (l[i]) st.ans[id] = 1; if (l[i] === 2) st.try1[id] = 1; }); }
// The next question, from the answers so far. all: the time is up, so the rest of the test is laid out for the report.
function next(T, c, q, all){
  back(T, q); seenSet(c, q.seen); const a = T.r; let b = a;
  if (T.m === 'recheck') b = st.seq.length;
  else if (T.m === 'topic'){ if (a < st.seq.length){ const one = !st.daily && topicOf(); lvNext(a); b = Math.min(st.seq.length, Math.max(a + 1, one && one.sim ? st.seq.length : st.lvEnd || 0)); } }
  else { if (all) while (extend()); else extend(); b = st.seq.length; }
  keep(T, b); return reply(T, a, b);
}
const open = T => { back(T); return { add: T.q.slice(0, T.r), ...reply(T, 0, T.r) }; };
const done = (T, q) => { back(T, q); const ids = T.q.slice(0, T.r); return { lv: levels(ids, st.ans), hard: lvSay(ids), same: T.m === 'full' && nextLevel({ k: 'full', s: T.s || 'FL', u: T.u, y: bank.style === 'star' ? 1 : 0, n: 1, h: [], q: [] }).m ? 1 : 0 }; };
// The re-check: m = [[topic, [missed questions]], ...], the most points lost first.
function recheck(T, c, q, max){
  back(T); seenSet(c, q.seen); const had = T.q.slice(0, T.r), used = new Set(had), o = {};
  for (const [tid, ids] of q.m){ const t = topicsFor().find(x => x.id === tid), m = ids.filter(id => used.has(id) && byId[id]).map(id => byId[id]); if (!t || !m.length || Object.keys(o).length >= max) continue;
    const l = lpPick({ t, m }, used); if (l.length === 2){ l.forEach(id => used.add(id)); o[tid] = l; } }
  const q2 = Object.values(o).flat(); return { q: o, T: { ...T, m: 'recheck', q: q2, r: q2.length, l0: 0, wt: null } };
}
// A practice that was started before the picking moved here (the page kept its list of questions): a ticket for the rest of it.
function adopt(T, x){
  stOf(T); const ids = x.ids.filter(id => byId[id]); if (!ids.length) return null;
  Object.assign(T, { q: ids, r: Math.min(ids.length, x.r || ids.length), le: x.le || 0, lh: x.lh || [], l0: x.l0 || 0, lN: x.lN || 0 }); if (T.d){ T.dp = x.dp || {}; T.dt = x.dt || {}; }
  if (T.m === 'weekly' && x.wq){ T.q = ids.concat(x.wq.slice(ids.length).filter(id => byId[id])); T.wt = x.wt || []; T.r = ids.length; T.l0 = 1; } return T;
}
// Questions for paper, by their numbers: no formula line on top, as before.
const paper = ids => ids.map(id => byId[id]).filter(Boolean).map(it => { const o = cook(it), a = `Start with the formula: ${it.formula}.\n`; if (it.formula && String(o.why).startsWith(a)) o.why = o.why.slice(a.length); delete o.formula; return o; });
const sheet = (T, c, q) => { stOf(T); seenSet(c, q.seen); return sheetPick(q); };
/* ---------- The page's requests ---------- */
// A new practice as the page asks for it. Anything that does not look like our own page gives null.
const okId = (x, n = 60) => typeof x === 'string' && x.length <= n && /^[\w.~:+ -]+$/.test(x), num = (x, a, z) => typeof x === 'number' && x >= a && x <= z;
function begin(q, tier, ptier, now){
  const u = q.u, g = String(q.g), s = /^[A-Z]{2}$/.test(q.s || '') ? q.s : '', k = SUBJ[u] && SUBJ[u].pre + g; if (!k || !BANK[k] || !hasSubj(u, s, g)) return null;
  const T = { v: 1, k, s, t: tier, p: ptier, u, g, m: q.m, t0: num(q.t0, 0, 9e15) ? q.t0 : now, at: now };
  if (q.a === 'meta' || q.a === 'sheet') return { ...T, m: 'sample' };
  if (!['sample', 'weekly', 'full', 'topic', 'recheck'].includes(q.m)) return null;
  if (q.m === 'topic'){ if (q.d) T.d = 1; else if (okId(q.tp)) T.tp = q.tp; else return null; }
  if (num(q.cp, 1, 20)) T.cp = q.cp; if (okId(q.pd, 12)) T.pd = q.pd; if (num(q.wn, 1, 20)) T.wn = q.wn; if (num(q.pw, 1, 60)) T.pw = q.pw; return T;
}
const ids = (l, n) => (Array.isArray(l) ? l : []).filter(x => okId(x)).slice(0, n);
const clean = q => ({ ans: (Array.isArray(q.ans) ? q.ans : []).slice(0, 200).map(x => x === 1 || x === 2 ? x : 0), seen: typeof q.seen === 'string' ? q.seen.slice(-12000) : '',
  hist: (Array.isArray(q.hist) ? q.hist : []).filter(x => Array.isArray(x) && typeof x[0] === 'string' && num(x[1], 0, 500) && num(x[2], 1, 500) && num(x[3], 0, 9e15)).slice(-40),
  p: { fresh: ids((q.p || {}).fresh, 4), fix: ids((q.p || {}).fix, 4), now: ids((q.p || {}).now, 4) }, m: (Array.isArray(q.m) ? q.m : []).slice(0, 40).filter(x => Array.isArray(x) && okId(x[0])).map(x => [x[0], ids(x[1], 60)]),
  kind: q.kind === 'any' ? 'any' : 'day', l: ids(q.l, 60), w: (Array.isArray(q.w) ? q.w : []).filter(x => Array.isArray(x) && okId(x[0])).slice(0, 30), used: ids(q.used, 1500), all: !!q.all });
// One request. T: the ticket, opened, or a new one from begin(). d: the bank's files when ready() asked for them. Gives { wait: true } while the files
// are missing, else { o: the reply, T: the new ticket or nothing }.
const LP_MAX = 5;
function handle(q0, T, d){
  const q = clean(q0), a = q0.a; stOf(T); const c = ready(T, T.m, d); if (!c) return { wait: true }; stOf(T);
  if (a === 'meta') return { o: { meta: meta(T) } };
  if (a === 'start'){ const o = start(T, c, q); return o ? { o, T } : { o: { none: 1 } }; }
  if (a === 'next'){ const o = next(T, c, q, q.all); return { o, T }; }
  if (a === 'open') return { o: open(T) };
  if (a === 'done') return { o: done(T, q) };
  if (a === 'recheck'){ const r = recheck(T, c, q, LP_MAX); return { o: { q: r.q }, T: r.T }; }
  if (a === 'old'){ const x = q0.x || {}, i = l => ids(l, 200), map = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => okId(k) && okId(v)).slice(0, 20));
    const T2 = adopt(T, { ids: i(x.ids), r: num(x.r, 1, 200) ? x.r : 0, le: num(x.le, 0, 40) ? x.le : 0, l0: x.l0 ? 1 : 0, lN: num(x.lN, 1, 5) ? x.lN : 0, lh: (Array.isArray(x.lh) ? x.lh : []).filter(v => num(v, 0, 1)).slice(-12), dp: map(x.dp), dt: map(x.dt), wq: x.wq ? i(x.wq) : null, wt: (Array.isArray(x.wt) ? x.wt : []).filter(b => Array.isArray(b) && num(b[0], 0, 40) && num(b[1], 1, 20)).slice(0, 12) });
    return T2 ? { o: open(T2), T: T2 } : { o: { none: 1 } }; }
  if (a === 'sheet'){ const l = q0.qs ? ids(q0.qs, 20) : sheet(T, c, q); return { o: { qs: l, items: paper(l) } }; }
  return { o: null };
}
return { begin, handle, all: T => { stOf(T); ready(T, T.m, null); stOf(T); return { byId, topicPool }; }, minutes: T => { stOf(T); return prof && prof.minutes !== undefined ? prof.minutes : (bank || {}).minutes || 0; } };
