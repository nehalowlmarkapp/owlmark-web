{
const BANK = window.OWL_BANK, ALLG = ['K','1','2','3','4','5','6','7','8'];
// Every bank needs a short name: results and the list of seen questions are saved under it. A few banks came without one.
for (const k in BANK){ const b = BANK[k], what = k[0] === 'S' ? 'Science' : k[0] === 'H' ? 'Social Studies' : k;
  b.short = b.short || what; b.test = b.test || what + ' practice'; b.minutes = b.minutes || 0;
  if (!b.cats) b.cats = { ps: 'Physical science', ls: 'Life science', es: 'Earth and space science' }; // grade 3 and 4 science, when no state is known
  if (!b.about) b.about = k[0] === 'S' ? `Covers grade ${k.slice(-1)} physical science, life science, and Earth and space science.` : ''; }
// Subjects share one player. Math banks are keyed by grade ('3'); reading banks by 'R' + grade ('R3').
const SUBJ = { math: { name: 'Math', pre: '' }, read: { name: 'Reading', pre: 'R' }, sci: { name: 'Science', pre: 'S', only: true }, soc: { name: 'Social Studies', pre: 'H', only: true, states: { TX: ['8'], CO: ['7'] } }, civ: { name: 'Social Studies', pre: 'V', only: true, states: { MA: ['8'] } },
  socde: { name: 'Social Studies', pre: 'HD', only: true, states: { DE: ['4', '5', '6', '7', '8'] } },
  socga: { name: 'Social Studies', pre: 'HG', only: true, states: { GA: ['8'] } },
  socin: { name: 'Social Studies', pre: 'HI', only: true, states: { IN: ['5'] } },
  socky: { name: 'Social Studies', pre: 'HK', only: true, states: { KY: ['5', '8'] } },
  socla: { name: 'Social Studies', pre: 'HL', only: true, states: { LA: ['3', '4', '5', '6', '7', '8'] } },
  socmd: { name: 'Social Studies', pre: 'HM', only: true, states: { MD: ['8'] } },
  socmi: { name: 'Social Studies', pre: 'HN', only: true, states: { MI: ['5', '8'] } },
  soctn: { name: 'Social Studies', pre: 'HT', only: true, states: { TN: ['6', '7', '8'] } },
  socfl: { name: 'Social Studies', pre: 'HF', only: true, states: { FL: ['7'] } },
  socva: { name: 'Social Studies', pre: 'HV', only: true, states: { VA: ['4', '7'] } },
  socwi: { name: 'Social Studies', pre: 'HW', only: true, states: { WI: ['4', '8'] } } };
// States teach different social studies in the same grade, so a state can have a subject key and banks of its own under the same name: Delaware is 'socde', banks HD4 to HD8, Florida is 'socfl', bank HF7 (Civics), Georgia is 'socga', bank HG8, Indiana is 'socin', bank HI5, Kentucky is 'socky', banks HK5 and HK8, Louisiana is 'socla', banks HL3 to HL8, Maryland is 'socmd', bank HM8, Michigan is 'socmi', banks HN5 and HN8, Tennessee is 'soctn', banks HT6 to HT8, Virginia is 'socva', banks HV4 (Virginia Studies) and HV7 (Civics and Economics), and Wisconsin is 'socwi', banks HW4 and HW8.
const isSoc = s => /^(soc|civ)/.test(s || ''); // social studies of any state, and civics
// Social studies shows only for the states and grades listed in `states` (Texas grade 8, bank H8; Colorado grade 7, bank H7).
// Massachusetts grade 8 (MCAS Civics) has a subject key of its own, 'civ', bank V8, because Texas grade 8 social studies already owns bank H8.
// Families read it as "Social Studies" (Nehal, 2026-12-27: schools call the subject social studies; civics is a course inside it). "Civics" stays in the test's name.
// Math and reading are for every child. Science shows in every state for the grades Owlmark has built (Nick 2026-12-23: topics and Owl Notes for all, state-named tests only where the state has one).
const CORE = ['math', 'read'];
const hasSubj = (s, state, g) => !!SUBJ[s] && (!SUBJ[s].only || (!!window.OWL_BANK[SUBJ[s].pre + g] && (!SUBJ[s].states || (SUBJ[s].states[state] || []).includes(String(g)))));
// A state-named science test exists only where the state tests science in that grade and Owlmark has built it (Texas grade 5 so far).
const hasStateTest = (s, state, g) => !SUBJ[s].only || !!(window.OWL_STATE && window.OWL_STATE.tests[state] && window.OWL_STATE.tests[state][s] && window.OWL_STATE.tests[state][s].grades[g]);
const subjList = (state, g) => Object.keys(SUBJ).filter(s => hasSubj(s, state, g));
const hasPlan = (s, g) => !!(window.OWL_PLANS && window.OWL_PLANS[SUBJ[s].pre + nearG(s, g)]); // science has topics and tests but no 36-week plan yet
const subjOfKey = k => Object.keys(SUBJ).find(s => SUBJ[s].pre && k.startsWith(SUBJ[s].pre) && /^[K0-9]/.test(k.slice(SUBJ[s].pre.length))) || 'math';
const bkey = g => (SUBJ[st.subject] ? SUBJ[st.subject].pre : '') + g;
const gradesFor = s => ALLG.filter(g => BANK[SUBJ[s].pre + g]);
// A child's own grade if the subject has it, else the closest lower grade (a Grade 7 child sees Grade 5 reading until 6-8 reading exists).
const nearG = (s, g) => { const gs = gradesFor(s); return gs.includes(g) ? g : gs.filter(x => ALLG.indexOf(x) <= ALLG.indexOf(g)).pop() || gs[0] || '3'; };
const app = document.getElementById('app');
const KEY = 'owl.test.math.v3';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const escB = s => esc(s).replace(/&lt;(\/?(?:b|i|u)|br)&gt;/g, '<$1>'); // question text may set a word in bold, italics or underline
const escLn = s => escB(s).replace(/\n/g, '<br>'); // keeps the line breaks of a question that sets equations or steps on lines of their own
let bank, cats, sets, items, tick = null;
// Paid plans: weekly practice replaces the quick sample with 20 mixed questions on a timer.
const WEEKLY_N = 20;
// Minutes for a timed test: full tests use the test-day time; weekly practice gets the same pace per question
// (K-2 Star-style tests have no official timer, so about a minute a question).
const testMinutes = (mode = st.mode) => mode === 'full' ? tinfo('minutes') || 0 : mode === 'weekly' && typeof bank !== 'undefined' && bank && bank.style === 'star' ? 0 /* K-2 weekly practice has no timer (Nick 2026-12-17) */ : mode === 'weekly' ? (n => st && st.subject === 'math' ? Math.max(10, Math.round(35 * n / WEEKLY_N / 5) * 5) /* math weekly practice: 35 minutes for 20 questions (Nick) */ : Math.max(10, Math.round(50 * n / WEEKLY_N / 5) * 5) /* reading weekly practice: 50 minutes for 20 questions in every state (was scaled from each state's test time: 20 to 195 minutes) */)((st && st.started && st.wn) || WEEKLY_N) : 0;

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
  [/\barea\b/i, /circle/i, 'Area of a circle = π × radius × radius'],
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
  if (st.subject === 'read' || it.psg || it.noF) return ''; // noF: the explanation already starts with the right formula (items/tx-math7.js)
  const stem = String(it.stem || '').replace(/<[^>]+>/g, ''), why = String(it.why || '');
  if (/small square|unit squares?|count the squares|tiles?\b|which (shape|figure)|true|estimate/i.test(stem)) return '';
  // The formula only helps when the question asks to FIND the area, perimeter or volume from side lengths. Skip questions that
  // give it (find a side, a root), split it into equal parts (fractions) or are about another skill (scientific notation).
  if (/shaded|area of an? [a-z]+ is\b|larger area|which rule/i.test(stem)) return ''; // about a part of a shape, or the area is given
  if (/(area|volume|perimeter|circumference) (of|is|=) (about |exactly )?[\d√]|has an? (area|volume|perimeter) of|equal area|fraction of|scientific notation|× 10|how long is each (side|edge)|side length is/i.test(stem)) return '';
  if ((stem.match(/rectang|triangle|circle|semicircle|square(?! (units?|feet|foot|inch(es)?|meters?|centimeters?|yards?|cm|m|ft|in)\b)|trapezoid|parallelogram/gi) || []).map(w => w.toLowerCase().slice(0, 5)).filter((w, i, a) => a.indexOf(w) === i).length > 1) return ''; // composite shapes: no single formula
  const f = FORMULAS.find(([a, b]) => a.test(stem) && b.test(stem)); if (!f) return '';
  // Already there? ("Area = length × width", "C = π × d", "P = 2 × (l + w)")
  // Already stated near the top ("Area = 1/2 × base × height"): keep the explanation, still lead the hint with the formula.
  const has = /(perimeter|area|volume|circumference|\b[PAVC])\s*=\s*(\(?\s*)?(1\/2|1\/3|4\/3|π|pi|2\s*×|side|length|base|l\b|s\b|b\b)/i.test(why.split('\n').slice(0, 3).join(' '));
  // Grade 4 and up: also when the first lines name the shape ("Area of a parallelogram = base × height"), so the same line does not come twice.
  const named = +st.grade >= 4 && /(perimeter|area|volume|circumference) of (a|an|the) [a-z ]{3,24}=\s*(\(?\s*)?(1\/2|1\/3|4\/3|½|⅓|π|pi\b|2\s*×|side|length|base|area of the base)/i.test(why.split('\n').slice(0, 2).join(' '));
  return has || named ? { f: f[2], has: true } : f[2];
}
function withFormula(it){ const f = formulaOf(it); return !f ? it : f.has ? { ...it, formula: f.f } : { ...it, formula: f, why: `Start with the formula: ${f}.\n` + String(it.why || '') }; }
function mix(it, sh = bank.shuffle){
  if (!sh || it.type !== 'mc' || it.fixed) return it;
  let h = 2166136261; for (const ch of it.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const order = it.choices.map((_, j) => j);
  for (let j = order.length - 1; j > 0; j--){ const k = Math.floor(rnd() * (j + 1)); [order[j], order[k]] = [order[k], order[j]]; }
  const traps = it.traps ? Object.fromEntries(order.map((o, j) => [j, it.traps[o]]).filter(x => x[1])) : undefined;
  return { ...it, choices: order.map(o => it.choices[o]), answer: order.indexOf(it.answer), traps };
}
/* State tests (items/state-core.js, state-tests.js): when a child's state has a named test (Texas STAAR, ...),
   the full-length test is built like it: length, reporting categories, question types, timing and wording.
   prof is that state's profile for the current subject and grade, or null (Florida FAST or Common Core). */
const STATE = window.OWL_STATE || null;
let prof = null;
// Guests (no child picked) can choose a state on the homepage's state picker; saved on this device only.
const gState = () => { try { return localStorage.getItem('owl.gstate') || ''; } catch(e){ return ''; } };
// st.home: the state of the child whose practice this is, kept with the practice itself. A page that is opened again draws the unfinished
// practice before the family has loaded; without the state it lost the state's own questions, sent social studies back to math, and
// stopped working in grade 3 and 4 science (found 2026-12-30, tools/check-reload.cjs).
const curState = () => { const k = st && st.kid && typeof fam !== 'undefined' && fam && (fam.kids || []).find(x => x.id === st.kid); return k ? k.state : st && st.kid ? st.home || '' : gState(); };
function stateProf(g){
  if (!STATE || !STATE.profile || typeof fam === 'undefined' || !fam || !st) return null;
  const code = curState(), p = code && (code !== 'FL' || (SUBJ[st.subject] || {}).only) ? STATE.profile(code, st.subject, g) : null; // Florida math and reading are the built-in tests; science has no Florida test yet, so it uses the general one
  if (p && typeof p.about === 'function') p.about = p.about(g);
  return p;
}
// The length of a full-length test as named to visitors: with only a sample here (no plan), the test itself is longer than what we have.
const fullN = () => PACKS && packGot[bankKey()] !== 'full' ? (prof && prof.len) || (bank.len && bank.len.full) || sets.full.length : sets.full.length;
const psgOf = id => (bank && bank.passages && bank.passages[id]) || (STATE && STATE.passages && STATE.passages[id]); // state-only passages live in OWL_STATE
const tinfo = k => prof && prof[k] !== undefined ? prof[k] : bank[k]; // test name, length and timing: the state's test if there is one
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
  need(BANK[bkey(g)] ? bkey(g) : '3', curState());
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
// Questions a child (or this device's guest) already answered in a finished test. New tests prefer unseen ones.
const seenKey = () => `owl.seen.${st.kid || 'guest'}.${bank.short}.${st.grade}`;
// Until 2026-12-30 grade 3 and 4 science had no short name, so its list was kept under the word "undefined": it still counts.
function seenGet(){ try { return new Set([...JSON.parse(localStorage.getItem(`owl.seen.${st.kid || 'guest'}.undefined.${st.grade}`) || '[]'), ...JSON.parse(localStorage.getItem(seenKey()) || '[]')]); } catch(e){ return new Set(); } }
function seenAdd(ids){ try { const s = [...seenGet(), ...ids]; localStorage.setItem(seenKey(), JSON.stringify([...new Set(s)].slice(-3000))); syncMark(seenKey()); } catch(e){} }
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

/* Topic practice (Family plan): a short set of questions on one skill, easy to hard, with feedback after each answer. */
const TOPICS = window.OWL_TOPICS || {};
// Standards: Florida B.E.S.T. (default) or Common Core for families in other states. Common Core codes come from the topic a question belongs to.
const CCSS = window.OWL_CCSS || {};
let STD = (() => { try { return localStorage.getItem('owl.std') === 'cc' ? 'cc' : 'fl'; } catch(e){ return 'fl'; } })();
const CCID = {}, CCBANK = new Set();
const ccTag = (k, l) => { for (const it of l){
  if (it.align && it.align.CCSS){ CCID[it.id] = it.align.CCSS; CCBANK.add(k); continue; }   // item-level tag (reading)
  const t = CCSS[k] && TOPICS[k] && TOPICS[k].find(t => TOPICS.match(t, it)); if (t && CCSS[k][t.id]){ CCID[it.id] = CCSS[k][t.id].cc.join(', ') || 'Extra practice'; CCBANK.add(k); } } };
const ccTagState = l => { for (const it of l) if (it.align && it.align.CCSS) CCID[it.id] = it.align.CCSS; }; // state-only questions carry their own Common Core codes
/* Where the questions come from. On the published site they are not in the page: the build (tools/build-site.cjs) leaves
   window.OWL_PACKS, and need(bank, state) gets one bank ('3', 'R5', 'S8') from our server the first time it is used. The
   server decides how much this visitor gets (src/bank.js). Straight from public/ (the nightly check, local work) all
   questions are already here and need() does nothing.
   need() waits for the answer, because everything after it (picking questions, building a test) reads the bank at once.
   packSoon() gets a bank ahead of time in the background, so there is rarely anything to wait for. */
const LESSONS = window.OWL_LESSONS || {};
const PACKS = window.OWL_PACKS || null, packGot = {}, packPools = {}, packKept = new Set();   // got: bank -> tier; pools: 'TX|3' -> tier
let packErr = false;
const packUrl = (k, s, p) => `/api/bank?k=${encodeURIComponent(k)}&s=${encodeURIComponent(s)}${p ? '&only=p' : ''}`;
const packPoolKey = (k, s) => PACKS.pools[s + '|' + k] ? s + '|' + k : '';
const packHas = (k, s) => !!packGot[k] && (!packPoolKey(k, s) || !!packPools[packPoolKey(k, s)]);
// Lists a state test works out from the bank (ST.lazy) are made again when questions arrive or leave.
const packLazy = () => { for (const p of Object.keys(STATE.lazy)) for (const x of Object.keys(STATE.items)) if (x.startsWith(p + '-') && !packKept.has(x)) delete STATE.items[x]; };
const lessonHold = k => { LESSONS[k] = Object.fromEntries((PACKS.lessonIds[k] || []).map(id => [id, { hold: true }])); };
// "TX-3" is a list in OWL_STATE.items; "OWL_CO_SCI~5" is a test's own list, window.OWL_CO_SCI[5].
const packPut = (p, l) => { const [n, x] = p.split('~'), o = x ? (window[n] = window[n] || {}) : STATE.items; if (l) o[x || p] = l; else delete o[x || p]; };
function packIn(k, s, d){
  if (d.bank){ BANK[k].items = d.bank.items; if (d.bank.passages) BANK[k].passages = d.bank.passages; BANK[k].nx = d.bank.nx || []; Object.assign(STATE.passages, d.bank.shared);
    if (d.bank.lessons) LESSONS[k] = d.bank.lessons; ccTag(k, d.bank.items); packGot[k] = d.tier; }
  for (const [p, x] of Object.entries(d.pools || {})){
    // "TOP.NE-S8": more questions of this bank for one state's quick sample (tools/build-site.cjs says why).
    if (p.startsWith('TOP.')){ const has = new Set(BANK[k].items.map(i => i.id)), add = x.items.filter(i => !has.has(i.id)); BANK[k].items = BANK[k].items.concat(add); Object.assign(STATE.passages, x.passages); ccTag(k, add); continue; }
    packPut(p, x.items); Object.assign(STATE.passages, x.passages); packKept.add(p); ccTagState(x.items); }
  if (packPoolKey(k, s)) packPools[packPoolKey(k, s)] = d.tier;
  packLazy();
}
function packDrop(k){
  delete packGot[k]; BANK[k].items = []; BANK[k].nx = []; if (BANK[k].passages) BANK[k].passages = {}; lessonHold(k);
  for (const x of Object.keys(packPools)) if (x.endsWith('|' + k)){ PACKS.pools[x].forEach(p => { if (p.startsWith('TOP.')) return; packPut(p, null); packKept.delete(p); }); delete packPools[x]; }
  packLazy();
}
function need(k, s){
  if (!PACKS || !BANK[k] || packHas(k, s || '')) return true;
  try {
    const x = new XMLHttpRequest(); x.open('GET', packUrl(k, s || '', packGot[k]), false); x.send();
    const d = x.status === 200 && JSON.parse(x.responseText); if (!d || !d.ok) throw new Error('questions: ' + x.status);
    packIn(k, s || '', d); packErr = false; return true;
  } catch(e){ packErr = true; return false; }
}
async function packSoon(k, s){
  if (!PACKS || !BANK[k] || packHas(k, s || '')) return;
  const only = !!packGot[k];
  try { const r = await fetch(packUrl(k, s || '', only), { credentials: 'same-origin' }), d = r.ok && await r.json(); if (d && d.ok && !packHas(k, s || '') && only === !!packGot[k]) packIn(k, s || '', d); } catch(e){}
}
// After signing in or out, buying a plan or changing a child's grade, a bank that no longer fits this visitor is let go.
function packCheck(){
  if (!PACKS || !['in', 'out'].includes(fam.state)) return false;
  let n = 0;
  for (const k of Object.keys(packGot)){ const s = Object.keys(SUBJ).find(x => SUBJ[x].pre === k.slice(0, -1)), g = k.slice(-1);
    const mine = fam.state === 'in' && fam.kids.some(c => nearG(s, c.grade) === g), want = mine ? family(s) ? 'full' : 'free' : fam.state === 'in' && fam.kids.some(c => ALLG.indexOf(c.grade) === ALLG.indexOf(g) + 1) ? 'free' : 'guest'; // the same rule as tierFor in src/bank.js
    if (packGot[k] !== want){ packDrop(k); n++; } }
  return n > 0;
}
if (PACKS){ PACKS.ccOn.forEach(k => CCBANK.add(k)); Object.keys(BANK).forEach(lessonHold); }
else { for (const k of Object.keys(BANK)) ccTag(k, BANK[k].items); if (STATE) Object.values(STATE.items).forEach(ccTagState); }
const ccMode = () => STD === 'cc' && CCBANK.has(Object.keys(BANK).find(x => BANK[x] === bank));
const stdCode = it => ccMode() ? (CCID[it.id] || 'Extra practice') : it.align['FL-BEST'];
// Some states teach their own science topics in a grade (a topic's home names them, e.g. 'FL'). A family there sees that
// list first; everyone else sees the national list first. topicsOf = the list this state teaches, topicsAll = that list, then the rest.
// window.OWL_SCI_LIST['S3~TX'] = 'inquiry matter ...' gives a state's list in its own order (items/state-sci.js, SCI_OWN).
const topicsOf = (key, s) => { const a = TOPICS[key] || [], sl = (window.OWL_SCI_LIST || {})[key + '~' + s]; if (sl) return sl.split(' ').map(id => a.find(t => t.id === id)).filter(Boolean); if (!a.some(t => t.home)) return a; const own = a.filter(t => ` ${t.home || ''} ${t.also || ''} `.includes(` ${s} `)); return own.length ? own : a.filter(t => !t.home); };
const topicsAll = (key, s) => { const a = TOPICS[key] || [], c = topicsOf(key, s); return c.length === a.length ? a : c.concat(a.filter(t => !c.includes(t) && (!t.only || t.only.split(' ').includes(s)))); }; // only: 'FL' = a topic about one state, shown nowhere else
// A state with its own grade 8 list sees plain names: "Grade 7 review: Atoms" is only right where the grade 7 list is the state's, too.
// The child whose page is open, not the one who practiced last on this device (a second device showed another name, 2026-12-30).
function pageState(){ try { const k = curView() === 'family' && famChild && kidById(famChild); if (k) return k.state || ''; } catch(e){} return curState(); }
for (const t of TOPICS.S8 || []) if (/^Grade \d review: /.test(t.name)) { const long = t.name, short = long.replace(/^Grade \d review: /, ''); Object.defineProperty(t, 'name', { enumerable: true, configurable: true, get: () => (window.OWL_SCI_LIST || {})['S8~' + pageState()] ? short : long }); }
const topicsFor = () => { const k = Object.keys(BANK).find(x => BANK[x] === bank); return k ? topicsAll(k, curState()) : []; };
const topicsAlso = () => { const k = Object.keys(BANK).find(x => BANK[x] === bank), a = (window.OWL_SCI_ALSO || {})[k + '~' + curState()]; return a ? { from: a.from, list: a.ids.split(' ').map(id => (TOPICS[k] || []).find(t => t.id === id)).filter(Boolean) } : { from: '', list: [] }; }; // earlier grades that the state's test also covers
const topicsCore = () => { const k = Object.keys(BANK).find(x => BANK[x] === bank); return k ? topicsOf(k, curState()) : []; };
const ccEntry = t => { const k = Object.keys(BANK).find(x => BANK[x] === bank); return CCSS[k] && CCSS[k][t.id]; };
const ccOf = t => ccEntry(t) ? ccEntry(t).cc.join(', ') : [...new Set(topicPool(t).flatMap(it => String((it.align && it.align.CCSS) || '').split(', ')).filter(Boolean))].sort().slice(0, 4).join(', '); // reading topics: codes from their questions
const ccNote = t => ccMode() && ccEntry(t) && ccEntry(t).note ? ` title="${esc(ccEntry(t).note)}"` : '';
// Extra search words for topics, so parents and kids can type everyday words ("times", "clock", "money").
const TOPIC_WORDS = [
  [/multipl|fact|x10|times/i, 'times multiply multiplication facts groups arrays'], [/divi/i, 'divide division share sharing groups'],
  [/fraction|unit|equiv|whole/i, 'fraction fractions half halves thirds fourths pizza'], [/time|clock/i, 'clock time hours minutes elapsed'],
  [/money/i, 'money coins dollars cents'], [/area|perim/i, 'shapes rectangle measure length'], [/graph|plot|data/i, 'graph chart data tally'],
  [/add|sub|regroup|estimat/i, 'add plus subtract minus sum difference carry borrow'], [/round/i, 'round rounding nearest estimate'],
  [/place|value|digit/i, 'place value digits hundreds tens ones'], [/pattern|even|odd/i, 'pattern patterns even odd multiples skip count'],
  [/quad|shape|line|symm|angle/i, 'shapes geometry sides corners angles'], [/percent|pct/i, 'percent percents percentage percentages % per hundred discount sale tip tax'], [/volume|mass|liquid|length|measure/i, 'measure measurement liters grams kilograms'] ];
const topicWords = t => TOPIC_WORDS.filter(([re]) => re.test(t.id + ' ' + t.name)).map(x => x[1]).join(' ') + (ccMode() ? ' ' + (ccOf(t) || '') : '');
/* Simulation practice (Beta8 tester, 2026-12-27: nothing on the page said "simulation", and a search for the word found nothing). Every
   investigation set whose questions use a simulation (items/sci-sim.js) can be practiced on its own: its questions stay together, in order. */
const isSimQ = it => !!(it && it.fig && it.fig.k === 'sim');
const setKey = it => String([].concat(it.psg || [])[0] || '');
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
const SIM_WORDS = 'simulation simulations simulator interactive virtual lab labs experiment experiments investigation investigations';
const topicOf = () => topicsFor().find(t => t.id === st.topic) || (String(st.topic).startsWith('sim-') ? simSets().find(t => t.id === st.topic) : undefined);
const modeKey = () => st.mode === 'topic' ? (st.daily ? 'daily' : `topic:${st.topic}`) : st.mode;
/* Marks from items/_tidy.js: it.one = a one-step warm-up, it.rsv = a reserve copy, it.think = a hand-written thinking question.
   Reserve copies are left out unless deep is asked for: a child who needs more basic practice, or who has finished the rest of a skill. */
const topicPool = (t, deep = false) => t.sim ? Object.values(byId).filter(it => !it.stretch && !it.pt && setKey(it) === t.sim) : Object.values(byId).filter(it => !it.stretch && !it.reason && !it.pt && !it.tst && (deep || !it.rsv) && TOPICS.match(t, it)); // reasoning questions built for state tests stay on tests
// Weekly plan days are short: at most 10 questions a day (Nick, 2026-12-15). Full-test days stay full length.
const PLAN_DAY_N = 10;
const TOPIC_N = 10; // Topic sets: 10 questions (Nick, 2026-12-16). Kids can try again for more.
// Question "families": the same stem with only numbers or names changed (e.g. five picture graphs about books read).
// spread() picks unseen questions first but keeps any one family to as few repeats as the pool allows.
const stemFam = it => String(it.q || it.stem || '').replace(/<[^>]+>/g, '').replace(/[\d.,/]+/g, '#').replace(/\b[A-Z][a-z]+\b/g, 'N').slice(0, 40);
// A "rich" question tells a story in several sentences or uses a table/graph with a question about it.
const isRich = it => { const t = String(it.stem || '').replace(/<[^>]+>/g, ''); return (t.match(/[.?!](\s|$)/g) || []).length >= 3 || t.split(/\s+/).length >= 28 || /^g[K1-8](r|ops)-/.test(it.id); };
// A story question told twice in one set feels padded even when its numbers differ. Two stories repeat each other
// when they share most of their words (numbers and names left out). Short drills ("8 + 5 = ?") are not stories.
const STORY = new Map();
// Splits text after . ! or ? when `next` (a character class) starts the next piece. Written without a regex lookbehind:
// Safari before 16.4 cannot read a file that has one, so the whole app, sign-in included, did nothing on older iPads
// (beta family, 2026-12-23). tools/sweep.cjs checks every script for this.
const splitSents = (t, next) => { const out = []; let from = 0; for (const m of t.matchAll(new RegExp(`[.!?](\\s+)${next ? `(?=${next})` : ''}`, 'g'))){ out.push(t.slice(from, m.index + 1)); from = m.index + m[0].length; } return out.concat(t.slice(from)); };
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
/* HOW HARD THE NEXT QUESTION IS is decided on our server (src/levels.js; Nehal 2026-12-30: "Move rules to server side"). This page sends which
   answers were right or wrong, without a name, an account or the questions, and gets a level back. The rules must not come back into this file.
   The question goes out as soon as an answer is given (lvPre in save), so the reply is there before the child presses Next. No reply in time
   (no internet): the set goes on at the level it has, and the next question asks again with all answers so far. */
const qLv = it => it.lv || 3; // written into the bank by tools/build-site.cjs
const LVQ = new Map(); let lvO = null, lvWait = 0, lvPreT = 0;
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
function lvSend(b){
  const k = JSON.stringify(b); let e = LVQ.get(k); if (e && !(e.bad && Date.now() - e.bad > 4000)) return e;
  e = { r: null, bad: 0 }; LVQ.set(k, e); if (LVQ.size > 40) LVQ.delete(LVQ.keys().next().value);
  e.p = fetch('/api/next', { method: 'POST', credentials: 'omit', headers: { 'content-type': 'application/json' }, body: k }).then(r => r.ok ? r.json() : null).then(d => { if (d && d.L){ e.r = d; if (d.m !== undefined) st.lvM = d.m; } else e.bad = Date.now(); }).catch(() => { e.bad = Date.now(); });
  return e;
}
// The reply for this place if it is here; else the level the set has now.
function lvAsk(b){
  const e = b && LVQ.get(JSON.stringify(b)); let r = e && e.r; if (r){ st.lvN = r.L; if (r.m !== undefined) st.lvM = r.m; } else { const L = st.lvN || (st.mode === 'full' ? 3 : 2); r = { L, room: 1 }; }
  lvO = r.o || Array.from({ length: 40 }, (_, c) => { const d = c % 5 + 1 - r.L; return d > 0 ? 3 * d : -d; }); return r;
}
// Runs then() as soon as the reply for place at is here, at the latest after 2 seconds. True: it was here already (then() has run).
function lvReady(at, then){
  const b = lvBody(at), e = b && lvSend(b); if (!e || e.r || e.bad){ then(); return true; }
  const me = ++lvWait, t0 = st.t0, i = st.i, go1 = () => { if (me !== lvWait) return; lvWait++; if (st.t0 === t0 && st.i === i) then(); };
  e.p.then(go1); setTimeout(go1, 2000); return false;
}
// After every saved answer: ask for the place after the last question, before the child presses Next.
function lvPre(){ clearTimeout(lvPreT); if (!st.started || st.done || st.mode === 'topic' || !Array.isArray(st.seq) || st.i !== st.seq.length - 1) return;
  lvPreT = setTimeout(() => { try { if (st.started && !st.done && st.i === st.seq.length - 1 && st.ans[st.seq[st.i]] !== undefined){ const b = lvBody(st.seq.length); if (b) lvSend(b); } } catch(e){} }, 120); }
const lvOff = it => lvO[qLv(it) - 1 + (it.think ? 5 : 0) + (it.one ? 10 : 0) + (it.rsv ? 20 : 0)];
// Fills places a to b (b not included) of the set that is open with questions near level L. Nothing before place a is touched.
function lvFill(a, b, L, set){
  const one = st.mode === 'topic' && !st.daily ? topicOf() : null; if (one && one.sim) return;
  const seen = seenGet(), seq = st.seq, was = seq.slice(), h = (st.t0 | 0) + a, ts = one ? null : topicsFor();
  const rnd = id => { let x = h; for (const c of String(id)) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0) % 1000 / 1000; };
  const told = seq.slice(0, a).map(id => byId[id]).filter(Boolean), ok = it => it.type !== 'write';
  const cost = it => lvOff(it) + (seen.has(it.id) ? 2.5 : 0) + (told.some(x => x !== it && sameStory(x, it)) ? 5 : 0) + .9 * told.filter(x => x !== it && !x.psg && stemFam(x) === stemFam(it)).length + .3 * Math.min(4, askedN(told, it)) + (belowLv(it) ? .8 : 0) + .4 * rnd(it.id);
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
    const it = byId[seq[i]]; if (!it || !ok(it) || isSimQ(it) || 0){ if (it) told.push(it); continue; }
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
function lvStart(then){ if (!st.seq.length) return then(); st.lv0 = 1; st.lvh = lvHist(st.daily ? null : st.topic).map(x => +(x.got / x.n).toFixed(2)); st.lvEnd = 0; st.lvN = 0; lvReady(0, () => { lvNext(0); then(); }); }
// Weekly practice (paid plans): 20 questions mixed from the plan topics of the last four weeks, this week included,
// and from earlier weeks when those four hold fewer than 5 topics.
// The current week gets the biggest share; unseen questions come first. Empty if the bank has no plan.
function weeklyTopics(pl = planOf(), sv = pl && plGet(), min = 5){
  if (!pl || !pl.weeks) return [];
  const n = sv ? planNow(sv, pl).n : PLANS.current(PLANS.schoolStart(), pl.weeks.length).n;
  const out = [];
  // Fewer than 5 topics in those weeks (two units can fill a month) would make 20 near-alike questions, so older plan weeks add review.
  for (let w = n; w >= 1 && (w > n - 4 || out.length < min); w--) for (const d of (pl.weeks[w - 1] || {}).days || []) if (d.topic && !d.review && !out.some(o => o.id === d.topic)) out.push({ id: d.topic, cur: w === n });
  return out;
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
/* Mini-lessons (items/lessons.js): a short Learn it page with a real-life example and a picture, shown before
   the first plan day of a topic, or any time from the Lesson button. */
const lessonOf = id => { const L = (LESSONS[bankKey()] || {})[id]; return L && !L.hold && !L.card ? L : undefined; }; // card: a free account has only the example for the skill card
/* The owl teacher on lesson page 1: an animated owl reads the hook, the picture's caption, each step and the tip,
   lighting up each part as it speaks and showing the words in a speech bubble. Uses the device's voice; without one,
   it shows the words one part at a time. */
/* Speech for the owl and read-aloud: kids' speed choice (Nick 2026-12-17: 0.8x sounded right; speed buttons beside
   the play button) and math symbols read as words ("12 − 3 = 9" -> "12 minus 3 equals 9"). */
const VRATES = [0.6, 0.8, 1];
const vRate = () => { try { const v = +localStorage.getItem('owl.vrate'); return VRATES.includes(v) ? v : 0.8; } catch(e){ return 0.8; } };
const vBase = () => (['K', '1', '2'].includes(String(st.grade)) ? 0.85 : 0.95) * vRate();
// Units, powers and blanks are said the way a teacher says them ("cm²" is "square centimeters"). Every fraction is read
// one way, whatever the numbers: "2/5" is "2 divided by 5", "2 1/2" is "2 and 1 divided by 2" (Nick 2026-12-23). Only a fraction right next to a ÷ sign is
// "over", so "1/6 ÷ 2/3" is "1 over 6 divided by 2 over 3".
// Questions, passages and explanations: a normal reading speed unless the child has picked a speed.
const qRate = () => { let v = null; try { v = localStorage.getItem('owl.vrate'); } catch(e){} return 0.9 * (v ? vRate() : 1); };
const VULG = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5', '⅙': '1/6', '⅚': '5/6' };
const UNITW = { cm: 'centimeters', mm: 'millimeters', km: 'kilometers', m: 'meters', in: 'inches', ft: 'feet', yd: 'yards', mi: 'miles' };
const powWord = e => e === '2' ? ' squared' : e === '3' ? ' cubed' : ` to the power of ${e.replace(/^[-−]/, 'negative ')}`;
const sayWords = t => String(t).replace(/<\/?(?:b|i|em|u|strong|br)\s*\/?>/g, '').replace(/_{2,}|[☐□]/g, ' blank ').replace(/✓/g, '')
  .replace(/(\d+)¢/g, (x, n) => `${n} cent${n === '1' ? '' : 's'}`).replace(/¢/g, ' cents').replace(/≠/g, ' does not equal ').replace(/′/g, ' prime')
  .replace(/((?:\d\u0305)+)/g, x => x.replace(/\u0305/g, '') + ' repeating').replace(/\u0305/g, ' repeating')
  .replace(/\|(\s*[-−]?[\da-z][^|\s]*(?: ?[-−+] ?[\da-z.]+)?)\s*\|/gi, ' the absolute value of $1 ').replace(/\|/g, ', ')
  .replace(/<(?=\s*(?:[,.:]|or\b))/g, ' less than').replace(/>(?=\s*(?:[,.:]|or\b))/g, ' greater than').replace(/=(?=\s*(?:[,.:]|or\b))/g, ' equals').replace(/\bor =/g, 'or equals')
  .replace(/−(?=\s*[$.,])/g, ' minus ').replace(/ blank \s*\/\s*/g, ' blank divided by ').replace(/\/ blank /g, ' divided by blank ')
  .replace(/\b(cm|mm|km|m|in|ft|yd|mi)\.?([²³])/g, (x, u, p) => `${p === '²' ? 'square' : 'cubic'} ${UNITW[u]}`)
  .replace(/(\d) ?(cm|mm|km|ft|yd)\b/g, (x, n, u) => `${n} ${UNITW[u]}`)
  .replace(/[⁰¹²³⁴-⁹⁻]+/g, x => powWord([...x].map(c => c === '⁻' ? '−' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')))
  .replace(/\^\(?([-−]?\w+)\)?/g, (x, e) => powWord(e)).replace(/∛/g, ' the cube root of ').replace(/√/g, ' the square root of ').replace(/π/g, ' pi ').replace(/° ?(?=(?:acute |right |obtuse )?(?:angle|turn))/g, ' degree ').replace(/°/g, ' degrees').replace(/∠/g, ' angle ')
  .replace(/(\d*)([½⅓⅔¼¾⅛⅜⅝⅞⅕⅖⅗⅘⅙⅚])/g, (x, w, c) => `${w ? w + ' ' : ''}${VULG[c]}`).replace(/⁄/g, '/').replace(/(\d+\/\d+)\/(?=\d)/g, x => x.replace(/\//g, '\u0001'))
  .replace(/(^|[^\d/.,])(\d+) (?=\d{1,4} ?\/ ?\d)/g, '$1$2 and ').replace(/([\d.,]+) ?\/ ?(\d+)(?=\)?\s*(?:÷|divided by) ?[\d(−-])/g, '$1 over $2').replace(/((?:÷|divided by) *\(?[−-]?(?:\d+ and )?[\d.]+) ?\/ ?(?=\d)/g, '$1 over ')
  .replace(/\b(km|m|mi)\/(h|s)\b/g, (x, u, t) => `${UNITW[u]} per ${t === 'h' ? 'hour' : 'second'}`)
  .replace(/\?\s?\/\s?(?=\d)/g, 'blank divided by ').replace(/(\d|\)|\b[a-z])\s?\/\s?(?=[\d(]|[a-z]\b)/g, '$1 divided by ').replace(/([a-z])\/(?=\d)/g, '$1 divided by ').replace(/\u0001/g, '/')
  .replace(/([.!?])?\s+·\s+(?=Part [A-D]:)/g, (m, p) => (p || '.') + ' ') // the dot between two parts' answers is a pause, not "times"
  .replace(/\s*·\s*(?=[\da-z(])/gi, ' times ');
const sayMath = t => sayWords(t).replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').replace(/[↳→←↔↑]/g, ', ')
  .replace(/(^|[\s(])[−-](?=\d)/g, '$1negative ').replace(/\s*−\s*(?=[\d(a-z?])/gi, ' minus ').replace(/(\d)\s+-\s+(\d)/g, '$1 minus $2')
  .replace(/\s*×\s*/g, ' times ').replace(/\s*÷\s*/g, ' divided by ').replace(/\s*\+\s*/g, ' plus ').replace(/\s*=\s*/g, ' equals ')
  .replace(/\s*≈\s*/g, ' is about ').replace(/\s*≤\s*/g, ' is less than or equal to ').replace(/\s*≥\s*/g, ' is greater than or equal to ')
  .replace(/\s+<\s+/g, ' is less than ').replace(/\s+>\s+/g, ' is greater than ').replace(/\s+/g, ' ').trim();
/* The best English voice that is on the device itself (nothing is sent to a voice service, as the privacy notice says).
   Phones and computers often start with a plain or foreign-language voice even when a better one is installed. */
let voiceList = [];
const voiceLoad = () => { try { voiceList = window.speechSynthesis.getVoices() || []; } catch(e){} };
if (window.speechSynthesis){ voiceLoad(); try { speechSynthesis.addEventListener('voiceschanged', voiceLoad); } catch(e){ speechSynthesis.onvoiceschanged = voiceLoad; } }
function bestVoice(){
  if (!voiceList.length && window.speechSynthesis) voiceLoad();
  const score = v => (/en[-_]US/i.test(v.lang) ? 20 : 0) + (/premium/i.test(v.name) ? 60 : /enhanced|natural|neural/i.test(v.name) ? 50 : 0)
    + (/\b(Ava|Zoe|Allison|Samantha|Susan|Joelle|Evan|Nathan|Tom|Aria|Jenny|Zira)\b/.test(v.name) ? 25 : 0) + (v.default ? 5 : 0)
    - (/\b(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley)\b/.test(v.name) ? 80 : 0);
  return voiceList.filter(v => /^en/i.test(v.lang) && v.localService !== false).sort((a, b) => score(b) - score(a))[0] || null;
}
function utter(t, rate){
  const u = new SpeechSynthesisUtterance(t), v = bestVoice(); u.lang = v ? v.lang.replace('_', '-') : 'en-US'; if (v) u.voice = v; u.rate = rate || vBase(); return u;
}
/* Voice D: recordings of our own text, made ahead of time and served by our own site (src/voice.js), so nothing about the
   child goes to a voice service. A clip is found by a number made from its spoken words: when the words change, the old
   recording is simply no longer found and the device's voice reads instead. VOICE_G lists the grades that are recorded. */
const VOICE_G = new Set(['K', '1', '2', '3']);
const voiceOn = () => VOICE_G.has(String(st.grade)) && typeof Audio === 'function' && typeof fetch === 'function';
function clipId(t){ let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < t.length; i++){ const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(16).padStart(14, '0'); }
// One clip per printed part. "A." and "Step 2." are clips of their own, so the same words are recorded only once.
// A note about a select-all answer is cut into its count, each picked choice and the reminder, so every mix of picks has a recording.
const pickUnits = s => { const m = s.match(/^(\d+ of the .+? picked\.)(?: (Th(?:is pick does|ese picks do) not belong): "(.+)"\.)?(?: (\d+ right choices? w\w+ missed\.))? (A select-all question .+)$/);
  return m && [m[1], m[2] && m[2] + '.', ...(m[3] ? m[3].split('", "') : []), m[4], m[5]].filter(Boolean); };
const voiceUnits = texts => texts.flatMap(t => { const s = sayMath(t).replace(/([.!?])\.(?!\.)/g, '$1').trim(), pu = pickUnits(s); if (pu) return pu; const m = s.match(/^(Step \d+|[A-H])[.:]\s+(.+)$/); if (m) return [m[1] + '.', m[2]];
  const n = s.match(/^(.*\bThe answer is) (.+?)\.?$/); return n ? [n[1], n[2]] : [s]; }).filter(t => /[\p{L}\p{N}]/u.test(t));
const clipCache = new Map();
function clipGet(t){ const id = clipId(t); if (!clipCache.has(id)){ if (clipCache.size > 150) clipCache.clear();
    const p = fetch(`/api/voice/D/${id}.mp3`, { credentials: 'omit' }).then(r => { if (!r.ok) throw new Error('no clip'); return r.blob(); }).then(b => URL.createObjectURL(b)); p.catch(() => clipCache.delete(id)); clipCache.set(id, p); }
  return clipCache.get(id); }
let clipEl = null;
const clipPlayer = () => clipEl || (clipEl = new Audio());
// iPhones only allow sound that starts inside the tap itself, so the tap plays a moment of silence and the clips follow on the same player.
const SILENT = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
const clipSpeed = () => { let v = null; try { v = localStorage.getItem('owl.vrate'); } catch(e){} return v ? { 0.6: 0.75, 0.8: 0.9, 1: 1.05 }[vRate()] : 1; };
// Never start the device's voice next to a clip, not even a silent word: iPhones turn all other sound down while that voice is on, so the
// first second or two of the clip came out quiet (Nehal, 2026-12-29). Only after a clip was missing does the next tap wake that voice (iPhones allow its first word only inside a tap).
let wakeVoice = false;
function clipOpen(){ const a = clipPlayer(); a.onended = a.onerror = null; a.src = SILENT; const p = a.play(); if (p) p.catch(() => {});
  if (wakeVoice){ wakeVoice = false; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch(e){} } }
// Plays the clips in order; live() says if this reading is still wanted; fail() is called when a clip is missing, before anything is heard.
async function clipPlay(units, live, done, fail, begun){
  let urls; try { urls = await Promise.all(units.map(clipGet)); } catch(e){ wakeVoice = true; if (live()) fail(); return; }
  const a = clipPlayer(); if (!live()) return; try { speechSynthesis.cancel(); } catch(e){} if (begun) begun();
  let i = -1; const next = () => { if (!live()) return; if (++i >= urls.length) return done();
    a.onended = () => setTimeout(next, /^(?:Step \d+|[A-H])\.$|The answer is$/.test(units[i]) ? 60 : 320); a.onerror = () => { if (live()) done(); };
    a.src = urls[i]; a.playbackRate = a.defaultPlaybackRate = clipSpeed(); const p = a.play(); if (p) p.catch(() => { if (live()) (i ? done : fail)(); }); };
  next();
}
/* Read a list of texts aloud. The same button stops it, and changes back when the reading ends or the page changes. */
let rdNow = null; // { btn, label, us }: us keeps the utterances alive (Chrome drops their end events otherwise)
function readStop(){ const r = rdNow; rdNow = null; if (r && r.clips) clipPlayer().pause(); try { speechSynthesis.cancel(); } catch(e){} if (r && r.btn && r.btn.isConnected) r.btn.textContent = r.label; }
function readOut(texts, btn, rate = qRate(), device = false){
  const again = rdNow && btn && rdNow.btn === btn; readStop(); if (again) return true;
  const units = !device && voiceOn() ? voiceUnits(texts) : [];
  if (!units.length) return deviceOut(texts, btn, rate);
  const label = btn ? btn.dataset.lab || btn.textContent : '', r = rdNow = { btn, label, clips: true };
  if (btn) btn.textContent = btn.dataset.stop || '⏹ Stop reading';
  clipOpen();
  clipPlay(units, () => rdNow === r, readStop, () => { readStop(); if (!deviceOut(texts, btn, rate)){ if (btn) btn.textContent = 'Read-aloud is not available right now'; return; }
    const d = rdNow; setTimeout(() => { if (d && rdNow === d && !d.on){ readStop(); if (btn && btn.isConnected){ btn.dataset.lab = label; btn.textContent = '🔊 Tap again to listen'; } } }, 3000); });
  return true;
}
// The device's own voice: grades without recordings, and when a recording is missing or the internet is off.
function deviceOut(texts, btn, rate){
  if (!window.speechSynthesis) return false;
  // One sentence at a time: long texts are cut off in some browsers.
  const parts = texts.flatMap(t => splitSents(sayMath(t).replace(/([.!?])\.(?!\.)/g, '$1'))).map(t => t.trim())
    .reduce((o, t) => { const n = o.length - 1; if (n >= 0 && /^(?:Step \d+|[A-H])[.:]$/.test(o[n])) o[n] += ' ' + t; else o.push(t); return o; }, []).filter(t => /[\p{L}\p{N}]/u.test(t)); if (!parts.length) return true;
  try {
    const r = rdNow = { btn, label: btn ? btn.textContent : '', us: parts.map(t => utter(t, rate)) }, end = () => { if (rdNow === r) readStop(); };
    r.us[r.us.length - 1].onend = end; r.us.forEach(u => { u.onerror = end; u.onstart = () => { r.on = true; }; });
    // A device with no voice at all never starts: say so instead of leaving a Stop button.
    setTimeout(() => { if (rdNow === r && !r.on && !voiceList.length){ readStop(); if (btn) btn.textContent = 'This device has no voice for reading aloud'; } }, 4000);
    if (btn) btn.textContent = btn.dataset.stop || '⏹ Stop reading';
    speechSynthesis.resume(); r.us.forEach(u => speechSynthesis.speak(u)); return true;
  } catch(e){ readStop(); return false; }
}
// "Read to me" on an explanation: reads the box it sits in (data-rdbox), step by step, without buttons and stacked-number pictures.
const rdBtn = () => window.speechSynthesis || voiceOn() ? '<button type="button" class="ghost small rdb" data-rd>🔊 Read to me</button>' : '';
function boxTexts(box){
  const c = box.cloneNode(true); c.querySelectorAll('button,svg,.colw,.bpic,[aria-hidden="true"]').forEach(x => x.remove());
  c.querySelectorAll('ol').forEach(ol => [...ol.children].forEach((li, i) => /^Step \d/.test(li.textContent.trim()) || li.prepend(`Step ${i + 1}. `)));
  c.querySelectorAll('p,li,ol,div').forEach(x => { x.before('\n'); x.after('\n'); });
  return c.textContent.split('\n').map(x => x.trim()).filter(Boolean);
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-rd]'), box = b && b.closest('[data-rdbox]');
  if (box && !readOut(boxTexts(box), b)) b.textContent = 'Read-aloud is not available in this browser'; });
addEventListener('pagehide', () => { if (rdNow) readStop(); });
const OWL_TALK = `<div class="owlx"><svg class="owlfig" viewBox="100 124 190 210" aria-hidden="true"><g class="obody"><ellipse cx="195" cy="230" rx="88" ry="96" fill="#a06a47"/><ellipse cx="195" cy="262" rx="54" ry="58" fill="#f3d9b5"/><path d="M158 264q12 10 24 0M200 270q12 10 24 0M170 286q12 10 24 0M204 300q10 8 20 0" stroke="#c99f74" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M118 150 L143 180 L135 132Z M272 150 L247 180 L255 132Z" fill="#a06a47"/><g class="oeyes"><circle cx="160" cy="190" r="34" fill="#fff"/><circle cx="230" cy="190" r="34" fill="#fff"/><circle cx="165" cy="191" r="18" fill="#10262d"/><circle cx="225" cy="191" r="18" fill="#10262d"/><circle cx="172" cy="183" r="7" fill="#fff"/><circle cx="232" cy="183" r="7" fill="#fff"/><circle cx="159" cy="198" r="3" fill="#fff"/><circle cx="219" cy="198" r="3" fill="#fff"/></g><circle cx="160" cy="190" r="35" fill="none" stroke="#10262d" stroke-width="4"/><circle cx="230" cy="190" r="35" fill="none" stroke="#10262d" stroke-width="4"/><circle cx="137" cy="232" r="10" fill="#ff8f7a" opacity=".55"/><circle cx="253" cy="232" r="10" fill="#ff8f7a" opacity=".55"/><path class="ojaw" d="M187 230 L203 230 L195 244Z" fill="#c23a22"/><path d="M184 220 L206 220 L195 234Z" fill="#e8492e"/><path class="owing" d="M115 228 q-30 40 10 80 q20 -40 -10 -80Z" fill="#7a4d32"/><path d="M275 228 q30 40 -10 80 q-20 -40 10 -80Z" fill="#7a4d32"/><path d="M165 318 l-8 10 M175 318 l0 12 M185 318 l8 10 M210 318 l-8 10 M220 318 l0 12 M230 318 l8 10" stroke="#ffb02e" stroke-width="6" stroke-linecap="round"/></g></svg>
  <div class="owlside"><p class="owlbub" id="obub" role="status">Hi! I'm your Owlmark owl. Tap play and I'll teach you this lesson.</p><div class="orow"><button class="sun" type="button" id="oplay">▶︎ Watch the owl explain</button><span class="ospd" role="group" aria-label="Voice speed">${VRATES.map(v => `<button type="button" class="ghost" data-vr="${v}">${v}x</button>`).join('')}</span></div></div></div>`;
// What the owl says on lesson page 1: [the part it points at, its words].
function owlLines(L){
  const lines = [[app.querySelector('.lhook'), L.hook]];
  if (L.cap) lines.push([app.querySelector('.lcap'), L.cap]);
  lines.push([app.querySelector('.lesson h4'), 'Here is how to do it.']);
  app.querySelectorAll('.lsteps li').forEach((li, i) => lines.push([li, `Step ${i + 1}. ${li.textContent}`]));
  if (L.tip) lines.push([app.querySelector('.ltip'), `Owl tip! ${L.tip}`]);
  return lines;
}
function owlTalk(L){
  const box = app.querySelector('.owlx'), bub = document.getElementById('obub'), btn = document.getElementById('oplay'); if (!box) return;
  const sy = window.speechSynthesis, clean = sayMath;
  const lines = owlLines(L);
  let k = -1, on = false, timer = 0, tok = 0, mute = false, fails = 0;
  const lit = el => { app.querySelectorAll('.lnow').forEach(x => x.classList.remove('lnow')); if (el){ el.classList.add('lnow'); } };
  const stop = (done) => { on = false; tok++; clearTimeout(timer); if (sy) sy.cancel(); if (clipEl) clipEl.pause(); box.classList.remove('talking'); lit(null);
    btn.textContent = done ? '↻ Watch again' : '▶︎ Keep going'; if (done){ k = -1; bub.textContent = 'Now tap "Next: Watch me" to see me solve one!'; } };
  const next = () => { if (!on || !document.body.contains(box)) return; k++;
    if (k >= lines.length) return stop(true);
    const [el, t] = lines[k], say = clean(t); bub.textContent = t; lit(el);
    if (el && el.getBoundingClientRect().bottom > innerHeight) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const my = ++tok, quiet = () => { box.classList.add('talking'); timer = setTimeout(() => { if (my !== tok) return; box.classList.remove('talking'); next(); }, 1400 + say.length * 70); };
    const device = () => { if (sy && !mute){ const u = utter(say); let began = false; u.pitch = 1.15;
      u.onstart = () => { began = true; fails = 0; if (my === tok) box.classList.add('talking'); };
      u.onend = () => { if (my !== tok) return; box.classList.remove('talking'); timer = setTimeout(next, 600); };
      u.onerror = () => { if (my === tok && !began){ clearTimeout(timer); quiet(); } };
      // Another app (dictation, a call) can leave the browser's speech queue paused or stuck: clear it first.
      if (sy.speaking || sy.pending) sy.cancel(); sy.resume(); sy.speak(u);
      // Speech did not start: show this part as a caption and try the voice again on the next part.
      // Only after 3 misses in a row (no voice on this device) stay on captions until play is pressed again.
      timer = setTimeout(() => { if (my === tok && !began){ if (++fails >= 3) mute = true; sy.cancel(); quiet(); } }, 2500); }
    else quiet(); };
    const units = voiceOn() ? voiceUnits([t]) : [];
    if (!units.length) return device();
    clipPlay(units, () => on && my === tok && document.body.contains(box), () => { box.classList.remove('talking'); timer = setTimeout(next, 500); }, device, () => box.classList.add('talking')); };
  const spd = () => box.querySelectorAll('[data-vr]').forEach(b => { const on2 = +b.dataset.vr === vRate(); b.classList.toggle('on', on2); b.setAttribute('aria-pressed', on2); });
  box.querySelectorAll('[data-vr]').forEach(b => b.onclick = () => { try { localStorage.setItem('owl.vrate', b.dataset.vr); } catch(e){} spd(); }); spd();
  btn.onclick = () => { if (on) return stop(false); on = true; mute = false; fails = 0; btn.textContent = '⏸ Pause'; if (k >= 0) k--; if (voiceOn()) clipOpen(); next(); };
}
/* Lesson series: a topic that bundles several skills has extra parts (L.parts), each a full two-page lesson with its own
   title and an optional pattern (re) that points the practice set at that part's questions. Each time a child starts
   practice from a lesson, the next part comes up the following time (saved per child, per topic). */
const lessonParts = L => L ? [L, ...(L.parts || [])] : [];
const lpKey = id => `owl.lpart.${st.kid || 'guest'}.${bankKey()}.${id}`;
const lpNext = id => { const n = lessonParts(lessonOf(id)).length; let v = -1; try { v = +localStorage.getItem(lpKey(id)); if (!isFinite(v) || localStorage.getItem(lpKey(id)) === null) v = -1; } catch(e){} return n ? (v + 1) % n : 0; };
let curPart = null; // { id, i, re } of the lesson part the current topic set follows
// Owl Notes (/owl-notes/): printable study notes for Kindergarten to grade 8 math and reading, and science from grade 3; keys match the topic ids.
const OWL_NOTE_IDS = Object.fromEntries(Object.entries({
  'math-K': 'count seq cmp teen facts word ten shapes build meas data', 'math-1': 'count pv cmp more facts three addsub2 word eq time money len data shapes frac',
  'math-2': 'pv cmp more skip even facts add100 add1000 word eq arrays time money len perim data shapes frac',
  'read-K': 'rhyme sounds parts snd letters words spell sight meaning listen fo caps', 'read-1': 'rhyme snd parts vowels digraph longv dec spell sight endings opp group story info fo caps gram',
  'read-2': 'syn ant ctx afx fig vt dec spell story poetry info author caps gram',
  'math-3': 'mult div unk facts props multi pv round x10 addsub est unit equiv cmpf nline whole area perim time liquid mass graphs lineplot quad equal lines pat meas fracset',
  'math-4': 'pv round facts mult div est multi eq factors pat equiv cmpf dec addf multf angles area conv timemoney data addsub shapes compare triarea',
  'read-3': 'story theme poetry fig main struct author ctx words roots punct gram revise research cite essay narr media sent', 'read-4': 'story theme poetry fig main struct author ctx words roots punct gram revise research cite essay narr media',
  'math-5': 'pv round mult div decas decmd fdiv1 addf multf divf multi ooo pat vol area shapes coord conv money data pct pow10',
  'math-6': 'rat abs int intmd frmd decmd multi gcf exp fdp ratio rate pct expr equiv eq ineq coord area vol stats plots div twovar circgraph decas statq mad ratmodel density nets',
  'math-7': 'ops conv word exp expr eq ineq prop propr propw pct units area circle scale cyl stats sample graphs prob tri angles urate prism volps comp pcterr simul',
  'math-8': 'irr exp sci ooo prob poly eq ineq roots slope lineq sys func scatter pyth angles trans sim volcs twoway fmodel drawtri pyth3 judge',
  'read-5': 'story theme poetry fig main author ctx words roots punct gram revise research struct cite essay narr accounts media', 'read-6': 'story theme poetry fig main author ctx words roots punct gram revise research rhet cite essay narr ideas media', 'read-7': 'story theme poetry fig main author ctx words roots punct gram revise research rhet cite essay narr ideas media', 'read-8': 'story theme poetry fig main author ctx words roots punct gram revise research rhet cite essay narr media',
  'sci-3': 'forces motion magnets lifecycle groups traits fossils survive weather climate inquiry energy lightheat sources gravity stars sun matter water plants sorting seasons sky soil land res food parts mix year sound senses wcycle machines circuits body particles spheres impact',
  'sci-4': 'speed etransfer waves light structures senses layers erosion maps resources inquiry matter magnets changes sound heat sky space rocks natural flowers inherit cycles foodchain living wcycle weather circuits mix forces seasonsky webs machines lightrays planets ocean body impact spheres',
  'sci-5': 'matter mix force circuit light sky water land eco adapt part grow spheres stars nos organs plants solar rocks energy states wx design classify traits gcells microbes static sound kinetic motion change seasons moon plates fuels protect past',
  'sci-6': 'cells body repro growth wcycle airmass climate impact thermal kinetic soil ocean atmos sheds machines circuits mixsol biomes mitosis',
  'sci-7': 'atoms react conserve states photo popul cycles biodiv rocks plates resources',
  'sci-8': 'forces fields energy waves genes natsel evid moon solar strata motion density ptable etrans light stars cellorg practice heredity engineer systems sound lenses static germs acids interior',
  'soc-8': 'colonies revcause revwar constitution principles republic courts jackson west sectional civilwar recon reform immigration religion arts inventions economy enterprise geo',
  'civ-8': 'origins ideas independence framing branches elections citizens participate amend court powers mass press media'
}).map(([k, v]) => [k, new Set(v.split(' '))]));
// Social studies follows each state's own course, and these sets have a note for every topic: subject key → [state in the address, grades].
const OWL_NOTE_STATES = { soc: ['colorado', '7'], socde: ['delaware', '45678'], socfl: ['florida', '7'], socga: ['georgia', '8'], socin: ['indiana', '5'], socky: ['kentucky', '58'], socla: ['louisiana', '345678'], socmd: ['maryland', '8'], socmi: ['michigan', '58'], soctn: ['tennessee', '678'], socva: ['virginia', '47'], socwi: ['wisconsin', '48'] };
for (const [s, [, gs]] of Object.entries(OWL_NOTE_STATES)) for (const g of gs) OWL_NOTE_IDS[`${s}-${g}`] = { has: () => true };
const notesHref = (subj, g) => { const S = OWL_NOTE_STATES[subj]; return '/owl-notes/' + (S && S[1].includes(g) ? S[0] + '-' : '')
  + `${g === 'K' ? 'kindergarten' : 'grade-' + g}-${subj === 'math' ? 'math' : subj === 'sci' ? 'science' : /^soc/.test(subj) ? 'social-studies' : subj === 'civ' ? 'civics' : 'reading'}`; };
// The address of a topic's note. A science topic that grades 6 to 8 share has its note in one grade (t.ng, items/s68-share.js).
// Two grade 8 topics share a note with a wider topic: comparing functions (func) and congruent shapes (trans).
const NOTE_FOR = { 'math-2': { rows: 'arrays' }, 'math-8': { compf: 'func', congr: 'trans' } };
const owlNote = id0 => { const s = OWL_NOTE_IDS[`${st.subject}-${st.grade}`], id = (NOTE_FOR[`${st.subject}-${st.grade}`] || {})[id0] || id0; if (s && s.has(id)) return `${bkey(st.grade)}-${id}`;
  const t = st.subject === 'sci' && topicsFor().find(x => x.id === id), o = t && t.ng && OWL_NOTE_IDS[`sci-${t.ng}`]; return o && o.has(id) ? `S${t.ng}-${id}` : ''; };
const pics = o => `${o.jl ? `<div class="bpic">${jumpsSvg(o.jl.start, o.jl.jumps, o.jl.jumps.length - 1, o.jl.time, o.jl.time ? 'min' : '')}</div>` : ''}${o.pic ? `<div class="lpic${o.mono ? ' mono' : ''}${o.txt || (!o.mono && o.pic.some(l => /[A-Za-z]{3}/.test(l)) && !o.pic.some(l => /\p{Extended_Pictographic}/u.test(l))) ? ' txt' : ''}" aria-hidden="true">${o.pic.map(r => `<div>${esc(r)}</div>`).join('')}</div>` : ''}${o.cap ? `<p class="lcap">${esc(o.cap)}</p>` : ''}${o.fig && figs[o.fig.k] ? `<div class="fig">${figs[o.fig.k](o.fig)}</div>` : ''}`;
function showLesson(id, start, page = 1, pi = null){
  readStop();
  const L0 = lessonOf(id), t = topicsFor().find(x => x.id === id); if (!L0 || !t) return start && start();
  const PL = lessonParts(L0), NP = PL.length; if (pi === null) pi = curPart && curPart.id === id && !start ? curPart.i : lpNext(id); pi = Math.max(0, Math.min(NP - 1, pi));
  const L = PL[pi], partTitle = NP > 1 ? (L.title || (pi === 0 ? 'The basics' : '')) : '';
  focusMode(true);
  const head = `<p class="note" style="margin:0">Lesson · ${esc(gname(st.grade))} ${esc(SUBJ[st.subject].name.toLowerCase())}  · page ${page} of 2</p><h3 class="wq">${esc(t.name)}${partTitle && page === 2 ? `<span class="lpt">Lesson ${pi + 1} of ${NP}: ${esc(partTitle)}</span>` : ''}</h3>${owlNote(id) ? `<p class="note onlink"><a href="/owl-notes/#${esc(owlNote(id))}" target="_blank" rel="noopener">📒 Owl Note for this skill</a> <span>one page to review and print</span></p>` : ''}${NP > 1 && page === 1 ? `<div class="lparts" role="group" aria-label="Lesson parts"><span class="lplab">Lessons in this topic<small>Tap one to switch lessons.</small></span>${PL.map((x, k) => `<button type="button" class="ghost${k === pi ? ' on' : ''}" data-lp="${k}" aria-pressed="${k === pi}">${k + 1}. ${esc(x.title || (k === 0 ? 'The basics' : 'Part ' + (k + 1)))}</button>`).join('')}</div>` : ''}${page === 2 && ['K', '1', '2'].includes(String(st.grade)) && window.speechSynthesis ? '<button class="ghost" type="button" id="lsay" style="margin:6px 0">🔊 Read this page to me</button>' : ''}`;
  if (page === 1){
    app.innerHTML = `<div class="lesson">${head}
      ${OWL_TALK}
      <div class="lhook"><span class="lem" aria-hidden="true">${L.emoji || '💡'}</span><p>${esc(L.hook)}</p></div>
      ${pics(L)}
      <h4>How to do it</h4><ol class="lsteps">${L.steps.map(x => x.replace(/^Step \d+:\s*/i, '')).map(x => `<li>${esc(x.charAt(0).toUpperCase() + x.slice(1))}</li>`).join('')}</ol>
      ${L.tip ? `<p class="ltip">🦉 <b>Owl tip:</b> ${esc(L.tip)}</p>` : ''}
      <div class="row-b" style="margin-top:18px"><button class="sun" type="button" id="lnext">Next: Watch me</button><button class="ghost" type="button" id="lback">Back</button></div></div>`;
    document.getElementById('lnext').onclick = () => showLesson(id, start, 2, pi);
    app.querySelectorAll('[data-lp]').forEach(b => b.onclick = () => showLesson(id, start, 1, +b.dataset.lp));
    owlTalk(L);
  } else {
    const W = L.watch, ex = L.ex, ch = ex && L.wrong ? [ex.a, ...L.wrong] : null;
    // Shuffle the check choices with a fixed seed so they stay put on re-render.
    const order = ch ? ch.map((_, i) => i).sort((a, b) => ((a * 7 + id.length * 3) % ch.length) - ((b * 7 + id.length * 3) % ch.length)) : [];
    app.innerHTML = `<div class="lesson">${head}
      ${W ? [].concat(W).map((w, i) => `<h4>${i ? '👀 Another example' : '👀 Watch me'}${w.title ? `: ${esc(w.title)}` : ''}</h4><p class="lq">${esc(w.q)}</p>${w.board ? boardHtml(w.board) : `${pics(w)}<ol class="lsteps">${w.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`}${w.careful ? `<p class="lcare"><span class="bem" aria-hidden="true">⚠️</span> <b>Be careful:</b> ${esc(w.careful)}</p>` : ''}<p class="lans">✅ ${esc(w.a)}</p>`).join('') : ''}
      ${ch ? `<div class="lex lturn"><h4 style="margin:0 0 6px">✏️ Your turn</h4><p>${esc(ex.q)}</p><div class="lchk" role="group" aria-label="Choices">${order.map((o, k) => `<button type="button" class="ghost" data-lc="${o}">${String.fromCharCode(65 + k)}. ${esc(ch[o])}</button>`).join('')}</div><div id="lfb" role="status" data-rdbox></div></div>` : ''}
      <div class="row-b" style="margin-top:18px">${start ? `<button class="sun" type="button" id="lgo" ${ch ? 'hidden' : ''}>Start practice questions</button>` : ''}<button class="ghost" type="button" id="lprev">Back to page 1</button></div></div>`;
    let tries = 0;
    app.querySelectorAll('[data-lc]').forEach(b => b.onclick = () => {
      const ok = b.dataset.lc === '0', fb = document.getElementById('lfb'); tries++;
      b.classList.add(ok ? 'right' : 'wrong');
      if (ok || tries >= 2){ fb.innerHTML = `${ok ? (tries > 1 ? '👏 <b>You got it on the second try!</b>' : '🎉 <b>You got it!</b>') : `<b>The answer is ${esc(ex.a)}.</b>`} ${whyHtml(ex.why)}<span class="rdrow">${rdBtn()}</span>`; app.querySelectorAll('[data-lc]').forEach(x => { x.disabled = true; if (x.dataset.lc === '0') x.classList.add('right'); if (x.classList.contains('wrong')) x.classList.add('was'); });
        const g = document.getElementById('lgo'); if (g){ g.hidden = false; g.focus(); } }
      else fb.innerHTML = '<b>Not quite.</b> Look back at the steps and try again.';
    });
    document.getElementById('lprev').onclick = () => showLesson(id, start, 1, pi);
  }
  const g = document.getElementById('lgo'); if (g) g.onclick = () => { curPart = { id, i: pi, re: L.re ? new RegExp(L.re, 'i') : null }; if (NP > 1) try { localStorage.setItem(lpKey(id), pi); } catch(e){} start(); };
  // K-2: read the lesson page aloud (hook, picture labels, steps, examples, the "Your turn" question and its choices).
  const say = document.getElementById('lsay');
  if (say) say.onclick = () => {
    const parts = [...app.querySelectorAll('.lesson h3, .lhook p, .lpic div, .lcap, .lesson h4, .lsteps li, .ltip, .lq, .lcare, .lturn > p, [data-lc]')].flatMap(e => e.matches('li') ? boxTexts(e) : [e.textContent]);
    readOut(parts, say, vBase()); };
  const bk = document.getElementById('lback'); if (bk) bk.onclick = () => render();
  goPractice();
}
/* Weekly practice plan (Family plan): 36 weeks, three practice days a week. Progress is kept on this device per child. */
const PLANS = window.OWL_PLANS || {};
const bankKey = () => Object.keys(BANK).find(x => BANK[x] === bank);
const planFor = (key, s) => PLANS[`${key}~${s}`] || PLANS[key]; // a state with its own topic list has its own plan, e.g. 'S3~FL'
const planOf = () => planFor(bankKey(), curState());
const plKey = () => `owl.plan.${st.kid || 'guest'}.${bankKey()}`;
function plGet(){ let v = null; try { v = JSON.parse(localStorage.getItem(plKey())) || null; } catch(e){} if (v && v.v !== 2 && PLANS.schoolStart){ v = { ...v, start: PLANS.schoolStart(), shift: 0, v: 2 }; plSet(v); } return v; }  // older plans started at week 1 on the start day
function plSet(v){ try { v ? localStorage.setItem(plKey(), JSON.stringify({ ...v, at: Date.now() })) : localStorage.removeItem(plKey()); syncMark(plKey()); } catch(e){} }
let planWeek = null;
// This week of the plan: the school-year week for today, plus any shift the parent chose ("Make this our week").
function planNow(sv, pl){ const c = PLANS.current(sv.start, pl.weeks.length), sh = sv.shift || 0; return sh ? { ...c, n: Math.max(1, Math.min(pl.weeks.length, c.n + sh)) } : c; }
const newPlan = () => ({ start: PLANS.schoolStart(), done: {}, shift: 0, v: 2 });
const dayLabel = d => d.test === 'full' ? 'Full-length practice test' : (d.test === 'sample' ? 'Mixed review of the last 4 weeks' : (d.review ? 'Review: ' : '') + ((topicsFor().find(t => t.id === d.topic) || {}).name || d.topic));
// The day the plan picks up again after a school break ("January 4").
const brkBack = (pl, start, n) => { const w = PLANS.schedule(pl, start).weeks[n - 1]; return w && w.mon ? new Date(w.mon).toLocaleDateString(undefined, { month: 'long', day: 'numeric' }) : ''; };
function planHtml(){
  const pl = planOf(); if (!pl) return '';
  const head = '<h3 class="sech" style="margin-top:28px">Weekly practice plan';
  if (!family()) return `${head} <em class="lv m">Paid plan</em></h3><p class="note">36 weeks (a full school year) with one theme a week and three short practice days, including full-length tests before the fall, winter and spring ${ccMode() || st.subject === 'sci' ? 'testing seasons' : 'FAST windows'}.</p>`;
  const sv = plGet(), c0 = PLANS.current(PLANS.schoolStart(), pl.weeks.length), back = c0.brk && brkBack(pl, PLANS.schoolStart(), c0.n);
  if (!sv && back) return `${head}</h3><p class="note"><b>${esc(c0.brk)}:</b> no practice planned right now. ${fam.kidMode ? 'Your plan starts' : 'The plan starts'} at week ${c0.n} on ${back}, when school is back. It has one theme a week and three short practice days, each with a quick lesson first.</p><button class="ghost" type="button" id="plstart">See what comes next</button>`;
  if (!sv && fam.kidMode) return `${head}</h3><p class="note">Your plan has one theme a week and 3 short practice days. Each day starts with a quick lesson, then ${PLAN_DAY_N} questions. You'll start at week ${PLANS.current(PLANS.schoolStart(), pl.weeks.length).n}, right where your class is this year.</p><button class="sun" type="button" id="plstart">Start my plan</button>`;
  if (!sv) return `${head}</h3><p class="note">36 weeks (a full 180-day school year), one theme a week, three short practice days (about 15 minutes each). Full-length practice tests come in weeks 3, 15 and 32, ahead of the fall, winter and spring ${ccMode() || st.subject === 'sci' ? 'testing seasons' : 'FAST windows'}. The plan follows the school calendar: it pauses for Thanksgiving and winter break, and three-day-weekend weeks and Halloween week are light, with one short set. The plan follows the school year, so starting today puts your child at week ${PLANS.current(PLANS.schoolStart(), pl.weeks.length).n}. You can move to an earlier or later week any time.</p><button class="ghost" type="button" id="plstart">Start the weekly plan</button>`;
  const now = planNow(sv, pl), cur = now.n, w = planWeek || cur, wk = PLANS.schedule(pl, sv.start).weeks[w - 1], light = wk.kind === 'light';
  const when = wk.mon ? new Date(wk.mon).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
  return `${head} · Week ${w} of ${pl.weeks.length}${w === cur ? (now.brk ? ' (after the break)' : ' (this week)') : ''}</h3>
    ${now.brk && !planWeek ? `<p class="note"><b>${esc(now.brk)}:</b> no practice planned right now. Enjoy the break! Week ${cur} starts${when ? ' on ' + when : ' when school is back'}. ${fam.kidMode ? 'You can' : 'Your child can'} start early, but there is no need to.</p>` : ''}
    <p style="margin:0 0 8px"><b>${esc(wk.title)}</b>${when ? ` <span class="note">· week of ${when}</span>` : ''}</p>
    ${light ? `<p class="note"><b>Light week (${esc(wk.why)}).</b> Day 1 is plenty this week; days 2 and 3 are optional.</p>` : ''}
    <ol class="pdays">${wk.days.map((d, i) => { const dn = sv.done[`${w}-${i}`]; return `<li class="${dn ? 'ok' : ''}"><span class="pd">${dn ? '✓ ' : ''}Day ${i + 1}${light && i ? ' (optional)' : ''}</span><span class="pl">${esc(dayLabel(d))}${i === 1 && d.topic && d.topic === wk.days[0].topic ? ', second set' : ''}${d.test === 'full' ? '' : ` · ${PLAN_DAY_N} questions`}</span>${dn ? doneOn(dn) : ''}<span class="row-b">${d.topic && !d.review && lessonOf(d.topic) && !(i && wk.days[0].topic === d.topic) ? `<button type="button" class="ghost" data-lesson="${esc(d.topic)}">📘 Lesson</button>` : ''}<button type="button" class="${dn || now.brk ? 'ghost' : 'sun'}" data-pday="${i}">${dn ? 'Do again' : now.brk && w >= cur ? 'Start early' : 'Start'}</button></span></li>`; }).join('')}</ol>
    <div class="row-b"><button class="ghost" type="button" data-pw="-1" ${w > 1 ? '' : 'disabled'}>Previous week</button><button class="ghost" type="button" data-pw="1" ${w < pl.weeks.length ? '' : 'disabled'}>Next week</button>${w !== cur ? '<button class="ghost" type="button" data-pw="0">Back to this week</button><button class="ghost" type="button" id="plhere">Make this our week</button>' : ''}${fam.kidMode ? '' : '<button class="ghost" type="button" id="plreset">Reset plan</button>'}</div>
    ${fam.kidMode ? '' : '<p class="note"><small>Previous and Next week only look back or ahead. "Make this our week" moves the plan to the week shown, to repeat or skip a week. "Reset plan" goes back to this week of the school year and clears the plan checkmarks; scores and skill levels are kept.</small></p>'}`;
}
// A benchmark code (MA.3.FR.1.2, ELA.4.R.1.1) as a parent-friendly skill: the topic that practices it.
// A standard can belong to two skills (commas and grammar): with the child's results at hand, take the one missed most lately.
function codeTopic(key, code, all){
  const ts = (TOPICS[key] || []).filter(t => (t.codes || []).includes(code)); if (ts.length < 2 || !all) return ts[0];
  const miss = {}; for (const x of all) if (SUBJ[subjOfResult(x)].pre + x.grade === key && x.t0 > Date.now() - 56 * 864e5){ const m = String(x.mode);
    if (m.startsWith('topic:') && !m.startsWith('topic:sim-')) miss[m.slice(6)] = (miss[m.slice(6)] || 0) + (x.n || 0) - (x.got || 0); else for (const [id, v] of Object.entries(x.tops || {})) miss[id] = (miss[id] || 0) + v[1] - v[0]; }
  return ts.reduce((a, t) => (miss[t.id] || 0) > (miss[a.id] || 0) ? t : a);
}
function skillOf(code, kid){
  const m = /^(MA|ELA)\.(K|\d)\./.exec(code || ''); if (!m) return { name: code };
  const subject = m[1] === 'MA' ? 'math' : 'read', g = m[2], key = SUBJ[subject].pre + g, t = codeTopic(key, code, kid && fam.hist[kid.id]);
  return t ? { name: t.name, subject, g, id: t.id } : { name: code };
}
// Missed codes as a short list of skill names (one per topic), each a button that starts that topic set.
function skillLinks(codes, kid, max = 4){
  const seen = new Set(), out = [];
  for (const c of codes){ const k = skillOf(c, kid), key = k.id ? k.subject + k.g + k.id : k.name; if (seen.has(key)) continue; seen.add(key); out.push(k); if (out.length >= max) break; }
  // The comma stays with its link: a line never starts with one.
  return out.map(k => k.id ? `<button type="button" class="linkish" data-do="topic" data-id="${esc(kid ? kid.id : '')}" data-s="${k.subject}" data-g="${k.g}" data-t="${k.id}">${esc(k.name)}${kid && k.g !== kid.grade ? ` <small>(${k.g === 'K' ? 'Kindergarten' : 'Grade ' + k.g})</small>` : ''}</button>` : esc(k.name)).map((h, i, l) => `<span class="skl">${h}${i < l.length - 1 ? ',' : ''}</span>`).join(' ');
}
// Parent page: who is practicing? "kid" saves to the child's progress; "me" is a parent preview that saves nothing.
// Asked once per browser session for each child, and shown (with a switch) at the top of the child's page.
const whoIs = id => { try { return sessionStorage.getItem('owl.who.' + id) || ''; } catch(e){ return ''; } };
const whoSet = (id, v) => { try { sessionStorage.setItem('owl.who.' + id, v); } catch(e){} };
const pvFor = id => fam.state === 'in' && !fam.kidMode && id && whoIs(id) === 'me' ? 1 : 0;
// In-page yes/no question. Browser pop-ups (window.confirm) can be blocked or hidden, which made buttons look dead.
let askOk = false;
function askYes(title, text, yes, no, then){
  const d = document.createElement('div'); d.className = 'whoask'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="whobox"><h3>${esc(title)}</h3><p class="note">${esc(text)}</p><button class="sun" type="button" data-y="1">${esc(yes)}</button><button class="ghost" type="button" data-y="">${esc(no)}</button></div>`;
  document.body.appendChild(d);
  const close = () => { d.remove(); document.removeEventListener('keydown', key); }, key = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', key);
  d.querySelectorAll('button').forEach(b => b.onclick = () => { close(); if (b.dataset.y){ askOk = true; try { then(); } finally { askOk = false; } } });
  d.querySelector('button.ghost').focus();
}
function whoAsk(k, then){
  if (fam.kidMode || !k || whoIs(k.id)) return false;
  const d = document.createElement('div'), nk = esc(k.nick); d.className = 'whoask'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Who is practicing?');
  d.innerHTML = `<div class="whobox"><h3>Who is practicing right now?</h3><p class="note">Practice started from this page counts as ${nk}'s work: it changes ${nk}'s scores, plan and skill levels.</p>
    <button class="sun" type="button" data-w="kid">${nk} is practicing<small>Save it to ${nk}'s progress</small></button>
    <button class="ghost" type="button" data-w="me">I'm a parent, just looking<small>Preview only. Nothing is saved.</small></button>
    <button class="linkbtn" type="button" data-w="">Cancel</button></div>`;
  document.body.appendChild(d);
  d.querySelectorAll('button').forEach(b => b.onclick = () => { d.remove(); if (b.dataset.w){ whoSet(k.id, b.dataset.w); then(); } });
  d.querySelector('button').focus();
  return true;
}
function startTopic(id, day){
  resumeAsk = false; st.preview = pvFor(st.kid);
  st.mode = 'topic'; st.topic = id; st.daily = 0; st.chk = {}; st.try1 = {}; st.planDay = day || null;
  st.started = true; jotReset(); st.t0 = Date.now(); st.seq = topicSeq(topicOf()); lvStart(() => { save(); render(); goPractice(); });
}
// Free plan: 3 quick samples per child (or guest device) per subject per day. Family is unlimited.
const SAMPLE_CAP = 3;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const capKey = () => `owl.samples.${st.kid || 'guest'}.${st.subject}.${today()}`;
function samplesToday(){
  let n = 0; try { n = +localStorage.getItem(capKey()) || 0; } catch(e){}
  if (st.kid){ const d0 = new Date(); d0.setHours(0, 0, 0, 0); const h = (fam.hist[st.kid] || []).filter(x => x.mode === 'sample' && x.t0 >= +d0 && subjOfResult(x) === st.subject).length; n = Math.max(n, h); }
  return n;
}
const sampleCapped = () => !family() && samplesToday() >= SAMPLE_CAP;
function startTest(mode, day){
  resumeAsk = false; st.preview = pvFor(st.kid);
  if (mode === 'sample' && !family()){ if (sampleCapped()) { render(); return; } try { localStorage.setItem(capKey(), samplesToday() + 1); syncMark(capKey()); } catch(e){} }
  st.mode = mode; st.daily = 0; st.planDay = day || null; st.wn = mode === 'weekly' && day ? PLAN_DAY_N : null;
  st.started = true; jotReset(); st.pre = 1; st.t0 = Date.now(); st.seq = []; st.tl = null; st.part2 = 0; st.partAsk = 0; tlReset(); save(); setup(st.grade); st.wq = null; st.lvN = 0; if (mode === 'weekly') wkStart(thinWarm(wkPlan()));
  lvReady(0, () => { if (!st.seq.length) extend(); save(); render(); goPractice(); });
}
let st = null; st = load() || fresh();
const hadOpen = !!(st && st.started && !st.done && !st.kid);
if (!SUBJ[st.subject]) st.subject = 'math';
function homeOf(id){ try { const k = id && (fam.kids || []).find(x => x.id === id); return k ? k.state || '' : undefined; } catch(e){ return undefined; } } // undefined: the family is not loaded yet
function fresh(g, kid, subject){ return { kid: kid || null, home: homeOf(kid), subject: subject || (st && st.subject) || 'math', grade: g || '3', mode:'sample', started:false, i:0, ans:{}, seq:[], done:false, t0:0, t1:0 }; }
// Each browser tab remembers which child it belongs to (tabKid), because KEY is shared by all tabs: with two children in two tabs, a
// refresh used to open whichever child had tapped last.
function load(){ try { const s = JSON.parse(localStorage.getItem(KEY)), me = sessionStorage.getItem('owl.tab'); if (me && !(s && s.kid === me)){ const w = JSON.parse(localStorage.getItem('owl.wip.' + me)); if (w && w.kid === me && w.started && !w.done) return w; } return s; } catch(e){ return null; } }
var svAt = 0; // when this tab last saved
function save(){ if (document.hidden && tabNewer()) return; lvPre(); svAt = Date.now(); try { sessionStorage.setItem('owl.tab', st.kid || ''); localStorage.setItem(KEY, JSON.stringify(st)); if (st.kid) wipCloud(); if (st.kid) wipOpen(st) ? localStorage.setItem(WIPK + st.kid, JSON.stringify({ ...st, sv: svAt })) : localStorage.removeItem(WIPK + st.kid); } catch(e){} qaCount(); }
/* The same test open in two tabs: the tab that comes to the front takes over what the other one saved, so neither writes older answers
   over newer ones, and a test finished in one tab is not open in the other. The start time moves when the clock waits, so a test is
   known by its first questions. */
function tabNewer(){
  if (!st || !st.kid || !wipOpen(st) || !(st.seq || []).length) return null;
  const same = o => o && o.kid === st.kid && o.subject === st.subject && o.mode === st.mode && o.grade === st.grade && (o.seq || []).slice(0, 3).join() === st.seq.slice(0, 3).join();
  try { const w = JSON.parse(localStorage.getItem(WIPK + st.kid)); if (w) return same(w) && w.sv > svAt ? w : null; const o = JSON.parse(localStorage.getItem(KEY)); return o && o.done && same(o) ? o : null; } catch(e){ return null; }
}
const tabCatch = () => { if (document.hidden) return; const n = tabNewer(); if (!n) return; st = n; save(); render(); };
document.addEventListener('visibilitychange', tabCatch); addEventListener('focus', tabCatch); // first in line: before anything else saves
/* One browser holds one sign-in for all its tabs. When someone else signs in (or out) in another tab, this tab follows at once, but
   never in the middle of a practice or its score report: then it waits until the practice is closed. */
let sessNew = false; const sessSay = () => fam.state === 'in' ? (fam.kidMode ? (fam.kids[0] || {}).id || 'kid' : 'parent') : 'out';
const sessBusy = () => { const p = document.getElementById('practice'); return !!(st && st.started && !st.done) || !!(p && p.classList.contains('on')); };
function sessFollow(){ if (sessNew && !sessBusy()){ sessNew = false; loadFam(); } }
addEventListener('storage', e => { if (e.key !== 'owl.sess' || !e.newValue || fam.state === 'loading') return; sessNew = e.newValue !== sessSay(); sessFollow(); });
/* An unfinished practice follows the child to another device, only when the parent turned that on for the child (k.carry, Account, Children). owl.wipc.<kid>.s holds { sv: time of the last answer or
   move, sig: which test, s: the practice, or null once it is finished or discarded } and syncs like other progress, newest wins. Typed
   writing, scratch notes and highlights never go into it: they stay on the device where they were made (wipSlim). A different
   unfinished practice on the other device is left alone. The server deletes it 30 days after the last change. */
const wipcKey = kid => `owl.wipc.${kid}.s`, wipSig = o => o && (o.seq || []).length ? [o.subject, o.grade, o.mode, o.topic || '', o.daily || 0, o.seq[0]].join('|') /* only the first question: the ones after it depend on the answers */ : '';
const wipcGet = kid => { try { return JSON.parse(localStorage.getItem(wipcKey(kid))); } catch(e){ return null; } };
const typedAns = v => typeof v === 'string' && v.length > 24;
function wipSlim(o){ const { sig, tl, wp, wpOpen, ...s } = o; s.ans = Object.fromEntries(Object.entries(o.ans || {}).filter(([id, v]) => !(typedAns(v) || (byId[id] && (byId[id].type === 'write' || byId[id].rubric))))); return s; }
// What counts as a step forward: a new or changed answer, a checked question, or another question on the screen. Opening the page again does not,
// or an old copy on one device would win over newer work on the other.
const wipProg = o => JSON.stringify([wipSig(o), o.i, o.ans, o.chk || 0, o.part2 || 0, o.try1 || 0]);
function wipCloud(){
  if (st.preview || !syncOn() || !(kidById(st.kid) || {}).carry) return;
  const key = wipcKey(st.kid), c = wipcGet(st.kid), put = v => { localStorage.setItem(key, JSON.stringify(v)); syncMark(key); };
  if (wipOpen(st)){ if (st.pre || !(st.seq || []).length) return; const s = wipSlim(st); if (c && c.s && wipProg(c.s) === wipProg(s)) return; put({ sv: Date.now(), sig: wipSig(st), s }); return; }
  if (!c || !c.s) return; let was = null; try { was = JSON.parse(localStorage.getItem(WIPK + st.kid)); } catch(e){}
  if (c.sig === wipSig(was) || c.sig === wipSig(st))put({ sv: Date.now(), sig: c.sig, s: null });
}
let wipGone = false;
// Another device has gone further (or has finished): bring that here. Returns true when the screen was drawn again.
function wipTake(kid){
  if (!(kidById(kid) || {}).carry) return false;
  const c = wipcGet(kid), cur = wipOf(kid), here = st.kid === kid, same = cur && wipSig(cur) === (c && c.sig); if (!c || (cur && !same)) return false;
  const on = st.started && document.getElementById('practice').classList.contains('on');
  if (!c.s){ if (!cur) return false; localStorage.removeItem(WIPK + kid); if (!here) return false; st = fresh(st.grade, kid); save(); if (on){ practiceOn(false); wipGone = true; setTimeout(() => { wipGone = false; }, 20000); } route(); render(); return true; }
  if (here && !cur && on) return false; // a score report is on the screen: later, when it is closed
  const mine = cur ? cur.ans || {} : {}, s = { ...c.s, kid, ans: { ...Object.fromEntries(Object.entries(mine).filter(([id, v]) => !(id in c.s.ans) && (typedAns(v) || (byId[id] && byId[id].type === 'write')))), ...c.s.ans }, tl: cur ? cur.tl : null, sig: cur ? cur.sig : undefined, wp: cur ? cur.wp : undefined };
  localStorage.setItem(WIPK + kid, JSON.stringify({ ...s, sv: Date.now() }));
  if (here){ st = s; save(); route(); render(); return true; }
  return false;
}
// Each child on this device keeps their own unfinished practice, so a brother or sister who starts practicing never erases it.
const WIPK = 'owl.wip.';
const wipOpen = s => !!(s && s.started && !s.done);
const wipOf = id => { if (st.kid === id) return wipOpen(st) ? st : null; try { const s = JSON.parse(localStorage.getItem(WIPK + id)); return wipOpen(s) && s.kid === id ? s : null; } catch(e){ return null; } };
// Bring a child's unfinished practice back when their page opens (never while someone is in the middle of a question).
function wipBack(id){ const p = document.getElementById('practice'); if (st.kid === id || (p && p.classList.contains('on'))) return false; const s = wipOf(id); if (!s) return false; st = s; save(); render(); return true; }
// They stay through a sign-out, under the child's random id (no name), and open again only when that child or their parent
// signs in on this device. Forget them all when the account is deleted, or those of children not in this family (ids),
// and any left alone for 30 days (wipOld).
const wipOld = () => { try { Object.keys(localStorage).filter(k => k.startsWith('owl.wipc.')).forEach(k => { let c = null; try { c = JSON.parse(localStorage.getItem(k)); } catch(e){} if (!c || Date.now() - (c.sv || 0) > 30 * 864e5) localStorage.removeItem(k); }); Object.keys(localStorage).filter(k => k.startsWith(WIPK)).forEach(k => { let s = null; try { s = JSON.parse(localStorage.getItem(k)); } catch(e){} if (!s || Date.now() - (s.sv || 0) > 30 * 864e5) localStorage.removeItem(k); }); } catch(e){} };
function wipClean(ids){ try { Object.keys(localStorage).filter(k => /^owl\.wipc?\./.test(k) && !(ids && ids.includes(k.split('.')[2]))).forEach(k => localStorage.removeItem(k)); } catch(e){} }
// What a break does and does not keep, in plain words, on the "practice in progress" card.
const wipNote = (kidV, nick, carry) => kidV
  ? `<p class="note">${carry ? 'You can finish it here or on another device where you sign in.' : 'Come back on this same device to finish.'} Your place is kept for 30 days, even if you sign out. If you start something new, this one is erased.</p>`
  : `<p class="note"><b>Good to know:</b> ${carry ? `${nick}'s place is kept for 30 days and shows on every device where ${nick} or you sign in. Typed writing stays on the device where it was typed. Starting something new for ${nick} erases the unfinished one.` : `${nick}'s place is kept for 30 days in this browser or app only, even after signing out. It does not show on another phone, tablet or computer, unless you turn on "Finish on another device" for ${nick} under Account, Children. Starting something new for ${nick} or clearing the browser's data erases it.`} Finished practice is saved to your account.</p>`;
// Questions really answered: in a practice set the checked ones, in a test every one with an answer (a cleared first try does not count).
const wipN = s => s.mode === 'topic' ? Object.keys(s.chk || {}).length : Object.values(s.ans || {}).filter(v => v != null && v !== '' && !(Array.isArray(v) && !v.length)).length;
// The "answered" count above a test question follows every answer as it is given, written ones too.
function qaCount(){ const c = document.getElementById('qans'); if (c && items) c.textContent = items.filter(x => !x.stretch && hasAns(x, st.ans[x.id])).length + ' answered'; }
const gname = g => g === 'K' ? 'Kindergarten' : `Grade ${g}`;

/* Parent account and child profiles. Loaded from the server; children never sign in. */
// One light background per sticker, picked to contrast with that animal: owl, turtle, fox, panda, lion, frog, octopus, unicorn, bee, dolphin, dino, cat.
const COLORS = ['#cfe8ff', '#ffd6e0', '#cdeeff', '#ffe2a8', '#d4e4ff', '#ffd9ec', '#c9f0e3', '#ffe6c2', '#d6e6ff', '#fff0b8', '#ffd8cc', '#d3ddff'];
let fam = { state: 'loading', kids: [], hist: {} };
const kidById = id => fam.kids.find(k => k.id === id);
// Billing: off until the server has Stripe keys. When on, the Family plan unlocks full tests, progress, stickers and more children.
let billing = false, billingKnown = false;
// Paid plans: Family covers every subject; a one-subject plan (subject 'math' or 'read') covers that subject and science.
// Science comes with the Math and Reading plans at no extra cost (Nick, 2026-12-24). The Science-only plan of earlier that day
// is no longer offered; an account that has it keeps science. Social studies and civics stay with Family.
// family(s) says whether subject s (default: the open subject) is unlocked; family('any') whether any paid plan is on.
const family = (s) => { if (!billing) return true; const pl = fam.plan || {}; if (!pl.active) return false;
  const want = s || st.subject; return s === 'any' || !pl.subject || pl.subject === want || want === 'sci' || isSoc(want); }; // science and social studies come with every paid plan (Nehal 2026-12-28: "included under the existing plan for no additional cost")
const PLAN_NAME = { math: 'Math plan', read: 'Reading plan', sci: 'Science plan' };
const planName = pl => PLAN_NAME[pl.subject] || 'Family plan';
// Buy buttons for subject s: Family monthly/yearly, plus that subject alone unless a paid plan is already on.
const buyBtns = (s = st.subject) => `<button class="sun" type="button" data-buy="month">Family, $9.99/month</button><button class="ghost" type="button" data-buy="year">Family, $79/year</button>${family('any') ? '' : (s === 'sci' || isSoc(s) ? ['math', 'read'] : s === 'math' || s === 'read' ? [s] : []).map(k => `<button class="ghost" type="button" data-buy="${k}">${PLAN_NAME[k]} with science, $6.99/month</button>`).join('')}`;
const upsell = (what, s = st.subject) => fam.kidMode ? `<div class="upsell"><p>🔒 <b>${what}</b> ${/s$| and /.test(what) ? 'need' : 'needs'} a paid plan. Ask your grown-up about it.</p></div>` : `<div class="upsell"><p class="note" style="margin:0 0 4px">For parents and guardians</p><p><b>${what}</b> ${/s$| and /.test(what) ? 'come' : 'comes'} with a paid plan: a weekly plan that follows the school year, the daily 10 minutes, full-length tests, topic lessons with practice sets, and a test-readiness estimate. The Free plan already includes score reports, the skill map and 3 quick samples a day in each subject. Family covers math, science, social studies and ELA reading for $9.99 a month or $79 a year${family('any') ? '' : `, or get ${s === 'math' ? 'the Math plan' : s === 'read' ? 'the Reading plan' : 'the Math plan or the Reading plan'}, with science and social studies included, for $6.99 a month`}.</p><div class="row-b">${buyBtns(s)}</div></div>`;
// Parents must agree to the no-refund policy before every checkout or plan switch. The server checks the version too.
const REFUND_TERMS = 'norefund-2026-12-16';
const PLAN_LABEL = { month: 'Family plan, $9.99 per month', year: 'Family plan, $79 per year', math: 'Math plan (science included), $6.99 per month', read: 'Reading plan (science included), $6.99 per month',
  math_year: 'Math plan (science included), $59 per year', read_year: 'Reading plan (science included), $59 per year', sci: 'Science plan, $6.99 per month', sci_year: 'Science plan, $59 per year' };
// Upgrades a paying parent can pick (mirrors canUpgrade in src/billing.js): same or longer period, same subject or Family.
const PLAN_KEYS = { month: [null, 'month'], year: [null, 'year'], math: ['math', 'month'], read: ['read', 'month'], math_year: ['math', 'year'], read_year: ['read', 'year'], sci: ['sci', 'month'], sci_year: ['sci', 'year'] };
function upgrades(pl){
  const cur = Object.keys(PLAN_KEYS).find(k => PLAN_KEYS[k][0] === (pl.subject || null) && PLAN_KEYS[k][1] === (pl.interval || 'month'));
  if (!cur) return [];
  const [cs, ci] = PLAN_KEYS[cur];
  return Object.keys(PLAN_KEYS).filter(k => { const [s, i] = PLAN_KEYS[k];
    return k !== cur && s !== 'sci' && (i === 'year' || ci === 'month') && (cs ? (!s || s === cs) : !s); }); // the science-only plan is no longer sold (its Stripe prices were removed 2026-12-28)
}
const UP_BTN = { year: 'Family yearly, $79/year', month: 'Family monthly, $9.99/month', math_year: 'Math yearly, $59/year', read_year: 'Reading yearly, $59/year', sci_year: 'Science yearly, $59/year' };
function agreeRefund(plan){
  return new Promise(done => {
    const sw = family('any');
    const box = document.createElement('div');
    box.className = 'rfback';
    box.innerHTML = `<div class="rfbox" role="dialog" aria-modal="true" aria-labelledby="rfh"><h3 id="rfh">${sw ? 'Before you switch plans' : 'Before you pay'}</h3>
<p><b>${esc(PLAN_LABEL[plan] || 'Paid plan')}</b>${sw ? '. You pay the difference today: the unused part of your current plan is taken off the new price. Your billing date may change.' : ''}</p>
<ul><li>Your plan renews automatically until you cancel.</li><li>You can cancel any time from Manage billing. You keep access until the end of the period you paid for.</li><li><b>All payments are final. We do not give refunds</b>, including for unused time or partial months, except where the law requires it or you were charged by mistake.</li></ul>
<label class="rfchk"><input type="checkbox" id="rfok"><span>I agree to the no-refund policy and the <a href="/terms#refunds" target="_blank" rel="noopener">Terms of use</a>.</span></label>
<div class="row-b"><button class="sun" type="button" id="rfgo" disabled>${sw ? 'Agree and switch' : 'Agree and continue'}</button><button class="ghost" type="button" id="rfno">Cancel</button></div></div>`;
    document.body.appendChild(box);
    const ok = box.querySelector('#rfok'), go = box.querySelector('#rfgo');
    const end = v => { box.remove(); document.removeEventListener('keydown', key); done(v); };
    const key = e => { if (e.key === 'Escape') end(false); };
    document.addEventListener('keydown', key);
    ok.addEventListener('change', () => { go.disabled = !ok.checked; });
    go.addEventListener('click', () => end(ok.checked));
    box.querySelector('#rfno').addEventListener('click', () => end(false));
    box.addEventListener('click', e => { if (e.target === box) end(false); });
    ok.focus();
  });
}
// A plan picked on the pricing cards before signing in is kept for two days, so the parent does not have to pick it again
// after creating the account: the family page then offers "Continue to checkout" for that plan.
const wantPlan = () => { try { const w = JSON.parse(localStorage.getItem('owl.wantplan') || 'null'); return w && /^[a-z_]{3,12}$/.test(w.plan) && Date.now() - w.at < 2 * 864e5 ? w : null; } catch(e){ return null; } };
const setWant = (plan, label) => { try { plan ? localStorage.setItem('owl.wantplan', JSON.stringify({ plan, label: String(label || '').slice(0, 40), at: Date.now() })) : localStorage.removeItem('owl.wantplan'); } catch(e){} };
async function buy(plan, btn){
  if (fam.state === 'loading'){ // tapped before the page knows who is signed in: wait for that answer (6 seconds at most)
    const was = btn.textContent; busy(btn, true, 'One moment...');
    for (let i = 0; i < 60 && fam.state === 'loading'; i++) await new Promise(r => setTimeout(r, 100));
    busy(btn, false, was); }
  if (fam.state !== 'in'){ const lab = (btn.textContent || '').replace(/^(Start|Switch to)\s+/, '').trim(); setWant(plan, lab);
    famNote = `Create your free parent account first (or sign in). Your choice (${lab}) is saved for the next step.`; location.hash = 'create'; renderSign(); return; }
  if (!(await agreeRefund(plan))) return;
  const label = btn.textContent;
  busy(btn, true, family('any') ? 'Switching plan...' : 'Opening checkout...');
  try { const d = await apiCall('/api/billing/checkout', 'POST', { plan, agree: REFUND_TERMS }); location.href = d.url; }
  catch(x){ busy(btn, false, label); famNote = x.message; renderFamily(); }
}
document.addEventListener('click', e => { const b = e.target.closest('[data-buy]'); if (b){ e.preventDefault(); buy(b.dataset.buy, b); } });
async function apiCall(path, method = 'GET', body){
  let r;
  try { r = await fetch(path, { method, credentials: 'same-origin', headers: method !== 'GET' ? { 'content-type': 'application/json' } : {}, body: method !== 'GET' ? JSON.stringify(body || {}) : undefined }); }   // every change request is JSON: the server refuses others (a bare DELETE used to fail with 415, so Remove child did nothing)
  catch(e){ throw new Error('We could not reach Owlmark. Check your internet connection and try again.'); }
  const d = await r.json().catch(() => ({ ok: false, error: 'We could not reach the server. Please try again.' }));
  if (r.status === 401) { fam = { state: 'out', kids: [], hist: {} }; }
  if (!r.ok || !d.ok) throw Object.assign(new Error(d.error || 'Something went wrong. Please try again.'), { status: r.status });
  return d;
}
/* A finished practice whose result could not be sent (no connection, a busy server, or the sign-in ran out) waits on this device
   and goes up by itself the next time this family is signed in. Before 2026-12-30 it was lost when the next practice started. */
const UNSENT = 'owl.unsent', UNSENT_NOTE = 'This result is kept on this device. It goes to your account by itself when you are connected and signed in.', unsentGet = () => { try { const l = JSON.parse(localStorage.getItem(UNSENT)); return Array.isArray(l) ? l.filter(x => x && x.kid && x.t0 > Date.now() - 30 * 864e5) : []; } catch(e){ return []; } };
function unsentSet(l){ try { l.length ? localStorage.setItem(UNSENT, JSON.stringify(l.slice(-40))) : localStorage.removeItem(UNSENT); return true; } catch(e){ return false; } }
const sendLater = e => !e.status || e.status === 401 || e.status === 403 || e.status === 429 || e.status >= 500; // 403: another child is signed in on this browser now. Anything else is a refusal: sending it again would not help
async function unsentSend(){
  const mine = unsentGet().filter(x => (fam.kids || []).some(k => k.id === x.kid)); let n = 0;
  for (const x of mine){ try { await apiCall('/api/results', 'POST', x); n++; } catch(e){ if (sendLater(e)) break; } unsentSet(unsentGet().filter(y => !(y.kid === x.kid && y.t0 === x.t0))); }
  return n;
}
// A removed child: everything this device kept for the child goes too.
function kidGone(id){ try { unsentSet(unsentGet().filter(x => x.kid !== id)); Object.keys(localStorage).filter(k => k.startsWith('owl.') && k.split('.').includes(id)).forEach(k => localStorage.removeItem(k)); } catch(e){} }
window.addEventListener('online', () => { if (unsentGet().length) loadFam(); });
/* Cross-device progress: per-child seen questions, weekly plan checkmarks and today's free samples live in
   localStorage for speed and are copied to the parent's account, so a child can switch tablet, phone and laptop.
   Merges never lose work: seen lists are joined, plan checkmarks are joined (newest start/shift wins), sample counts take the max. */
const SYNC_RE = /^owl\.(seen|plan|samples|goal|wp|lp|wa|wipc)\.(k_[A-Za-z0-9_-]+)\.(.+)$/;
/* Written answers scored at home: a parent ticks the checklist on the report, 1 point a line. Only the points are saved
   (by test start time: [points, points possible, answers checked, written answers, saved at]), never the child's writing. They
   stay apart from the test score, skill levels and readiness. */
const wpTrim = o => Object.fromEntries(Object.keys(o).sort((a, b) => a - b).slice(-80).map(t => [t, o[t]]));
const wpAll = kid => { try { return JSON.parse(localStorage.getItem(`owl.wp.${kid}.s`)) || {}; } catch(e){ return {}; } };
function wpSum(list){ const w = st.wp || {}, on = list.filter(i => w[i.id]); return { got: on.reduce((s, i) => s + w[i.id].filter(x => x === 1).length, 0), max: on.reduce((s, i) => s + i.rubric.length, 0), n: on.length, all: list.length }; }
function wpSave(list){ const k = kidById(st.kid); save(); if (!k || st.preview) return;
  const o = wpAll(k.id), t = wpSum(list), key = `owl.wp.${k.id}.s`; o[st.t0] = [t.got, t.max, t.n, t.all, Date.now()];
  try { localStorage.setItem(key, JSON.stringify(wpTrim(o))); syncMark(key); } catch(e){}
  const w = waGet(k.id, st.t0); if (w){ w.q.forEach(x => { x.m = (st.wp || {})[x.id] || null; }); waSet(k.id, w); } }
const wpNote = (kid, x) => { const v = wpAll(kid)[x.t0]; return v && v[2] ? `<br><small>Written: ${v[0]}/${v[1]}, parent-scored${v[2] < v[3] ? ` (${v[2]} of ${v[3]} checked)` : ''}</small>` : ''; };
/* Written answers saved for parent scoring (Nehal 2026-12-27: "it is not available on parent's dashboard", then his card pick
   "Save writing, parent turns it on"). A parent turns it on for one child (k.wsave, Account, Children); it is off by default
   and then the writing never leaves the device. When on, each finished practice with written answers makes one record,
   owl.wa.<kid>.<start time>, synced like other progress (the server takes it only while the setting is on) and deleted
   WA_DAYS days after the practice, or at once when the parent turns the setting off:
   { t0, t1, g, sub, name, at, b: [checklist lengths of blank answers], q: [{ id, p: prompt, t: passage title, a: answer, r: checklist, s: sample answer, m: ticks or null }] }
   The parent's to-do list (todoCard) shows the prompt, the answer and the checklist from the record itself. */
const WA_DAYS = 30, WA_RE = /^owl\.wa\.(k_[A-Za-z0-9_-]+)\.(\d+)$/;
const waKey = (kid, t0) => `owl.wa.${kid}.${t0}`, waFresh = t0 => +t0 > Date.now() - WA_DAYS * 864e5;
const waGet = (kid, t0) => { try { const w = JSON.parse(localStorage.getItem(waKey(kid, t0))); return w && Array.isArray(w.q) ? w : null; } catch(e){ return null; } };
const waSet = (kid, w) => { w.at = Date.now(); try { localStorage.setItem(waKey(kid, w.t0), JSON.stringify(w)); syncMark(waKey(kid, w.t0)); } catch(e){} };
function waAll(kid){ const out = []; try { for (let i = 0; i < localStorage.length; i++){ const m = WA_RE.exec(localStorage.key(i) || ''); if (m && m[1] === kid && waFresh(m[2])){ const w = waGet(kid, m[2]); if (w && w.q.length) out.push(w); } } } catch(e){} return out.sort((a, b) => b.t0 - a.t0); }
// Same totals as the checklist on the score report: once one answer is scored, a blank answer counts as checked with 0 points.
const waTot = w => { const on = w.q.filter(x => x.m), b = on.length ? (w.b || []) : []; return { got: on.reduce((n, x) => n + x.m.filter(v => v === 1).length, 0), max: on.reduce((n, x) => n + x.r.length, 0) + b.reduce((n, v) => n + v, 0), n: on.length + b.length, all: w.q.length + (w.b || []).length, left: w.q.length - on.length }; };
const waLine = t => t.left ? `${t.left} to score` : `scored: ${t.got} of ${t.max} points`;
function waScore(kid, w){ const t = waTot(w), o = wpAll(kid), key = `owl.wp.${kid}.s`; o[w.t0] = [t.got, t.max, t.n, t.all, Date.now()]; try { localStorage.setItem(key, JSON.stringify(wpTrim(o))); syncMark(key); } catch(e){} }
// Saved writing is removed from this device when it is too old or when the parent has the setting off for that child. While one child is
// signed in, a brother's or sister's writing is left alone: it may not have reached the account yet.
function waClean(){ try { fam.kids.filter(k => !k.carry).forEach(k => { localStorage.removeItem(wipcKey(k.id)); syncDirty.delete(wipcKey(k.id)); }); const del = []; for (let i = 0; i < localStorage.length; i++){ const key = localStorage.key(i) || '', m = WA_RE.exec(key); if (!m) continue; const k = kidById(m[1]); if (!waFresh(m[2]) || (fam.state === 'in' && (k ? !k.wsave : !fam.kidMode))) del.push(key); } del.forEach(k => { localStorage.removeItem(k); syncDirty.delete(k); }); } catch(e){} }
function waPut(kid, wres, name){
  if (!kid || !kid.wsave || !syncOn() || !waFresh(st.t0) || waGet(kid.id, st.t0)) return;
  const cut = (x, n) => String(x == null ? '' : x).slice(0, n), ans = r => String(st.ans[r.it.id] || '').trim(), list = wres.filter(r => (r.it.rubric || []).length);
  const q = list.filter(ans).map(r => ({ id: r.it.id, p: cut(r.it.stem, 1200), t: cut(r.it.psg && (psgOf(r.it.psg) || {}).title, 120), a: cut(ans(r), 3000), r: r.it.rubric.map(x => cut(x, 300)), s: cut(r.it.model, 1500), m: (st.wp || {})[r.it.id] || null }));
  if (q.length) waSet(kid.id, { t0: st.t0, t1: st.t1, g: st.grade, sub: st.subject, name: cut(name, 160), b: list.filter(r => !ans(r)).map(r => r.it.rubric.length), q });
}
const syncDirty = new Set(); let syncTimer = null, syncBusy = false, syncPulled = 0;
const syncOn = () => fam.state === 'in' && location.protocol !== 'file:';
function syncMark(key){
  const m = SYNC_RE.exec(key); if (!m || !kidById(m[2])) return;
  syncDirty.add(key); clearTimeout(syncTimer); syncTimer = setTimeout(syncPush, 1500);
}
function syncMerge(kind, local, remote){
  try {
    if (local == null) return remote;
    if (kind === 'samples') return String(Math.max(+local || 0, +remote || 0));
    if (kind === 'goal') { const a = JSON.parse(local) || {}, b = JSON.parse(remote) || {}; return (b.wk || 0) > (a.wk || 0) || ((b.wk || 0) === (a.wk || 0) && (b.done || 0) > (a.done || 0)) ? remote : local; }
    if (kind === 'wp') { const a = JSON.parse(local) || {}, b = JSON.parse(remote) || {}, o = { ...a }; for (const [t, v] of Object.entries(b)) if (!o[t] || (v[4] || 0) > (o[t][4] || 0)) o[t] = v; return JSON.stringify(wpTrim(o)); }
    if (kind === 'wipc') { const a = JSON.parse(local) || {}, b = JSON.parse(remote) || {}; return (b.sv || 0) > (a.sv || 0) ? remote : local; }
    if (kind === 'wa') { const a = JSON.parse(local) || {}, b = JSON.parse(remote) || {}; return (b.at || 0) > (a.at || 0) ? remote : local; }
    if (kind === 'lp') { const a = JSON.parse(local) || {}, b = JSON.parse(remote) || {}, o = { ...a }; for (const [t, v] of Object.entries(b)) if (!o[t] || (v.at || 0) > (o[t].at || 0)) o[t] = v; return JSON.stringify(lpTrim(o)); }
    if (kind === 'seen') { const r = JSON.parse(remote) || [], l = JSON.parse(local) || []; return JSON.stringify([...new Set([...r, ...l])].slice(-3000)); }
    const a = JSON.parse(local), b = JSON.parse(remote); if (!a) return remote; if (!b) return local;
    const top = (b.at || 0) > (a.at || 0) ? b : a;
    return JSON.stringify({ ...top, done: { ...(b.done || {}), ...(a.done || {}) }, at: Math.max(a.at || 0, b.at || 0) });
  } catch(e){ return local == null ? remote : local; }
}
// Sent in parts of at most 40 records and about 45,000 characters: a browser refuses a "keepalive" request (the kind that still
// goes out while the page closes) over 64 KB in all, and a long seen list alone can be half of that.
async function syncPush(leaving){
  if (!syncOn() || !syncDirty.size || syncBusy) return;
  const keys = [...syncDirty]; syncDirty.clear(); syncBusy = true;
  const items = keys.map(k => { const m = SYNC_RE.exec(k); let v = null; try { v = localStorage.getItem(k); } catch(e){} return v ? { key: k, n: v.length, kid: m[2], k: m[1] + '.' + m[3], v } : null; }).filter(Boolean);
  const parts = []; let size = 0, ok = true;
  for (const it of items.sort((a, b) => a.n - b.n)){ if (!parts.length || parts[parts.length - 1].length >= 40 || size + it.n > 45000){ parts.push([]); size = 0; } parts[parts.length - 1].push(it); size += it.n + 80; }
  for (let i = 0; i < parts.length; i++) {
    try {
      const r = await fetch('/api/sync', { method: 'POST', credentials: 'same-origin', keepalive: leaving === true && i === 0, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ items: parts[i].map(x => ({ kid: x.kid, k: x.k, v: x.v })) }) });
      if (!r.ok) throw new Error('sync');
    } catch(e){ ok = false; parts[i].forEach(x => syncDirty.add(x.key)); }
  }
  syncBusy = false;
  // Something changed while this was on its way, or a part did not arrive: go again (after a while if it failed).
  if (syncDirty.size){ clearTimeout(syncTimer); syncTimer = setTimeout(syncPush, ok ? 1500 : 30000); }
}
async function syncPull(){
  if (!syncOn()) return;
  syncPulled = Date.now();
  let d; try { const r = await fetch('/api/sync', { credentials: 'same-origin' }); if (!r.ok) return; d = await r.json(); } catch(e){ return; }
  const remote = new Map(), mine = new Set(fam.kids.map(k => k.id));
  for (const it of d.items || []) remote.set(`owl.${it.k.split('.')[0]}.${it.kid}.${it.k.slice(it.k.indexOf('.') + 1)}`, it.v);
  let changed = false, waHit = false, wips = [];
  try {
    for (const [key, v] of remote) {
      const m = SYNC_RE.exec(key); if (!m) continue;
      const local = localStorage.getItem(key), merged = syncMerge(m[1], local, v);
      if (merged !== local) { localStorage.setItem(key, merged); changed = true; if (st.done && key === waKey(st.kid, st.t0)) waHit = true; if (m[1] === 'wipc') wips.push(m[2]); }
      if (merged !== v) syncDirty.add(key);
    }
    // Progress made on this device before syncing (or while offline) goes up too.
    for (let i = 0; i < localStorage.length; i++) { const key = localStorage.key(i), m = SYNC_RE.exec(key || ''); if (m && mine.has(m[2]) && !remote.has(key)) syncDirty.add(key); }
  } catch(e){}
  if (syncDirty.size) syncPush();
  let took = false; for (const k of wips) try { took = wipTake(k) || took; } catch(e){}
  if (took) return;
  if (changed && !st.started) { route(); render(); }
  else if (waHit && !Object.keys(st.wp || {}).length) render(); // a parent scored this practice on another device: show it on the open score report
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') syncPush(true);
  else if (Date.now() - syncPulled > 60000) syncPull();
});
let firstLoad = true;
// Remembers (on this device) that someone is signed in, so a reload opens on "Loading your family…" instead of
// flashing the signed-out homepage while the account loads. The script at the top of index.html reads it.
const inHint = on => { try { on ? localStorage.setItem('owl.in', '1') : localStorage.removeItem('owl.in'); } catch(e){} };
// Right password but still signed out: the browser dropped our sign-in cookie (Safari's "Block All Cookies"). Say so, instead of
// showing the empty sign-in form again as if nothing had happened.
const NOKEEP = 'Your password is right, but this browser is not keeping you signed in. It is probably blocking cookies. On an iPad or iPhone, open Settings, find Safari, turn off "Block All Cookies", then sign in again.';
/* "Practice this skill" on a member's Owl Note opens /?skill=6-pct#family (/?skill=6 from a list of notes). Once the family is loaded, this goes to the
   page of the child in that grade and starts the skill the way every other button there does: lesson first, and unfinished work is protected. */
let skillAsk = (() => { const m = /^(H[A-Z]|[RSHV])?([K1-8])(?:-([a-z0-9]+))?$/.exec(new URLSearchParams(location.search).get('skill') || ''); if (!m) return null;
  history.replaceState(history.state, '', location.pathname + location.hash); return { pre: m[1] || '', g: m[2], t: m[3] || '' }; })();
// Skills that only some states teach in a grade, and what comes closest elsewhere.
const SKILL_NEAR = { '7-prism': ['solid', 'cyl'], 'S4-natural': ['resources'] };
function skillGo(){
  if (!skillAsk || fam.state !== 'in' || !fam.kids.length || (fam.kidMode && !fam.kids[0].picked)) return;
  const { pre, g, t } = skillAsk, subj = Object.keys(SUBJ).find(s => SUBJ[s].pre === pre); skillAsk = null; if (!subj) return;
  const has = (k, gr) => topicsAll(pre + gr, k.state || '').find(x => x.id === t) || (SKILL_NEAR[pre + gr + '-' + t] || []).map(id => topicsAll(pre + gr, k.state || '').find(x => x.id === id)).find(Boolean);
  const can = fam.kids.filter(k => hasSubj(subj, k.state, nearG(subj, k.grade))), gr = k => nearG(subj, k.grade);
  const go = k => { toChild(k.id); const b = document.getElementById('skgo'); if (!b) return; const x = t && (gr(k) === g || pre === 'S') && has(k, gr(k));
    Object.assign(b.dataset, x ? { do: 'topic', id: k.id, s: subj, g: gr(k), t: x.id } : { do: 'topics', id: k.id, s: subj }); b.click(); };
  // Grades 6 to 8 share one list of science topics, so a grade 7 child can practice a skill whose note sits in grade 6.
  let who = can.filter(k => gr(k) === g); if (!who.length && t && pre === 'S') who = can.filter(k => +g > 5 && +gr(k) > 5 && has(k, gr(k)));
  if (who.length === 1) return go(who[0]);
  const name = SUBJ[subj].name.toLowerCase(), list = who.length ? who : can, d = document.createElement('div'), title = who.length ? 'Who is this practice for?' : `This note is for ${g === 'K' ? 'Kindergarten' : 'grade ' + g}`;
  d.className = 'whoask'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="whobox"><h3>${title}</h3>${who.length ? '' : `<p class="note">${fam.kidMode ? 'You can practice the skills of your own grade.' : `No child on your account has ${name} practice in that grade${SUBJ[subj].states ? ' and state' : ''}. Each child practices the skills of their own grade.`}</p>`}
    ${list.map(k => `<button class="${who.length ? 'sun' : 'ghost'}" type="button" data-k="${esc(k.id)}">${who.length ? esc(k.nick) : `See ${fam.kidMode ? 'my' : esc(k.nick) + '\'s'} ${gr(k) === 'K' ? 'Kindergarten' : 'grade ' + gr(k)} ${name} skills`}</button>`).join('')}<button class="linkbtn" type="button" data-k="">Cancel</button></div>`;
  document.body.appendChild(d); const shut = () => { d.remove(); document.removeEventListener('keydown', esc1); }, esc1 = e => { if (e.key === 'Escape') shut(); }; document.addEventListener('keydown', esc1);
  d.querySelectorAll('button').forEach(b => b.onclick = () => { shut(); const k = kidById(b.dataset.k); if (k) go(k); }); d.querySelector('button').focus();
}
async function loadFam(again){
  try { billing = !!(await apiCall('/api/config')).billing; billingKnown = true; } catch(e){}
  try { const d = await apiCall('/api/me'); fam = { state: 'in', ...d }; famNote = ''; inHint(true); if (unsentGet().length && await unsentSend()) fam = { state: 'in', ...await apiCall('/api/me').catch(() => d) }; try { d && d.plan && d.plan.active ? localStorage.setItem('owl.notes.paid', '1') : localStorage.removeItem('owl.notes.paid'); } catch(e){} }
  catch(e){
    // Only a 401 means "signed out" (apiCall sets it). A lost connection or a busy server used to look the same: the family was shown
    // as signed out and an unfinished practice lost its child. So: keep what is on the screen, or try twice more on a fresh page.
    if (fam.state === 'in') return;
    if (fam.state === 'loading' && location.protocol !== 'file:' && !(again >= 2)){ await new Promise(r => setTimeout(r, again === 1 ? 3000 : 1000)); return loadFam(again === 1 ? 2 : 1); }
    if (fam.state !== 'out') fam = { state: location.protocol === 'file:' || !/owlmarkapp\.com|localhost|127\.0\.0\.1/.test(location.hostname) ? 'offline' : 'out', kids: [], hist: {} }; }
  try { if (fam.state !== 'offline') localStorage.setItem('owl.sess', sessSay()); } catch(e){} sessNew = false;
  if (fam.state === 'out') inHint(false); else if (fam.state === 'in'){ lpClean(); waClean(); }
  const packNew = packCheck();
  document.documentElement.classList.remove('maybein');
  wipOld(); if (st.kid && wipOpen(st)) save(); // practice left open before each child had their own place
  if (fam.state === 'in' && !fam.kidMode) wipClean(fam.kids.map(k => k.id));
  if (fam.kidMode && fam.kids[0]) wipBack(fam.kids[0].id);
  if (fam.kidMode && fam.kids[0] && (st.kid !== fam.kids[0].id || (!st.started && st.grade !== fam.kids[0].grade && BANK[bkey(fam.kids[0].grade)]))){ const k = fam.kids[0]; st = fresh(BANK[bkey(k.grade)] ? k.grade : st.grade, k.id); save(); }
  const held = !!st.kid && st.home === undefined;
  if (st.kid && kidById(st.kid)) st.home = homeOf(st.kid);
  if (st.kid && !kidById(st.kid)){ st.kid = null; save(); }
  if (!family() && !st.started && (st.mode === 'full' || st.mode === 'weekly')){ st.mode = 'sample'; save(); }
  if (family() && !st.started && st.mode === 'sample'){ st.mode = 'weekly'; save(); }
  syncPricing();
  if (firstLoad && fam.state === 'in' && !fam.kidMode && (!location.hash || location.hash === '#')) history.replaceState(null, '', location.pathname + location.search + '#family');
  firstLoad = false;
  route(); if (!st.started || held || packNew || repBack || (st.done && st.kid && st.saved !== st.t0)) render();
  skillGo();
  // The practice bank of each child on this page, ahead of the first tap.
  if (fam.state === 'in') setTimeout(async () => { for (const k of (kidById(famChild) ? [kidById(famChild)] : fam.kids)) for (const s of ['math', 'read']) if (family(s)) await packSoon(SUBJ[s].pre + nearG(s, k.grade), k.state || ''); }, 1500);
  syncPull(); backAsk();
}
const fmtDate = t => new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

/* Profile stickers, earned stickers, and progress math. Everything here is computed in the browser
   from results the parent already saves; no extra child data is collected. */
const AVATARS = [['🦉','Owl'],['🐢','Turtle'],['🦊','Fox'],['🐼','Panda'],['🦁','Lion'],['🐸','Frog'],['🐙','Octopus'],['🦄','Unicorn'],['🐝','Bee'],['🐬','Dolphin'],['🦖','Dino'],['🐱','Cat'],
  // 12-23: icons for Grades 6-8 (Nick 2026-12-17: older kids find the animal stickers a bit silly). Dark circles, no cartoon animals.
  ['🚀','Rocket'],['⚡','Lightning'],['🎧','Music'],['🎮','Gamer'],['🏀','Hoops'],['⚽','Soccer'],['🎸','Guitar'],['🎨','Artist'],['🪐','Planet'],['🏔️','Summit'],['🐺','Wolf'],['🦅','Eagle']];
const AV_TEEN = 12, TEEN_BG = ['#1f3b57', '#3b2a5c', '#173f3a', '#4a2340', '#5a3418', '#1d4630', '#40233a', '#283a63', '#2a2f4f', '#2e4a52', '#33373d', '#4a3a1c'];
const avatar = k => AVATARS[(k.c || 0) % AVATARS.length];
const avBg = c => { c = (c || 0) % AVATARS.length; return c >= AV_TEEN ? TEEN_BG[c - AV_TEEN] : COLORS[c % COLORS.length]; };
const olderG = g => ['6', '7', '8'].includes(String(g));
// Older kids collect "badges"; younger kids collect "stickers" (same rewards).
const stkW = (k, n) => (k && olderG(k.grade) ? 'badge' : 'sticker') + (n === 1 ? '' : 's');
const pctOf = x => Math.round(x.got / x.n * 100);
const doneOn = t => { const d = new Date(t); return typeof t === 'number' && t > 1e12 ? `<span class="pdate">Done ${d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>` : ''; };
const dayKey = t => { const d = new Date(t); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const sameTest = (a, b) => a.grade === b.grade && a.test === b.test && a.mode === b.mode;
/* Sticker book: 13 kinds of sticker plus one for each of the child's subjects (STK_SUBJ), each with five levels: bronze, silver,
   gold, diamond and crown (75 stickers for a child with math and reading, 80 with science, 85 with social studies too).
   Levels reward steady effort and mastery, never speed.
   Pace (Nehal 2026-12-27: "Stickers are being earned way too quickly so either make them harder to earn or increase the
   amount of stickers"): both were done. Measured with a child who practices 5 days a week (a daily 10, a plan day and a
   weekly test): the old 39 gave about 10 stickers in week one and 20 by week four. Now the first comes on day 3, about 2 a
   week for the first six weeks, then about 1 a week; crown takes a school year or more.
   Nothing is taken away: practice finished before STK_CUT still earns the bronze, silver and gold levels by the old
   numbers (STK_OLD), worked out from the saved results, so it is the same on every device. */
const dayOf = x => new Date(new Date(x.t1 || x.t0).toDateString()).getTime();
const brkDay = t => { try { const s = PLANS.schoolStart(t), c = PLANS.today(s, 36, t); return !c.n; } catch(e){ return false; } }; // a school break in the plan's calendar
function streakW(h){   // best run of practice days in a row; weekends and school breaks never break it (same rule as dailyStreak)
  const set = new Set(h.map(dayOf)); if (!set.size) return 0;
  const days = [...set].sort((a, b) => a - b); let best = 0, run = 0;
  for (let d = new Date(days[0]); d.getTime() <= days[days.length - 1]; d.setDate(d.getDate() + 1)){
    const t = new Date(d.toDateString()).getTime(), wk = d.getDay() === 0 || d.getDay() === 6;
    if (set.has(t)){ run++; best = Math.max(best, run); } else if (!wk && !brkDay(t + 432e5)) run = 0;
  }
  return best;
}
// Level up: a new personal best, 10 points or more above the best earlier score on the same practice. (Until 2026-12-27 it
// counted every result that beat ANY earlier score, so one low first score made every later set count: upsOld.)
const upsOld = h => h.filter((x, i) => h.slice(0, i).some(y => sameTest(x, y) && pctOf(x) >= pctOf(y) + 10)).length;
const ups = h => { const best = {}; let n = 0; h.forEach(x => { if (!x.n) return; const k = x.grade + '|' + x.test + '|' + x.mode, p = pctOf(x); if (k in best && p >= best[k] + 10) n++; if (!(k in best) || p > best[k]) best[k] = p; }); return n; };
const comebacks = h => { const s = new Set(); h.forEach((x, i) => Object.entries(x.cats || {}).forEach(([c, [o, n]]) => { if (n >= 3 && o / n >= .8 &&
  h.slice(0, i).some(y => y.grade === x.grade && y.cats && y.cats[c] && y.cats[c][1] >= 3 && y.cats[c][0] / y.cats[c][1] < .5)) s.add(x.grade + c); })); return s.size; };
const isTest = x => !/^(topic|daily)/.test(String(x.mode));
const STK = [   // key, emoji, name, [bronze, silver, gold, diamond, crown], what is counted, value(h, k)
  ['qs', '🧭', 'Question explorer', [200, 1000, 2200, 3500, 5000], 'questions answered', h => h.reduce((a, x) => a + (x.n || 0), 0)],
  ['days', '📅', 'Steady learner', [3, 30, 70, 120, 180], 'days of practice', h => new Set(h.map(dayOf)).size],
  ['streak', '🔥', 'Streak', [10, 25, 40, 60, 80], 'practice days in a row (weekends and school breaks never break it)', streakW],
  ['daily', '⏰', 'Daily 10 minutes', [5, 35, 80, 130, 190], 'daily 10 minutes done', h => { const d = h.filter(x => x.mode === 'daily'), mix = new Set(d.map(x => dayKey(x.t1 || x.t0))); return d.length + [...tenDays(h)].filter(x => !mix.has(x)).length; }],
  ['topic', '🧱', 'Skill builder', [15, 45, 90, 140, 200], 'topic sets finished', h => h.filter(x => String(x.mode).startsWith('topic')).length],
  ['test', '📝', 'Test taker', [5, 15, 30, 50, 75], 'practice tests finished', h => h.filter(isTest).length],
  ['full', '🏁', 'Finisher', [1, 3, 6, 10, 15], 'full-length tests finished', h => h.filter(x => x.mode === 'full').length],
  ['star', '⭐', 'Star score', [25, 70, 130, 200, 280], 'scores of 80% or more (5+ questions)', h => h.filter(x => x.n >= 5 && pctOf(x) >= 80).length],
  ['perfect', '🏆', 'Perfect', [5, 12, 22, 35, 50], 'perfect scores (10+ questions)', h => h.filter(x => x.n >= 10 && x.got === x.n).length],
  ['master', '🎓', 'Skill master', [3, 10, 18, 28, 40], 'skills mastered', (h, k) => k ? Object.keys(SUBJ).reduce((a, s) => a + skillStatus(k, s, h.filter(x => subjOfResult(x) === s)).filter(r => r.s === 'm').length, 0) : 0],
  ['up', '🚀', 'Level up', [4, 10, 18, 28, 40], 'times beating your best score on the same practice by 10 points', ups],
  ['comeback', '💪', 'Comeback', [1, 2, 4, 6, 8], 'skill areas lifted from under 50% to 80% or more', comebacks],
  ['both', '🌈', 'All-rounder', [10, 25, 45, 65, 90], 'days with two or more subjects', h => { const m = {}; h.forEach(x => { const d = dayOf(x); (m[d] = m[d] || new Set()).add(subjOfResult(x)); }); return Object.values(m).filter(v => v.size > 1).length; }]
];
/* Subject stickers (Nehal 2026-12-27: "Add few more stickers subject specific"): one kind for each subject the child can practice
   in their state and grade (or has results in), counted in points earned in that subject. So the size of the book depends on
   the child: 13 kinds plus 2 to 4 subject kinds. Social studies and civics count together. */
const subjPts = f => h => h.reduce((a, x) => a + (f(subjOfResult(x)) ? (x.got || 0) : 0), 0);
const STK_SUBJ = [   // like STK, plus which subjects it is for
  ['smath', '🧮', 'Math whiz', [150, 600, 1500, 3000, 5000], 'points earned in math', subjPts(s => s === 'math'), s => s === 'math'],
  ['sread', '📚', 'Bookworm', [150, 600, 1500, 3000, 5000], 'points earned in reading', subjPts(s => s === 'read'), s => s === 'read'],
  ['ssci', '🔬', 'Scientist', [100, 400, 1000, 2000, 3500], 'points earned in science', subjPts(s => s === 'sci'), s => s === 'sci'],
  ['ssoc', '🏛️', 'Historian', [100, 400, 1000, 2000, 3500], 'points earned in social studies', subjPts(isSoc), isSoc]
];
const stkList = (h, k) => STK.concat(STK_SUBJ.filter(s => (k && subjList(k.state || 'FL', k.grade).some(s[6])) || s[5](h) > 0));
const MEDAL = [['🥉', 'Bronze'], ['🥈', 'Silver'], ['🥇', 'Gold'], ['💎', 'Diamond'], ['👑', 'Crown']];
const STK_CUT = Date.UTC(2026, 11, 28, 5), STK_OLD = { qs: [100, 500, 2000], days: [5, 20, 60], streak: [3, 10, 30], daily: [5, 25, 75], topic: [3, 15, 40], test: [1, 10, 30], full: [1, 5, 15], star: [3, 20, 60], perfect: [1, 3, 10], master: [1, 5, 15], up: [1, 3, 8], comeback: [1, 3, 6], both: [1, 5, 20] }; // the numbers before 2026-12-28 (midnight Eastern)
// Flat list (one entry per level) so "new sticker" checks and counts stay simple.
// "1 perfect score", not "1 perfect scores".
const stkWhat = (g, what) => g === 1 ? what.replace(/\b(scores|tests|skills|times|areas|days|sets)\b/, m => m.slice(0, -1)) : what;
const badgesOf = list => list.flatMap(([key, em, name, goals, what]) => goals.map((g, i) => [key + (i + 1), em, `${name} · ${MEDAL[i][1]}`, `${g.toLocaleString()} ${stkWhat(g, what)}`]));
const stkVals = (h, k) => Object.fromEntries(stkList(h, k).map(s => [s[0], s[5](h, k)]));
let stkMemo = ['', null];
const earned = (h, k) => { const v = stkVals(h, k), out = new Set(); stkList(h, k).forEach(s => s[3].forEach((g, i) => { if (v[s[0]] >= g) out.add(s[0] + (i + 1)); }));
  const h0 = h.filter(x => (x.t1 || x.t0) < STK_CUT);
  if (h0.length){ const mk = (k ? k.id + ':' + k.grade : '') + ':' + h0.length + ':' + (h0[h0.length - 1].t1 || h0[h0.length - 1].t0); if (stkMemo[0] !== mk) stkMemo = [mk, { ...stkVals(h0, k), up: upsOld(h0) }];
    Object.entries(STK_OLD).forEach(([key, gs]) => gs.forEach((g, i) => { if (stkMemo[1][key] >= g) out.add(key + (i + 1)); })); }
  return out; };
const stickerChip = (b, on) => `<div class="stk${on ? '' : ' off'}" title="${esc(b[3])}"><span aria-hidden="true">${b[1]}</span><b>${esc(b[2])}</b><small>${on ? 'Earned: ' + esc(b[3]) : esc(b[3])}</small></div>`;
// One card per kind: its emoji, the level reached as medals, and progress to the next level.
function stickerBook(h, k){
  const v = stkVals(h, k), have = earned(h, k);
  return `<div class="stks">${stkList(h, k).map(([key, em, name, goals, what]) => {
    const lv = goals.filter((g, i) => have.has(key + (i + 1))).length, next = goals[lv], val = v[key];
    return `<div class="stk${lv ? '' : ' off'}" title="${esc(name)}: ${goals.map((g, i) => `${MEDAL[i][1]} ${g.toLocaleString()}`).join(', ')} ${esc(what)}"><span aria-hidden="true">${em}</span><b>${esc(name)}</b>
      <i class="medals" aria-label="${lv ? MEDAL[lv - 1][1] + ' level' : 'Not earned yet'}">${MEDAL.map((m, i) => `<em class="${i < lv ? 'on' : ''}" aria-hidden="true">${m[0]}</em>`).join('')}</i>${lv ? `<small><b>${MEDAL[lv - 1][1]} earned</b></small>` : ''}
      <small>${next ? `${Math.min(val, next).toLocaleString()} of ${next.toLocaleString()} ${esc(stkWhat(next, what))}` : `${MEDAL[MEDAL.length - 1][1]}! ${val.toLocaleString()} ${esc(what)}`}</small>
      ${next ? `<span class="sbar" aria-hidden="true"><s style="width:${Math.round(100 * Math.min(val, next) / next)}%"></s></span>` : ''}</div>`; }).join('')}</div>`;
}

// Plain-language tips for home practice, by skill area key.
const TIPS = {
  num: 'Count real things together (steps, snacks, coins) and ask "how many more to make 10?"',
  alg: 'Make up quick story problems at dinner, like "3 apples and 4 more", and act them out.',
  geo: 'Measure things around the house, read a clock together, and sort shapes you spot outside.',
  add: 'Practice adding and subtracting 3-digit numbers out loud, then check by estimating first.',
  mult: 'Play quick times-table games and draw arrays (rows and columns) for each fact.',
  frac: 'Cut food or paper into equal parts and name the fraction. Compare halves, thirds and fourths.',
  whole: 'Round and estimate prices at the store, then work out the exact total together.',
  fd: 'Use money and measuring cups to connect fractions and decimals (a quarter = 0.25).',
  pa: 'Play rhyming and "I spy something that starts with /m/" games, and clap the parts of long words.',
  ph: 'Read short books together and let your child sound out new words. Point to each letter as you go.',
  voc: 'When you read together, stop at a new word and ask what clues around it tell you. Talk about word parts like un-, re- and -ful.',
  comp: 'After a story, ask who it was about, what happened first, next and last, and how the character felt.',
  lit: 'After reading a story or poem, ask what the character learned and what message the author wants us to take away.',
  inf: 'Read short articles together and ask "What is this mostly about?" and "Which details prove it?"'
};
// At-home ideas matched to what the missed questions were about (checked in order, first match wins).
const HOME_TIPS = [
  [/pattern|what comes next|next number|rule/i, 'Number patterns', 'Make number patterns together, like 3, 6, 9, ... or 50, 45, 40, ... Ask "what is the jump?" and have your child say the rule, then the next two numbers.'],
  [/multiple of|multiples/i, 'Multiples (skip-counting)', 'Skip-count out loud by 2s, 5s and 10s (then 3s and 4s) while clapping. A multiple of 5 is any number you say when counting by 5s.'],
  [/even|odd/i, 'Even and odd numbers', 'Pair up small objects (socks, coins). If every one has a partner the number is even; if one is left over it is odd.'],
  [/perimeter/i, 'Perimeter (distance around)', 'Walk around a table or rug and measure each side. Perimeter means adding every side, all the way around.'],
  [/area|square (units|feet|inches|meters|centimeters)/i, 'Area (space inside)', 'Cover a book or tray with sticky notes or crackers in rows. Count one row, count the rows, then multiply.'],
  [/fraction|\d\/\d|half|third|fourth|quarter/i, 'Fractions', 'Cut a sandwich or fold paper into equal parts and name each part: 1/2, 1/3, 1/4. Ask which piece is bigger.'],
  [/o'clock|clock|minutes|time|a\.m\.|p\.m\./i, 'Telling time', 'Read an analog clock together a few times a day and ask "what time will it be in 20 minutes?"'],
  [/\$|¢|cents|dollar|coin|money/i, 'Money', 'Count real coins and bills together and make change when you shop.'],
  [/round|nearest/i, 'Rounding', 'Pick numbers off signs or receipts and round them to the nearest 10 or 100. Ask which ten it is closer to.'],
  [/place value|digit|hundreds|tens|ones|expanded/i, 'Place value (what each digit is worth)', 'Write a number and ask what each digit is worth: in 352 the 5 means 5 tens, or 50.'],
  [/÷|divid|share|split|equal groups|how many [a-z ]*in each|how many each/i, 'Dividing', 'Share snacks into equal groups and say the division fact out loud, like "12 shared by 3 is 4 each."'],
  [/×|times|rows of|\brows\b|groups of|multipl/i, 'Multiplying', 'Play quick times-table games and draw arrays (rows and columns) for each fact.'],
  [/graph|chart|line plot|tally|table/i, 'Graphs and charts', 'Make a quick tally chart at home (favorite fruits, car colors) and ask how many more one has than another.'],
  [/inch|feet|foot|centimeter|meter|yard|liter|gram|kilogram|pound|ounce|cup|measure/i, 'Measuring', 'Measure things around the house with a ruler or measuring cup and say the unit every time.'],
  [/shape|triangle|square|rectangle|circle|angle|sides|quadrilateral/i, 'Shapes', 'Go on a shape hunt at home and count sides and corners of what you find.'],
];
const homeTip = (stems, c) => { const t = stems.join(' '); const m = st.subject === 'math' && !(bank && bank.ms) && HOME_TIPS.find(([re]) => re.test(t)); return m ? m[2] : tipFor(c); };
// Plain-English skill name for a question (shown to parents instead of benchmark codes).
const itemSkill = it => { if (it.skill) return it.skill; const m = st.subject === 'math' && !(bank && bank.ms) && HOME_TIPS.find(([re]) => re.test(it.stem)); if (m) return m[1];
  const code = it.align && it.align['FL-BEST'], ts = topicsFor(), tp = st.mode === 'topic' && !st.daily && topicOf(), t = (tp && !tp.sim && topicPool(tp).some(x => x.id === it.id) ? tp : null) || ts.find(t => TOPICS.match(t, it)) || ts.find(t => t.codes && t.codes.includes(code)); return t ? t.name : cats[it.cat] || 'Other skills'; };
// Official reporting-category names, said simply for parents (including parents learning English).
const PLAIN_CAT = {
  'Number sense and additive reasoning': 'Numbers, adding and subtracting',
  'Number sense and multiplicative reasoning': 'Multiplying and dividing',
  'Fractional reasoning': 'Fractions',
  'Geometry, measurement and data': 'Shapes, measuring and graphs',
  'Whole number sense and operations': 'Whole numbers: add, subtract, multiply, divide',
  'Algebraic reasoning': 'Patterns and equations',
  'Number Sense and Operations': 'Numbers and operations',
  'Algebraic Reasoning': 'Expressions and equations',
  'Geometric Reasoning, Data Analysis, and Probability': 'Geometry, data and chance',
  'Number Sense and Operations and Algebraic Reasoning': 'Numbers, expressions and equations',
  'Proportional Reasoning and Relationships': 'Ratios, rates and percents',
  'Geometric Reasoning': 'Geometry',
  'Data Analysis and Probability': 'Data and chance',
  'Number Sense and Operations and Probability': 'Numbers, exponents and chance',
  'Linear Relationships, Data Analysis, and Functions': 'Lines, graphs and functions',
  'Reading Prose and Poetry': 'Reading stories and poems',
  'Reading Informational Text': 'Reading nonfiction (true facts)',
  'Reading Across Genres and Vocabulary': 'Comparing texts and word meanings' };
const tipFor = c => (prof && prof.tips && prof.tips[c]) || (bank && bank.tips && bank.tips[c]) || TIPS[c] || 'Review the explanations for the missed questions together, then try a few similar ones.';
// Where the adaptive engine finished in each skill area.
// How hard the questions of a weekly practice were, in words for the parent (Nehal 2026-12-30): the level most questions came from when it holds
// at least 8 of 20, else the two biggest ones. It is worked out from the questions asked and is not saved with the score.
const LV_NAME = ['', 'very easy', 'easy', 'medium', 'hard', 'very hard'];
function lvSay(ids){
  const n = [0, 0, 0, 0, 0, 0]; let all = 0; for (const id of ids) if (byId[id] && byId[id].type !== 'write' && !byId[id].stretch){ n[qLv(byId[id])]++; all++; }
  const o = [1, 2, 3, 4, 5].filter(v => n[v]).sort((a, b) => n[b] - n[a] || b - a); if (!o.length) return '';
  return o.length === 1 || (n[o[0]] >= all * .4 && n[o[0]] > n[o[1]]) ? `mostly ${LV_NAME[o[0]]} questions` : `a mix of ${LV_NAME[Math.min(o[0], o[1])]} and ${LV_NAME[Math.max(o[0], o[1])]} questions`;
}
const LVL = { 1: 'working on basic questions', 2: 'working on on-grade questions', 3: 'ready for challenge questions', 4: 'ready for next-grade questions' };
const level = p => p >= 80 ? ['Strength', 'y'] : p >= 50 ? ['Growing', 'm'] : ['Focus', 'n'];

// The skill areas of a child's test in one subject and grade, short name to full name: the state's own areas where it has its own test.
function catNames(k, subj, grade){
  const bk = BANK[SUBJ[subj].pre + grade], pr = STATE && STATE.profile && k.state && (k.state !== 'FL' || SUBJ[subj].only) ? STATE.profile(k.state, subj, grade) : null;
  return Object.fromEntries(Object.entries((pr && pr.cats) || (bk && bk.cats) || {}).map(([c, v]) => [c, PLAIN_CAT[v] || v]));
}
// Compare the first and latest tests of the same grade: overall and per skill area.
function progressOf(h, last, k){
  const subj = subjOfResult(last), grade = last.grade, g = h.filter(x => x.grade === grade && subjOfResult(x) === subj && x.cats);
  if (g.length < 2) return null;
  const half = Math.min(2, Math.floor(g.length / 2)), early = g.slice(0, half), late = g.slice(-half);
  const avg = (arr, f) => { let o = 0, n = 0; arr.forEach(x => { const v = f(x); if (v){ o += v[0]; n += v[1]; } }); return n ? Math.round(o / n * 100) : null; };
  const catsOf = catNames(k, subj, grade);
  const cats = Object.keys(catsOf).map(c => ({ c, name: catsOf[c], a: avg(early, x => x.cats[c]), b: avg(late, x => x.cats[c]) })).filter(x => x.a != null && x.b != null);
  const lastMissed = new Set(g[g.length-1].missed || []);
  const fixed = [...new Set(g.slice(0, -1).flatMap(x => x.missed || []))].filter(c => !lastMissed.has(c)).sort();
  const still = [...lastMissed].filter(c => g.slice(0, -1).some(x => (x.missed || []).includes(c))).sort();
  return { n: g.length, a: avg(early, x => [x.got, x.n]), b: avg(late, x => [x.got, x.n]), cats, fixed, still, half };
}
const delta = d => d > 0 ? `<span class="up">▲ ${d}</span>` : d < 0 ? `<span class="down">▼ ${-d}</span>` : '<span class="flat">no change</span>';

function trendChart(h){
  const pts = h.slice(-12), W = 520, H = 170, L = 44, R = 10, Tp = 12, B = 26;
  const x = i => pts.length === 1 ? (L + W - R) / 2 : L + i * (W - L - R) / (pts.length - 1), y = p => Tp + (100 - p) * (H - Tp - B) / 100;
  const grid = [0, 50, 80, 100].map(p => `<line x1="${L}" x2="${W-R}" y1="${y(p)}" y2="${y(p)}" class="${p === 80 ? 'goal' : 'gl'}"/><text x="${L-6}" y="${y(p)+5}" text-anchor="end" class="ax">${p}%</text>`).join('');
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(pctOf(p)).toFixed(1)}`).join(' ');
  const dots = pts.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(pctOf(p)).toFixed(1)}" r="${p.mode === 'full' ? 6 : 5}" class="${p.mode === 'full' ? 'df' : p.mode === 'weekly' ? 'dw' : 'ds'}"><title>${fmtDate(p.t1 || p.t0)}: ${pctOf(p)}% (${gname(p.grade)} ${p.mode === 'full' ? 'full test' : p.mode === 'weekly' ? 'weekly practice' : 'sample'})</title></circle>`).join('');
  const lab = pts.map((p, i) => (i === 0 || i === pts.length - 1) ? `<text x="${x(i)}" y="${H-6}" text-anchor="${pts.length === 1 ? 'middle' : i ? 'end' : 'start'}" class="ax">${new Date(p.t1 || p.t0).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</text>` : '').join('');
  return `<svg class="trend" viewBox="0 0 ${W} ${H}" role="img" aria-label="Scores over the last ${pts.length} test${pts.length === 1 ? '' : 's'}, oldest to newest: ${pts.map(p => pctOf(p) + '%').join(', ')}">${grid}<path d="${line}" class="ln"/>${dots}${lab}<text x="${W-R}" y="${y(80)+15}" text-anchor="end" class="ax">goal 80%</text></svg>
    <p class="note legend">${pts.some(p => p.mode === 'weekly') ? '<i class="dw"></i> weekly practice test ' : ''}${pts.some(p => p.mode === 'full') ? '<i class="df"></i> full-length test ' : ''}${pts.some(p => p.mode !== 'full' && p.mode !== 'weekly') ? '<i class="ds"></i> quick sample' : ''}</p>`;
}

const D = Math.PI/180;
const star = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z" fill="#ffc93c" stroke="#b7860f" stroke-width="1"/></svg>';
const svg = (w, h, label, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
const T = (x, y, t, o='') => `<text x="${x}" y="${y}"${/text-anchor/.test(o) ? '' : ' text-anchor="middle"'}${/font-size/.test(o) ? '' : ' font-size="16"'}${/fill=/.test(o) ? '' : ' fill="currentColor"'} ${o}>${esc(t)}</text>`;
const shapePath = {
  triangle: 'M40 8 L72 68 L8 68Z', square: 'M10 10 H70 V70 H10Z', rectangle: 'M2 22 H78 V62 H2Z', circle: '',
  hexagon: 'M22 6 H58 L76 40 L58 74 H22 L4 40Z', pentagon: 'M40 4 L76 30 L62 74 H18 L4 30Z',
  trapezoid: 'M22 16 H58 L76 66 H4Z', rhombus: 'M40 2 L76 40 L40 78 L4 40Z', parallelogram: 'M22 16 H78 L58 66 H2Z'
};
const figs = {
  // Dictionary entry box (STAAR-style dictionary questions) plus the sentence to read.
  dict(f){ return `<div class="dentry"><p><b>${esc(f.syl.replace(/•/g, ''))}</b> <span class="dsyl">${f.syl.includes('•') ? esc(f.syl) : ''}</span> <i>${esc(f.pos)}</i></p><ol>${f.defs.map(d => `<li>${esc(d)}</li>`).join('')}</ol></div><p class="dsent">${esc(f.sent).replace(new RegExp('\\b(' + f.word.replace(/[^a-z]/gi, '') + ')\\b', 'i'), '<u>$1</u>')}</p>`; },
  // A paper of real life: receipt, pay stub, lab log, fee table. One card or several (cards); a label that starts with "=" is the total line.
  card(f){ return `<div class="docards">${(f.cards || [f]).map(c => `<div class="docard"><p class="rct"><b>${esc(c.t)}</b>${c.s ? `<small>${esc(c.s)}</small>` : ''}</p><table>${c.h ? `<thead><tr>${c.h.map(x => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${c.rows.map(l => `<tr${String(l[0])[0] === '=' ? ' class="rtot"' : ''}>${l.map((x, i) => i ? `<td>${esc(String(x))}</td>` : `<th scope="row">${esc(String(x).replace(/^=/, ''))}</th>`).join('')}</tr>`).join('')}</tbody></table>${c.n ? `<p class="rcn">${esc(c.n)}</p>` : ''}</div>`).join('')}</div>`; },
  grid(f){
    const S = 48; let c = '';
    for (let r=0;r<f.h;r++) for (let k=0;k<f.w;k++) c += `<rect x="${40+k*S}" y="${20+r*S}" width="${S}" height="${S}" fill="${f.split && r >= f.split ? '#ffe3a3' : '#e3f0f1'}" stroke="#0f4c5c" stroke-width="2"/>`;
    // split: break the rows into two parts (lesson pictures for the break-apart strategy), with a label beside each part.
    if (f.split) c += `<line x1="30" y1="${20+f.split*S}" x2="${50+f.w*S}" y2="${20+f.split*S}" stroke="#e8492e" stroke-width="5"/>` + (f.sl || []).map((t, i) => T(60+f.w*S, 20+(i ? (f.split+f.h)/2 : f.split/2)*S+6, t, 'text-anchor="start"')).join('');
    const W = 80+f.w*S+(f.sl ? 150 : 0), H = (f.lw ? 60 : 30)+f.h*S;
    return svg(W, H, `Rectangle ${f.w} units long and ${f.h} units wide drawn on a grid`, c +
      (f.lw ? T(40+f.w*S/2, H-12, f.lw) : '') + (f.lh ? T(22, 20+f.h*S/2, f.lh, `transform="rotate(-90 22 ${20+f.h*S/2})"`) : ''));
  },
  clock(f){
    const hand = (d, len, w) => `<line x1="110" y1="110" x2="${(110+len*Math.sin(d*D)).toFixed(1)}" y2="${(110-len*Math.cos(d*D)).toFixed(1)}" stroke="#10262d" stroke-width="${w}" stroke-linecap="round"/>`;
    let nums = '', ticks = '';
    for (let n=1;n<=12;n++){ const d=n*30; nums += `<text x="${(110+74*Math.sin(d*D)).toFixed(1)}" y="${(116-74*Math.cos(d*D)).toFixed(1)}" text-anchor="middle" font-size="18" font-weight="700" fill="#10262d">${n}</text>`; }
    for (let t=0;t<60;t++){ const d=t*6, r1 = t%5 ? 92 : 88; ticks += `<line x1="${(110+r1*Math.sin(d*D)).toFixed(1)}" y1="${(110-r1*Math.cos(d*D)).toFixed(1)}" x2="${(110+97*Math.sin(d*D)).toFixed(1)}" y2="${(110-97*Math.cos(d*D)).toFixed(1)}" stroke="#10262d" stroke-width="${t%5?1:3}"/>`; }
    return svg(220, 220, 'Analog clock', `<circle cx="110" cy="110" r="102" fill="#fff" stroke="#0f4c5c" stroke-width="6"/>${ticks}${nums}${hand((f.h%12)*30 + f.m*0.5, 38, 8)}${hand(f.m*6, 58, 4)}<circle cx="110" cy="110" r="6" fill="#e8492e"/>`);
  },
  picto(f){
    const rows = f.rows || [['Ana',5],['Ben',3],['Cam',4]], per = f.per || 2, unit = f.unit || 'books', sym = f.icon ? `<span class="pic">${esc(f.icon)}</span>` : star;
    return `<table style="border-collapse:collapse;font-size:18px">
      <caption style="text-align:left;font-weight:700;padding-bottom:6px">${esc(f.title || 'Books read this month')}</caption>
      ${rows.map(([n,k]) => `<tr><th style="text-align:left;padding:6px 14px 6px 0">${esc(n)}</th><td class="psym">${sym.repeat(Math.floor(k))}${k % 1 ? `<span class="phalf">${sym}</span>` : ''}</td></tr>`).join('')}
      </table><p class="note" style="margin-top:8px">Key: each ${sym} stands for ${per} ${esc(per === 1 ? unit.replace(/s$/,'') : unit)}.${rows.some(r => r[1] % 1) ? ` Half a symbol stands for ${per / 2}.` : ''}</p>`;
  },
  /* Kindergarten thinking questions (items/k-think.js). crew: rows of little pictures, each row may have a label and some crossed out;
     ten: one or two ten frames in two colors; path: a number path with empty boxes; bond: a whole and its two parts;
     cubes: things measured with cubes, side by side; bal: a balance scale (tilt -1 left side down, 1 right side down, 0 flat). */
  crew(f){
    const S = 46, E = (x, y, e, s = 30) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${s}">${esc(e)}</text>`;
    if (f.mix) return svg(f.mix.length * 60 + 8, 68, 'Pictures: ' + f.mix.join(' '), f.mix.map((e, i) => E(34 + i * 60, 36, e, 38)).join(''));
    const PER = 7, lab = f.rows.some(r => r[2]) ? 66 : 0; let y = 4, c = '', w = 0;
    f.rows.forEach(([e, n, name, gone = 0], r) => { const L = Math.ceil(n / PER); if (name) c += T(4, y + 29, 'Row ' + name, 'text-anchor="start" font-weight="700"');
      for (let i = 0; i < n; i++){ const x = lab + 26 + (i % PER) * S, yy = y + 24 + Math.floor(i / PER) * S; w = Math.max(w, x + 24); c += E(x, yy, e);
        if (i >= n - gone) c += `<path d="M${x - 17} ${yy - 17} L${x + 17} ${yy + 17} M${x + 17} ${yy - 17} L${x - 17} ${yy + 17}" stroke="#c62828" stroke-width="4" stroke-linecap="round"/>`; }
      y += L * S; if (r < f.rows.length - 1){ y += 5; c += `<line x1="4" y1="${y}" x2="${lab + PER * S}" y2="${y}" stroke="currentColor" opacity=".25"/>`; y += 7; } });
    return svg(Math.max(w, lab + Math.min(PER, Math.max(...f.rows.map(r => r[1]))) * S + 4), y + 4, f.rows.map(([e, n, name, gone]) => `${name ? 'Row ' + name + ': ' : ''}${n} ${e}${gone ? `, ${gone} crossed out` : ''}`).join('. '), c);
  },
  ten(f){
    const S = 40, one = (y, fill) => { let c = ''; for (let i = 0; i < 10; i++){ const x = 6 + (i % 5) * S, yy = y + (i > 4 ? S : 0); c += `<rect x="${x}" y="${yy}" width="${S}" height="${S}" fill="#fff" stroke="#10262d" stroke-width="2"/>`; if (fill[i]) c += `<circle cx="${x + S / 2}" cy="${yy + S / 2}" r="14" fill="${fill[i]}" stroke="#10262d" stroke-width="1.5"/>`; } return c; };
    const Y = '#ffc93c', R = '#e8492e', dots = n => Array(n).fill(Y);
    return f.two ? svg(212, 184, `Two ten frames. One has ${f.a} dots and the other has ${f.b} dots`, one(6, dots(f.a)) + one(98, dots(f.b))) : svg(212, 92, `A ten frame with ${f.a} yellow dots${f.b ? ` and ${f.b} red dots` : ''}`, one(6, dots(f.a).concat(Array(f.b || 0).fill(R))));
  },
  path(f){
    const S = 58; return svg(f.v.length * S + 12, S + 12, 'A number path: ' + f.v.map(v => v == null ? 'empty box' : v).join(', '), f.v.map((v, i) => `<rect x="${6 + i * S}" y="6" width="${S}" height="${S}" fill="${v == null ? '#fff4cf' : '#fff'}" stroke="#10262d" stroke-width="2"/>` + T(6 + i * S + S / 2, 43, v == null ? '?' : v, 'font-size="24" font-weight="700" fill="#10262d"')).join(''));
  },
  bond(f){
    const C = (x, y, r, v) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${v == null ? '#fff4cf' : '#fff'}" stroke="#0f4c5c" stroke-width="3"/>` + T(x, y + 9, v == null ? '?' : v, 'font-size="26" font-weight="700" fill="#10262d"'), n = v => v == null ? 'missing' : v;
    return svg(230, 176, `The whole is ${n(f.w)}. The parts are ${n(f.a)} and ${n(f.b)}`, `<path d="M115 46 L52 136 M115 46 L178 136" stroke="#0f4c5c" stroke-width="3"/>` + C(115, 46, 40, f.w) + C(52, 138, 32, f.a) + C(178, 138, 32, f.b));
  },
  cubes(f){
    const S = 34, X = 78; let c = ''; f.rows.forEach(([name, n], r) => { const y = 6 + r * 78; c += T(4, y + 20, name, 'text-anchor="start" font-weight="700"') + (/pencil/i.test(name) ? `<path d="M${X} ${y + 5} h${n * S - 18} l18 10 l-18 10 h-${n * S - 18}z" fill="#ffc93c" stroke="#10262d" stroke-width="1.5"/><path d="M${X} ${y + 5} h12 v20 h-12z" fill="#f2a0a0" stroke="#10262d" stroke-width="1.5"/>` : `<path d="M${X} ${y + 5} h${n * S - 14} l14 6 v8 l-14 6 h-${n * S - 14}z" fill="#e8492e" stroke="#10262d" stroke-width="1.5"/>`);
      for (let i = 0; i < n; i++) c += `<rect x="${X + i * S}" y="${y + 30}" width="${S}" height="${S}" fill="#bfe3ea" stroke="#10262d" stroke-width="1.5"/>`; });
    return svg(X + Math.max(...f.rows.map(r => r[1])) * S + 6, f.rows.length * 78, f.rows.map(([a, n]) => `${a}: ${n} cubes long`).join('. '), c);
  },
  bal(f){
    const d = (f.tilt || 0) * 20, L = 74 - d, R = 74 + d, E = ([e, n], x, y) => { const w = n > 4 ? 104 / (n - 1) : 26; let c = ''; for (let i = 0; i < n; i++) c += `<text x="${x + (i - (n - 1) / 2) * w}" y="${y - 16}" text-anchor="middle" dominant-baseline="central" font-size="${n > 4 ? Math.round(w * .92) : n > 1 ? 24 : 34}">${esc(e)}</text>`; return c; };
    const pan = (x, y) => `<path d="M${x - 56} ${y} h112 l-14 14 h-84z" fill="#ffc93c" stroke="#10262d" stroke-width="2"/>`;
    return svg(300, 162, `A balance scale. ${f.tilt ? `The side with ${f.tilt < 0 ? f.l[0] : f.r[0]} is lower` : 'It is flat, so both sides weigh the same'}`, `<line x1="66" y1="${L + 14}" x2="234" y2="${R + 14}" stroke="#0f4c5c" stroke-width="6"/><path d="M150 88 L126 150 h48z" fill="#0f4c5c"/><circle cx="150" cy="88" r="7" fill="#ffc93c" stroke="#10262d" stroke-width="2"/>` + pan(66, L) + pan(234, R) + E(f.l, 66, L) + E(f.r, 234, R));
  },
  objs(f){
    const per = f.row || 5, rows = Math.ceil(f.n / per), W = per*56+8, H = rows*56+8;
    const draw = {
      apple: (x,y) => `<circle cx="${x}" cy="${y+3}" r="19" fill="#e8492e"/><path d="M${x} ${y-14} q4 -10 12 -10" stroke="#7a4d32" stroke-width="3" fill="none"/><ellipse cx="${x+8}" cy="${y-14}" rx="7" ry="4" fill="#1d7a55"/>`,
      ball: (x,y) => `<circle cx="${x}" cy="${y}" r="20" fill="#ffc93c" stroke="#b7860f" stroke-width="2"/><path d="M${x-20} ${y} h40" stroke="#b7860f" stroke-width="2"/>`,
      fish: (x,y) => `<ellipse cx="${x-3}" cy="${y}" rx="17" ry="11" fill="#0f4c5c"/><path d="M${x+12} ${y} l12 -10 v20z" fill="#0f4c5c"/><circle cx="${x-11}" cy="${y-3}" r="3" fill="#fff"/>`,
      star: (x,y) => `<g transform="translate(${x-20} ${y-20}) scale(1.66)"><path d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z" fill="#ffc93c" stroke="#b7860f"/></g>`
    }[f.kind || 'apple'];
    let c = ''; for (let i=0;i<f.n;i++) c += draw(32 + (i%per)*56, 32 + Math.floor(i/per)*56);
    return svg(W, H, `${f.n} pictures`, c);
  },
  blocks(f){
    let c = '', x = 6;
    for (let i=0;i<(f.h||0);i++){ for (let r=0;r<10;r++) for (let k=0;k<10;k++) c += `<rect x="${x+k*10}" y="${6+r*10}" width="10" height="10" fill="#ffc93c" stroke="#b7860f"/>`; x += 112; }
    for (let i=0;i<(f.t||0);i++){ for (let r=0;r<10;r++) c += `<rect x="${x}" y="${6+r*10}" width="10" height="10" fill="#7cc4cf" stroke="#0f4c5c"/>`; x += 18; }
    x += 8;
    for (let i=0;i<(f.o||0);i++){ c += `<rect x="${x + (i%2)*14}" y="${66 + Math.floor(i/2)*-14 + 26}" width="10" height="10" fill="#e8492e" stroke="#8a2a1a"/>`; }
    if (f.o) x += 30;
    return svg(Math.max(x, 60), 112, `Base-ten blocks: ${f.h||0} hundreds, ${f.t||0} tens, ${f.o||0} ones`, c);
  },
  coins(f){
    const spec = { q:[26,'25¢','#c9ced3'], d:[18,'10¢','#c9ced3'], n:[22,'5¢','#c9ced3'], p:[19,'1¢','#c98a5b'] };
    let x = 4, c = '';
    f.list.forEach(k => { const [r, t, col] = spec[k]; c += `<circle cx="${x+r}" cy="32" r="${r}" fill="${col}" stroke="#555" stroke-width="2"/><text x="${x+r}" y="37" text-anchor="middle" font-size="${r>20?14:12}" font-weight="700" fill="#10262d">${t}</text>`; x += 2*r + 8; });
    return svg(x, 64, 'Coins: ' + f.list.map(k => (f.plain ? {q:'25¢',d:'10¢',n:'5¢',p:'1¢'} : {q:'quarter',d:'dime',n:'nickel',p:'penny'})[k]).join(', '), c); // plain: the question asks for the name
  },
  shapes(f){
    let c = '';
    f.list.forEach((k, i) => { const x = i*100;
      c += `<g transform="translate(${x+10} 4)">` + (k === 'circle' ? '<circle cx="40" cy="40" r="36"' : `<path d="${shapePath[k]}"`) + ' fill="#e3f0f1" stroke="#0f4c5c" stroke-width="4"/></g>';
      c += T(x+50, 106, f.labels ? f.labels[i] : String.fromCharCode(65+i), 'font-weight="700"'); });
    return svg(f.list.length*100, 114, 'Shapes labeled ' + f.list.map((_, i) => f.labels ? f.labels[i] : String.fromCharCode(65+i)).join(', '), c);
  },
  bars(f){
    const W = 360, H = 230, L = 44, B = 190, max = f.max, step = f.step || 1, bw = Math.min(56, (W-L-10)/f.rows.length - 16);
    let c = '';
    for (let v=0; v<=max; v+=step){ const y = B - v/max*160; c += `<line x1="${L}" y1="${y}" x2="${W-6}" y2="${y}" stroke="#c6d6d9"/><text x="${L-8}" y="${y+5}" text-anchor="end" font-size="13" fill="currentColor">${v}</text>`; }
    f.rows.forEach(([n,v], i) => { const x = L + 14 + i*(bw+16), h = v/max*160; c += `<rect x="${x}" y="${B-h}" width="${bw}" height="${h}" fill="#0f4c5c"/>` + T(x+bw/2, B+20, n, 'font-size="14"'); });
    return `<p style="margin:0 0 4px;font-weight:700">${esc(f.title)}</p>` + svg(W, H, f.title, c);
  },
  angle(f){
    const a = f.deg, x2 = 110 + 90*Math.cos(-a*D), y2 = 120 + 90*Math.sin(-a*D);
    return svg(240, 150, `An angle of about ${a} degrees`, `<line x1="110" y1="120" x2="210" y2="120" stroke="#0f4c5c" stroke-width="4" stroke-linecap="round"/><line x1="110" y1="120" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#0f4c5c" stroke-width="4" stroke-linecap="round"/><path d="M140 120 A30 30 0 0 0 ${(110+30*Math.cos(-a*D)).toFixed(1)} ${(120+30*Math.sin(-a*D)).toFixed(1)}" fill="none" stroke="#e8492e" stroke-width="3"/><circle cx="110" cy="120" r="5" fill="#10262d"/>`);
  },
  prism(f){
    const s = 34, dx = 16, dy = -12, ox = 10, oy = 14 + f.w*12 + f.h*s; let c = '';
    const P = pts => `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" stroke="#0f4c5c" stroke-width="1.5" stroke-linejoin="round"`;
    for (let w = f.w-1; w >= 0; w--) for (let z = 0; z < f.h; z++) for (let x = 0; x < f.l; x++){
      const X = ox + x*s + w*dx, Y = oy - z*s + w*dy;
      c += P([[X,Y-s],[X+s,Y-s],[X+s+dx,Y-s+dy],[X+dx,Y-s+dy]]) + ' fill="#ffe08a"/>';
      c += P([[X+s,Y],[X+s+dx,Y+dy],[X+s+dx,Y-s+dy],[X+s,Y-s]]) + ' fill="#e0a92a"/>';
      c += `<rect x="${X}" y="${Y-s}" width="${s}" height="${s}" fill="#ffc93c" stroke="#0f4c5c" stroke-width="1.5"/>`;
    }
    return svg(ox + f.l*s + f.w*dx + 12, oy + 12, `Rectangular prism made of unit cubes, ${f.l} long, ${f.w} wide, ${f.h} high`, c);
  },
  nline(f){
    const n = f.den * f.max, step = Math.min(110, 440 / n), W = 60 + n * step, y = 50; let c = `<line x1="20" y1="${y}" x2="${W-20}" y2="${y}" stroke="#10262d" stroke-width="2"/>`;
    for (let i = 0; i <= n; i++){ const x = 30 + i * step, whole = i % f.den === 0; c += `<line x1="${x}" y1="${y - (whole ? 10 : 6)}" x2="${x}" y2="${y + (whole ? 10 : 6)}" stroke="#10262d" stroke-width="2"/>`; if (whole) c += T(x, y + 30, i / f.den); }
    const px = 30 + f.pt * step; c += `<circle cx="${px}" cy="${y}" r="7" fill="#e8492e"/>` + T(px, y - 16, f.lab || 'P', 'font-weight="700"');
    return svg(W, 90, `Number line from 0 to ${f.max} with each whole split into ${f.den} equal parts and a point ${f.lab || 'P'}`, c);
  },
  lplot(f){
    const W = 60 + f.vals.length * 60, H = 60 + Math.max(...f.cnt, 1) * 20; let c = `<line x1="20" y1="${H-40}" x2="${W-20}" y2="${H-40}" stroke="#10262d" stroke-width="2"/>`;
    f.vals.forEach((v, i) => { const x = 50 + i * 60; c += `<line x1="${x}" y1="${H-46}" x2="${x}" y2="${H-34}" stroke="#10262d" stroke-width="2"/>` + T(x, H - 14, v);
      for (let k = 0; k < f.cnt[i]; k++) c += `<text x="${x}" y="${H - 52 - k * 20}" text-anchor="middle" font-size="18" font-weight="700" fill="#0f4c5c">X</text>`; });
    return `<p style="margin:0 0 4px;font-weight:700">${esc(f.label)}</p>` + svg(W, H, `Line plot. ${f.vals.map((v, i) => `${v}: ${f.cnt[i]}`).join(', ')}`, c);
  },
  stem(f){
    const st = [...new Set(f.data.map(x => Math.floor(x / 10)))], all = []; for (let s = st[0]; s <= st[st.length - 1]; s++) all.push(s);
    const k = f.data[0];
    return `<p style="margin:0 0 4px;font-weight:700">${esc(f.title)}</p><table class="sl"><thead><tr><th>Stem</th><th>Leaf</th></tr></thead><tbody>${all.map(s => `<tr><td>${s}</td><td>${f.data.filter(x => Math.floor(x / 10) === s).map(x => x % 10).join(' ')}</td></tr>`).join('')}</tbody></table><p class="note" style="margin:4px 0 0">Key: ${Math.floor(k / 10)} | ${k % 10} means ${k}</p>`;
  },
  lgraph(f){
    const mx = Math.ceil(Math.max(...f.v) / 10) * 10, mn = Math.max(0, Math.floor(Math.min(...f.v) / 10) * 10 - 10), H = 280, W = 90 + f.v.length * 80, y = v => 20 + (H - 60) * (1 - (v - mn) / (mx - mn)); let c = '';
    for (let t = mn; t <= mx; t += 5){ c += `<line x1="56" y1="${y(t)}" x2="${W - 20}" y2="${y(t)}" stroke="${t % 10 ? '#e3ecee' : '#c6d6d9'}"/>` + (t % 10 ? '' : `<text x="50" y="${y(t) + 5}" text-anchor="end" font-size="13" fill="currentColor">${t}</text>`); }
    const X = i => 96 + i * 80; c += `<polyline points="${f.v.map((v, i) => X(i) + ',' + y(v)).join(' ')}" fill="none" stroke="#0f4c5c" stroke-width="3"/>`;
    f.v.forEach((v, i) => { c += `<circle cx="${X(i)}" cy="${y(v)}" r="5" fill="#e8492e"/>` + T(X(i), H - 18, f.labels[i]); });
    return `<p style="margin:0 0 4px;font-weight:700">${esc(f.title)}</p>` + svg(W, H, `Line graph. ${f.labels.map((l, i) => `${l}: ${f.v[i]}`).join(', ')}`, c);
  },
  coord(f){
    const n = f.max || 8, g = 30, o = 34; let c = '';
    for (let i=0;i<=n;i++){ c += `<line x1="${o+i*g}" y1="${10}" x2="${o+i*g}" y2="${10+n*g}" stroke="#c6d6d9"/><line x1="${o}" y1="${10+i*g}" x2="${o+n*g}" y2="${10+i*g}" stroke="#c6d6d9"/>`;
      c += `<text x="${o+i*g}" y="${30+n*g}" text-anchor="middle" font-size="13" fill="currentColor">${i}</text>`; if (i) c += `<text x="${o-10}" y="${14+(n-i)*g}" text-anchor="end" font-size="13" fill="currentColor">${i}</text>`; }
    c += `<line x1="${o}" y1="${10+n*g}" x2="${o+n*g}" y2="${10+n*g}" stroke="#10262d" stroke-width="2"/><line x1="${o}" y1="10" x2="${o}" y2="${10+n*g}" stroke="#10262d" stroke-width="2"/>`;
    (f.pts||[]).forEach(([x,y,l]) => { c += `<circle cx="${o+x*g}" cy="${10+(n-y)*g}" r="6" fill="#e8492e"/><text x="${o+x*g+10}" y="${10+(n-y)*g-8}" font-size="16" font-weight="700" fill="currentColor">${esc(l)}</text>`; });
    return svg(o+n*g+20, n*g+40, 'Coordinate grid with labeled points', c);
  },
  // Percents (items/g5-pct.js). hgrid: 100 small squares with f.n shaded, filled one column of 10 at a time.
  hgrid(f){
    const u = 22; let c = '';
    for (let k = 0; k < 100; k++) c += `<rect x="${10 + Math.floor(k / 10) * u}" y="${10 + (k % 10) * u}" width="${u}" height="${u}" fill="${k < f.n ? '#ffc93c' : '#e3f0f1'}" stroke="#0f4c5c" stroke-width="1.5"/>`;
    return svg(240, 240, `A big square cut into 100 equal small squares, 10 in each column. ${Math.floor(f.n / 10)} full columns${f.n % 10 ? ` and ${f.n % 10} more squares` : ''} are shaded.`, c + `<rect x="10" y="10" width="220" height="220" fill="none" stroke="#0f4c5c" stroke-width="3"/>`);
  },
  // pbar: a bar for the whole (f.top, 100%) in f.d equal parts with f.s shaded; f.each is written in every part, percents run below (np: only 0% and 100%, when the percent is the question).
  // strip: a plain bar cut into f.d equal parts with f.s colored, and no numbers (grades 1 and 2).
  strip(f){ let c = ''; const w = 400 / f.d; for (let i = 0; i < f.d; i++) c += `<rect x="${10 + i * w}" y="8" width="${w}" height="54" fill="${i < f.s ? '#ffc93c' : '#e3f0f1'}" stroke="#0f4c5c" stroke-width="3"/>`; return svg(420, 70, `A bar cut into ${f.d} equal parts. ${f.s} ${f.s === 1 ? 'part is' : 'parts are'} colored.`, c); },
  pbar(f){
    const X = 24, W = 400, w = W / f.d; let c = `<path d="M${X} 38 V28 H${X + W} V38" fill="none" stroke="currentColor" stroke-width="2"/>` + T(X + W / 2, 20, f.top, 'font-weight="700" fill="currentColor"');
    for (let i = 0; i < f.d; i++) c += `<rect x="${X + i * w}" y="42" width="${w}" height="46" fill="${i < f.s ? '#ffc93c' : '#e3f0f1'}" stroke="#0f4c5c" stroke-width="3"/>` + (f.each ? T(X + (i + .5) * w, 71, f.each, 'font-weight="700" fill="#10262d"') : '');
    for (let i = 0; i <= f.d; i++) if (f.np ? i % f.d === 0 : f.d <= 5 || i % 2 === 0) c += T(X + i * w, 110, `${100 / f.d * i}%`, 'font-size="14" fill="currentColor"');
    return svg(450, 118, `A bar for ${f.top === '?' ? 'the whole' : f.top}, cut into ${f.d} equal parts. ${f.s} ${f.s === 1 ? 'part is' : 'parts are'} shaded.${f.each ? ` Each part is ${f.each}.` : ''}`, c);
  },
  // Fraction bars for lessons: f.den equal parts with f.shade shaded; optional second bar (f.also parts, f.alsoShade shaded).
  fbar(f){
    const bar = (den, sh, y) => { let c = ''; const w = 360 / den; for (let i = 0; i < den; i++) c += `<rect x="${10 + i * w}" y="${y}" width="${w}" height="44" fill="${i < sh ? '#ffc93c' : '#e3f0f1'}" stroke="#0f4c5c" stroke-width="3"/>`; return c + T(392, y + 30, `${sh}/${den}`, 'font-weight="700" text-anchor="start"'); };
    const two = !!f.also, H = two ? 120 : 60;
    return svg(450, H, `Fraction bar with ${f.shade} of ${f.den} parts shaded` + (two ? ` above a bar with ${f.alsoShade || f.shade * f.also / f.den} of ${f.also} parts shaded` : ''), bar(f.den, f.shade, 8) + (two ? bar(f.also, f.alsoShade != null ? f.alsoShade : f.shade * f.also / f.den, 68) : ''));
  },
  // Fact-strategy lesson: an f.r × f.c array split after f.k1 rows, each part labeled with its fact, then the sum.
  split(f){
    const u = 34, X = 20, Y = 34, k = f.k1, a = k * f.c, b = (f.r - k) * f.c; let c = T(X + f.c * u / 2, Y - 12, `${f.c} in each row`, 'font-weight="700"');
    for (let r = 0; r < f.r; r++) for (let j = 0; j < f.c; j++) c += `<rect x="${X + j * u + 2}" y="${Y + r * u + 2}" width="${u - 4}" height="${u - 4}" rx="5" fill="${r < k ? '#2a7de1' : '#ffb13c'}" stroke="#0f4c5c" stroke-width="1.5"/>`;
    const bx = X + f.c * u + 10, br = (y1, y2, t, col) => `<path d="M${bx} ${y1} q10 0 10 10 V${(y1 + y2) / 2 - 6} l8 6 l-8 6 V${y2 - 10} q0 10 -10 10" fill="none" stroke="${col}" stroke-width="3"/>` + T(bx + 30, (y1 + y2) / 2 + 6, t, `font-weight="700" font-size="17" text-anchor="start" fill="${col}"`);
    c += br(Y + 2, Y + k * u - 2, `${k} rows of ${f.c}: ${k} × ${f.c} = ${a}`, '#2a7de1') + br(Y + k * u + 2, Y + f.r * u - 2, `${f.r - k} more row: ${f.r - k} × ${f.c} = ${b}`, '#e8492e');
    c += T(X + f.c * u / 2, Y + f.r * u + 34, `${a} + ${b} = ${a + b}, so ${f.r} × ${f.c} = ${a + b}`, 'font-weight="700" font-size="18"');
    return svg(bx + 300, Y + f.r * u + 50, `${f.r} rows of ${f.c} squares: ${k} blue rows make ${a}, ${f.r - k} orange row makes ${b}, total ${a + b}`, c);
  },
  // Even/odd lesson: each row of f.rows socks grouped into boxed pairs; a lone sock is marked "left over".
  pairs(f){
    const rows = f.rows || [8, 7], R = 16, gap = 92, rowH = 92; let c = '';
    const sock = (x, y, col) => `<path d="M${x - 8} ${y - 22} h16 v22 l10 8 a7 7 0 0 1 -6 12 l-18 -12 a6 6 0 0 1 -2 -4 z" fill="${col}" stroke="#0f4c5c" stroke-width="2"/>`;
    rows.forEach((n, r) => {
      const y = 30 + r * rowH, p = Math.floor(n / 2);
      c += T(36, y + 12, String(n), 'font-weight="700" font-size="22"');
      for (let i = 0; i < p; i++){ const x = 80 + i * gap; c += `<rect x="${x - 8}" y="${y - 28}" width="76" height="58" rx="12" fill="#e3f0f1" stroke="#2a9bb0" stroke-width="2"/>` + sock(x + 16, y + 6, '#ffc93c') + sock(x + 46, y + 6, '#ffc93c'); }
      const end = 80 + p * gap;
      if (n % 2){ c += sock(end + 16, y + 6, '#e8492e') + T(end + 70, y + 6, 'left over', 'font-size="15" font-weight="700" fill="#e8492e" text-anchor="start"'); }
      c += T(end + (n % 2 ? 170 : 20), y + 6, n % 2 ? `→ ${n} is odd` : `→ ${n} is even`, 'font-size="17" font-weight="700" text-anchor="start"');
    });
    return svg(80 + 4 * gap + 280, rows.length * rowH - 10, rows.map(n => `${n} socks: ${Math.floor(n / 2)} pairs${n % 2 ? ' and 1 left over, odd' : ', none left over, even'}`).join('; '), c);
  },
  // Lesson rectangle with labeled sides. mode 'perim': a garden with the ant's path around the outside;
  // mode 'area': unit squares filling the inside.
  lrect(f){
    const u = 56, X = 70, Y = 40, W = f.w * u, H = f.h * u, lab = n => `${n} ${f.unit}`;
    let c = '';
    if (f.mode === 'area'){
      for (let r = 0; r < f.h; r++) for (let k = 0; k < f.w; k++) c += `<rect x="${X + k * u}" y="${Y + r * u}" width="${u}" height="${u}" fill="#c9f0e3" stroke="#0f4c5c" stroke-width="2"/>`;
      c += T(X + W / 2, Y + H + 70, `${f.w} × ${f.h} = ${f.w * f.h} square ${f.unit}`, 'font-weight="700" font-size="18"');
    } else {
      c += `<rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#c9f0e3" stroke="#1d7a55" stroke-width="3"/>`;
      for (let k = 0; k < f.w; k++) for (let r = 0; r < f.h; r++) if ((k + r) % 2 === 0) c += `<text x="${X + k * u + u / 2}" y="${Y + r * u + u / 2 + 10}" text-anchor="middle" font-size="26">🌷</text>`;
      c += `<rect x="${X - 12}" y="${Y - 12}" width="${W + 24}" height="${H + 24}" fill="none" stroke="#e8492e" stroke-width="4" stroke-dasharray="10 8" rx="6"/>`;
      c += `<text x="${X - 14}" y="${Y - 6}" text-anchor="middle" font-size="30">🐜</text>`;
      c += T(X + W / 2, Y + H + 70, `${f.w} + ${f.h} + ${f.w} + ${f.h} = ${2 * (f.w + f.h)} ${f.unit}`, 'font-weight="700" font-size="18" fill="#e8492e"');
    }
    c += T(X + W / 2, Y - 18, lab(f.w), 'font-weight="700" font-size="17"') + T(X + W / 2, Y + H + 34, lab(f.w), 'font-weight="700" font-size="17"');
    c += T(X - 40, Y + H / 2 + 6, lab(f.h), 'font-weight="700" font-size="17"') + T(X + W + 40, Y + H / 2 + 6, lab(f.h), 'font-weight="700" font-size="17"');
    return svg(X + W + 90, Y + H + 84, f.mode === 'area' ? `Rectangle ${lab(f.w)} by ${lab(f.h)} filled with ${f.w * f.h} unit squares` : `Garden ${lab(f.w)} long and ${lab(f.h)} wide with a dashed path all the way around`, c);
  },
  // Lines lesson: a shape with a dashed line of symmetry, parallel lines, perpendicular lines.
  linesym(){
    let c = '<path d="M90 30 C40 -10 0 50 90 110 C180 50 140 -10 90 30Z" fill="#ffd6e0" stroke="#e8492e" stroke-width="3"/><line x1="90" y1="10" x2="90" y2="125" stroke="#0f4c5c" stroke-width="3" stroke-dasharray="8 6"/>' + T(90, 150, 'line of symmetry', 'font-size="15" font-weight="700"');
    c += '<line x1="220" y1="40" x2="350" y2="40" stroke="#2a9bb0" stroke-width="5"/><line x1="220" y1="90" x2="350" y2="90" stroke="#2a9bb0" stroke-width="5"/>' + T(285, 150, 'parallel', 'font-size="15" font-weight="700"');
    c += '<line x1="400" y1="65" x2="520" y2="65" stroke="#2a9bb0" stroke-width="5"/><line x1="460" y1="10" x2="460" y2="120" stroke="#2a9bb0" stroke-width="5"/><rect x="460" y="49" width="16" height="16" fill="none" stroke="#e8492e" stroke-width="3"/>' + T(460, 150, 'perpendicular', 'font-size="15" font-weight="700"');
    return svg(540, 160, 'A heart with a dashed line of symmetry down the middle, two parallel lines, and two perpendicular lines meeting at a square corner', c);
  },
  // Equal-area lesson: the same square cut into halves two different ways (both halves have the same area).
  eqarea(){
    const sq = (x, d, two) => `<rect x="${x}" y="10" width="120" height="120" fill="#e3f0f1" stroke="#0f4c5c" stroke-width="3"/><path d="${d}" fill="#ffc93c" stroke="#0f4c5c" stroke-width="3"/>` + T(x + 60, 155, two, 'font-size="15" font-weight="700"');
    return svg(330, 165, 'Two equal squares, one cut into two rectangles and one cut into two triangles; each half has the same area', sq(20, 'M20 10 H80 V130 H20Z', 'two rectangles') + sq(190, 'M190 10 L310 130 H190Z', 'two triangles'));
  },
  // Rounding line for lessons: from f.from to f.to in ones, point f.pt.
  rline(f){
    const n = f.to - f.from, step = 400 / n, y = 44; let c = `<line x1="20" y1="${y}" x2="${40 + n * step}" y2="${y}" stroke="#10262d" stroke-width="2"/>`;
    for (let i = 0; i <= n; i++){ const x = 30 + i * step, end = i === 0 || i === n; c += `<line x1="${x}" y1="${y - (end ? 12 : 6)}" x2="${x}" y2="${y + (end ? 12 : 6)}" stroke="#10262d" stroke-width="2"/>`; if (end || i === n / 2) c += T(x, y + 32, f.from + i, end ? 'font-weight="700"' : ''); }
    const px = 30 + (f.pt - f.from) * step; c += `<circle cx="${px}" cy="${y}" r="8" fill="#e8492e"/>` + T(px, y - 18, f.pt, 'font-weight="700"');
    return svg(80 + n * step, 90, `Number line from ${f.from} to ${f.to} with ${f.pt} marked`, c);
  }
};
// Grade 6-8 figures (items/figs68.js) and science diagrams (items/sci-figs.js) join the same table.
for (const [k, fn] of Object.entries(window.OWL_FIGS || {})) if (!figs[k]) figs[k] = f => fn(f, { svg, T, esc, mem: () => (st ? (st.sim || (st.sim = {})) : null), save: () => { if (st) save(); },
  fixed: () => !!(prof && prof.simFixed && st && ['full', 'sample', 'weekly'].includes(st.mode)) }); // mem and save: a simulation keeps its trials with the test (items/sci-sim.js); fixed: this state's test shows the finished data table instead

// Typed answers: whole numbers, decimals, negatives, fractions (3/4) and mixed numbers (1 3/4), like FAST's equation editor.
function typedNum(a){
  const t = String(a ?? '').trim().replace(/,/g, '').replace(/[−–]/g, '-').replace(/\s+/g, ' ');
  if (!t) return null;
  let m = /^(-?)(\d+) (\d+)\/(\d+)$/.exec(t); if (m) return +m[4] ? (m[1] ? -1 : 1) * (+m[2] + m[3] / m[4]) : null;
  m = /^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/.exec(t.replace(/ /g, '')); if (m) return +m[2] ? m[1] / m[2] : null;
  const n = Number(t.replace(/ /g, '')); return isFinite(n) ? n : null;
}
// Typed expressions (like FAST's equation editor): "3x + 2", "2(x - 4)", "x^2 + 5x". Parsed into a polynomial
// (map of monomial -> coefficient), so any equivalent form matches. it.expr = right answer as text;
// it.form: 'simple' = like terms combined and no parentheses; 'factor' = written as gcf(...).
function polyOf(src){
  const t = String(src ?? '').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[−–]/g, '-').replace(/[×·∙]/g, '*').replace(/÷/g, '/').replace(/\s+/g, '').toLowerCase();
  if (!t || /[^0-9a-z.+\-*/^()]/.test(t)) return null;
  const tk = t.match(/\d*\.\d+|\d+|[a-z]|[+\-*/^()]/g) || []; let i = 0;
  const P = (o = {}) => o, add = (a, b, s = 1) => { const r = { ...a }; for (const k in b) r[k] = (r[k] || 0) + s * b[k]; for (const k in r) if (Math.abs(r[k]) < 1e-12) delete r[k]; return r; };
  const key = m => Object.keys(m).filter(v => m[v]).sort().map(v => v + (m[v] > 1 ? '^' + m[v] : '')).join('*');
  const unkey = k => { const m = {}; if (k) for (const f of k.split('*')){ const [v, e] = f.split('^'); m[v] = +(e || 1); } return m; };
  const mul = (a, b) => { let r = {}; for (const ka in a) for (const kb in b){ const m = unkey(ka), n = unkey(kb); for (const v in n) m[v] = (m[v] || 0) + n[v]; r = add(r, { [key(m)]: a[ka] * b[kb] }); } return r; };
  const cst = p => { const ks = Object.keys(p); return ks.every(k => k === '') ? (p[''] || 0) : null; };
  const atomStart = () => i < tk.length && /^[\d.a-z(]/.test(tk[i]);
  function expr(){ let r = term(); while (tk[i] === '+' || tk[i] === '-'){ const s = tk[i++] === '-' ? -1 : 1; const b = term(); if (!b) return null; r = add(r, b, s); } return r; }
  function term(){ let r = unary(); if (!r) return null;
    while (tk[i] === '*' || tk[i] === '/' || atomStart()){ const op = tk[i] === '*' || tk[i] === '/' ? tk[i++] : '*'; const b = unary(); if (!b) return null;
      if (op === '*') r = mul(r, b); else { const c = cst(b); if (!c) return null; r = mul(r, { '': 1 / c }); } }
    return r; }
  function unary(){ if (tk[i] === '-'){ i++; const b = unary(); return b && mul(b, { '': -1 }); } if (tk[i] === '+'){ i++; return unary(); } return power(); }
  function power(){ const b = atom(); if (!b) return null; if (tk[i] === '^'){ i++; const e = unary(), n = e && cst(e); if (n == null || n < 0 || n > 20 || n % 1) return null; let r = { '': 1 }; for (let k = 0; k < n; k++) r = mul(r, b); return r; } return b; }
  function atom(){ const x = tk[i]; if (x == null) return null;
    if (x === '('){ i++; const r = expr(); if (tk[i] !== ')') return null; i++; return r; }
    if (/^[a-z]$/.test(x)){ i++; return { [x]: 1 }; }
    if (/^[\d.]+$/.test(x)){ i++; return P({ '': +x }); }
    return null; }
  const r = expr(); return r && i === tk.length ? r : null;
}
function samePoly(a, b){ if (!a || !b) return false; const ks = new Set([...Object.keys(a), ...Object.keys(b)]); for (const k of ks) if (Math.abs((a[k] || 0) - (b[k] || 0)) > 1e-9) return false; return true; }
function exprOk(it, a){
  const p = polyOf(a); if (!samePoly(p, polyOf(it.expr))) return false;
  const t = String(a).replace(/\s+/g, '').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[−–]/g, '-').replace(/[×·∙]/g, '*').toLowerCase();
  if (it.form === 'simple'){ // one number times each letter power, like terms combined, no parentheses
    if (/[()/]/.test(t)) return false;
    const terms = t.replace(/^[+-]/, '').split(/[+-]/), seen = new Set();
    for (const x of terms){ const m = /^(\d*\.?\d+)?\*?((?:[a-z](?:\^\d+)?)*)$/.exec(x); if (!m || (!m[1] && !m[2])) return false;
      const vs = m[2].match(/[a-z]/g) || []; if (new Set(vs).size !== vs.length) return false;
      const k = vs.sort().join(''); if (seen.has(k + '|' + m[2].replace(/[a-z]/g, '').length)) return false; seen.add(k + '|' + m[2].replace(/[a-z]/g, '').length); }
    return true; }
  if (it.form === 'factor'){ // greatest common factor times a sum: 3(2x + 5) or 4x(x − 3)
    const k = t.indexOf('('); if (k < 1 || !/\)$/.test(t)) return false;
    const pre = polyOf(t.slice(0, k).replace(/\*$/, '')), g = polyOf(it.gcf);
    return samePoly(pre, g) || samePoly(pre, polyOf('-(' + it.gcf + ')')); }
  return true;
}
// Symbol buttons under a typed answer, like the equation editors on state tests. Grades 6-8 number answers get a minus sign
// and a fraction bar, which are hard to find on a phone keyboard.
function ansKeys(it){
  const E = it.eqn, ms = bank && bank.ms, lets = it.expr ? [...new Set(String(it.expr).match(/[a-z]/g) || [])] : [];
  const K = E ? E.keys || (E.kind === 'ineq' ? (ms ? ['<', '>', '≤', '≥', '−', E.v] : ['<', '>', E.v]) : E.kind === 'lin' ? ['+', '−', '=', '/', E.v, E.y] : E.kind === 'expr' ? ['+', '−', '×', '÷', '(', ')'] : ['+', '−', '×', '÷', '='].concat(E.v ? [E.v] : []))
    : it.expr ? ['+', '−', '(', ')', '^'].concat(lets) : ms && !it.rule ? ['−', '/', '.'] : ms ? ['−', '.'] : [];
  return K.length ? `<div class="eqkeys" role="group" aria-label="Math symbols">${K.map(k => `<button type="button" class="ghost small" data-ins="${esc(k)}"${k === '^' ? ' aria-label="exponent"' : k === '/' ? ' aria-label="fraction bar"' : ''}>${esc(k)}</button>`).join('')}</div>${it.expr || (E && ms) ? '<p class="note eqsee" aria-live="polite"></p>' : ''}` : '';
}
// How a typed expression reads in math print: 3x^2 - 4 shows as 3x² − 4.
const mathPrint = v => String(v || '').replace(/\^(\d+)/g, (m, d) => d.replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c])).replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/\*/g, '×').replace(/\s*([+=<>≤≥])\s*/g, ' $1 ').replace(/(\S)\s*[-−]\s*/g, '$1 − ').replace(/([(=<>≤≥+×])\s*−\s*/g, '$1 −').replace(/^-/, '−').trim();
function keysBind(root, ent, changed){
  const see = root.querySelector('.eqsee'), show = () => { if (see) see.textContent = ent.value.trim() ? 'Your answer reads: ' + mathPrint(ent.value) : ''; };
  root.querySelectorAll('[data-ins]').forEach(b => b.onclick = () => { if (!ent || ent.disabled) return; const k = b.dataset.ins, s0 = ent.selectionStart ?? ent.value.length, s1 = ent.selectionEnd ?? s0;
    ent.value = ent.value.slice(0, s0) + k + ent.value.slice(s1); changed(); show(); ent.focus(); ent.setSelectionRange(s0 + k.length, s0 + k.length); });
  if (see){ ent.addEventListener('input', show); show(); }
}
const negS = n => n < 0 ? '−' + (-n) : String(n), ptS = p => `(${negS(p[0])}, ${negS(p[1])})`;
// Coordinate grid for plot questions. g = {x:[min,max], y:[min,max]}; it.show = {pts:[[x,y,label]], poly:[[x,y],...]} drawn as given.
/* Open-ended and typed-equation answers, graph building and shape drawing (state tests such as Ohio's ask for these).
   entry + it.rule: any number that fits the rule is right (gt, lt, ge, le, int, mult, digits, at {place: digit}, count {digit: n}).
   entry + it.eqn: a typed equation, inequality or expression, graded by meaning:
     { kind: 'fact', nums, op }      a true equation with exactly these numbers (and this operation)
     { kind: 'eq', v, root, must }   an equation in the letter v whose only solution is root (must = an operation it has to use)
     { kind: 'ineq', v, op, b }      an inequality with the same solutions as v op b
     { kind: 'lin', y, v, expr }     an equation for the line y = expr, in any equivalent form
     { kind: 'expr', value, nums, op } an expression with exactly these numbers and this value
   plot + answer.shape: any shape of that kind is right (optional area, perim). bars: build a bar graph or line plot. */
function eqNorm(a, v){ let t = String(a ?? '').toLowerCase().replace(/,/g, '').replace(/[−–]/g, '-').replace(/[×·∙✕]/g, '*').replace(/÷/g, '/').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/=</g, '<=').replace(/=>/g, '>=').replace(/\s+/g, '');
  if (v !== 'x') t = t.replace(/x/g, '*'); return t; }
function eqEval(src, v, val){ let i = 0; const s = src;
  const num = () => { const m = /^\d*\.?\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return +m[0]; };
  const atom = () => { const c = s[i]; if (c === '-'){ i++; return -fac(); } if (c === '('){ i++; const r = sum(); if (s[i] !== ')') throw 0; i++; return r; }
    if (v && c === v){ i++; return val; } return num(); };
  const fac = () => atom();
  const term = () => { let r = fac(); for (;;){ const c = s[i]; if (c === '*'){ i++; r *= fac(); } else if (c === '/'){ i++; const d = fac(); if (!d) throw 0; r /= d; }
    else if (c === '(' || (v && c === v) || (/[\d.]/.test(c || '') && /[a-z)]/.test(s[i - 1] || ''))) r *= fac(); else return r; } };
  const sum = () => { let r = term(); for (;;){ const c = s[i]; if (c === '+'){ i++; r += term(); } else if (c === '-'){ i++; r -= term(); } else return r; } };
  const r = sum(); if (i !== s.length || !isFinite(r)) throw 0; return r; }
const eqNums = t => (t.match(/\d*\.?\d+/g) || []).map(Number).sort((a, b) => a - b);
const sameNums = (a, b) => a.length === b.length && a.every((x, j) => Math.abs(x - [...b].sort((p, q) => p - q)[j]) < 1e-9);
const hasOp = (t, op) => !op || (op === '*' ? /\*|\d\(|\)\(|\d[a-z]|[a-z]\(/.test(t) : op === '-' ? /[\da-z)]-/.test(t) : t.includes(op));
function eqnOk(it, a){ const E = it.eqn, t = eqNorm(a, E.v); if (!t) return false;
  if (E.kind === 'lin'){ // any equation for the same line: y = 3x + 5, 3x + 5 = y, y − 5 = 3x ...
    const s2 = String(a).replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g, '($1+$2/$3)').split('='); if (s2.length !== 2) return false; const L = polyOf(s2[0]), R = polyOf(s2[1]), want = polyOf(`(${E.expr}) - ${E.y}`); if (!L || !R || !want) return false;
    const got = {}; for (const k of new Set([...Object.keys(L), ...Object.keys(R)])) got[k] = (L[k] || 0) - (R[k] || 0);
    const c = got[E.y] ? got[E.y] / want[E.y] : 0; return !!c && [...new Set([...Object.keys(got), ...Object.keys(want)])].every(k => Math.abs((got[k] || 0) - c * (want[k] || 0)) < 1e-9); }
  try {
    const m = t.split(/(<=|>=|=|<|>)/);
    if (E.kind === 'expr'){ if (m.length !== 1) return false; return Math.abs(eqEval(t, null, 0) - E.value) < 1e-9 && (!E.nums || sameNums(eqNums(t), E.nums)) && hasOp(t, E.op); }
    if (m.length !== 3 || !m[0] || !m[2]) return false; const [L, rel, R] = m;
    if (E.kind === 'fact') return rel === '=' && Math.abs(eqEval(L, null, 0) - eqEval(R, null, 0)) < 1e-9 && sameNums(eqNums(t), E.nums) && hasOp(t, E.op) && (!E.not || eqNorm(E.not, null) !== t);
    if (!t.includes(E.v)) return false;
    const f = x => { try { return eqEval(L, E.v, x) - eqEval(R, E.v, x); } catch(e){ return NaN; } };
    if (E.kind === 'eq'){ if ((L === E.v && /^-?[\d.]+$/.test(R)) || (R === E.v && /^-?[\d.]+$/.test(L))) return false; // the solution alone, such as w = 9, is not the equation
      if (rel !== '=' || !hasOp(t, E.must) || (E.nums && !sameNums(eqNums(t), E.nums))) return false; const z = f(E.root); return Math.abs(z) < 1e-9 && [1, 2, 7].every(d => !(Math.abs(f(E.root + d)) < 1e-9)); }
    if (E.kind === 'ineq'){ const T = (o, d) => o === '<' ? d < -1e-9 : o === '>' ? d > 1e-9 : o === '<=' ? d < 1e-9 : o === '>=' ? d > -1e-9 : false;
      return rel !== '=' && [-10, -1, -.5, 0, .5, 1, 10].every(d => T(rel, f(E.b + d)) === T(E.op, d)); }
  } catch(e){ return false; }
  return false; }
function ruleOk(it, a){ const v = typedNum(a), R = it.rule; if (v === null) return false;
  if (R.gt != null && !(v > R.gt)) return false; if (R.lt != null && !(v < R.lt)) return false; if (R.ge != null && !(v >= R.ge)) return false; if (R.le != null && !(v <= R.le)) return false;
  if ((R.int || R.mult || R.digits || R.at || R.count || R.prime) && !Number.isInteger(v)) return false;
  if (R.mult && v % R.mult) return false; if (R.notMult && v % R.notMult === 0) return false;
  const d = String(Math.abs(v)); if (R.digits && d.length !== R.digits) return false;
  if (R.at) for (const [pl, dg] of Object.entries(R.at)) if (+(d[d.length - 1 - pl] || 0) !== dg) return false;
  if (R.count) for (const [dg, n] of Object.entries(R.count)) if (d.split(dg).length - 1 !== n) return false;
  if (R.prime){ if (v < 2) return false; for (let k = 2; k * k <= v; k++) if (v % k === 0) return false; }
  if (R.odd && Math.abs(v) % 2 !== 1) return false; if (R.even && v % 2) return false;
  return true; }
const SHAPE_NM = { square: 'square', rect: 'rectangle', rectns: 'rectangle that is not a square', righttri: 'right triangle', rightiso: 'right triangle with two equal sides', isotri: 'triangle with two equal sides',
  trap: 'shape with exactly one pair of parallel sides', para: 'parallelogram', parans: 'parallelogram with no right angles', rhombus: 'rhombus' };
function shapeOrder(P){ const cx = P.reduce((s, p) => s + p[0], 0) / P.length, cy = P.reduce((s, p) => s + p[1], 0) / P.length; return P.slice().sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx)); }
function shapeOk(A, pts){ const tri = /tri|iso/.test(A.shape), n = tri ? 3 : 4; if (!Array.isArray(pts) || pts.length !== n || new Set(pts.map(String)).size !== n) return false;
  const P = shapeOrder(pts), E = P.map((p, i) => { const q = P[(i + 1) % n]; return [q[0] - p[0], q[1] - p[1]]; }), len2 = E.map(e => e[0] * e[0] + e[1] * e[1]);
  const cr = (a, b) => a[0] * b[1] - a[1] * b[0], dot = (a, b) => a[0] * b[0] + a[1] * b[1], eq = (a, b) => Math.abs(a - b) < 1e-9;
  const area = Math.abs(P.reduce((s, p, i) => s + cr(p, P[(i + 1) % n]), 0)) / 2; if (area < 1e-9) return false;
  if (E.some((e, i) => eq(cr(e, E[(i + 1) % n]), 0))) return false; // three corners in a line
  const right = E.map((e, i) => eq(dot(e, E[(i + 1) % n]), 0)), par = (i, j) => eq(cr(E[i], E[j]), 0);
  let ok;
  if (tri){ const iso = eq(len2[0], len2[1]) || eq(len2[1], len2[2]) || eq(len2[0], len2[2]);
    ok = A.shape === 'righttri' ? right.some(Boolean) : A.shape === 'rightiso' ? right.some(Boolean) && iso : iso; }
  else { const p1 = par(0, 2), p2 = par(1, 3), allR = right.every(Boolean), allE = len2.every(x => eq(x, len2[0]));
    ok = A.shape === 'square' ? allR && allE : A.shape === 'rect' ? allR : A.shape === 'rectns' ? allR && !allE : A.shape === 'trap' ? p1 !== p2 : A.shape === 'para' ? p1 && p2 : A.shape === 'parans' ? p1 && p2 && !right.some(Boolean) : A.shape === 'rhombus' ? allE : false; }
  if (!ok) return false;
  if (A.area != null && !eq(area, A.area)) return false;
  if (A.perim != null && !eq(len2.reduce((s, x) => s + Math.sqrt(x), 0), A.perim)) return false;
  return true; }
// Build-a-graph: it.cats (labels), it.given (fixed values or null), it.step (value between grid lines), it.max, it.inc (how much one press changes), it.style 'bar' | 'dot'.
function barsVals(it, a){ return it.cats.map((c, j) => it.given && it.given[j] != null ? it.given[j] : (a && a[j]) || 0); }
function barsSvg(it, a){ const V = barsVals(it, a), n = it.cats.length, dot = it.style === 'dot', step = it.step || 1, rows = Math.ceil(it.max / step), cw = Math.max(40, Math.min(64, Math.floor(420 / n)));
  const L = dot ? 14 : 46, Tp = it.title ? 30 : 12, u = Math.max(20, Math.min(34, Math.floor(250 / rows))), W = L + n * cw + 14, H = Tp + rows * u + (it.xl ? 56 : 38), Y = v => Tp + (it.max - v) / step * u, base = Y(0);
  let c = it.title ? T(W / 2, 18, it.title, 'font-size="15" font-weight="700" text-anchor="middle"') : '';
  if (!dot){ for (let r = 0; r <= rows; r++){ const v = r * step; c += `<line x1="${L}" y1="${Y(v)}" x2="${W - 10}" y2="${Y(v)}" stroke="${r ? '#cfdfe2' : '#10262d'}" stroke-width="${r ? 1 : 2}"/>` + T(L - 6, Y(v) + 4, String(v), 'font-size="12" text-anchor="end"'); }
    c += `<line x1="${L}" y1="${Tp}" x2="${L}" y2="${base}" stroke="#10262d" stroke-width="2"/>`;
    if (it.yl) c += `<text x="12" y="${(Tp + base) / 2}" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor" transform="rotate(-90 12 ${(Tp + base) / 2})">${esc(it.yl)}</text>`; }
  else c += `<line x1="${L}" y1="${base}" x2="${W - 10}" y2="${base}" stroke="#10262d" stroke-width="2"/>`;
  V.forEach((v, j) => { const x = L + j * cw, fx = it.given && it.given[j] != null, col = fx ? '#2a9bb0' : '#e8492e';
    if (dot){ c += `<line x1="${x + cw / 2}" y1="${base - 5}" x2="${x + cw / 2}" y2="${base + 5}" stroke="#10262d" stroke-width="2"/>`; for (let k = 0; k < v; k++) c += T(x + cw / 2, base - 8 - k * u * .8, '✕', `font-size="18" font-weight="700" text-anchor="middle" fill="${col}"`); }
    else if (v > 0) c += `<rect x="${x + cw * .18}" y="${Y(v)}" width="${cw * .64}" height="${base - Y(v)}" fill="${col}" rx="3"/>`;
    c += T(x + cw / 2, base + 18, it.cats[j], 'font-size="12" text-anchor="middle"'); });
  if (it.xl) c += T(L + n * cw / 2, H - 8, it.xl, 'font-size="12" font-weight="700" text-anchor="middle"');
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${esc(it.title || 'Graph')}. ${it.cats.map((k, j) => `${k}: ${V[j]}`).join(', ')}" data-b="${L},${cw},${Tp},${u},${step},${it.max},${it.inc || step}">${c}</svg>`; }
function plotSvg(it, P){
  // g.dx / g.dy = value between grid lines (default 1); clicks snap to grid crossings.
  const g = it.grid, [x0, x1] = g.x, [y0, y1] = g.y, dx = g.dx || 1, dy = g.dy || 1, nx = (x1 - x0) / dx, ny = (y1 - y0) / dy;
  const u = Math.min(44, Math.floor(380 / Math.max(nx, ny))), L = 34, Tp = 14;
  const W = L + nx * u + 24, H = Tp + ny * u + 34, X = x => L + (x - x0) / dx * u, Y = y => Tp + (y1 - y) / dy * u, sx = nx > 14 ? 2 : 1, sy = ny > 14 ? 2 : 1;
  let c = '';
  for (let i = 0; i <= nx; i++){ const x = x0 + i * dx; c += `<line x1="${X(x)}" y1="${Y(y1)}" x2="${X(x)}" y2="${Y(y0)}" stroke="${x === 0 ? '#10262d' : '#cfdfe2'}" stroke-width="${x === 0 ? 2 : 1}"/>`; }
  for (let i = 0; i <= ny; i++){ const y = y0 + i * dy; c += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="${y === 0 ? '#10262d' : '#cfdfe2'}" stroke-width="${y === 0 ? 2 : 1}"/>`; }
  const ay = y0 <= 0 && 0 <= y1 ? 0 : y0, ax = x0 <= 0 && 0 <= x1 ? 0 : x0;
  for (let i = 0; i <= nx; i++){ const x = x0 + i * dx; if (i % sx === 0 && !(x === 0 && ax === 0 && ay === 0 && x0 < 0)) c += T(X(x), Math.min(Y(ay) + 17, H - 4), negS(x), 'font-size="12"'); }
  for (let i = 0; i <= ny; i++){ const y = y0 + i * dy; if (i % sy === 0 && y !== ay) c += T(X(ax) - 6, Y(y) + 4, negS(y), 'font-size="12" text-anchor="end"'); }
  if (g.xl) c += T(X(x1) + 4, Y(ay) - 6, g.xl, 'font-size="13" font-weight="700" text-anchor="end"');
  if (g.yl) c += T(X(ax) + 6, Y(y1) + 12, g.yl, 'font-size="13" font-weight="700" text-anchor="start"');
  const sh = it.show || {};
  if (sh.poly) c += `<polygon points="${sh.poly.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="rgba(42,155,176,.15)" stroke="#2a9bb0" stroke-width="3"${sh.open ? ' stroke-dasharray="0"' : ''}/>`;
  (sh.pts || []).forEach(([x, y, l]) => { c += `<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="#2a9bb0"/>` + (l ? T(X(x) + 9, Y(y) - 8, l, 'font-size="15" font-weight="700" text-anchor="start"') : ''); });
  if (it.line && P.length >= 2 && P[0][0] !== P[1][0]){ const m = (P[1][1] - P[0][1]) / (P[1][0] - P[0][0]), f = x => P[0][1] + m * (x - P[0][0]);
    let xa = x0, xb = x1; if (m){ const ya = (y0 - P[0][1]) / m + P[0][0], yb = (y1 - P[0][1]) / m + P[0][0]; xa = Math.max(x0, Math.min(ya, yb)); xb = Math.min(x1, Math.max(ya, yb)); }
    c += `<line x1="${X(xa)}" y1="${Y(f(xa))}" x2="${X(xb)}" y2="${Y(f(xb))}" stroke="#e8492e" stroke-width="3"/>`; }
  if (it.answer && it.answer.shape && P.length >= 2) c += `<polygon points="${shapeOrder(P).map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="rgba(232,73,46,.12)" stroke="#e8492e" stroke-width="3"/>`;
  P.forEach(([x, y]) => { c += `<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="#e8492e" stroke="#fff" stroke-width="2"/>`; });
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="Coordinate grid from x = ${negS(x0)} to ${negS(x1)} and y = ${negS(y0)} to ${negS(y1)}. Your points: ${P.length ? P.map(ptS).join(', ') : 'none'}" data-g="${x0},${x1},${y0},${y1},${L},${Tp},${u},${dx},${dy}">${c}</svg>`;
}
// Points (FAST: some two-part math questions are worth 2 points, 1 per part). Returns [earned, possible].
// STAAR scoring (TEA "New Question Types" scoring guide): multipart, multiselect, match table and multi-point graphs
// are worth 2 points, with 1 point for a partly right answer. Multipart: Part A right alone = 1, Part B alone = 0.
function staarPts(it){
  if (it.points) return it.points;
  if (it.type === 'ebsr') return 2;
  if (it.type === 'multi') return it.answer.length >= 2 ? 2 : 1;
  if (it.type === 'match' && it.grid) return it.rows.length >= 3 ? 2 : 1;
  if (it.type === 'plot') return !it.answer.line && !it.answer.shape && it.answer.pts.length >= 3 ? 2 : 1;
  return 1;
}
// The order in which the labels wait to be dragged. Where label 1 belongs in box 1, label 2 in box 2 and so on, the labels are shown
// in a mixed order, so that a child has to think. The question itself, its answer and saved work stay as they are.
const tileOrder = it => { const n = it.tiles.length, ids = it.tiles.map((_, j) => j); if (n < 2 || !Array.isArray(it.answer) || !it.answer.every((x, j) => x === j)) return ids; if (n === 2) return [1, 0];
  const h = [...it.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), o = ids.map(j => (j + 1 + h % (n - 1)) % n); return h & 8 ? o : o.reverse(); };
// Drag and drop (like STAAR's and FAST's): labels (tiles) are dragged into boxes (bins). it.answer[j] = the box for label j,
// or -1 for an extra label that belongs in no box. it.one: each box holds one label (labeling, ordering).
// The answer is an array with each label's box (null = still in the bank).
let dragSel = null;
function dragHtml(it, a){
  const at = Array.isArray(a) ? a : [], tile = j => `<button type="button" class="dtile" data-tile="${j}" aria-pressed="${dragSel === j}">${esc(it.tiles[j])}</button>`;
  const bank = tileOrder(it).map(j => at[j] == null || at[j] < 0 ? tile(j) : '').join('');
  return `<div class="dbank" data-bin="-1" role="group" aria-label="Labels to place">${bank || '<span class="note">All labels are placed.</span>'}</div>
    <div class="dbins${it.one ? ' one' : ''}${it.row ? ' row' : ''}">${it.bins.map((b, k) => `<div class="dbin" data-bin="${k}" role="button" tabindex="0" aria-label="Box: ${esc(b)}"><b>${esc(b)}</b><div class="dslot">${it.tiles.map((t, j) => at[j] === k ? tile(j) : '').join('')}</div></div>`).join('')}</div>`;
}
const dragText = (it, a) => it.bins.map((b, k) => `${b}: ${it.tiles.filter((t, j) => (Array.isArray(a) ? a[j] : null) === k).join(', ') || '?'}`).join('; ');
function dragMove(it, j, k){
  const v = Array.from({ length: it.tiles.length }, (_, i) => (st.ans[it.id] || [])[i] ?? null);
  if (it.one && k >= 0) v.forEach((x, i) => { if (x === k && i !== j) v[i] = null; }); // a box that holds one label gives its old label back
  v[j] = k < 0 ? null : k; st.ans[it.id] = v; dragSel = null; save();
}
function dragBind(it, chk){
  const box = app.querySelector('[data-dnd]'); if (!box) return;
  const draw = () => { box.innerHTML = dragHtml(it, st.ans[it.id]); const m = document.getElementById('flowmsg'); if (m && hasAns(it, st.ans[it.id])) m.remove(); if (chk) box.querySelectorAll('button').forEach(b => b.disabled = true); };
  if (chk){ draw(); return; }
  let drag = null, skip = false; // drag = { j, x0, y0, ghost }
  box.onclick = e => { if (skip){ skip = false; return; }
    const t = e.target.closest('[data-tile]'), b = e.target.closest('[data-bin]');
    // A tap on a label that is already in a box counts as a tap on that box while another label is waiting to be placed (Beta8 tester, 2026-12-27).
    const into = t && dragSel != null && +t.dataset.tile !== dragSel && t.closest('.dbin'); if (into){ dragMove(it, dragSel, +into.dataset.bin); draw(); return; }
    if (t){ const j = +t.dataset.tile; dragSel = dragSel === j ? null : j; draw(); const n = box.querySelector(`[data-tile="${j}"]`); if (n) n.focus(); return; }
    if (b && dragSel != null){ dragMove(it, dragSel, +b.dataset.bin); draw(); } };
  box.onkeydown = e => { const b = e.target.closest && e.target.closest('.dbin'); if (b && e.target === b && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); if (dragSel != null){ dragMove(it, dragSel, +b.dataset.bin); draw(); const n = box.querySelector(`.dbin[data-bin="${b.dataset.bin}"]`); if (n) n.focus(); } } };
  box.onpointerdown = e => { const t = e.target.closest('[data-tile]'); if (!t || e.button > 0) return; drag = { j: +t.dataset.tile, x0: e.clientX, y0: e.clientY, ghost: null, el: t, id: e.pointerId }; };
  box.onpointermove = e => { if (!drag || e.pointerId !== drag.id) return;
    if (!drag.ghost){ if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < (e.pointerType === 'mouse' ? 8 : 14)) return; // a finger rolls a little during a tap
      const r = drag.el.getBoundingClientRect(), g = drag.ghost = drag.el.cloneNode(true); g.className = 'dtile dghost'; g.style.width = r.width + 'px'; drag.dx = e.clientX - r.left; drag.dy = e.clientY - r.top;
      document.body.appendChild(g); drag.el.classList.add('lift'); try { box.setPointerCapture(e.pointerId); } catch (x) {} }
    drag.ghost.style.left = (e.clientX - drag.dx) + 'px'; drag.ghost.style.top = (e.clientY - drag.dy) + 'px';
    const el = document.elementFromPoint(e.clientX, e.clientY), over = el && el.closest('[data-bin]');
    box.querySelectorAll('[data-bin]').forEach(x => x.classList.toggle('over', x === over)); };
  const end = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (!d.ghost) return;
    d.ghost.remove(); skip = true; setTimeout(() => { skip = false; }, 0);
    const el = e.type === 'pointerup' ? document.elementFromPoint(e.clientX, e.clientY) : null, over = el && el.closest('[data-dnd] [data-bin]');
    if (over) dragMove(it, d.j, +over.dataset.bin); draw(); };
  box.onpointerup = end; box.onpointercancel = end;
}
function staarCredit(it, a){
  const mx = staarPts(it); if (correct(it, a)) return [mx, mx]; if (mx === 1 || a == null) return [0, mx];
  let one = false;
  if (it.type === 'ebsr') one = Array.isArray(a) && correct(it.parts[0], a[0]);
  else if (it.type === 'multi'){ if (Array.isArray(a)){ const r = a.filter(x => it.answer.includes(x)).length, w = a.length - r; one = w <= 1 && r >= it.answer.length - 1 && a.length <= it.answer.length + (it.n ? 0 : 1); } }
  else if (it.type === 'drag'){ if (Array.isArray(a)){ const bad = it.answer.filter((x, j) => (a[j] == null ? -1 : a[j]) !== x).length; one = bad <= Math.max(1, Math.floor((it.answer.length - 1) / 2)); } }
  else if (it.type === 'match'){ if (Array.isArray(a)){ const bad = it.answer.filter((x, j) => a[j] !== x).length; one = bad <= Math.max(1, Math.floor((it.answer.length - 1) / 2)); } }
  else if (it.type === 'plot' && !it.answer.shape){ if (Array.isArray(a)){ const P = it.answer.pts, hit = P.filter(([x, y]) => a.some(p => p[0] === x && p[1] === y)).length; one = hit === P.length - 1 && a.length <= P.length; } }
  return [one ? 1 : 0, mx];
}
function credit(it, a){ if (prof && prof.scoring === 'staar') return staarCredit(it, a);
  const mx = it.points || 1; if (mx === 1) return [correct(it, a) ? 1 : 0, 1];
  if (it.type === 'ebsr') return [Array.isArray(a) ? Math.min(mx, it.parts.filter((p, k) => correct(p, a[k])).length) : 0, mx];
  return [correct(it, a) ? mx : 0, mx]; }
// Questions with several picks: says which picks were right, which do not belong and which are missing, so a "Not yet" is never a riddle.
/* The first line of the second-try box for questions with more than one thing to get right (2026-12-29): it says how far the
   first answer got and what kind of slip it was, but never which pick, box or point is wrong. */
function tryNote(it, a){
  if (!Array.isArray(a)) return '';
  const pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, is = n => n === 1 ? 'is' : 'are';
  if (it.type === 'multi' || it.type === 'hot'){
    const ok = a.filter(x => it.answer.includes(x)).length, extra = a.length - ok, miss = it.answer.length - ok, one = it.answer.length === 1;
    if (one && a.length === 1) return it.type === 'hot' ? 'That is not the right place yet. Read the question again, then check each choice against it.' : '';
    if (!ok) return 'None of your picks fit yet. Read the question again, then test each choice on its own.';
    if (!extra) return `What you picked is right, but ${miss === 1 ? 'one more choice is' : `${miss} more choices are`} right, too.`;
    if (!miss) return `You found every right choice, but ${extra === 1 ? 'one of your picks does' : `${extra} of your picks do`} not belong.`;
    return `${ok} of your ${pl(a.length, 'pick')} ${is(ok)} right. Test each choice on its own and change the ${extra === 1 ? 'one that does' : 'ones that do'} not fit.`;
  }
  if (it.type === 'ebsr'){
    const r = it.parts.map((p, k) => correct(p, a[k])), n = r.filter(Boolean).length;
    return n ? `Part ${'AB'[r.indexOf(true)]} is right. Look at Part ${'AB'[r.indexOf(false)]} again.` : 'Both parts need another look. Start with Part A, because Part B builds on it.';
  }
  const near = { match: 'row', drop: 'blank', fill: 'blank', drag: 'box', bars: 'bar' }[it.type];
  if (near){
    const V = it.type === 'bars' ? barsVals(it, a) : a, use = it.answer.map((x, j) => j).filter(j => !(it.type === 'bars' && it.given && it.given[j] != null) && !(it.type === 'drag' && it.answer[j] < 0)), n = use.length;
    const ok = it.type === 'fill' ? -1 : use.filter(j => it.type === 'bars' ? Math.abs(V[j] - it.answer[j]) < 1e-9 : V[j] === it.answer[j]).length, names = near === 'box' ? 'boxes' : near + 's';
    if (n < 2 || ok < 0) return ''; if (!ok) return `None of the ${n} ${names} ${is(n)} right yet. Do one at a time, and start with the one you are most sure of.`;
    return `${ok} of the ${n} ${names} ${is(ok)} right. Check them one at a time and change what does not fit.`;
  }
  if (it.type === 'shade'){ const n = a.filter(Boolean).length; return n > it.answer ? 'You shaded too many parts. Count the parts again.' : 'You shaded too few parts. Count the parts again.'; }
  if (it.type === 'plot' && it.answer.line){ const [m, b] = it.answer.line, ok = a.filter(([x, y]) => Math.abs(m * x + b - y) < 1e-9).length; return ok ? 'One of your points is on the line. Check the other one.' : 'Your points are not on the line yet. Work out one point first, and use the slope to find the next one.'; }
  if (it.type === 'plot' && it.answer.pts && !it.answer.shape){ const ok = it.answer.pts.filter(([x, y]) => a.some(p => p[0] === x && p[1] === y)).length; return it.answer.pts.length < 2 ? 'That point is not in the right place yet. The first number tells how far to go to the side, and the second number tells how far to go up or down.' : ok ? `${ok} of the ${it.answer.pts.length} points ${is(ok)} in the right place.` : 'The points are not in the right place yet. Check one point at a time.'; }
  return '';
}
function pickNote(it, a){
  if (!Array.isArray(a) || !a.length) return '';
  const pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, q = js => js.map(j => `"${it.choices[j]}"`).join(', ');
  if (it.type === 'multi'){
    const right = a.filter(x => it.answer.includes(x)), extra = a.filter(x => !it.answer.includes(x)), miss = it.answer.length - right.length;
    if (!extra.length && !miss) return '';
    return `${right.length} of the ${pl(it.answer.length, 'right choice')} ${right.length === 1 ? 'was' : 'were'} picked.${extra.length ? ` ${extra.length === 1 ? 'This pick does' : 'These picks do'} not belong: ${q(extra)}.` : ''}${miss ? ` ${pl(miss, 'right choice')} ${miss === 1 ? 'was' : 'were'} missed.` : ''} A select-all question is right only with every right choice and no extra ones.`;
  }
  if (it.type === 'match' || it.type === 'drop'){
    const ok = it.answer.filter((x, j) => a[j] === x).length, n = it.answer.length;
    return ok === n || n < 2 ? '' : `${ok} of ${n} ${it.type === 'match' ? 'rows' : 'blanks'} ${ok === 1 ? 'is' : 'are'} right. The whole question is right only when all ${n} are.`;
  }
  return '';
}
function correct(it, a){
  if (a == null) return false;
  switch (it.type){
    case 'mc': return a === it.answer;
    case 'multi': case 'hot': return Array.isArray(a) && a.length === it.answer.length && it.answer.every(x => a.includes(x));
    // Two-part (Part A / Part B, like FAST's evidence-based questions): both parts must be right.
    case 'ebsr': return Array.isArray(a) && it.parts.every((p, k) => correct(p, a[k]));
    case 'entry': { if (it.eqn) return eqnOk(it, a); if (it.rule) return ruleOk(it, a); if (it.expr) return exprOk(it, a); const v = typedNum(a); return v !== null && Math.abs(v - it.answer) < 1e-9; }
    case 'shade': return Array.isArray(a) && a.filter(Boolean).length === it.answer;
    case 'fill': return Array.isArray(a) && it.answer.every((x, j) => { if (typeof x === 'number'){ const v = typedNum(String(a[j] ?? '').replace(/^\$/, '')); return v !== null && Math.abs(v - x) < 1e-9; }
      return String(a[j] ?? '').toLowerCase().replace(/[\s.]/g, '').replace(/[ap]m$/, '').replace(/^0/, '') === x; });
    case 'drop': case 'match': return Array.isArray(a) && it.answer.every((x,j) => a[j] === x);
    case 'drag': return Array.isArray(a) && it.answer.every((x, j) => (a[j] == null ? -1 : a[j]) === x); // every label in its box; extra labels stay in the bank
    case 'bars': { if (!Array.isArray(a)) return false; const V = barsVals(it, a); return it.answer.every((x, j) => Math.abs(V[j] - x) < 1e-9); }
    case 'plot': { if (!Array.isArray(a) || !a.length) return false; const A = it.answer;
      if (A.shape) return shapeOk(A, a);
      if (A.line){ const [m, b] = A.line; return a.length >= 2 && new Set(a.map(p => p[0])).size >= 2 && a.every(([x, y]) => Math.abs(m * x + b - y) < 1e-9); }
      return a.length === A.pts.length && A.pts.every(([x, y]) => a.some(p => p[0] === x && p[1] === y)); }
  }
  return false;
}

/* Guest quick start (2026-12-17 tester feedback: free practice opened on Grade 3 Florida and the state picker was far away).
   A visitor with no account and no state chosen yet first picks grade, state (plain names) and subject. */
function guestStart(){
  const app = document.getElementById('app');
  if (!app || fam.kidMode || fam.kids.length || st.kid || st.started || gState() || curView() === 'family') return false;
  let g = null, sj = st.subject || 'math';
  app.innerHTML = `<div class="gstart"><h3>Free practice: choose a grade, state and subject</h3><p class="note">No sign-up needed. Free practice is ${SAMPLE_CAP} quick samples a day in each subject, about 10 questions each. With a free account, each child gets their own ${SAMPLE_CAP} a day. You can change these picks any time.</p>
    <p class="gq" id="gsq1">1. What grade are you in?</p><div class="gtiles" role="radiogroup" aria-labelledby="gsq1">${ALLG.map(x => `<label class="gtile"><input type="radio" name="gsg" value="${x}"><span>${x}<small>${x === 'K' ? 'Kindergarten' : 'Grade'}</small></span></label>`).join('')}</div>
    <p class="gq"><label for="gsst">2. Where do you go to school?</label></p><select id="gsst"><option value="">Choose your state</option>${STATES.map(([c, n]) => `<option value="${c}">${esc(n)}</option>`).join('')}</select>
    <p class="gq" id="gsq3">3. What do you want to practice?</p><div class="grades" role="group" aria-labelledby="gsq3" id="gssub"></div><p class="note" id="gssn" aria-live="polite"></p>
    <p class="err" id="gserr" role="alert"></p><div class="row-b"><button class="sun" type="button" id="gsgo">Start free practice</button></div>
    <p class="note">Have a username from your grown-up? <a href="#kid">Kid sign in</a></p></div>`;
  // The subjects follow the grade and state picked above (Nehal 2026-12-28: Science was missing here): science from grade 3,
  // social studies where the state tests it in that grade. Before a grade is picked, science is offered too.
  const subs = () => { const r = app.querySelector('input[name=gsg]:checked'), gr = r && r.value, c = document.getElementById('gsst').value, l = gr ? subjList(c, gr) : [...CORE, 'sci'];
    if (!l.includes(sj)) sj = 'math';
    document.getElementById('gssub').innerHTML = l.map(x => `<button type="button" class="${x === sj ? 'sun' : 'ghost'}" data-gss="${x}" aria-pressed="${x === sj}">${SUBJ[x].name}</button>`).join('');
    document.getElementById('gssn').textContent = gr && !l.includes('sci') ? 'Science starts in Grade 3.' : '';
    app.querySelectorAll('[data-gss]').forEach(b => b.onclick = () => { sj = b.dataset.gss; app.querySelectorAll('[data-gss]').forEach(x => { const on = x === b; x.className = on ? 'sun' : 'ghost'; x.setAttribute('aria-pressed', on); }); }); };
  subs(); app.querySelectorAll('input[name=gsg]').forEach(x => x.onchange = subs); document.getElementById('gsst').onchange = subs;
  document.getElementById('gsgo').onclick = () => {
    const r = app.querySelector('input[name=gsg]:checked'), c = document.getElementById('gsst').value, err = document.getElementById('gserr'); g = r && r.value;
    if (!g || !c){ err.textContent = !g ? 'Pick your grade first.' : 'Pick your state (or "Outside the United States").'; return; }
    try { localStorage.setItem('owl.gstate', c); } catch(e){}
    const sel = document.getElementById('spst'); if (sel) sel.value = c;
    STD = stdOfState(c) || STD; st = fresh(g, null, sj); save(); render(); goPractice();
  };
  return true;
}
// The simulation sets of this grade, above the topic list. The first eight show; the rest open with a button or a search.
let simAll = false;
const SIM_SHOW = 8;
function simPane(){
  const l = simSets(); if (!l.length) return '';
  return `<div id="simpane"><h4 class="simh">🔬 Practice with simulations</h4><p class="note">Choose the settings, run the trials and use your own data table. All the questions in a set are about one investigation.</p>
    <div class="topics">${l.map((t, i) => `<button type="button" class="topic" data-topic="${esc(t.id)}" data-q="${esc((t.name + ' ' + SIM_WORDS + ' ' + [...new Set(topicPool(t).map(it => (topicsFor().find(x => TOPICS.match(x, it)) || {}).name).filter(Boolean))].join(' ')).toLowerCase())}"${i >= SIM_SHOW ? ` data-more${simAll ? '' : ' hidden'}` : ''} ${family() ? '' : 'disabled'}>${esc(t.name)}</button>`).join('')}</div>
    ${l.length > SIM_SHOW ? `<p><button type="button" class="linkbtn" id="simmore" aria-expanded="${simAll}">${simAll ? 'Show fewer simulations' : `Show all ${l.length} simulations`}</button></p>` : ''}<h4 class="simh">All topics</h4></div>`;
}
function intro(){
  if (fam.kidMode && fam.kids[0] && !fam.kids[0].picked) return kidPick();
  if (guestStart()) return;
  const kid = kidById(st.kid), gs = !kid && !st.kid ? gState() : '', kstd = kid ? stdOfState(kid.state) : gs ? stdOfState(gs) : null, kst = kid ? kid.state : gs;
  if (kstd && kstd !== STD){ STD = kstd; setup(st.grade); }
  const star = bank.style === 'star' && bank.tts !== false, timed = !!tinfo('minutes');
  // On a child's page the weekly plan and topics come first, then tests; on the homepage tests come first.
  const atEnd = curView() === 'family', pn = atEnd ? (pane === 'plan' && !hasPlan(st.subject, st.grade) ? 'topic' : pane) : null; // child page: 'plan' = weekly plan + topics, 'test' = tests only
  const testSeg = `    <div id="testsec" class="testsec psec"><h3 class="sech" ${atEnd ? 'style="margin-top:28px"' : ''}>Practice tests · ${gname(st.grade)}: ${prof ? esc(prof.test) : ccMode() ? (st.subject === 'read' ? 'Reading' : 'Math') + ' skills practice' : esc(bank.test)}</h3>
    <p>${kidVoice(prof ? esc(prof.about) : ccMode() ? `Practice built on the Common Core ${st.subject === 'read' ? 'reading and language' : 'math'} skills taught in most US states. Practice tests mix every skill area for the grade, and topic sets let your child work on one skill at a time.` : esc(bank.about))}</p>
    <ul>${Object.entries(cats).filter(([k]) => !SCI_NAMES[k.slice(1)]).map(([, c]) => `<li>${esc(c)}</li>`).join('')}</ul>
    <div class="opts" role="radiogroup" style="margin-bottom:18px">
      ${family() ? `<label class="opt"><input type="radio" name="mode" value="weekly" ${st.mode!=='full'?'checked':''}> <span><b>Weekly practice</b>: ${sets.weekly.length} questions, ${testMinutes('weekly') ? testMinutes('weekly') + '-minute timer' : 'no timer'}${weeklyTopics().length ? ', mixed from recent plan weeks' : ''}</span></label>` : `<label class="opt"><input type="radio" name="mode" value="sample" ${st.mode!=='full'?'checked':''}> <span><b>Quick sample</b>: ${sets.sample.length} questions, no timer</span></label>`}
      <label class="opt${family() ? '' : ' locked'}"><input type="radio" name="mode" value="full" ${st.mode==='full' && family()?'checked':''} ${family() ? '' : 'disabled'}> <span><b>Full-length practice</b>: ${fullN()} questions${wrN()}${timed ? `, ${tinfo('minutes')}-minute timer${prof ? ' like test day' : ccMode() ? '' : ' like test day'}` : prof && prof.timeNote ? `, ${esc(prof.timeNote)}` : ', same length as test day, no timer'}${family() ? '' : ' <em class="lv m">Paid plan</em>'}</span></label>
    </div>
    ${star ? `<p class="note">${kidTalk() ? 'Tap Read to me on any question to hear it.' : kidVoice(esc(bank.ttsNote || 'Every question has a Read to me button, so early readers can listen.'))}</p>` : ''}
    ${family() ? ttsNote() : ''}
    <p class="note">${kidTalk() ? 'This is practice, not the real test. Your score shows what you know and what to work on next.' : prof && prof.note ? kidVoice(esc(prof.note)) : ccMode() ? 'Practice scores show strengths and next steps. They are not official state test scores and do not predict a state test result.' : 'Practice scores show strengths and next steps. They are not official FAST scores and do not predict a FAST result.'}</p>
    ${!family() && st.mode !== 'full' ? (sampleCapped() ? `<div class="upsell"><p><b>That's ${SAMPLE_CAP} quick samples today${st.kid && kidById(st.kid) ? ' for ' + esc(kidById(st.kid).nick) : ''}. Great work!</b> Free practice resets tomorrow. A paid plan adds a weekly plan for the school year, unlimited practice, full-length tests and topic sets.</p>${kidTalk() ? '' : '<p><a href="#pricing">See plans and prices</a></p>'}</div>` : kidTalk() ? `<p class="note">You can do ${SAMPLE_CAP} quick samples a day in each subject. You have ${SAMPLE_CAP - samplesToday()} left today in ${SUBJ[st.subject].name.toLowerCase()}.</p>` : `<p class="note">Free plan: ${SAMPLE_CAP} quick samples a day in each subject${st.kid && kidById(st.kid) ? ', per child' : ' on this device (per child with a free account)'}. Starting this one uses 1; you have ${SAMPLE_CAP - samplesToday()} left today in ${SUBJ[st.subject].name.toLowerCase()}.</p>`) : ''}
    <button class="sun" id="go" type="button" ${!family() && st.mode !== 'full' && sampleCapped() ? 'disabled' : ''}>Start the test</button></div>`;
  app.innerHTML = `
    ${atEnd && kid ? `${subjNav(kid, st.subject, pn)}<h2 class="pane-h">${PANES[pn][0]} · ${SUBJ[st.subject].name}${fam.kidMode ? '' : ` · ${esc(kid.nick)}`}</h2>` : fam.kidMode ? `<h3>What do you want to practice?</h3>` : fam.kids.length ? `<h3>Who's practicing?</h3>
    <div class="grades" role="group" aria-label="Child">${fam.kids.map(k => `<button type="button" class="${k.id===st.kid?'sun':'ghost'}" data-k="${esc(k.id)}" aria-pressed="${k.id===st.kid}">${esc(k.nick)}</button>`).join('')}<button type="button" class="${!kid?'sun':'ghost'}" data-k="" aria-pressed="${!kid}">Guest</button></div>` : `<p class="note">Tip: <a href="${fam.state === 'in' ? '#account' : '#create'}">${fam.state === 'in' ? 'add your kids' : 'create a free parent account'}</a> to save each child's results and see their progress.</p>`}
    ${gs && STATE && STATE.tests[gs] ? `<p class="stbanner">📍 <b>${esc((STATES.find(x => x[0] === gs) || ['', gs])[1])}</b> · ${esc(STATE.tests[gs].name)} practice tests · ${gname(st.grade)} <a href="#states">Change state</a></p>` : ''}
    ${kstd && !fam.kidMode && !SUBJ[st.subject].only ? `<details class="note stdinfo"><summary>${kid ? esc(kid.nick) + ': ' : ''}<b>${esc(kidWhere({ state: kst, grade: st.grade }) || (STATES.find(x => x[0] === gs) || ['', gs])[1])}</b> · ${kst === 'FL' ? stdShort(kst) : ownMath(kst) ? 'topics follow your state\'s own standards' : 'questions follow Common Core skills'} <span class="why">What's this?</span></summary><p>${stdBlurb(kst)}${kid ? '' : ' <a href="#states">Change state</a>'}</p></details>` : ''}
    ${atEnd && kid ? '' : `<h3>Choose a subject</h3>
    <div class="grades" role="group" aria-label="Subject">${subjList(curState(), st.grade).map(s => `<button type="button" class="${s===st.subject?'sun':'ghost'}" data-s="${s}" aria-pressed="${s===st.subject}">${SUBJ[s].name}</button>`).join('')}</div>`}
    ${fam.kidMode || (atEnd && kid) ? '' : `<h3>Choose a grade</h3>
    <div class="grades" role="group" aria-label="Grade">${gradesFor(st.subject).filter(g => hasSubj(st.subject, curState(), g)).map(g => `<button type="button" class="${g===st.grade?'sun':'ghost'}" data-g="${g}" aria-pressed="${g===st.grade}">${g==='K'?'K':g}</button>`).join('')}</div>`}
    ${atEnd ? '' : testSeg}
    ${pn !== 'test' && pn !== 'topic' && planHtml() ? `<section class="psec" aria-label="Weekly practice plan">${planHtml()}</section>` : ''}
    ${pn !== 'test' && topicsFor().length ? `<section class="psec" aria-label="Practice by topic"><div class="tsh" style="margin-top:28px">${pn === 'topic' && atEnd ? '<span></span>' : `<h3 class="sech" style="margin:0">Practice by topic${family() ? '' : ' <em class="lv m">Paid plan</em>'}</h3>`}<input type="search" id="tsearch" placeholder="🔍 Search topics" aria-label="Search topics" autocomplete="off"></div>
    <p class="note">Short sets of ${TOPIC_N} questions on one skill. They get harder after right answers and easier after a miss. ${kidTalk() ? 'You see' : kidVoice('Your child sees')} the answer and an explanation after each question.</p>
    ${simPane()}
    ${(btn => { const core = topicsCore(), als = topicsAlso(), prev = als.list, more = topicsFor().filter(t => !core.includes(t) && !prev.includes(t)); return `<div class="topics">${core.map(btn).join('')}</div>${prev.length ? `<h4 class="tmore">Also on your state's test</h4><p class="note tmoren">The ${gname(st.grade).toLowerCase()} science test in your state covers ${als.from}, too. These topics review them.</p><div class="topics">${prev.map(btn).join('')}</div>` : ''}${more.length ? `<h4 class="tmore">More ${SUBJ[st.subject].name.toLowerCase()} topics</h4><p class="note tmoren">${(window.OWL_SCI_BAND || {})[`S${st.grade}~${curState()}`] ? `In ${kidTalk() ? 'your' : 'this'} state, each school chooses which science topics to teach in grades 6, 7 and 8. If ${kidTalk() ? 'your class' : "your child's class"} is on another topic, find it here.` : `${st.subject === 'math' ? `${kidTalk() ? 'Your' : 'This'} state teaches these skills in another grade.` : `These are taught in other states${/^[678]$/.test(st.grade) ? ' or in another grade' : ''}.`} ${kidTalk() ? 'You can' : kidVoice('Your child can')} practice them too.`}</p>${more.length > 20 && more.every(t => t.area) ? [['ps', 'Physical science'], ['es', 'Earth and space science'], ['ls', 'Life science']].map(([a, n]) => { const l = more.filter(t => t.area === a); return l.length ? `<h5 class="tarea">${n}</h5><div class="topics">${l.map(btn).join('')}</div>` : ''; }).join('') : `<div class="topics">${more.map(btn).join('')}</div>`}` : ''}`; })(t => { const sm = st.subject === 'sci' && topicPool(t).some(isSimQ); return `<button type="button" class="topic" data-topic="${t.id}" data-q="${esc((t.name + ' ' + topicWords(t) + (sm ? ' ' + SIM_WORDS : '')).toLowerCase())}" ${family() ? '' : 'disabled'}${ccNote(t)}>${esc(t.name)}${sm ? '<small>🔬 Has a simulation</small>' : ''}</button>`; })}
    <p class="note" id="tnone" hidden>No topic matches that search. Try a shorter word.</p>
    ${family() ? '' : upsell('Topic practice')}</section>` : ''}
    ${atEnd && pn !== 'plan' && pn !== 'topic' ? testSeg : ''}`;
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { st = fresh(b.dataset.g, st.kid); save(); render(); app.querySelector(`[data-g="${b.dataset.g}"]`)?.focus(); });
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = e => { e.preventDefault(); const s = b.dataset.s, gs = gradesFor(s); st = fresh(gs.includes(st.grade) ? st.grade : gs[0], st.kid, s); planWeek = null; save(); render(); app.querySelector(`[data-s="${s}"]`)?.focus(); });
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = kidById(b.dataset.k); st = fresh(k && BANK[bkey(k.grade)] ? k.grade : st.grade, k ? k.id : null); save(); render(); app.querySelector(`[data-k="${b.dataset.k}"]`)?.focus(); });
  app.querySelectorAll('[data-std]').forEach(b => b.onclick = () => { STD = b.dataset.std; try { localStorage.setItem('owl.std', STD); } catch(e){} render(); app.querySelector(`[data-std="${STD}"]`)?.focus(); });
  const ts = document.getElementById('tsearch');
  if (ts) ts.oninput = () => { const q = ts.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let any = false;
    app.querySelectorAll('[data-topic]').forEach(b => { const on = q.every(w => b.dataset.q.includes(w)); b.hidden = !on || (!q.length && !simAll && 'more' in b.dataset); any = any || on; });
    const shown = e => [...e.querySelectorAll('[data-topic]')].some(b => !b.hidden);
    app.querySelectorAll('.tarea').forEach(h => { h.hidden = !shown(h.nextElementSibling); });
    app.querySelectorAll('.tmore').forEach(h => { const n = h.nextElementSibling; let on = false; for (let e = n.nextElementSibling; e && e.matches('.topics, .tarea'); e = e.nextElementSibling) on = on || (e.matches('.topics') && shown(e)); h.hidden = n.hidden = !on; });
    const sp = document.getElementById('simpane'); if (sp){ sp.hidden = ![...sp.querySelectorAll('[data-topic]')].some(b => !b.hidden); const m = document.getElementById('simmore'); if (m) m.hidden = !!q.length; }
    document.getElementById('tnone').hidden = any; };
  const sm = document.getElementById('simmore'); if (sm) sm.onclick = () => { simAll = !simAll; render(); const m = document.getElementById('simmore'); if (m) m.focus(); };
  app.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => { if (!family()) return; const id = b.dataset.topic;
    // Every topic set starts with its lesson (2 pages) when one exists.
    if (lessonOf(id)){ const go = () => startTopic(id); go.n = TOPIC_N; showLesson(id, go); goPractice(); } else startTopic(id); });
  const ps = document.getElementById('plstart'); if (ps) ps.onclick = () => { plSet(newPlan()); planWeek = null; render(); };
  const ph = document.getElementById('plhere'); if (ph) ph.onclick = () => { const sv = plGet(), pl = planOf(); if (!sv || !pl || !planWeek) return; sv.shift = (sv.shift || 0) + planWeek - planNow(sv, pl).n; plSet(sv); planWeek = null; render(); };
  const pr = document.getElementById('plreset'); if (pr) pr.onclick = () => askYes('Reset the plan?', 'The plan goes back to this week of the school year and its checkmarks are cleared.', 'Yes, reset the plan', 'Keep my plan', () => { plSet(newPlan()); planWeek = null; render(); });
  app.querySelectorAll('[data-pw]').forEach(b => b.onclick = () => { const sv = plGet(), pl = planOf(); if (!sv || !pl) return; const cur = planNow(sv, pl).n;
    planWeek = +b.dataset.pw === 0 ? null : Math.max(1, Math.min(pl.weeks.length, (planWeek || cur) + +b.dataset.pw)); render(); });
  app.querySelectorAll('[data-pday]').forEach(b => b.onclick = () => { const sv = plGet(), pl = planOf(); if (!sv || !pl || !family()) return;
    const cur = planNow(sv, pl).n, w = planWeek || cur, d = PLANS.schedule(pl, sv.start).weeks[w - 1].days[+b.dataset.pday], day = `${w}-${b.dataset.pday}`;
    if (d.test) startTest(d.test === 'sample' && family() ? 'weekly' : d.test, day);
    // First day of a new topic: show its lesson first (unless done already).
    else if (!d.review && !sv.done[day] && lessonOf(d.topic) && (+b.dataset.pday === 0 || PLANS.schedule(pl, sv.start).weeks[w - 1].days[0].topic !== d.topic)) showLesson(d.topic, () => startTopic(d.topic, day));
    else startTopic(d.topic, day); });
  app.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => showLesson(b.dataset.lesson, family() ? () => startTopic(b.dataset.lesson) : null));
  app.querySelectorAll('[data-pane]').forEach(b => b.onclick = () => { pane = b.dataset.pane; if (st.mode === 'full') st.mode = 'sample'; render(); goPractice(); });
  const phm = document.getElementById('panehome'); if (phm) phm.onclick = () => { famSubj = st.subject; practiceOn(false); renderFamily(); window.scrollTo(0, 0); };
  const go = document.getElementById('go'); if (go) go.onclick = () => startTest(app.querySelector('input[name=mode]:checked').value);
}
const timed = () => testMinutes() > 0;
function left(){ return Math.max(0, st.t0 + testMinutes()*60000 - Date.now()); }
// The test is not on the screen: another page of the site, the child page, another part of the home page, or another browser tab.
function offTest(){ const pr = document.getElementById('practice'); if (document.hidden || !pr) return document.hidden; const r = pr.getBoundingClientRect(); return !pr.getClientRects().length || r.bottom <= 0 || r.top >= innerHeight; }
// Keeps time away out of the practice time. True while the child is away.
// Away starts at the last moment on the test, also when the page was closed in between (before 2026-12-30 a test opened again the next day had lost that time).
function awayTick(){
  const now = Date.now(), last = Math.max(st.seen || 0, st.t0 || 0), gap = now - last > 90000; // never before this practice began
  if (offTest()){ if (!st.aw || st.aw < st.t0){ st.aw = gap ? last : now; save(); } return true; }
  if (st.aw){ st.t0 += Math.max(0, now - Math.max(st.aw, st.t0)); st.aw = 0; st.seen = now; save(); } // a break of any length does not use up test time
  else if (gap){ st.t0 += now - last; st.seen = now; save(); }
  else if (now - last > 10000 || !st.seen){ st.seen = now; save(); }
  return false;
}
function clock(){
  if (st.pz && drOn()) return; // paused (drc tools below)
  const el = document.getElementById('tmr'); if (!el || awayTick()) return;
  const ms = left(), m = Math.floor(ms/60000), s = Math.floor(ms/1000)%60;
  el.textContent = `${m}:${String(s).padStart(2,'0')} left`;
  if (ms <= 0){ while (extend()); st.done = true; st.t1 = Date.now(); save(); render(); }
}
function speak(it, btn){
  // sayChoices: false keeps the child decoding the printed words on their own (phonics, word reading)
  return readOut([it.say || it.stem, ...(it.sayChoices !== false ? (it.choices || []).map((c, j) => `${String.fromCharCode(65+j)}. ${c}`) : [])], btn);
}

const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five'];
// hk: the key that the Highlight tool stores this question's (or this part's) colored words under.
const hlA = k => tlOn() && !drOn() && !/undefined/.test(k) ? ` data-hl="${esc(k)}"` : '';
function body(it, a, nm = 'q', hk = it.id){
  if (it.type === 'mc' || it.type === 'multi'){
    const multi = it.type === 'multi';
    return `${multi ? `<p class="note">${it.n ? `Choose ${NUMW[it.n] || it.n} answers.` : 'Select all that apply.'}</p>` : ''}<div class="opts" role="${multi?'group':'radiogroup'}">${it.choices.map((c,j) => {
      const on = multi ? (a||[]).includes(j) : a === j;
      return `<label class="opt"><input type="${multi?'checkbox':'radio'}" name="${nm}" value="${j}" ${on?'checked':''}> <b class="ltr">${String.fromCharCode(65+j)}.</b><span${/^\p{Extended_Pictographic}\uFE0F?$/u.test(c) ? ' class="bigpic"' : ''}${hlA(`c:${hk}:${j}`)}>${escB(c)}</span></label>`;
    }).join('')}</div>`;
  }
  // Click-the-sentence (like FAST's selectable hot text): sentences from the passage; the child clicks the one(s) asked for.
  if (it.type === 'hot'){
    const n = it.answer.length;
    // Hot spot on a diagram (science): the parts of the picture are the choices.
    if (it.spot && figs[it.spot.k]) return `<p class="note">Click ${n > 1 ? `${NUMW[n] || n} parts` : 'one part'} of the picture. Click again to unselect.</p><div class="fig spotfig">${figs[it.spot.k]({ ...it.spot, hot: { nm, sel: a || [] } })}</div>`;
    return `<p class="note">Click ${n > 1 ? `${NUMW[n] || n} sentences` : 'the sentence'}. Click again to unselect.</p>${it.lead ? `<p class="hlead">${esc(it.lead)}</p>` : ''}<div class="hot" role="group">${it.opts.map((o,j) => `<span role="button" tabindex="0" class="hs" data-h="${j}" data-nm="${nm}" aria-pressed="${(a||[]).includes(j)}">${esc(o)}</span>`).join(' ')}</div>`;
  }
  if (it.type === 'ebsr') return it.parts.map((p, k) => `<section class="ebsr"><h4>Part ${'AB'[k]}</h4><div class="stem"${hlA(`e:${hk}:${k}`)}>${escB(p.stem)}</div>${body(p, (a || [])[k], 'q' + k, hk + ':' + k)}</section>`).join('');
 // Written response (state tests such as STAAR's extended constructed response): not scored here; the parent report shows it with a checklist.
  if (it.type === 'write') return `${it.plan ? `<ul class="wplan">${it.plan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<label for="wr" class="note">Type your answer below. ${esc(it.len || '')}</label><textarea id="wr" rows="12" style="width:100%;font:inherit;font-size:1.05rem;padding:12px;border-radius:12px;border:2px solid #cfe0e3;margin-top:6px">${esc(a ?? '')}</textarea><p class="note" id="wrn">${String(a || '').trim().split(/\s+/).filter(Boolean).length} words</p>`;
  if (it.type === 'entry') return `<div class="entry"><label for="ent" class="sr" style="position:absolute;left:-9999px">Your answer</label><input id="ent" inputmode="${bank && bank.ms || it.frac || it.expr || it.eqn ? 'text' : (it.rule && it.rule.dec) || gnum() >= 4 ? 'decimal' : 'numeric'}" autocomplete="off" value="${esc(a ?? '')}"><span>${esc(it.unit)}</span></div>${ansKeys(it)}${it.eqn ? `<p class="note">${it.eqn.kind === 'expr' ? 'Type an expression, like 3 × 4 + 2.' : it.eqn.kind === 'ineq' ? `Type an inequality, like ${it.eqn.v} > 3. You can type <= for ≤ and >= for ≥.` : it.eqn.kind === 'lin' ? `Type an equation with ${it.eqn.y} and ${it.eqn.v}, like ${it.eqn.y} = 4${it.eqn.v} + 9.` : `Type an equation, like ${it.eqn.v ? `3 × ${it.eqn.v} = 12` : '3 × 4 = 12'}.`} Tap a symbol to add it. You can also type * for × and / for ÷.</p>` : it.rule ? '<p class="note">More than one answer can be right. Type one number that works.</p>' : it.frac ? '<p class="note">Type a fraction with a slash, like 3/4. For a mixed number, put a space: 1 3/4.</p>' : it.expr ? `<p class="note">Type an expression, like 3x + 2 or 4(x − 1). Use ^ for exponents: x^2 means x². ${it.form === 'simple' ? 'Combine like terms, with no parentheses.' : it.form === 'factor' ? 'Write it as a number times a sum in parentheses.' : ''}</p>` : ''}`;
  // Fraction model (like FAST): tap or drag across parts to shade. it.bars = how many wholes; it.cols = columns per row (10 for a hundred grid).
  if (it.type === 'shade'){
    const s = a || Array(it.parts).fill(false), bars = it.bars || 1, per = it.parts / bars, cols = it.cols || per, sq = cols < per;
    let h = ''; for (let b = 0; b < bars; b++) h += `<div class="shade${sq ? ' sq' : ''}" style="grid-template-columns:repeat(${cols},1fr)">${s.slice(b * per, (b + 1) * per).map((on, j) => `<button type="button" data-p="${b * per + j}" aria-pressed="${on}" aria-label="${bars > 1 ? `Whole ${b + 1}, part ${j + 1}` : `Part ${b * per + j + 1}`}"></button>`).join('')}</div>`;
    return `<div class="shadew${bars > 1 ? ' multi' : ''}" data-sh>${h}</div><p class="note">Shaded: <b id="shc">${s.filter(Boolean).length}</b> of ${it.parts} parts. Tap again to unshade.${sq || bars > 1 || per > 6 ? ' You can also drag across parts.' : ''}</p>`;
  }
  // Graphing (like FAST's GRID items): click the grid to plot points, or type a point. it.n = points to plot; it.line draws a line through the first two.
  if (it.type === 'plot'){ const P = a || [], need = it.n || 1;
    return `<div class="plotw" data-plot>${plotSvg(it, P)}</div><p class="note">${it.line ? 'Plot two points on the line. The line is drawn through them.' : it.answer && it.answer.shape ? `Plot the ${NUMW[need] || need} corners of your shape. The sides are drawn for you. More than one answer can be right.` : `Plot ${NUMW[need] || need} point${need > 1 ? 's' : ''}.`} Click a point where grid lines cross. Click a point again to remove it.</p>
      <div class="plotin"><label>x <input id="px" inputmode="text" autocomplete="off" aria-label="x-coordinate"></label><label>y <input id="py" inputmode="text" autocomplete="off" aria-label="y-coordinate"></label><button type="button" class="ghost small" id="padd">Add point</button><button type="button" class="ghost small" id="pclr">Clear</button></div>
      <p class="note">Your points: ${P.length ? P.map(ptS).join(', ') : 'none yet'}</p>`; }
  if (it.type === 'bars'){ const V = barsVals(it, a), inc = it.inc || it.step || 1, dot = it.style === 'dot';
    return `<div class="plotw barsw" data-bars>${barsSvg(it, a)}</div><div class="barsc">${it.cats.map((c, j) => it.given && it.given[j] != null ? '' : `<div><span>${dot ? 'Xs above ' : ''}${esc(c)}:</span><button type="button" class="ghost small" data-bv="${j},-1" aria-label="${esc(c)}: ${dot ? 'remove one X' : 'lower the bar'}">−</button><b>${V[j]}</b><button type="button" class="ghost small" data-bv="${j},1" aria-label="${esc(c)}: ${dot ? 'add one X' : 'raise the bar'}">+</button></div>`).join('')}</div><p class="note">${dot ? 'Use + and − to add or remove an X above each number.' : `Use + and − to set each ${it.given && it.given.some(x => x != null) ? 'missing ' : ''}bar, or tap the graph at the height you want.`}</p>`; }
  if (it.type === 'drag') return `<p class="note">Drag each label into a box. On a touch screen or keyboard, tap a label, then tap a box. To change an answer, move the label again.</p><div class="dnd" data-dnd>${dragHtml(it, a)}</div>`;
  // Drop-down (like FAST's editing task choice): pick a word or number for each blank in the sentence.
  if (it.type === 'drop'){ const s = a || [];
    return `<p class="note">Choose from each drop-down menu.</p><p class="dropt">${it.text.split(/\{(\d)\}/).map((x, j) => j % 2 ? `<select data-m="${x}" aria-label="Blank ${+x + 1}"><option value="">Choose</option>${it.opts[x].map(o => `<option ${s[x]===o?'selected':''}>${esc(o)}</option>`).join('')}</select>` : x.trim() ? `<span${hlA(`d:${hk}:${j}`)}>${esc(x)}</span>` : esc(x)).join('')}</p>`; }
  // Table to fill in (performance tasks): null cells are boxes to type in; answers are kept in reading order.
  if (it.type === 'fill'){ const s = Array.isArray(a) ? a : []; let k = -1;
    return `<p class="note">Type your answers in the boxes.</p><div class="scroll"><table class="pttab fillt"><thead><tr>${it.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${it.rows.map(r => `<tr>${r.map((c, j) => c === null ? (k++, `<td><input data-fc="${k}" inputmode="${it.answer.every(x => typeof x === 'number') ? 'decimal' : 'text'}" autocomplete="off" aria-label="${esc(r[0])}: ${esc(it.head[j])}" value="${esc(s[k] ?? '')}"></td>`) : j ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
  if (it.type === 'match'){
    const s = a || [];
    // Table match (like FAST): one row per statement, one column per choice; click one box in each row.
    if (it.grid) return `<div class="gridw"><table class="gridm"><thead><tr><th></th>${it.opts.map(o => `<th scope="col">${esc(o)}</th>`).join('')}</tr></thead><tbody>${it.rows.map((r,j) => `<tr><th scope="row"${hlA(`m:${hk}:${j}`)}>${esc(r[0])}</th>${it.opts.map(o => `<td><label><input type="radio" name="g${j}" data-gm="${j}" value="${esc(o)}" aria-label="${esc(r[0])}: ${esc(o)}" ${s[j]===o?'checked':''}><span class="gml">${esc(o)}</span></label></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (it.opts) return `<div class="match tbl">${it.rows.map((r,j) => `<div><span${hlA(`m:${hk}:${j}`)}>${esc(r[0])}</span><select data-m="${j}" aria-label="${esc(r[0])}"><option value="">Choose</option>${it.opts.map(o => `<option ${s[j]===o?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`).join('')}</div>`;
    return `<div class="match">${it.rows.map((r,j) => `<div><span>${r[0]}</span><select data-m="${j}" aria-label="Compare ${r[0]} and ${r[1]}"><option value="">?</option>${['<','>','='].map(o => `<option ${s[j]===o?'selected':''}>${o}</option>`).join('')}</select><span>${r[1]}</span></div>`).join('')}</div>`;
  }
}

// One part of a math performance task: text, a list, a table or a drawing (items/m-perf.js).
const taskBlock = b => b.p ? `<p>${esc(b.p)}</p>` : b.list ? `<ul class="ptl">${b.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : b.fig ? `<div class="fig">${figs[b.fig.k](b.fig)}</div>`
  : `<div class="scroll"><table class="pttab"><caption>${esc(b.cap)}</caption><thead><tr>${b.head.map(h => h === '' ? '<td></td>' : `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map((c, j) => j ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function passage(ids){
  return [].concat(ids).map(id => { const p = psgOf(id); let n = 0;
    // Listening passages (Smarter Balanced Claim 3): the child listens first; the words stay hidden unless needed.
    if (p.listen) return `<article class="psg-text" aria-label="${esc(p.title)}"><h4>🎧 Listen: ${esc(p.title)}</h4>${p.intro ? `<p class="note">${esc(p.intro)}</p>` : ''}<p class="note">Press Play to hear it. You can play it again as many times as you need.</p><div class="row-b"><button class="sun" type="button" data-listen="${esc(id)}">▶︎ Play</button><button class="ghost" type="button" data-showtxt="${esc(id)}">Show the words</button></div><div data-txt="${esc(id)}" hidden>${p.paras.map(t => `<p>${esc(t)}</p>`).join('')}</div></article>`;
    if (p.task) return `<article class="psg-text" aria-label="${esc(p.title)}"><h4>${esc(p.title)}</h4>${p.task.map(taskBlock).join('')}</article>`;
    return `<article class="psg-text" aria-label="${esc(p.title)}"><h4>${esc(p.title)}</h4>${p.by ? `<p class="by">${esc(p.by)}</p>` : ''}${p.intro ? `<p class="note">${esc(p.intro)}</p>` : ''}${p.paras.map(t => t.startsWith('## ') ? `<h5>${esc(t.slice(3))}</h5>`
      : p.poem ? `<p class="stz">${t.split('\n').map(l => `<span class="vl">${esc(l)}</span>`).join('')}</p>`
      : `<p><span class="pn">${++n}</span>${esc(t).replace(/\n/g, '<br>')}</p>`).join('')}${[].concat(p.fig || []).filter(f => figs[f.k]).map(f => `<div class="fig">${figs[f.k](f)}</div>`).join('')}</article>`; }).join('');
}
/* Feedback that reacts to the child's own answer: on a first miss, a hint and one more try;
   on a second miss, the answer, what probably went wrong, and the steps. Scores use the first answer. */
const numOf = v => { const m = String(v ?? '').replace(/,/g, '').match(/-?\d+(\.\d+)?/); return m ? Number(m[0]) : null; };
// Answer choices that are expressions ("(6 + 5) × (6 + 2)"): work them out so hints can talk about values.
const isExpr = x => /^[\d\s().,+−×÷-]+$/.test(String(x)) && /[+−×÷]|\d\s*-\s*\d/.test(String(x)) && /\d/.test(String(x));
const exprVal = x => { if (!isExpr(x)) return null; try { const v = Function('"use strict";return (' + String(x).replace(/,/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-') + ')')(); return Number.isFinite(v) ? Math.round(v * 1e6) / 1e6 : null; } catch(e){ return null; } };
function exprSteps(x){
  // "(6 + 5) × (6 + 2)" -> "(6 + 5) × (6 + 2) = 11 × 8 = 88"
  const out = [String(x)]; let t = String(x);
  for (let i = 0; i < 4 && /\(/.test(t); i++){ t = t.replace(/\(([^()]+)\)/g, (m, e) => String(exprVal(e)).replace('-', '−')); out.push(t); }
  const v = exprVal(x); if (String(v) !== out[out.length - 1]) out.push(String(v).replace('-', '−'));
  return out.join(' = ');
}
function exprHint(it, a){
  if (it.type !== 'mc' || !isExpr(it.choices[a]) || !isExpr(it.choices[it.answer])) return '';
  const v = exprVal(it.choices[a]), c = exprVal(it.choices[it.answer]), tgt = (String(it.stem).match(/[\d(][\d\s().+−×÷-]*[\d)]/g) || []).filter(isExpr).pop();
  if (v == null || c == null) return '';
  if (v === c) return `Your choice does make ${c.toLocaleString()}, but look at how the question wants the numbers used. Read it again.`;
  return `Work out your choice: ${exprSteps(it.choices[a])}. That is not the same value${tgt ? ` as ${tgt.trim()}` : ''}. Look for the choice that makes the same number.`;
}
// Reading: say why the picked choice is wrong, from the passage itself (Nick, 2026-12-16).
const RSTOP = new Set('the and that this with from have has had they their them there was were are for but not you your its it his her she him who what which when where why how about into than then also only more most very some many much can will would could should been being one two all any each other just like over after before because while said says'.split(' '));
// Practice-only language questions with label choices: explain why the picked label does not fit.
const APPEAL_DEF = { ethos: 'building trust in the speaker or a source', pathos: 'stirring up feelings', logos: 'facts, numbers and reasons', counterclaim: 'telling the other side\'s view' };
function langDiag(it, a){
  const s = String(it.stem), pick = String(it.choices[a]), right = String(it.choices[it.answer]);
  if (/kind of sentence/i.test(s)){
    const q = (s.match(/"([^"]+)"/) || [])[1] || '', end = q.trim().slice(-1), mark = { '.': 'a period', '?': 'a question mark', '!': 'an exclamation mark' }[end] || 'its end mark';
    if (pick === 'question') return end === '?' ? '' : `Look at the end mark: it ends with ${mark}. ${/\b(who|what|where|when|why|how|if)\b/i.test(q) ? 'It has a question word, but it does not ask anything.' : 'It does not ask anything.'}`;
    if (pick === 'exclamation') return `An exclamation ends with an exclamation mark and shows strong feeling. This sentence ends with ${mark}.`;
    if (pick === 'statement') return right === 'command' ? 'Look at the first word. Is the sentence telling someone to do something? Then it is a command, even without "please."' : `Look at the end mark: it ends with ${mark}. A statement ends with a period.`;
    if (pick === 'command') return right === 'question' ? 'It asks someone to do something, but it is asked as a question and ends with a question mark.' : right === 'exclamation' ? 'It does not tell anyone to do something. It shows strong feeling and ends with an exclamation mark.' : 'Does the sentence tell someone to do something? This one only tells a fact or an idea.';
  }
  if (APPEAL_DEF[pick] && APPEAL_DEF[right]) return `${pick[0].toUpperCase() + pick.slice(1)} means ${APPEAL_DEF[pick]}. Does this sentence mainly do that? Look at what it uses to win you over.`;
  return '';
}
function readDiag(it, a){
  if (!it.psg && it.practice && it.type === 'mc' && a != null && a !== it.answer) return langDiag(it, a);
  if (!it.psg || it.type !== 'mc' || a == null || a === it.answer || !bank || !bank.passages) return '';
  const ps = (Array.isArray(it.psg) ? it.psg : [it.psg]).map(k => bank.passages[k]).filter(Boolean); if (!ps.length) return '';
  const stem = w => w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '');
  const words = t => (String(t).toLowerCase().replace(/<[^>]+>/g, '').match(/[a-z']{3,}/g) || []).filter(w => !RSTOP.has(w)).map(stem);
  const text = new Set(words(ps.map(x => x.title + ' ' + x.paras.join(' ')).join(' '))), pick = words(it.choices[a]);
  if (!pick.length) return '';
  const inText = pick.filter(w => text.has(w)).length / pick.length, s = String(it.stem);
  if (/central idea|main idea|mostly about|key idea/i.test(s)) return inText >= 0.6 ? 'That is in the text, but it is only one small detail. The central idea is what most of the paragraphs are about.' : 'The text does not really talk about that. The central idea must be what most of the text is about.';
  if (/theme|lesson|moral|message/i.test(s)) return inText >= 0.6 ? 'That is something that happens in the story, but a theme is a lesson about life that the whole story teaches.' : 'The story does not show that lesson. Think about what the main character learns by the end.';
  if (/\bmeans?\b|meaning|word|phrase/i.test(s)) return 'Put your choice in place of the words and reread the sentence. Does it still make sense with the clues around it?';
  if (/part b|supports?|evidence|best shows/i.test(s) && inText >= 0.6) return 'That sentence is in the text, but it does not prove this idea. Pick the sentence that says the same idea in the text\'s own words.';
  if (/summar/i.test(s)) return 'A good summary tells the most important events or ideas from the whole text, in order. Check that your choice covers the beginning, middle and end.';
  if (inText < 0.4) return 'The text does not say that. Every answer must be backed up by words in the text.';
  return 'Those words are in the text, but they do not answer this question. Find the exact part the question asks about.';
}
function exprDiag(it, a){
  const p = polyOf(a); if (!p) return 'That expression could not be read. Use numbers, the letter, + − * / ^ and parentheses, like 3x + 2.';
  if (samePoly(p, polyOf(it.expr))) return it.form === 'factor' ? 'Your expression is equal, but the question asks for factored form: the greatest common factor times a sum in parentheses.' : 'Your expression is equal, but the question asks you to combine like terms and remove the parentheses.';
  return 'Check each term: the number in front of the letter, the sign, and the number on its own. Try putting a small number like 2 in for the letter in both expressions to test them.';
}
function openDiag(it, a){
  if (it.rule) return typedNum(a) === null ? 'Type one number.' : 'That number does not fit every part of the rule. Read the question again and check each part, one at a time.';
  const E = it.eqn, t = eqNorm(a, E.v), parts = t.split(/(<=|>=|=|<|>)/), OPN = { '*': 'multiplication', '/': 'division', '+': 'addition', '-': 'subtraction' };
  if (E.kind === 'expr'){ if (parts.length !== 1) return 'Type only the expression. Do not use an equals sign or work out the answer.';
    if (E.nums && !sameNums(eqNums(t), E.nums)) return `Use each of these numbers once: ${E.nums.join(', ')}. Do not work out any part.`;
    return 'Your expression does the steps in a different order. Decide which part must happen first and put it in parentheses if needed.'; }
  if (parts.length !== 3 || !parts[0] || !parts[2]) return E.kind === 'ineq' ? 'Type an inequality with one < or > sign and something on each side of it.' : 'Type an equation with one equals sign and something on each side of it.';
  if (E.v && !t.includes(E.v)) return `Your answer needs the letter ${E.v} for the number you do not know.`;
  if (E.nums && !sameNums(eqNums(t), E.nums)) return `Use these numbers from the question: ${E.nums.map(n => n.toLocaleString()).join(', ')}${E.v ? `, and the letter ${E.v}` : ''}. Do not work out the answer first.`;
  if ((E.op || E.must) && !hasOp(t, E.op || E.must)) return `The question asks for ${/^[aeiou]/.test(OPN[E.op || E.must]) ? 'an' : 'a'} ${OPN[E.op || E.must]} equation.`;
  if (E.kind === 'fact') return 'That equation is not true. Work out each side and check that both sides are equal.';
  if (E.kind === 'lin') return `That line is not the one in the question. Check the number that ${E.v} is multiplied by first, then the number that is added or subtracted.`;
  if (E.kind === 'ineq') return 'Check which way the sign points, and whether the number itself is allowed. Test a number that should work and one that should not.';
  return `Your equation does not match the story. Put a number in for ${E.v} that makes the story true and see whether your equation is true as well.`;
}
function diagnose(it, a){
  if (it.eqn || it.rule) return openDiag(it, a);
  if (it.expr) return exprDiag(it, a);
  const rd = readDiag(it, a); if (rd) return rd;
  const ex = exprHint(it, a); if (ex) return ex;
  const pick = it.type === 'mc' ? it.choices[a] : it.type === 'entry' ? a : null, right = it.type === 'mc' ? it.choices[it.answer] : it.type === 'entry' ? it.answer : null;
  const v = numOf(pick), c = numOf(right); if (v == null || c == null || v === c) return '';
  if (bank && bank.ms) return msDiagnose(pick, right, it); // Grades 6-8: negatives and decimals need sign-aware hints
  const pat = patternHint(it); if (pat) return pat;
  const clk = clockHint(it, a); if (clk) return clk;
  const tid = [st.topic, st.dtop && st.dtop[it.id], /perimeter/i.test(it.stem) && 'perim', /\barea\b/i.test(it.stem) && 'area'].filter(Boolean).join(' '), nums = (String(it.stem).replace(/,/g, '').match(/\d+(\.\d+)?/g) || []).map(Number).filter(n => n !== c).slice(0, 4);
  const [x, y] = nums, two = nums.length >= 2, f = n => n.toLocaleString();
  // Story problems with three numbers: name the step that was skipped or added.
  if (nums.length >= 3){
    const z = nums[2];
    if (v === x + y && c === x + y - z) return `Good start: ${f(x)} + ${f(y)} = ${f(v)} is step 1. Now do step 2: take away ${f(z)}.`;
    if (v === x + y + z && c !== v){ // only say "taken away" when the story really is add and subtract (it used to show on volume and equal-groups questions too)
      if ([x + y - z, x - y + z, y + z - x, x - y - z, y - x - z, z - x - y].includes(c)) return `It looks like you added all three numbers. Read the story again: one of the numbers is taken away, not added.`;
      if (c === x * y * z) return /volume|cubic/i.test(it.stem) ? `It looks like you added the numbers: ${f(x)} + ${f(y)} + ${f(z)} = ${f(v)}. Volume is length × width × height, so multiply the three numbers.` : `It looks like you added the numbers: ${f(x)} + ${f(y)} + ${f(z)} = ${f(v)}. This question needs multiplying: ${f(x)} × ${f(y)} × ${f(z)}.`;
      if ([[x, y, z], [x, z, y], [y, z, x]].some(([p, q, r]) => p > 1 && q > 1 && (c === p * q - r || c === p * q + r))) return `It looks like you added the numbers. Look for the equal groups first: that part is multiplying, not adding.`;
    }
    if ((v === x - z || v === y - z || v === x + z || v === y + z) && c === x + y - z) return `You left out one of the numbers. This story has two steps: first ${f(x)} + ${f(y)}, then take away ${f(z)}.`;
  }
  if (two){
    if (/perim/.test(tid) && v === x + y && c === 2 * (x + y)) return `You added only two sides: ${f(x)} + ${f(y)} = ${f(v)}. A rectangle has four sides, so add all four.`;
    if (/perim/.test(tid) && v === x * y) return `${f(x)} × ${f(y)} = ${f(v)} is the area, the space inside. Perimeter is the distance around the outside.`;
    if (/area/.test(tid) && v === 2 * (x + y)) return `${f(v)} is the perimeter, the distance around. Area is the space inside: multiply length × width.`;
    if (/area/.test(tid) && v === x + y) return `You added ${f(x)} + ${f(y)}. For area, multiply the length by the width.`;
    if (v === x + y && c !== x + y) return `It looks like you added ${f(x)} + ${f(y)} = ${f(v)}. Read the question again: is adding what it asks for?`;
    if (v === Math.abs(x - y) && c !== Math.abs(x - y)) return `It looks like you subtracted ${f(Math.max(x, y))} − ${f(Math.min(x, y))} = ${f(v)}. Read the question again to find the right step.`;
    if (v === x * y && c !== x * y) return `It looks like you multiplied ${f(x)} × ${f(y)} = ${f(v)}. Check which operation the question needs.`;
  }
  const d = Math.abs(v - c);
  if (c !== 0 && (v === c * 10 || v * 10 === c)) return `Your answer has ${v > c ? 'an extra zero' : 'a zero missing'}. Check the place value of each digit.`;
  if ([10, 100, 1000].includes(d) && c >= 20) return `You're off by exactly ${f(d)}. That often means a regrouping slip. Check where you carried or borrowed.`;
  if (String(Math.round(v)).length > 1 && String(Math.round(v)).split('').reverse().join('') === String(Math.round(c))) return 'You have the right digits in the wrong order. Check which digit goes in each place.';
  const why = String(it.why || '').replace(/,/g, '');
  // Middle steps: whole-problem steps only, not one column of a written sum ("Hundreds: 2 + 9 + 1 = 12").
  const mids = [...why.split('\n').filter(l => !/^\s*(ones|tens|hundreds|thousands|ten thousands)\b/i.test(l)).join('\n').matchAll(/=\s*(\d+(?:\.\d+)?)/g)].map(m => Number(m[1])).filter(n => n !== c && !(c >= 100 && n < c / 10) && !String(it.stem).replace(/,/g, '').match(new RegExp('(^|[^\\d.])' + n + '([^\\d]|$)')));
  if (mids.includes(v)) return `You found ${f(v)}, which is a middle step. Keep going: there is one more step to finish the problem.`;
  if (v === 2 * c) return 'Your answer is exactly double the right one. Did you count something twice?';
  if (v * 2 === c) return 'Your answer is exactly half of the right one. Did you leave out part of the problem?';
  // Check-back hints built from the worked step in the explanation (e.g. "32 ÷ 4 = 8").
  const op = why.match(/(\d+(?:\.\d+)?)\s*([÷×x+−-])\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/);
  if (op && Number(op[4]) === c){
    const p1 = Number(op[1]), p2 = Number(op[3]), o = op[2];
    const fits = o === '÷' ? p1 / p2 === c : o === '×' || o === 'x' ? p1 * p2 === c : o === '+' ? p1 + p2 === c : p1 - p2 === c;
    if (fits){
    if (o === '÷') return `Check it by multiplying: ${f(v)} × ${f(p2)} = ${f(v * p2)}, not ${f(p1)}. Which number times ${f(p2)} makes ${f(p1)}?`;
    if (o === '×' || o === 'x') return `Check your multiplying: ${f(p1)} × ${f(p2)}. Try skip-counting by ${f(Math.min(p1, p2))}, ${f(Math.max(p1, p2))} times.`;
    if (o === '+') return d <= 2 || d === 10 || d === 100 ? `Check your adding: ${f(p1)} + ${f(p2)}. Line up the ones, tens and hundreds and watch for carrying.` : `Look again: this problem needs ${f(p1)} + ${f(p2)}.`;
    if (o === '−' || o === '-') return `Check it by adding back: ${f(v)} + ${f(p2)} = ${f(v + p2)}, not ${f(p1)}.`;
    }
  }
  const chain = why.match(/(\d+(?:\.\d+)?(?:\s*\+\s*\d+(?:\.\d+)?){2,})\s*=\s*(\d+(?:\.\d+)?)/);
  if (chain && Number(chain[2]) === c && d <= Math.max(10, c * 0.25)) return `So close! Add the numbers again one at a time: ${chain[1].replace(/\s+/g, ' ')}. Keep a running total as you go.`;
  if (d <= 2 || (c >= 20 && d / c <= 0.1)) return `So close! You're ${f(d)} away from the answer. Go back over each step carefully.`;
  // Two-step problems: point to the first step (its numbers, not its answer).
  const s1 = twoStep(it);
  if (s1) return stepHint(it) ? 'This problem has two steps. Finish step 1 first, then use its answer in step 2.' : `This problem has two steps. Start with step 1: ${s1} = ?  Then use that answer for step 2.`;
  return v > c ? 'Your answer is too big. Look again at what the question asks.' : 'Your answer is too small. Look again at what the question asks.';
}
// Grades 6-8 hints. Answers can be negative or decimal, so compare signed values.
function msDiagnose(pick, right, it){
  const n = x => { const t = String(x == null ? '' : x).replace(/[−–]/g, '-').replace(/[, $]/g, ''); return /^-?\d*\.?\d+$/.test(t) ? Number(t) : null; };
  const v = n(pick), c = n(right); if (v == null || c == null || v === c) return '';
  if (v === -c) return 'The size is right, but check the sign: should the answer be positive or negative?';
  if (Math.abs(v - c) <= Math.max(0.5, Math.abs(c) * 0.05)) return 'So close! Go back over each step carefully, especially the last one.';
  // Mention signs only when the problem has negative numbers in it.
  const neg = v < 0 || c < 0 || /[−–]\s?\d|negative|below zero|opposite/i.test(String(it && it.stem || '')), tail = neg ? 'Check each step and the signs.' : 'Read the question again: what is it asking for? Then check each step.';
  return `Your answer is too ${v > c ? 'big' : 'small'}. ${tail}`;
}
// Number patterns ("11, 15, 19, 23, ..."): teach the rule instead of a generic hint.
function patternSeq(it){
  const m = String(it.stem).match(/(-?[\d.,]+(?:,\s+-?[\d.,]+){2,}),?\s*(?:\.\.\.|…)/); if (!m) return null;
  const q = m[1].split(/,\s+/).map(x => Number(x.replace(/,/g, ''))); return q.length >= 3 && q.every(n => !isNaN(n)) ? q : null;
}
function patternHint(it){
  const q = patternSeq(it); if (!q) return '';
  const f = n => n.toLocaleString(), [a, b, c] = q, last = q[q.length - 1], k = b - a;
  if (k !== 0 && q.every((n, i) => !i || n - q[i - 1] === k)){
    const o = k > 0 ? '+' : '−', w = k > 0 ? 'add' : 'subtract', K = Math.abs(k);
    const j = (x, y) => k > 0 ? `${f(y)} − ${f(x)} = ${f(K)}` : `${f(x)} − ${f(y)} = ${f(K)}`;
    return `Find the rule first. ${j(a, b)} and ${j(b, c)}, so each number is ${f(K)} ${k > 0 ? 'more' : 'less'} than the one before. The rule is ${w} ${f(K)}. Now use the rule on the last number: ${f(last)} ${o} ${f(K)} = ?`;
  }
  const r = a ? b / a : 0;
  if (r && Number.isInteger(r) && r > 1 && q.every((n, i) => !i || n === q[i - 1] * r))
    return `Find the rule first. ${f(a)} × ${f(r)} = ${f(b)} and ${f(b)} × ${f(r)} = ${f(c)}, so the rule is multiply by ${f(r)}. Now use the rule on the last number: ${f(last)} × ${f(r)} = ?`;
  return 'Find the rule first: look at how each number changes to get the next one. Then do the same thing to the last number.';
}
// Clock answers ("12:40"): say which hand was misread.
function clockHint(it, a){
  if (it.type !== 'mc') return '';
  const P = x => { const m = /^\s*(\d{1,2}):(\d{2})/.exec(String(x)); return m ? [+m[1], +m[2]] : null; }, v = P(it.choices[a]), c = P(it.choices[it.answer]);
  if (!v || !c || (v[0] === c[0] && v[1] === c[1])) return '';
  const clock = /clock/i.test(it.stem) || it.fig;
  // Elapsed time: "starts at 5:35 ... lasts 20 minutes" -> count on in 10s / 5s from the start.
  const st0 = /(\d{1,2}):(\d{2})/.exec(it.stem), hr = /(\d+)\s*hours?/i.exec(it.stem), mn = /(\d+)\s*minutes?/i.exec(it.stem), dur = (hr || mn) && [0, (hr ? +hr[1] * 60 : 0) + (mn ? +mn[1] : 0)];
  if (!clock && st0 && dur && /start|begin|leave|lasts|later|after/i.test(it.stem)){
    const m0 = +st0[2], d = +dur[1], toHour = 60 - m0;
    return d > toHour ? `Start at ${st0[0]}. First jump to the next hour: that is ${toHour} minutes. Then add the ${d - toHour >= 60 ? `${Math.floor((d - toHour) / 60)} hour${d - toHour >= 120 ? 's' : ''}${(d - toHour) % 60 ? ` ${(d - toHour) % 60} minutes` : ''}` : `${d - toHour} minutes`} that are left. Remember: after :59 comes a new hour.`
      : `Start at ${st0[0]} and count on in jumps of 10 minutes. The first jump: ${st0[1]}:${st0[2]} → ${st0[1]}:${m0 + 10}. Keep jumping until you have added ${d} minutes in all${d % 10 ? ' (finish with a jump of 5)' : ''}.`;
  }
  if (v[0] === c[0]) return clock ? `The hour is right. Now check the minutes: start at the 12 and count by 5s, one number at a time, until you reach the long hand.${Math.abs(v[1] - c[1]) === 5 ? ' You are one number off.' : ''}` : `The hour is right. Check the minutes again: count the minutes one jump at a time.`;
  if (v[1] === c[1]) return clock ? 'The minutes are right. Now check the hour: look at the short hand. The hour is the number it has just passed, not the one it is moving toward.' : 'The minutes are right. Check the hour: did you pass a new hour (like going past 12:00)?';
  return clock ? 'Check each hand on its own. The short hand tells the hour. The long hand tells the minutes: count by 5s from the 12.' : 'Count the time in jumps: first to the next whole hour, then the minutes that are left.';
}
const CLOCK_TIP = 'Short hand = hour (the number it just passed). Long hand = minutes: each number on the clock is 5 more minutes.';
const PATTERN_TIP = 'To find a pattern rule, subtract one number from the next one. Check that every jump is the same, then use that jump on the last number.';
// The 💡 tip under a hint must fit this question: the lesson tip only when it shares a key word
// with the question or its explanation, otherwise a tip for the operation the question uses.
const TIP_STOP = new Set('when what that this then than with your have each from into same number numbers more less just make makes them they there count'.split(' '));
// First worked step of a two-step problem ("272 + 81"), from an explanation with two calculation lines.
function twoStep(it){
  // Story problems only (three or more numbers in words), not bare sums like "8 + 7 = ?" or "Multiply: 64 × 6".
  const stem = String(it.stem || '').replace(/<[^>]+>/g, '');
  if (/=|pattern|smart way|^\s*(add|subtract|multiply|divide|what is \d)/i.test(stem) || (stem.replace(/,/g, '').match(/\d+(\.\d+)?/g) || []).length < 3 || stem.split(/\s+/).length < 12) return '';
  const why = String(it.why || '').replace(/,/g, '').split('\n').filter(l => !/^\s*(ones|tens|hundreds|thousands|ten thousands|check)\b/i.test(l)).join('\n');
  const eqs = [...why.matchAll(/(\d+(?:\.\d+)?)\s*([+−×÷-])\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/g)];
  // Real two-step: the second calculation starts from the first one's answer.
  if (eqs.length < 2 || !eqs.slice(1).some(e => e[1] === eqs[0][4] || e[3] === eqs[0][4])) return '';
  const e = eqs[0], n = x => Number(x).toLocaleString();
  return `${n(e[1])} ${e[2] === '-' ? '−' : e[2]} ${n(e[3])}`;
}
// "Here's how to start": the first worked step of this question's own explanation, with its result hidden.
// Only calculation lines ("a + b = c"); a line that would still show the answer is skipped.
// When the explanation's own step 1 would give the answer away (or there is no worked step), the hint is
// the skill's first step instead (weekly review 2026-12-20): what to do first, never a later step or a
// ruled-out choice. Picked from the question's wording, so every question has a step-1 hint.
const STEP1_MATH = [
  [/\([a-z]\s*[+−-]\s*\d+\)\s*\(/, 'Multiply each term in the first parentheses by each term in the second. Then combine like terms.'],
  [/constant of proportionality|through the origin/i, 'Find one point on the line (not the origin) and divide its y value by its x value.'],
  [/scientific notation/i, 'Move the decimal point until the front number is from 1 to 10, and count how many places you moved it.'],
  [/×\s*10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/, 'Work with the front numbers first. Then work out the powers of 10 on their own.'],
  [/(\d)[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+\s*[×÷]\s*\(?\1[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/, 'Check that the bases are the same. Then multiplying adds the exponents, and dividing subtracts them.'],
  [/prime factori[sz]ation/i, 'Divide by the smallest prime that works (2, then 3, then 5, then 7), and keep going until every factor is prime.'],
  [/greatest common factor|\bGCF\b/i, 'List the factors of each number. Then find the biggest factor they share.'],
  [/least common multiple|\bLCM\b/i, 'List the multiples of each number until you find the first one they share.'],
  [/\bround(ed|s|ing)?\b|nearest (ten|hundred|thousand|whole|tenth|hundredth)/i, 'Find the two numbers it sits between at that place (like 60 and 70 for tens). Then look at the digit just to the right to see which one it is closer to.'],
  [/estimate/i, 'Round each number to an easy number first. Then do the math with the rounded numbers.'],
  [/what kind of triangle|which name describes/i, 'Check whether the question tells you about the sides or the angles. Then use the names for that: equilateral, isosceles, scalene for sides; acute, right, obtuse for angles.'],
  [/hypotenuse|pythag/i, 'Use a² + b² = c², where c is the longest side (the hypotenuse) across from the right angle.'],
  [/circumference/i, 'Circumference = π × diameter. Find the diameter first (it is 2 × the radius).'],
  [/circle/i, 'Find the radius first: it is half the diameter. Then use the circle formula the question needs.'],
  [/volume|cubic/i, 'Volume = length × width × height. Find each of the three measures first.'],
  [/area of (a|the) triangle|triangle.*\barea\b|\barea\b.*triangle/i, 'Area of a triangle = 1/2 × base × height. Find the base and the height first.'],
  [/\barea\b|square (units|feet|inches|meters|centimeters|tiles)|tiles?\b/i, 'Area = length × width. Find the length and the width first.'],
  [/perimeter|fence|border|around the/i, 'Perimeter is the distance all the way around. Find the length of every side first.'],
  [/kind of angle|right angle|acute|obtuse/i, 'Compare the angle with a right angle (90°, a square corner). Less than 90° is acute; more than 90° is obtuse.'],
  [/\bangles?\b|°/, 'Think about what the angles add up to: a straight line is 180°, a triangle\'s angles add to 180°, and all the way around is 360°.'],
  [/slope|rate of change/i, 'Slope = change in y ÷ change in x. Pick two points and subtract the y values, then the x values.'],
  [/linear|function/i, 'Find how much y changes each time x goes up by 1. Check whether it is the same every time.'],
  [/system|both (plans|gyms|companies|options)|plan a\b.*plan b|gym a\b.*gym b|same (total|cost|amount)/i, 'Write an equation for each choice, like total = starting fee + cost per month × months. Then find where the totals are equal.'],
  [/probability|chance|likely|spinner|number cube|coin.*(flip|toss)|marbles?.*bag/i, 'Count the outcomes the question wants, and count all the possible outcomes. Probability = wanted outcomes ÷ all outcomes.'],
  [/box plot/i, 'Find the five key numbers: least, first quartile, median, third quartile and greatest.'],
  [/\b(mean|median|mode|range|average)\b/i, 'Put the numbers in order from least to greatest first.'],
  [/scatter|line of best fit|trend/i, 'Look at the whole cloud of points: as x goes up, do the points go up, go down or show no pattern?'],
  [/line plot/i, 'Read the line plot\'s labels first: each X stands for one thing measured. Find the numbers the question names.'],
  [/graph|chart|tally|table shows|\bvotes\b|\bkey\b/i, 'Read the title and the key or scale first, so you know what each picture, bar or mark stands for. Then find the parts the question names.'],
  [/percent|%/, 'Change the percent to a decimal or a fraction (like 30% = 0.30). Then multiply it by the whole amount.'],
  [/proportion|=\s*x\s*\/|\/\s*\d+\s*=\s*\w\s*\//i, 'Compare the two bottom numbers (or the two top numbers): what were they multiplied by? Do the same to the other number.'],
  [/scale factor|similar|scale drawing/i, 'Find the scale factor: divide a side of the new figure by the matching side of the original.'],
  [/translat|reflect|rotat|dilat|\bslides?\b|\bflip|\bturn(s|ed)?\b/i, 'Follow one point at a time. Move it the way the question says, then check where it lands.'],
  [/ordered pair|coordinate|\(\s*-?\d+\s*,\s*-?\d+\s*\)/i, 'Start at (0, 0). The first number tells how far to go across, and the second tells how far up or down.'],
  [/absolute value|\|\s*[−-]?\d/i, 'Absolute value is the distance from 0 on a number line, so it is never negative.'],
  [/square root|√|between which two (whole )?numbers|irrational/i, 'Find the two perfect squares the number sits between (like 25 and 36).'],
  [/scientific|power of 10|exponent|[⁰¹²³⁴⁵⁶⁷⁸⁹]/i, 'Write out what the exponent means: 3⁴ = 3 × 3 × 3 × 3. A negative exponent means divide.'],
  [/distribut|equivalent to .*[a-z]|simplify|like terms|combine/i, 'Distribute first: multiply the number outside the parentheses by each term inside. Then combine like terms.'],
  [/goes with \d+ to make/i, 'Start at the number you have and count on until you reach the total. The number of counts is the missing number.'],
  [/(which|write an?) inequality/i, 'Find what is unknown and give it a letter. Write what the story does to it, then pick the sign: "at most" means ≤ and "at least" means ≥.'],
  [/[<>≤≥]|inequality/i, 'Solve it like an equation: undo the steps in reverse order, doing the same thing to both sides. If you multiply or divide by a negative number, flip the sign.'],
  [/solve|value of [a-z]\b|\b[a-z]\s*[+−×÷-]\s*\d+\s*=|=\s*\d+\s*[+−×÷-]\s*[a-z]\b|[a-z]\s*=\s*\?/i, 'Undo the steps in reverse order: first undo any adding or subtracting, then any multiplying or dividing. Do the same thing to both sides.'],
  [/which (one|equation|sentence|number sentence|statement) is true|true or false|makes (this|the) (equation|number sentence) true/i, 'Work out each side of the equal sign on its own. A true equation has the same number on both sides.'],
  [/same value as|has the same value|equal to the expression/i, 'Work out the value of the expression in the question first. Then work out each choice and find the one that matches.'],
  [/which (expression|equation)|write an? (expression|equation)|represents?|shows? the (cost|total|number)/i, 'Find what is unknown and give it a letter. Then write what the story does to it, step by step, in order.'],
  [/\brational\b/i, 'A rational number has a decimal that ends or that repeats the same block of digits. Write the number as a decimal and look at its digits.'],
  [/\bratios?\b|unit rate|\bper\b|for every|each .* costs?/i, 'Find the amount for 1 (the unit rate) by dividing. Then use it for the amount the question asks about.'],
  [/order of operations|\(\s*\d+\s*[+−×÷]/i, 'Do the parentheses first, then multiply and divide from left to right, then add and subtract.'],
  [/[☐?]\s*[×÷]|[×÷]\s*[☐?]/, 'Turn it into a times fact you know: which number, times the one you have, makes the total?'],
  [/[☐?]\s*[+−-]\s*\d|\d\s*[+−-]\s*[☐?]/, 'Turn it into a fact you know: start at the smaller number and count on to the bigger one. The jump is the missing number.'],
  [/\d\s*\/\s*\d+\s*×\s*\d+\s*\/\s*\d|\d\s*\/\s*\d+\s+of\s+\d+\s*\/\s*\d/, 'Multiply the top numbers, then multiply the bottom numbers. Simplify if you can.'],
  [/\d\s*\/\s*\d+\s*×|×\s*\d+\s*\/\s*\d|\d\s*\/\s*\d+\s+of\s+\d/, 'Multiply the top number by the whole number and keep the bottom number. Then change it to a mixed number or simplify if you can.'],
  [/\d\s*\/\s*\d+\s*÷|÷\s*\d+\s*\/\s*\d/, 'Think: how many of the second amount fit into the first? Dividing by a fraction is the same as multiplying by its flip.'],
  [/\d\s*\/\s*\d+\s*[+−-]\s*\d|\d\s+\d\/\d/, 'Check the bottom numbers first. If they match, work with the top numbers (and the whole numbers) and keep the bottom. If they don\'t, rewrite the fractions so they match.'],
  [/[☐?]\s*\/\s*\d|\d\s*\/\s*[☐?]|equivalent fraction|(equivalent|equal) to \d+\s*\/\s*\d/i, 'Look at how the bottom number changed (what it was multiplied by). Do the same to the top number.'],
  [/(equal to|equals?) (1 )?whole|whole number|make (1|a|one) whole/i, 'A fraction is 1 whole when the top and bottom numbers are the same. To find how many wholes, divide the top number by the bottom number.'],
  [/which decimal|as a decimal|to a decimal/i, 'A fraction means division: divide the top number by the bottom number.'],
  [/which time is half past/i, 'Half past means 30 minutes after the hour.'],
  [/o'clock|clock|what time|half past|quarter (past|to)/i, 'Look at the short hand first: it tells the hour. Then count the long hand by 5s from the 12 to find the minutes.'],
  [/\d:\d\d|a\.m\.|p\.m\./i, 'Find the start time. Jump to the next whole hour first, then add the minutes that are left.'],
  [/number line/i, 'Count the equal jumps between two labeled numbers to find what each jump is worth.'],
  [/fraction|half|halves|thirds|fourths|quarters|eighths|sixths|equal parts/i, 'The bottom number tells how many equal parts make the whole. The top number tells how many parts you have.'],
  [/[−-]\d|negative|below (zero|sea level)|integer/i, 'Picture a number line. Check the signs first, then decide which way to move.'],
  [/×\s*(0\.1|0\.01|10|100|1,000)\b|÷\s*(10|100|1,000)\b/, 'Decide which way the digits move: × 10 or × 100 makes the number bigger, × 0.1 or ÷ 10 makes it smaller. Then count how many places.'],
  [/\d\.\d+\s*÷|÷\s*\d*\.\d/, 'Make the divisor a whole number: move the decimal point in both numbers the same number of places.'],
  [/\d\.\d+\s*×|×\s*\d*\.\d/, 'Multiply as if there were no decimal points. Then count the decimal places in the question: the answer gets the same number.'],
  [/\d\.\d+\s*[+−-]|[+−-]\s*\d*\.\d/, 'Line up the decimal points, then add or subtract place by place, starting from the right.'],
  [/tenths|hundredths|decimal/i, 'Say the decimal in words: the first place after the point is tenths, the next is hundredths.'],
  [/\bcoins?\b|\bcents?\b|¢|\bpenn(y|ies)\b|nickel|\bdimes?\b|\bquarters?\b/i, 'Find the amounts the question names. For coins, count the biggest coins first, then count on with the smaller ones.'],
  [/longer|shorter|taller|heavier|lighter|holds more|holds less/i, 'Compare the two measures the question names. The bigger number is the longer, taller or heavier one.'],
  [/best unit|which unit|most likely (length|weight|mass|capacity)|reasonable/i, 'Think about how big the thing really is. Then pick a unit that fits that size: inches or centimeters for small things, feet or meters for rooms, miles or kilometers for long trips.'],
  [/\binch|\bfeet\b|\bfoot\b|\byards?\b|\bmiles?\b|meters?\b|\b(kilo|milli)?grams?\b|\bpounds?\b|\bounces?\b|\bcups?\b|\bpints?\b|\bquarts?\b|\bgallons?\b|liters?\b|\btons?\b/i, 'Check the units first. If they are different, change them to the same unit (like 1 foot = 12 inches).'],
  [/\b(first|second|third|fourth|fifth)\b.*(place|line)|place .*\b(first|second|third)\b|tells? .*place|in line/i, 'Say the places in order: first, second, third, fourth, fifth.'],
  [/(two|which) numbers? make|another way to make|ways? to make|partner/i, 'Pick one choice and put its two numbers together: start at the first number and count on the second. Check where you land.'],
  [/just (before|after)|comes (just |right )?(before|after)|right (before|after)|between \d+ and \d+/i, 'Count out loud toward the number. The number you say right before it comes just before; the one you say right after comes just after.'],
  [/which number is (less|more|greater|smaller|bigger) than \d/i, 'Count up from 1. Numbers you say before it are less; numbers you say after it are greater.'],
  [/10 more|10 less|ten more|ten less|100 more|100 less/i, 'Only one digit changes: find the tens (or hundreds) digit and make it one more or one less.'],
  [/\beven\b|\bodd\b/i, 'Look at the ones digit. A number is even if it ends in 0, 2, 4, 6 or 8.'],
  [/multiple|factor/i, 'Use times facts. A factor goes into the number with nothing left over; a multiple is what you get when you skip-count.'],
  [/pattern|\brule\b|\bnext\b|\.\.\.|…/i, 'Find the rule first: look at how each number (or shape) changes to get the next one.'],
  [/least|greatest|smallest|largest|biggest|most|fewest|order|compare|[<>]/i, 'Compare the numbers place by place, starting from the left (the biggest place). If those digits match, move to the next place.'],
  [/\bhundreds\b|\btens\b|\bones\b|\bblocks?\b|place value|digit|expanded|another way to show|value of the/i, 'Say what each digit is worth: hundreds, tens and ones. Count the tens (long blocks) first, then the ones.'],
  [/sides?|corners?|vertices|faces?|edges?|shape|cube|cone|cylinder|sphere|square|rectangle|triangle|hexagon|pentagon|quadrilateral|parallel|perpendicular|lines? of symmetry/i, 'Picture the shape. Put your finger on one corner and count each side or corner as you go around.'],
  [/how many .*(in all|altogether|left|now|more|fewer|each|groups?)/i, 'Read the story and find what it asks. Then decide: are things joined, taken away, put in equal groups or shared?'],
  [/÷|divide|shared?|split|equally/i, 'Think of the times fact: the number you divide by, times what number, makes the total?'],
  [/×|multiply|times|rows? of|groups? of/i, 'Think of equal groups: how many groups, and how many in each group? Then multiply (or skip-count).'],
  [/−|subtract|minus|take away|difference/i, 'Line up the places and subtract the ones first. If the top digit is smaller, regroup from the next place.'],
  [/\+|\badd|\bsum\b|\btotal\b|\bplus\b/i, 'Line up the places and add the ones first. Then add the tens (and hundreds).'],
  [/how many/i, 'Touch each one as you count, and say one number for each.']
];
const STEP1_READ = [
  [/right way to spell/i, 'Say the word slowly. Write a letter or a letter team for each sound you hear, and then look for the choice that matches.'],
  [/run-on|which is a complete sentence|sentence fragment/i, 'For each choice, ask: who or what is it about, and what did they do? Then ask: is it one whole thought, part of a thought, or two thoughts stuck together?'],
  [/^\s*put [\w ]+ together/i, 'Say each part out loud. Then say the parts again, closer and closer together, until you hear one word.'],
  [/what does (the word )?["“]?(\w+)["”]? mean in this sentence/i, 'Read the whole sentence. Think of the different meanings the word can have, then ask which one fits here.'],
  [/prefix|suffix|root|base word/i, 'Split the word into its parts (prefix, base word, suffix). Think about what each part means.'],
  [/most (positive|negative)|strongest|weakest|shade|stronger|more (formal|exact|precise)/i, 'Think about how strong or how positive each word feels. Line the words up from weakest to strongest, then pick.'],
  [/opposite|antonym/i, 'Think about what the word means first. Then find the choice that means the opposite.'],
  [/synonym|same as|means the same|closest in meaning/i, 'Think about what the word means first. Then find the choice that means almost the same thing.'],
  [/what (does|do) .* (word|phrase|words) .* mean|meaning of|what does .* mean/i, 'Find the word in the text and reread the sentences around it. Look for clue words that show what it means.'],
  [/kind of sentence/i, 'Look at the end mark first. Then ask: does the sentence tell, ask, give an order or show strong feeling?'],
  [/more than one|plural/i, 'Look at how the word ends. Most words add -s, but words that end in s, x, ch or sh add -es.'],
  [/contraction/i, 'Find the two words being joined. The apostrophe takes the place of the letters that are left out.'],
  [/belongs? to|possessive/i, 'Ask who owns it. For one owner, add \'s to the owner\'s name.'],
  [/pronoun|take the place of/i, 'Find who or what the words name. Then pick the short word that could stand for them.'],
  [/dash|parenthes|comma|punctuat|apostrophe|quotation|colon|semicolon|ellipsis/i, 'Find the part of the sentence that is extra or needs to be set off. Then check which mark goes around it, and that the sentence still makes sense.'],
  [/capital/i, 'Look for names of people, places, days and the first word of the sentence. Those start with a capital letter.'],
  [/written correctly|has no (error|mistake)|without (an )?(error|mistake)/i, 'Read each sentence slowly. Check the capital letters, end marks, commas and spelling, and cross out any sentence with a mistake.'],
  [/correctly|finishes the sentence|completes the sentence|verb|tense|fix|error|mistake|best way to (combine|write)|combine/i, 'Read the sentence with each choice in the blank. Ask which one fits the meaning and sounds right.'],
  [/heading|section|table of contents|index|glossary|caption/i, 'Read each heading or text part. Ask which one would tell you about the thing the question names.'],
  [/text 1|text 2|both texts|two texts|each author|authors/i, 'Reread both texts. Write down one thing each text says about the topic, then compare them.'],
  [/fact|opinion/i, 'Ask of each sentence: can this be checked and proved true? A fact can. An opinion tells how someone feels.'],
  [/rhym/i, 'Say the words out loud and listen to the ending sounds. Rhyming words end with the same sound.'],
  [/syllable/i, 'Clap the word as you say it. Each clap is one syllable.'],
  [/sound|vowel|letter|begins? with|ends? with|spell/i, 'Say each word slowly out loud and listen for the sound the question names.'],
  [/source|reliable|research|website|search/i, 'Read what each source is about and where it comes from. Then match it to what the question asks.'],
  [/sentence \d+|paragraph \d+.*(revise|change|improve)|revise|improve|transition|conclusion|introduction|draft/i, 'Find the sentence the question names and read the sentences around it. Ask what change would make the writing clearer.'],
  [/central idea|main idea|mostly about|summary|summar/i, 'Think about what most of the text is about. The central idea is the point most of the details tell about.'],
  [/\b(theme|lesson|message|learns?)\b/i, 'Think about what the main character learns or how they change. That lesson is the theme.'],
  [/point of view|narrator|who is telling/i, 'Ask who is telling the story and what that person knows or feels.'],
  [/which (word|one) (names|is a)|names a group|group of/i, 'Think about what each word names. Then find the one that fits what the question asks for.'],
  [/feel|trait|character|describe .*(him|her|them)|kind of person/i, 'Look at what the character says and does. Those clues show what they are like or how they feel.'],
  [/organized|structure|order|how does .* (paragraph|section|stanza) .* (fit|relate|build)|compare and contrast|cause|problem and solution/i, 'Reread the part the question names. Ask how the ideas are put together: time order, cause and effect, compare and contrast, or problem and solution.'],
  [/why does the (author|poet|writer)|purpose|author include|author use|most likely to/i, 'Find the part the question names and reread the sentences around it. Ask: what does this part help the author show or do?'],
  [/support|evidence|detail.*(best|show)|proves?/i, 'Say the idea in your own words first. Then find the sentence that proves that idea best.'],
  [/poem|poet|stanza|line \d/i, 'Read the poem aloud, one stanza at a time, and listen for the words the question asks about.'],
  [/simile|metaphor|figurative|personification|idiom|hyperbole|alliteration|onomatopoeia/i, 'Find the phrase in the text and reread its sentence. Ask: what does it really mean here, not word for word?']
];
function stepGeneric(it){
  const read = st && st.subject === 'read', s = String(it.stem || '').replace(/<[^>]+>/g, ' ');
  if (st && !read && st.subject !== 'math' && !(st.subject === 'sci' && it.type === 'entry')) return it.psg ? 'Go back to the text, the table or the picture and find the part the question asks about. Read it again before you look at the choices.'
    : it.fig ? 'Look at the picture, table or graph first. Read its title and its labels, and find the part the question asks about.' : 'Find the most important words in the question and say in your own words what it asks. Then test each choice against them.';
  for (const [re, t] of read ? STEP1_READ : STEP1_MATH) if (re.test(s)) return t;
  if (read) return it.psg ? 'Go back to the text and find the part the question is about. Reread it before you look at the choices.' : 'Read the sentence or word carefully, then try each choice in it. Ask which one fits best.';
  return 'Read the question twice and find exactly what it asks for. Then decide what to work out first.';
}
/* A first step must not give the answer away. True when the text holds a right choice word for word, or most of the words that only
   the right choice has. Used for hints on every question with choices (review of all hints, 2026-12-29). */
const HW = new Set('the a an of to in on is are was it its and or that this for with as by at be he she they his her their from so not no yes because will would can could which what who how than more most into has have had do does did about when then there these those one them him all some any each other out up only also just very'.split(' '));
const hintWords = t => new Set((String(t == null ? '' : t).replace(/<[^>]+>/g, '').toLowerCase().match(/[a-z0-9.%/]+/g) || []).map(w => w.replace(/\.$/, '')).filter(w => /^\d/.test(w) || (w.length > 1 && !HW.has(w))).map(w => w.replace(/(ies|es|s|ed|ing)$/, '')));
function hintTells(it, h){
  const flat = t => String(t == null ? '' : t).replace(/<[^>]+>/g, '').replace(/−/g, '-').toLowerCase().replace(/[. ]+$/, ''), H = hintWords(h), S = hintWords(it.stem), fh = flat(h), fs = flat(it.stem);
  return (it.type === 'ebsr' ? it.parts : [it]).some(p => { if (!Array.isArray(p.choices)) return false; const R = [].concat(p.answer), wrong = p.choices.filter((c, j) => !R.includes(j)), W = wrong.map(hintWords);
    return R.some(r => { const c = p.choices[r], fc = flat(c); if (fc.length > 3 && fh.includes(fc) && !fs.includes(fc) && !wrong.some(x => fh.includes(flat(x)))) return true;
      const own = [...hintWords(c)].filter(w => !S.has(w) && !W.some(o => o.has(w))); if (own.length < 2 || own.filter(w => H.has(w)).length / own.length < .6) return false;
      return !W.some(o => { const l = [...o].filter(w => !S.has(w)); return l.length && l.filter(w => H.has(w)).length / l.length >= .5; }); }); });
}
function stepHint(it){
  if (it.formula) return `Step 1 is the formula: ${it.formula}.`; // formula only (Nick, 2026-12-16): the child puts in the numbers
  const s1 = stepCalc(it); if (s1 && !hintTells(it, s1)) return s1;
  const two = twoStep(it); return two ? `Work out ${two} first. Then use that answer for the next step.` : stepGeneric(it);
}
function stepCalc(it){
  const ans = String(it.type === 'mc' ? it.choices[it.answer] : it.answer ?? '').replace(/,/g, '').trim().split(/\s+(?=[a-z°])/i)[0];
  const has = (t, x) => new RegExp('(^|[^\\d./])' + x.replace(/[.$/()+?]/g, '\\$&') + '([^\\d/]|$)').test(t);
  const lines = String(it.why || '').split('\n').map(l => l.trim()).filter(l => l && !/^(why|check\s*(:|it\b|your\b|by\b|with\b|the answer|again)|so the answer|be careful|ones|tens|hundreds|thousands|ten thousands|tenths|hundredths)\b/i.test(l));
  const stem = String(it.stem || '').replace(/,/g, '');
  // Expression choices: the explanation's first move ("Break the 7 into 5 + 2.") is the best nudge.
  if (it.type === 'mc' && it.choices.filter(isExpr).length >= 3 && lines[0] && !/=/.test(lines[0]) && !lines[0].includes(String(it.choices[it.answer]))){ const l0 = lines[0].replace(/^step \d+:\s*/i, ''); return l0.charAt(0).toUpperCase() + l0.slice(1); }
  // Step 1 only (Nick, 2026-12-16): the first line of the worked solution, results hidden.
  // A line is passed over when it would give the answer away or only repeats the question.
  const ansTxt = it.type === 'mc' ? String(it.choices[it.answer]).replace(/<[^>]+>/g, '').trim().toLowerCase() : '';
  let lead = ''; // a step that only says how to work ("Do one step at a time.") joins the next one
  // Only step 1 may be shown (weekly review 2026-12-20): a line may be passed over when it only repeats the
  // question, but when step 1 would give the answer away the hint falls back to the skill's own first step
  // (stepGeneric), never to step 2 or later. A given from the question ("16 + ? = 36") is never hidden.
  const stemNums = new Set(stem.match(/\d+(\.\d+)?/g) || []);
  for (const l of lines.slice(0, 4)){
    let given = false; // the number after "=" comes from the question ("16 × width = 208"), so it stays in sight
    if (!lead && /^(do one step at a time|use the rule for this move|undo the steps in reverse order|read each choice slowly|read the sentence and think|read the question)/i.test(l)){ lead = l + ' '; continue; }
    const calc = (l.replace(/,/g, '').match(/[\d.]+\s*[+−×÷-]\s*[\d.]+/) || [''])[0];
    if (/may seem to fit|is not a meaning|is not the answer|is wrong because|\bneeds a\b|\bis missing\b|\binstead of\b/i.test(l)) return ''; // talks about a wrong choice, not a first step
    if (calc && it.type === 'mc' && String(it.choices[it.answer]).replace(/,/g, '').includes(calc)) return '';
    if (calc && stem.includes(calc) && stem.replace(/<[^>]+>/g, '').split(/\s+/).length <= 6) continue;
    // Hide only results: a number after "=" that is not the start of more working ("x = 20 − 16 = 4" hides just the 4).
    let hid = ''; // the first hidden result: a line that says it again after the "?" is cut there ("360 ÷ 12 = ? so each part is 30 degrees")
    let m = l.replace(/(=\s*)\$?[−-]?\d[\d,]*(\.\d+)?(\s+\d+\/\d+|\/\d+)?(?![\d.,]*\s*[+−×÷*/^-]\s*[\d(]|\d|[.,]\d)/g, (m0, eq, ...r) => { const off = r[r.length - 2], before = l.slice(0, off).split(/[=:;]|,\s|\.\s|\sand\s/).pop(), known = stemNums.has(m0.replace(/^=\s*\$?|,/g, '').replace(/^[−-]/, '')); if (/[+×÷²³]|\d\s*[−-]\s*\d/.test(before) && !(/\?|☐|\bwhat\b|(^|[^A-Za-z])[a-z](?![A-Za-z])|\b(length|width|height|edge|side)(?![A-Za-z])/.test(before) && known)) { hid = hid || m0.replace(/^=\s*\$?|,/g, ''); return eq + '?'; } if (known) given = true; return m0; }).replace(/\?+/g, '?').replace(/\?\.$/, '?').replace(/^(\d+\.\s+(?=\D)|so,?\s+|step \d+:\s*)/i, '');
    if (hid){ const at = m.indexOf('?') + 1; if (has(m.slice(at).replace(/,/g, ''), hid)) m = m.slice(0, at); }
    if (given && /[+−×÷]/.test(m) && stem.includes(m.replace(/[.\s]+$/, ''))) continue; // only the question's own equation again
    if (given && it.type === 'mc' && it.choices.some(c => /[a-z]\s*[+−×÷=]|\d[a-z]\b/.test(String(c)))) given = false; // the choices are equations, so writing the equation is the answer
    if (!given && /=\s*\d/.test(m.replace(/,/g, '')) && !/\?/.test(m) && /[+−×÷]/.test(m)) return ''; // a worked line whose result could not be hidden
    if (ans && /\d/.test(ans) && has(m.replace(/,/g, ''), ans) && !has(stem, ans)) return '';
    if (ans && /^\d/.test(ans) && !stemNums.has(ans) && (m.replace(/,/g, '').match(/=\s*[^=?]+/g) || []).some(x => (x.match(/\d+(\.\d+)?/g) || []).includes(ans))) return ''; // "1/4 = 2/8" when the answer is 2
    if (it.type === 'mc'){ // a step that names exactly the numbers of the right choice (but not of the others) points at it
      const ns = x => (String(x).replace(/,/g, '').match(/\d+(\.\d+)?/g) || []), hn = ns(m), cn = ns(it.choices[it.answer]).filter(n => !ns(stem).includes(n));
      if (cn.length && cn.every(n => hn.includes(n)) && it.choices.some((c, i) => i !== it.answer && !ns(c).every(n => hn.includes(n)))) return '';
    }
    if (ansTxt.length >= 3 && !/^\d/.test(ansTxt) && m.toLowerCase().includes(ansTxt) && !stem.toLowerCase().includes(ansTxt)) return '';
    if (m.length < 8) continue;
    const out = splitSents(lead + m, '[A-Z0-9]').slice(0, 2).join(' '); // one step: at most two short sentences
    return /^[a-z]\b/.test(out) ? out : out.charAt(0).toUpperCase() + out.slice(1);
  }
  if (lead) return lead.trim();
  return '';
}
const TWO_STEP_TIP = 'Two-step problems: do the first thing the story tells you (like finding the total), write that answer down, then use it for the next step.';
function hintTip(it, L){
  if (bank && bank.ms) return L && L.tip ? L.tip : '';
  if (patternSeq(it)) return PATTERN_TIP;
  if (/same value|equal to|same as/i.test(String(it.stem)) && it.type === 'mc' && it.choices.some(c => /\(.*[×].*\)|\(.*\)\s*[×]/.test(String(c)))) return 'Split one number into two easier parts, like 8 × 4 = (8 × 2) + (8 × 2). Multiply each part, then add the answers. Work out each choice and compare.';
  if (twoStep(it) && !/fraction|\d\/\d|clock|\d:\d\d/.test(String(it.stem))) return TWO_STEP_TIP;
  const txt = (String(it.stem) + ' ' + String(it.why || '')).toLowerCase();
  if (L && L.tip){
    const words = (L.tip.toLowerCase().match(/[a-z]{4,}/g) || []).filter(w => !TIP_STOP.has(w));
    if (words.some(w => txt.includes(w.replace(/s$/, '')))) return L.tip;
  }
  if (/(start|begin|lasts|later|elapsed|how long)/.test(txt) && /\d:\d\d/.test(txt)) return 'For elapsed time, jump from the start time: first to the next easy time (like :00 or :30), then add the minutes that are left.';
  if (/clock|o'clock|a\.m\.|p\.m\.|\d:\d\d|minutes|hours?\b/.test(txt)) return CLOCK_TIP;
  if (/\$|¢|cents|dollar|coin|quarter|dime|nickel|penn/.test(txt)) return 'Count money from the biggest coin or bill down: dollars, then quarters by 25s, dimes by 10s, nickels by 5s, pennies by 1s.';
  if (/fraction|\d\/\d/.test(txt)) return 'The bottom number tells how many equal parts make the whole. The top number tells how many parts you have.';
  if (/perimeter/.test(txt)) return 'Perimeter is the distance all the way around. Add every side, and count each side only once.';
  if (/\barea\b/.test(txt)) return 'Area is the space inside. Multiply length × width, and write the answer in square units.';
  if (/÷|divid|share|split|equal groups/.test(txt)) return 'Dividing is sharing into equal groups. Check it by multiplying back: groups × size should give the total.';
  if (/×|times|multipl|rows of|groups of/.test(txt)) return 'Multiplying means equal groups. 3 × 4 means 3 groups of 4, so skip-count by 4 three times: 4, 8, 12.';
  if (/−|subtract|left|fewer|difference|how many more/.test(txt)) return 'Subtracting takes away. Check it by adding back: your answer + the part taken away should give the start number.';
  if (/\+|add|total|in all|altogether|sum/.test(txt)) return 'When adding, line up ones under ones and tens under tens. Add the ones first.';
  return '';
}
// Explanations: one line, or several lines (steps, then an optional "Why ..." line) separated by \n.
// Header above every practice window: what kind of practice this is, for which grade and subject.
function practiceHead(tp){
  const where = `${esc(gname(st.grade))} ${esc(SUBJ[st.subject].name.toLowerCase())}`;
  const [, title, sub] = tp && st.daily ? ['Daily practice', 'Today’s 10 minutes', (k => { const L = { fresh: 'a warm-up review', fix: 'a skill to fix', now: 'something new' }, ps = ['fresh', 'fix', 'now'].filter(x => Object.values(st.dpart || {}).includes(x)).map(x => L[x]); return ps.length > 1 ? (ps.slice(0, -1).join(', ') + ', then ' + ps[ps.length - 1]).replace(/^a/, 'A') : 'Questions picked for today'; })()] : tp && topicOf() ? [st.planDay ? 'Weekly plan' : 'Practice by topic', topicOf().name, (w => w ? `Learn from practice questions. ${items.length - w} are scored; the written answer${w > 1 ? 's are' : ' is'} checked with a checklist` : 'Learn from practice questions')(items.filter(x => x.type === 'write').length)]
    : st.mode === 'weekly' ? ['Practice test', 'Weekly practice', `${(sets.weekly || items).length} questions, ${testMinutes('weekly') ? testMinutes('weekly') + '-minute timer' : 'no timer'}${weeklyTopics().length ? ', mixed from recent plan weeks' : ''}`]
    : st.mode === 'full' ? ['Practice test', 'Full-length practice', `${Math.max((st.started && st.seq ? st.seq.filter(id => !(byId[id] && byId[id].stretch)).length : 0), sets.full ? fullN() : items.length)} questions${tinfo('minutes') ? `, ${tinfo('minutes')}-minute timer${ccMode() && !prof ? '' : ' like test day'}` : prof && prof.timeNote ? `, ${prof.timeNote}` : ', same length as test day'}`]
    : st.mode === 'recheck' ? ['Re-check', 'Show what you know', `${items.length} questions, no timer, not scored`]
    : ['Practice test', 'Quick sample', `${(sets.sample || items).length} questions, no timer`];
  const topic = tp && topicOf();
  return `<div class="phwrap"><h2 class="phead">${esc(title)}</h2><p class="psub">${esc(sub)} · ${where}</p></div>`;
}
// One-line explanations (older hand-written items) are shown as steps too: one sentence per step,
// and a run of equations ("12 − 5 = 7, 9 − 7 = 2") becomes one step per equation.
function splitSteps(t){
  const sents = splitSents(t, '[A-Z"($0-9]').map(x => x.trim()).filter(Boolean);
  return sents.flatMap(x => { const parts = x.replace(/\.$/, '').split(/,\s+|\s+and\s+(?=[^,]*=)/); return parts.length > 1 && parts.every(q => /=/.test(q)) ? parts.map(q => { q = q.trim().replace(/^and\s+/, ''); return q[0].toUpperCase() + q.slice(1) + '.'; }) : [x]; });
}
// Some older solutions start a step with a small letter ("Step 1: count by 5s"): a sentence starts with a capital. Letters such as x or n and units stay.
const capStep = x => x.replace(/^((?:Step \d+: )?)([a-z])(?=[a-z]{2,}[ ,:])/, (m, a, b) => a + b.toUpperCase());
const whyHtml = t => { let L = String(t || '').split('\n').map(x => x.trim()).filter(Boolean); if (L.length === 1) L = splitSteps(L[0]); if (L.length < 2) return esc(L[0] || '');
  const isWhy = x => /^Why\b/.test(x); return `<ol class="wsteps">${L.filter(x => !isWhy(x)).map(x => `<li>${esc(capStep(x))}</li>`).join('')}</ol>${L.filter(isWhy).map(x => `<p class="wwhy"><span class="wem" aria-hidden="true">🤔</span> ${esc(x)}</p>`).join('')}`; };
// Column addition and subtraction, worked place by place like a teacher at the board:
// a stacked picture with the regrouped digits, then one step per place value.
const PLACE = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands'], pl = (n, p) => `${n} ${n === 1 ? PLACE[p].replace(/s$/, '') : PLACE[p]}`;
function colMatch(it){
  const m = String(it && it.stem || '').match(/^(?:(?:Add|Subtract):\s*)?(\d[\d,]*)\s*([+−])\s*(\d[\d,]*)\s*(?:=\s*\?)?\s*$/);
  if (!m) return null; const a = +m[1].replace(/,/g, ''), b = +m[3].replace(/,/g, ''), add = m[2] === '+';
  if (a < 10 || b < 10 || a > 99999 || (!add && b > a)) return null; return { a, b, add };
}
function colWork(it){
  const c = colMatch(it); if (!c) return '';
  const { a, b, add } = c, r = add ? a + b : a - b, w = String(Math.max(a, b, r)).length;
  const dg = n => String(n).padStart(w, ' ').split('').reverse().map(x => x === ' ' ? null : +x); // ones first
  const A = dg(a), B = dg(b), Rr = dg(r), fmt = n => n.toLocaleString('en-US');
  const wi = String(Math.max(a, b)).length, top = A.slice(), steps = [`Line up the numbers by place: ones under ones, tens under tens${wi > 2 ? ', hundreds under hundreds' : ''}${wi > 3 ? ', thousands under thousands' : ''}.`];
  const mark = Array(w).fill(null); // carried 1 (add) or new top digit (subtract), shown above the column
  let used = false;
  if (add){
    let carry = 0;
    for (let p = 0; p < w; p++){
      const x = A[p] || 0, y = B[p] || 0; if (A[p] == null && B[p] == null && !carry) break;
      if (A[p] == null && B[p] == null){ steps.push(`There is nothing else to add in the ${PLACE[p]} place, so bring down the carried 1.`); break; }
      const s = x + y + carry, parts = [carry ? '1' : '', A[p] != null ? x : '', B[p] != null ? y : ''].filter(v => v !== '');
      const eq = parts.length > 1 ? `${parts.join(' + ')} = ${s}` : `${s}`;
      if (s >= 10){ steps.push(`Add the ${PLACE[p]}${carry ? ' (don\'t forget the carried 1)' : ''}: ${eq}. That is 10 or more, so regroup: ${s} ${PLACE[p]} = 1 ${PLACE[p + 1].replace(/s$/, '')} and ${pl(s - 10, p)}. Write ${s - 10} and carry 1 to the ${PLACE[p + 1]}.`); mark[p + 1] = 1; used = true; carry = 1; }
      else { steps.push(`Add the ${PLACE[p]}${carry ? ' (don\'t forget the carried 1)' : ''}: ${eq}. Write ${s}.`); carry = 0; }
    }
    steps.push(`So ${fmt(a)} + ${fmt(b)} = ${fmt(r)}.`);
    if (used) steps.push('Why carry? 10 ones make 1 ten, and 10 tens make 1 hundred, so the extra moves to the next place.');
  } else {
    for (let p = 0; p < w; p++){
      if (top[p] == null) break; const y = B[p] || 0;
      if (top[p] < y){
        let q = p + 1; while (q < w && top[q] === 0) q++;
        const orig = top.slice(), have = top[p];
        for (let k = q; k > p; k--){ top[k] -= 1; top[k - 1] += 10; mark[k] = top[k]; }
        mark[p] = top[p]; used = true;
        if (q === p + 1) steps.push(`Look at the ${PLACE[p]}: you can't take ${y} from ${have}, so regroup. Trade 1 ${PLACE[p + 1].replace(/s$/, '')} for 10 ${PLACE[p]}: ${PLACE[p + 1]} ${orig[p + 1]} → ${top[p + 1]}, ${PLACE[p]} ${have} → ${top[p]}.`);
        else {
          steps.push(`Look at the ${PLACE[p]}: you can't take ${y} from ${have}, so regroup. The ${PLACE.slice(p + 1, q).join(' and ')} ${q - p > 2 ? 'places are' : 'place is'} 0, so start at the ${PLACE[q]}.`);
          for (let k = q; k > p; k--) steps.push(`Trade 1 ${PLACE[k].replace(/s$/, '')} for 10 ${PLACE[k - 1]}: ${PLACE[k]} ${k === q ? orig[k] : 10} → ${top[k]}, ${PLACE[k - 1]} ${k - 1 === p ? have : 0} → ${k - 1 === p ? top[p] : 10}.`);
        }
      }
      const s = top[p] - y;
      if (B[p] == null) steps.push(`Nothing to take away in the ${PLACE[p]}: bring down ${s}.`);
      else steps.push(`Subtract the ${PLACE[p]}: ${top[p]} − ${y} = ${s}. Write ${s}.`);
    }
    steps.push(`So ${fmt(a)} − ${fmt(b)} = ${fmt(r)}.`, `Check by adding back: ${fmt(r)} + ${fmt(b)} = ${fmt(a)}. ✓`);
    if (used) steps.push('Why regroup? You can\'t take a bigger number from a smaller one in the same place, so you trade 1 from the next place for 10 of this place.');
  }
  const cell = (d, p, cls = '') => `<span class="cc c${p}${cls}">${d == null ? '' : d}</span>`;
  const row = (arr, f) => Array.from({ length: w }, (_, i) => f(arr[w - 1 - i], w - 1 - i)).join('');
  const markRow = `<span class="cs"></span>${row(mark, (d, p) => cell(d, p, ' cm'))}`;
  const topRow = `<span class="cs"></span>${row(A, (d, p) => cell(d, p, !add && mark[p] != null && d != null ? ' cx' : ''))}`;
  const botRow = `<span class="cs">${add ? '+' : '−'}</span>${row(B, (d, p) => cell(d, p))}`;
  const ansRow = `<span class="cs"></span>${row(Rr, (d, p) => cell(d, p, ' ca'))}`;
  const head = `<span class="cs"></span>${row(Array(w).fill(0), (d, p) => `<span class="cc ch c${p}">${['O', 'T', 'H', 'Th', 'TTh'][p]}</span>`)}`;
  const pic = `<div class="colw" style="--w:${w + 1}" aria-label="${fmt(a)} ${add ? 'plus' : 'minus'} ${fmt(b)} equals ${fmt(r)}, written in columns">${head}${mark.some(x => x != null) ? markRow : ''}${topRow}${botRow}<span class="cl"></span>${ansRow}</div>`;
  return pic + whyHtml(steps.join('\n'));
}
/* Lesson boards: a worked example drawn again at every step, with the part being worked on
   highlighted, like a teacher at the board. board = { k: 'col'|'area'|'ldiv'|'jumps', ... }.
   Returns [{ t: step text, h: picture html }]. */
const fmtN = n => Number(n).toLocaleString('en-US').replace(/^-/, '−'); // real minus sign for negatives
const sing = p => PLACE[p].replace(/s$/, '');
function colGrid(w, A, B, add, mark, ans, hi, top){
  const cell = (d, p, cls = '') => `<span class="cc c${p}${cls}${p === hi ? ' chi' : ''}">${d == null ? '' : d}</span>`;
  const row = f => Array.from({ length: w }, (_, i) => f(w - 1 - i)).join('');
  return `<div class="colw" style="--w:${w + 1}"><span class="cs"></span>${row(p => `<span class="cc ch c${p}${p === hi ? ' chi' : ''}">${['O', 'T', 'H', 'Th', 'TTh'][p]}</span>`)}`
    + (mark.some(x => x != null) ? `<span class="cs"></span>${row(p => cell(mark[p], p, ' cm'))}` : '')
    + `<span class="cs"></span>${row(p => cell(A[p], p, !add && mark[p] != null && A[p] != null ? ' cx' : ''))}`
    + `<span class="cs">${add ? '+' : '−'}</span>${row(p => cell(B[p], p))}<span class="cl"></span>`
    + `<span class="cs"></span>${row(p => cell(ans[p], p, ' ca'))}</div>`;
}
function colBoard({ a, b, op }){
  const add = op !== '-', r = add ? a + b : a - b, w = String(Math.max(a, b, r)).length;
  const dg = n => String(n).padStart(w, ' ').split('').reverse().map(x => x === ' ' ? null : +x);
  const A = dg(a), B = dg(b), R = dg(r), top = A.slice(), mark = Array(w).fill(null), ans = Array(w).fill(null), F = [];
  const snap = (t, hi) => F.push({ t, h: colGrid(w, A, B, add, mark.slice(), ans.slice(), hi) });
  snap(`Write ${fmtN(a)} on top and ${fmtN(b)} under it. Line up the places: ones under ones, tens under tens${w > 2 ? ', hundreds under hundreds' : ''}.`, -1);
  if (add){
    let carry = 0;
    for (let p = 0; p < w; p++){
      if (A[p] == null && B[p] == null){ if (carry){ ans[p] = 1; snap(`Nothing else to add in the ${PLACE[p]}, so bring down the carried 1.`, p); } break; }
      const x = A[p] || 0, y = B[p] || 0, s = x + y + carry, eq = [carry ? 1 : null, A[p] != null ? x : null, B[p] != null ? y : null].filter(v => v != null).join(' + ');
      ans[p] = s % 10;
      if (s >= 10){ mark[p + 1] = 1; snap(`Add the ${PLACE[p]}${carry ? ', with the carried 1' : ''}: ${eq} = ${s}. That is ${pl(s, p)} = 1 ${sing(p + 1)} and ${pl(s - 10, p)}. Write ${s - 10}, and carry the 1 to the top of the ${PLACE[p + 1]}.`, p); carry = 1; }
      else { snap(`Add the ${PLACE[p]}${carry ? ', with the carried 1' : ''}: ${eq} = ${s}. Write ${s}.`, p); carry = 0; }
    }
    F.push({ t: `So ${fmtN(a)} + ${fmtN(b)} = ${fmtN(r)}.`, h: '' });
  } else {
    for (let p = 0; p < w; p++){
      if (top[p] == null) break; const y = B[p] || 0;
      if (top[p] < y){
        let q = p + 1; while (q < w && top[q] === 0) q++;
        const have = top[p];
        snap(`Look at the ${PLACE[p]}: ${have} − ${y}? You can't take ${y} from ${have}. You need more ${PLACE[p]}.`, p);
        for (let k = q; k > p; k--){ const was = top[k]; top[k] -= 1; top[k - 1] += 10; mark[k] = top[k]; if (k - 1 === p) mark[p] = top[p]; else mark[k - 1] = top[k - 1];
          snap(`Trade 1 ${sing(k)} for 10 ${PLACE[k - 1]}: the ${PLACE[k]} go from ${was} to ${top[k]}, and the ${PLACE[k - 1]} go from ${k - 1 === p ? have : 0} to ${top[k - 1]}.`, k); }
      }
      ans[p] = top[p] - y;
      snap(B[p] == null ? `Nothing to take away in the ${PLACE[p]}: bring down ${ans[p]}.` : `Subtract the ${PLACE[p]}: ${top[p]} − ${y} = ${ans[p]}. Write ${ans[p]}.`, p);
    }
    F.push({ t: `So ${fmtN(a)} − ${fmtN(b)} = ${fmtN(r)}. Check by adding back: ${fmtN(r)} + ${fmtN(b)} = ${fmtN(a)}. ✓`, h: '' });
  }
  return F;
}
const expand = n => String(n).split('').map((d, i, s) => +d * 10 ** (s.length - 1 - i)).filter(Boolean);
function areaGrid(cols, rows, fill, hi, whole){
  const wts = cols.map(c => Math.max(2.2, String(fmtN(c)).length * 0.9 + 1.2));
  return `<div class="abox" style="grid-template-columns:auto ${wts.map(x => x + 'fr').join(' ')}"><span></span>${cols.map((c, j) => `<span class="atop">${whole ? '' : fmtN(c)}</span>`).join('')}${rows.map((r, i) => `<span class="aside">${whole ? '' : fmtN(r)}</span>${cols.map((c, j) => { const k = i * cols.length + j; return `<span class="acell${k === hi ? ' ahi' : ''}${whole ? ' awhole' : ''}">${fill[k] != null ? (typeof fill[k] === 'number' ? fmtN(fill[k]) : fill[k]) : ''}</span>`; }).join('')}`).join('')}</div>`;
}
function areaBoard({ a, b }){
  const cols = expand(a), rows = b >= 10 ? expand(b) : [b], F = [], fill = [];
  F.push({ t: `Think of ${fmtN(a)} × ${fmtN(b)} as the area of a rectangle that is ${fmtN(a)} long and ${fmtN(b)} wide.`, h: areaGrid([a], [b], ['?'], -1) });
  F.push({ t: `Break ${b >= 10 ? 'both numbers' : fmtN(a)} into place-value parts: ${fmtN(a)} = ${cols.map(fmtN).join(' + ')}${b >= 10 ? ` and ${fmtN(b)} = ${rows.map(fmtN).join(' + ')}` : ''}. Split the rectangle the same way.`, h: areaGrid(cols, rows, [], -1) });
  rows.forEach((r, i) => cols.forEach((c, j) => { const k = i * cols.length + j; fill[k] = r * c;
    F.push({ t: `Multiply ${fmtN(c)} × ${fmtN(r)} = ${fmtN(r * c)}.${c >= 10 && r < 10 && c % 10 === 0 ? ` (Think ${c / 10 ** (String(c).length - 1)} × ${r} = ${c / 10 ** (String(c).length - 1) * r}, then add the ${String(c).length - 1 === 1 ? 'zero' : (String(c).length - 1) + ' zeros'}.)` : ''}`, h: areaGrid(cols, rows, fill.slice(), k) }); }));
  F.push({ t: `Add all the parts: ${fill.map(fmtN).join(' + ')} = ${fmtN(a * b)}. So ${fmtN(a)} × ${fmtN(b)} = ${fmtN(a * b)}.`, h: '' });
  return F;
}
function ldivGrid(D, d, q, rows, hi){
  const n = D.length, cells = [];
  const put = (r, c, v, cls = '') => cells.push(`<span class="lc${cls}" style="grid-row:${r};grid-column:${c}">${v}</span>`);
  q.forEach((v, i) => v != null && put(1, i + 3, v, ' lq' + (i === hi ? ' chi' : '')));
  put(2, 2, d, ' ld'); D.forEach((v, i) => put(2, i + 3, v, ' lt'));
  rows.forEach((r, k) => { String(r.v).split('').forEach((ch, j, s) => put(3 + k, r.end - s.length + j + 4, ch, (r.minus ? ' lm' : '') + (r.under ? ' lu' : ''))); if (r.minus) put(3 + k, r.end - String(r.v).length + 3, '−', ' lm'); });
  return `<div class="ldiv" style="--n:${n + 2}">${cells.join('')}</div>`;
}
function ldivBoard({ a, b }){
  const D = String(a).split('').map(Number), q = D.map(() => null), rows = [], F = [];
  F.push({ t: `Write ${fmtN(a)} inside the division bracket and ${b} outside. Work from the left, one place at a time.`, h: ldivGrid(D, b, q, rows, -1) });
  let cur = 0, started = false;
  for (let i = 0; i < D.length; i++){
    cur = cur * 10 + D[i];
    if (!started && cur < b && i < D.length - 1){ F.push({ t: `${b} does not fit into ${cur}, so look at the next digit too: ${cur * 10 + D[i + 1]}.`, h: ldivGrid(D, b, q, rows, -1) }); continue; }
    started = true; const k = Math.floor(cur / b), prod = k * b, rem = cur - prod; q[i] = k;
    rows.push({ v: prod, end: i, minus: true, under: true }); rows.push({ v: rem, end: i });
    const next = i < D.length - 1 ? `Bring down the next digit, ${D[i + 1]}, to make ${rem * 10 + D[i + 1]}.` : rem ? `No digits are left, so ${rem} is the remainder.` : 'No digits are left and nothing is left over.';
    F.push({ t: k === 0 ? `How many ${b}s fit in ${cur}? None, because ${b} is bigger than ${cur}. Write 0 on top so the places stay lined up. ${next}` : `How many ${b}s fit in ${cur}? ${k} (${b} × ${k} = ${prod}${k < 9 ? `, and ${b} × ${k + 1} = ${(k + 1) * b} is too much` : ''}). Write ${k} on top. Subtract: ${cur} − ${prod} = ${rem}. ${next}`, h: ldivGrid(D, b, q, rows, i) });
    if (i < D.length - 1){ rows[rows.length - 1] = { v: rem * 10 + D[i + 1], end: i + 1 }; }
    cur = rem;
  }
  const Q = Math.floor(a / b), R = a % b;
  F.push({ t: `So ${fmtN(a)} ÷ ${b} = ${fmtN(Q)}${R ? ` R${R}` : ''}. Check: ${b} × ${fmtN(Q)} = ${fmtN(b * Q)}${R ? ` and ${fmtN(b * Q)} + ${R} = ${fmtN(a)}` : ''}. ✓`, h: '' });
  return F;
}
const tfmt = m => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')}`;
function jumpsSvg(start, js, upto, time, unit){
  const pts = js.reduce((a, x) => a.concat(a[a.length - 1] + x), [start]), lo = Math.min(...pts), hi0 = Math.max(...pts), W = 560, x0 = 30, x1 = W - 30, X = v => x0 + (x1 - x0) * (v - lo) / ((hi0 - lo) || 1); // backward jumps (taking away) go right to left
  let s = `<svg viewBox="0 ${upto < 0 ? 70 : 0} ${W} ${upto < 0 ? 50 : 120}" class="jsvg" role="img"><line x1="${x0 - 10}" y1="90" x2="${x1 + 10}" y2="90" stroke="currentColor" stroke-width="3"/>`, v = start;
  const lab = n => time ? tfmt(n) : fmtN(n);
  s += `<line x1="${X(start)}" y1="82" x2="${X(start)}" y2="98" stroke="currentColor" stroke-width="3"/><text x="${X(start)}" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${lab(start)}</text>`;
  js.forEach((j, i) => { if (i > upto) return; const a = X(v), b2 = X(v + j), mid = (a + b2) / 2, hi = i === upto, ht = Math.min(62, Math.max(30, Math.abs(b2 - a) * .45));
    s += `<path d="M${a} 88 Q${mid} ${88 - ht} ${b2} 88" fill="none" stroke="${hi ? '#e8492e' : '#2b6cc4'}" stroke-width="3"/><text x="${mid}" y="${Math.max(16, 80 - ht / 2 - 8)}" text-anchor="middle" font-size="15" font-weight="800" fill="${hi ? '#e8492e' : '#2b6cc4'}">${j < 0 ? '−' + -j : '+' + j}${unit ? ' ' + unit : ''}</text>`;
    v += j; s += `<line x1="${X(v)}" y1="82" x2="${X(v)}" y2="98" stroke="currentColor" stroke-width="3"/><text x="${X(v)}" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${lab(v)}</text>`; });
  return s + '</svg>';
}
function jumpsBoard({ start, jumps, time, unit, why, end }){
  const F = [], u = unit || (time ? 'min' : ''), word = time ? ' minutes' : '';
  F.push({ t: `Start at ${time ? tfmt(start) : fmtN(start)} on the number line.`, h: jumpsSvg(start, jumps, -1, time, u) });
  let v = start;
  jumps.forEach((j, i) => { v += j; F.push({ t: `Jump ${j < 0 ? 'back ' + -j : j}${word} to ${time ? tfmt(v) : fmtN(v)}.${why && why[i] ? ' ' + why[i] : ''}`, h: jumpsSvg(start, jumps, i, time, u) }); });
  const tot = jumps.reduce((s, x) => s + x, 0), hm = time && tot >= 60 ? ` = ${Math.floor(tot / 60)} hour${tot >= 120 ? 's' : ''}${tot % 60 ? ` ${tot % 60} minutes` : ''}` : '';
  const back = tot < 0, js2 = jumps.map(Math.abs).join(' + ');
  F.push({ t: back ? `You landed on ${fmtN(v)}, so that is the answer. You jumped back ${js2} = ${-tot} in all: ${fmtN(start)} − ${-tot} = ${fmtN(v)}. ✓` : end ? `You landed on ${time ? tfmt(v) : fmtN(v)}, so that is the answer. Check: ${time ? `${jumps.join(' + ')} = ${tot}${word}${hm}` : `${fmtN(start)} + ${jumps.map(fmtN).join(' + ')} = ${fmtN(v)}`}. ✓` : jumps.length > 1 ? `Add the jumps: ${jumps.join(' + ')} = ${tot}${word}${hm}.` : `That is ${jumps[0]}${word}.`, h: '' });
  return F;
}
const BOARDS = { col: colBoard, area: areaBoard, ldiv: ldivBoard, jumps: jumpsBoard };
const boardHtml = bd => { const F = (BOARDS[bd.k] || (() => []))(bd); return `<ol class="lsteps lboard">${F.map(f => `<li><p>${esc(f.t)}</p>${f.h ? `<div class="bpic">${f.h}</div>` : ''}</li>`).join('')}</ol>`; };
const PRAISE = ['Correct! <span class="bem">🎉</span>', 'You got it! <span class="bem">⭐</span>', 'Nice work! <span class="bem">🙌</span>', 'Great thinking! <span class="bem">🦉</span>', 'Yes! That\'s right. <span class="bem">💪</span>'];
/* Test-day tools for practice tests (sample, weekly and full tests; topic sets keep their own hints):
   cross out choices, highlight, line reader, mark for review, question list, zoom, notes,
   a calculator (math grades 6-8) and a reference sheet (math grades 4-8), like the tools on computer-based state tests.
   Per-test state lives in st.tl (cleared with each new test); zoom is a device setting. */
const TL = { panel: null, x: false, lr: false, lrY: 0, ru: false, ruP: null, pr: false, prP: null, gd: false, gdP: null, gdOpt: { a: .85, g: 30, c: '#d62828', m: 'pt' }, gdData: {}, calc: '', calcOut: '', sel: null, review: false, hi: false, mag: 1, lg: false, lgY: 0, mk: false, mkHide: false, masks: {}, page: null };
const tlOn = () => st && st.started && !st.done && st.mode !== 'topic';
const tl = () => (st.tl = st.tl || { mk: {}, x: {}, hl: {}, nt: {}, gn: '' });
const TZ = [1, 1.15, 1.3, 1.5, 1.75];
// Display settings (device): colors for the test area and an easier-to-read text style with more spacing.
const TDC = [['', 'Normal'], ['cream', 'Black on cream'], ['blue', 'Black on light blue'], ['rose', 'Black on rose'], ['night', 'Yellow on black'], ['gray', 'White on gray']];
const tdGet = () => { try { return JSON.parse(localStorage.getItem('owl.tdisp')) || {}; } catch(e){ return {}; } };
const tdSet = v => { try { localStorage.setItem('owl.tdisp', JSON.stringify(v)); } catch(e){} };
const tzGet = () => { try { return Math.min(TZ.length - 1, Math.max(0, +localStorage.getItem('owl.tz') || 0)); } catch(e){ return 0; } };
const tzSet = v => { try { localStorage.setItem('owl.tz', String(v)); } catch(e){} };
const gnum = () => ALLG.indexOf(st.grade); // K = 0
// Calculator: FAST pattern (four-function in grade 6, scientific in 7-8); a state test's calc setting wins (Texas: grade 8 only).
// Two-part tests (items/state-calc.js): in many states part of the grade 6-8 math test has no calculator. calcPlan() gives
// the size of the first part and which part has none; full-length tests only. Question numbers here count from 0.
function calcPlan(){
  const o = st && st.mode === 'full' && st.subject === 'math' && prof && prof.calcOff; if (!o || o.items) return null;
  const n = (sets.full || []).length; if (!n || o.off >= n) return null;
  return { ...o, at: o.last ? n - o.off : o.off, n };
}
const calcOffAt = i => { const p = calcPlan(); if (p) return p.last ? i >= p.at : i < p.at;
  const o = st && st.mode === 'full' && st.subject === 'math' && prof && prof.calcOff, it = o && o.items && byId[st.seq[i]]; return !!(it && o.items.includes(it.cat)); };
// After Part 2 starts, Part 1 is closed, like test day. minQ() = the first question that can still be opened.
const partQ = () => { const p = st && st.part2 ? calcPlan() : null; return p ? p.at : 0; };
// On a test without going back it is the question on the screen, or the first one of its reading passage.
const minQ = () => { let a = partQ(); if (st && st.started && !st.done && items && items.length && tlFlow().once){ let j = Math.min(st.i, items.length - 1); const k = psgKey(items[j]); while (k && j > 0 && psgKey(items[j - 1]) === k) j--; a = Math.max(a, j); } return a; };
// Where every question must be answered, nobody can jump over an open one.
const maxQ = () => { if (!tlFlow().must) return Infinity; const j = items.findIndex(x => x.type !== 'write' && !hasAns(x, st.ans[x.id])); return j < 0 ? Infinity : j; };
function calcKind(at = st.i){
  if (isSoc(st.subject)) return null; // no calculator on a social studies or civics test
  if (st.subject === 'sci') return prof && prof.sciCalc ? (prof.sciCalc === 'sci' ? 'sci' : 'basic') : null; // states that give a calculator on the science test: four-function, or scientific where sciCalc is 'sci' (items/state-sci.js)
  if (st.subject !== 'math' || (tlOn() && calcOffAt(at))) return null;
  if (prof && prof.calc !== undefined){ const c = prof.calc && prof.calc[st.grade]; return c ? (c === 'basic' ? 'basic' : 'sci') : null; }
  return st.grade === '6' ? 'basic' : st.grade === '7' || st.grade === '8' ? 'sci' : null;
}
// Science: a periodic table (and formulas) where the state's test provides them (prof.sciRef, items/sci-ref.js).
const refOn = () => st.subject === 'sci' ? !!(prof && prof.sciRef && window.OWL_SCI_REF) : st.subject === 'math' && gnum() <= 8 && (prof && prof.ref !== undefined ? (typeof prof.ref === 'function' ? prof.ref(st.grade).length > 0 : !!prof.ref) : prof && prof.refG ? prof.refG.includes(gnum()) : gnum() >= 4);
const notesKind = () => st.subject === 'read' ? (gnum() >= 3 ? 'test' : null) : gnum() >= 3 ? 'question' : null;
// A question counts as answered when everything it asks for is there, whatever its type (Beta8 tester, 2026-12-27). A question that says how many
// to choose needs that many. A plain "Select all" counts from the first choice: saying "not finished" would tell the child how many are right.
const pickN = it => it.n || (/\b(TWO|THREE|FOUR)\b|\b(select|choose|click|pick|which) (the )?(two|three|four|[234])\b/i.test(String(it.stem || '').replace(/\b(two|three|four)\b(?=.*\bselect all\b)/gi, '')) && !/\bselect all\b/i.test(it.stem || '') ? it.answer.length : 1);
const begun = a => Array.isArray(a) ? a.some(x => Array.isArray(x) ? begun(x) : x != null && x !== '' && x !== false && x !== -1) : a != null && a !== ''; // something was entered, finished or not
const hasAns = (it, a) => it && ['multi', 'hot'].includes(it.type) && Array.isArray(it.answer) ? Array.isArray(a) && a.length >= pickN(it)
  : it && it.type === 'plot' ? Array.isArray(a) && a.length >= (it.n || 1)
  : it && it.type === 'bars' ? Array.isArray(a) && (open => a.filter((v, j) => open(j) && v > 0).length >= it.answer.filter((v, j) => open(j) && v > 0).length)(j => !(it.given && it.given[j] != null)) // every bar the child has to set
  : it && it.type === 'drag' ? Array.isArray(a) && a.filter(x => x != null && x >= 0).length >= it.answer.filter(x => x >= 0).length // as many labels placed as the boxes need
  : it && it.type === 'ebsr' ? Array.isArray(a) && it.parts.every((p, k) => hasAns(p, a[k]))
  : it && ['drop', 'match', 'fill'].includes(it.type) ? Array.isArray(a) && Array.from({ length: (it.type === 'drop' ? it.opts : it.type === 'fill' ? it.answer : it.rows).length }, (_, k) => a[k]).every(x => x != null && x !== '') // every blank or row
  : !(a == null || a === '' || (Array.isArray(a) && !a.some(x => x !== undefined && x !== null && x !== '' && x !== false)));

const refSay = () => prof && (typeof prof.refSay === 'function' ? prof.refSay(st.grade) : prof.refSay); // a state's own sentence above its sheet
// Reference sheet by grade (facts from FLDOE's 2026-27 FAST math reference sheets; our own layout). None in Grade 3.
function refSheet(){
  if (st.subject === 'sci') return window.OWL_SCI_REF.html(prof.sciRef);
  const g = gnum(), L = [];
  const sec = (h, rows) => rows.length && L.push(`<h5>${h}</h5><table class="rtab">${rows.map(r => `<tr><td>${r[0]}</td><td${String(r[1]).length > 36 ? ' class="w"' : ''}>${r[1]}</td></tr>`).join('')}</table>`);
  if (prof && typeof prof.ref === 'function'){ prof.ref(st.grade).forEach(([h, rows]) => sec(h, rows)); return `<p class="note">Owlmark's reference sheet for Grade ${esc(st.grade)}${refSay() ? `. ${esc(refSay())}.` : `, with the same facts as ${prof.refNote || 'the sheet for this grade on test day'}. Practice using it.`}</p>${L.join('')}`; }
  const F = [];
  if (g === 4) F.push(['Perimeter of a rectangle', 'P = l + l + w + w'], ['Area of a rectangle', 'A = l × w']);
  if (g === 5) F.push(['Perimeter of a rectangle', 'P = l + l + w + w or P = 2l + 2w'], ['Area of a rectangle', 'A = l × w'], ['Volume of a rectangular prism', 'V = l × w × h or V = B × h']);
  if (g === 6) F.push(['Volume of a rectangular prism', 'V = l × w × h or V = B × h']);
  if (g === 7) F.push(['Area of a rectangle', 'A = l × w'], ['Area of a parallelogram', 'A = b × h'], ['Area of a trapezoid', 'A = ½ × h × (b₁ + b₂)'], ['Circumference of a circle', 'C = 2 × π × r or C = π × d'], ['Area of a circle', 'A = π × r²'], ['Volume of a cylinder', 'V = B × h or V = π × r² × h'], ['Simple interest', 'I = p × r × t'], ['Percent error', '|estimate − actual| ÷ actual × 100'], ['Percent of change', '(final − initial) ÷ initial × 100']);
  if (g === 8) F.push(['Slope of a line', 'm = (y₂ − y₁) ÷ (x₂ − x₁)']);
  sec('Formulas', F);
  sec('Length', [['1 foot', '12 inches'], ['1 yard', '3 feet']].concat(g >= 5 ? [['1 mile', '5,280 feet'], ['1 mile', '1,760 yards']] : [], g === 5 ? [['1 centimeter', '10 millimeters']] : [], [['1 meter', '100 centimeters'], ['1 meter', '1,000 millimeters'], ['1 kilometer', '1,000 meters']]));
  sec('Capacity (liquid volume)', (g >= 5 ? [['1 cup', '8 fluid ounces']] : []).concat([['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 liter', '1,000 milliliters']]));
  sec('Weight and mass', [['1 pound', '16 ounces']].concat(g >= 5 ? [['1 ton', '2,000 pounds']] : [], [['1 gram', '1,000 milligrams'], ['1 kilogram', '1,000 grams']]));
  sec('Time', [['1 minute', '60 seconds'], ['1 hour', '60 minutes']].concat(g >= 5 ? [['1 day', '24 hours'], ['1 week', '7 days']] : [], g >= 6 ? [['1 year', '365 days'], ['1 year', '52 weeks']] : []));
  if (g >= 7){
    sec('Customary to metric (about)', [['1 inch', '2.54 centimeters'], ['1 foot', '0.305 meter'], ['1 mile', '1.61 kilometers'], ['1 cup', '0.24 liter'], ['1 gallon', '3.785 liters'], ['1 ounce', '28.35 grams'], ['1 pound', '0.454 kilogram']]);
    sec('Metric to customary (about)', [['1 centimeter', '0.39 inch'], ['1 meter', '3.28 feet'], ['1 kilometer', '0.62 mile'], ['1 liter', '4.23 cups'], ['1 liter', '0.264 gallon'], ['1 gram', '0.0352 ounce'], ['1 kilogram', '2.204 pounds']]);
  }
  return `<p class="note">Owlmark's reference sheet for Grade ${esc(st.grade)}. ${prof && prof.key !== 'FL' ? 'The sheet your state gives on test day may look different.' : 'It has the same facts as the sheet for this grade on test day, so practice using it.'}</p>${L.join('')}`;
}
// FAST gives math reference sheets in Grades 4-8 only.
// Calculator: a small expression parser (no eval). Supports + − × ÷ ^ ( ) √ π % and unary minus.
function calcEval(s){
  const t = String(s).replace(/\s+/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '');
  let i = 0;
  const peek = () => t[i], eat = c => t[i] === c ? (i++, true) : false;
  function num(){ const m = t.slice(i).match(/^(\d+\.?\d*|\.\d+)/); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]); }
  function atom(){
    if (eat('-')) return -pow();
    if (eat('+')) return pow();
    if (eat('(')){ const v = add(); eat(')'); return v; }
    if (eat('√')){ const v = atom(); if (v < 0) throw 0; return Math.sqrt(v); }
    if (eat('∛')) return Math.cbrt(atom());
    if (eat('π')) return Math.PI;
    return num();
  }
  function post(){ let v = atom(); for (;;){ if (eat('%')) v /= 100; else if (eat('²')) v *= v; else if (peek() === '(' || peek() === 'π' || peek() === '√' || peek() === '∛') v *= atom(); else return v; } }
  function pow(){ const b = post(); return eat('^') ? Math.pow(b, pow()) : b; }
  function mul(){ let v = pow(); for (;;){ if (eat('*')) v *= pow(); else if (eat('/')){ const d = pow(); if (d === 0) throw 0; v /= d; } else return v; } }
  function add(){ let v = mul(); for (;;){ if (eat('+')) v += mul(); else if (eat('-')) v -= mul(); else return v; } }
  const v = add(); if (i < t.length || !Number.isFinite(v)) throw 0;
  return Math.round(v * 1e10) / 1e10;
}
const calcFmt = v => Math.abs(v) >= 1e12 ? v.toExponential(6) : String(+v.toPrecision(12)).replace(/^-/, '−');
function calcHtml(){
  const sci = calcKind() === 'sci';
  const K = sci
    ? [['C', 'clr'], ['⌫', 'del'], ['(', '('], [')', ')'], ['x²', '²'], ['xʸ', '^'], ['√', '√'], ['π', 'π'],
       ...(st.grade === '8' ? [['∛', '∛'], ['±', '±'], ['1/x', 'inv'], ['%', '%']] : []), ['7'], ['8'], ['9'], ['÷', '÷'], ['4'], ['5'], ['6'], ['×', '×'], ['1'], ['2'], ['3'], ['−', '−'], ['0'], ['.'], ['=', 'eq'], ['+', '+']]
    : [['C', 'clr'], ['⌫', 'del'], ['(', '('], [')', ')'], ['7'], ['8'], ['9'], ['÷', '÷'], ['4'], ['5'], ['6'], ['×', '×'], ['1'], ['2'], ['3'], ['−', '−'], ['0'], ['.'], ['=', 'eq'], ['+', '+'], ['√', '√'], ['%', '%']];
  return `<div class="calc"><div class="cdisp" aria-live="polite"><div class="cexp">${esc(TL.calc || ' ')}</div><div class="cout">${esc(TL.calcOut || '0')}</div></div>
    <div class="ckeys">${K.map(([l, v]) => `<button type="button" data-ck="${esc(v || l)}" class="${v === 'eq' ? 'sun' : /^[\d.]$/.test(l) ? 'cnum' : ''}" aria-label="${esc({ '−': 'minus', '×': 'times', '÷': 'divided by', '⌫': 'delete', 'C': 'clear', '√': 'square root', 'x²': 'squared', 'xʸ': 'to the power', '%': 'percent', 'π': 'pi', '∛': 'cube root', '±': 'change sign', '1/x': 'one over' }[l] || l)}">${esc(l)}</button>`).join('')}</div>
    ${items[st.i] && items[st.i].type === 'entry' ? '<button type="button" class="ghost small" data-ck="use" style="margin-top:8px">Put the answer in the answer box</button>' : ''}
    <p class="note" style="margin:8px 0 0">${sci ? 'Scientific' : 'Four-function'} calculator. You can also type on the keyboard. Check that the answer makes sense.</p></div>`;
}
function calcKey(v){
  if (v === 'clr'){ TL.calc = ''; TL.calcOut = ''; }
  else if (v === 'del') TL.calc = TL.calc.slice(0, -1);
  else if (v === 'inv' || v === '±'){ if (!TL.calc) return; TL.calc = v === 'inv' ? `1÷(${TL.calc})` : `−(${TL.calc})`; }
  else if (v === 'eq'){ try { const r = calcEval(TL.calc); TL.calcOut = calcFmt(r); TL.calc = TL.calcOut; TL.done = true; } catch(e){ TL.calcOut = 'Check the problem'; } return; }
  else if (v === 'use'){ const it = items[st.i], ent = document.getElementById('ent'), out = String(TL.calcOut).replace('−', '-');
    if (ent && /^-?[\d.e+]+$/.test(out)){ ent.value = out; st.ans[it.id] = out; save(); } return; }
  else { if (TL.done && /^[\d.π√(]$/.test(v)) TL.calc = ''; TL.calc += v; }
  TL.done = false;
  try { TL.calcOut = TL.calc ? calcFmt(calcEval(TL.calc)) : ''; } catch(e){ /* keep the last answer while typing */ }
}

// Highlights: saved as character ranges [start, end, color] of a container's text, so they survive re-rendering.
const HLC = ['y', 'o', 'g', 'p'], HLN = { y: 'yellow', o: 'orange', g: 'green', p: 'purple' };
function hlText(el){ const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), out = []; let n, pos = 0; while ((n = w.nextNode())){ out.push([n, pos]); pos += n.data.length; } return out; }
function hlOffsets(el, r){ const a = document.createRange(); a.setStart(el, 0); a.setEnd(r.startContainer, r.startOffset); const s = a.toString().length; return [s, s + r.toString().length]; }
function hlPaint(el, list){
  el.querySelectorAll('mark.hl').forEach(m => m.replaceWith(...m.childNodes)); el.normalize();
  for (const [s, e, c] of list){
    for (const [n, p] of hlText(el)){
      const a = Math.max(s, p), b = Math.min(e, p + n.data.length); if (a >= b || !n.data.slice(a - p, b - p).trim()) continue;
      if (n.parentNode instanceof SVGElement || n.parentNode.closest('option,select,button,textarea')) continue; // a <mark> cannot live inside a drawing or a menu
      let node = n; if (a > p) node = node.splitText(a - p); if (b - a < node.data.length) node.splitText(b - a);
      const m = document.createElement('mark'); m.className = 'hl hl-' + c; node.replaceWith(m); m.appendChild(node);
    }
  }
}
function hlCut(list, s, e){ const out = []; for (const [a, b, c] of list){ if (b <= s || a >= e) out.push([a, b, c]); else { if (a < s) out.push([a, s, c]); if (b > e) out.push([e, b, c]); } } return out; }
function hlApply(c){
  const sel = TL.sel; if (!sel) return;
  const el = app.querySelector(`[data-hl="${sel.key}"]`); if (!el) return;
  const T = tl(); let list = T.hl[sel.key] || [];
  list = c === 'clear' ? [] : hlCut(list, sel.s, sel.e);
  if (HLC.includes(c)) list.push([sel.s, sel.e, c]);
  T.hl[sel.key] = list; save(); hlPaint(el, list);
  try { window.getSelection().removeAllRanges(); } catch(e){}
  hlPop(null);
}
function hlPop(rect){
  let p = document.getElementById('hlpop');
  if (!rect){ if (p) p.remove(); return; }
  if (!p){ p = document.createElement('div'); p.id = 'hlpop'; p.setAttribute('role', 'toolbar'); p.setAttribute('aria-label', 'Highlight');
    p.innerHTML = `<span>Highlight</span>${HLC.map(c => `<button type="button" class="hlb hl-${c}" data-hc="${c}" aria-label="Highlight ${HLN[c]}" title="${HLN[c]}"></button>`).join('')}<button type="button" data-hc="off">Remove</button><button type="button" data-hc="clear" title="Remove every highlight here">Clear all</button>`;
    p.addEventListener('pointerdown', e => e.preventDefault()); // keep the selection
    p.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => hlApply(b.dataset.hc));
    app.appendChild(p); }
  const w = Math.min(330, innerWidth - 16), x = Math.max(8, Math.min(innerWidth - w - 8, rect.left + rect.width / 2 - w / 2));
  // Below the selection on touch screens (the phone's own copy menu sits above it), above it with a mouse.
  const below = matchMedia('(pointer:coarse)').matches || rect.top < 140;
  p.style.left = x + 'px'; p.style.top = (below ? rect.bottom + 12 : rect.top - 56) + 'px';
}
// Reads the selected words into TL.sel; false when the selection is empty or outside the passage and question.
function hlSelect(){
  const s = window.getSelection(); if (!s || !s.rangeCount || s.isCollapsed) return false;
  const r = s.getRangeAt(0), el = (r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement).closest('[data-hl]');
  if (!el || !app.contains(el) || !r.toString().trim()) return false;
  const [a, b] = hlOffsets(el, r); TL.sel = { key: el.dataset.hl, s: a, e: b }; return true;
}
let hlT = null;
document.addEventListener('selectionchange', () => { clearTimeout(hlT); hlT = setTimeout(() => {
  if (!tlOn() || TL.lr) return;
  if (drOn() && !(TL.hi && drPtr !== 'mouse')) return hlPop(null); // DRC style: only with the Highlighter on; a mouse paints on release (drc tools below)
  if (TL.hi && drPtr === 'mouse') return hlPop(null); // Highlight button on: a mouse paints on release in the chosen color
  const s = window.getSelection(); if (!s || !s.rangeCount || s.isCollapsed){ if (document.getElementById('hlpop') && !document.getElementById('hlpop').matches(':hover')) hlPop(null); return; }
  if (!hlSelect()) return hlPop(null);
  hlPop(s.getRangeAt(0).getBoundingClientRect());
}, 180); });

/* Highlight button (default and TestNav-style bars; the DRC-style bar has its own Highlighter further down).
   Florida's real test keeps the highlighter in a right-click menu after selecting words, in four colors, for passages and
   questions in every subject (Practice Test and Sample Test Materials User Guide). Selecting words and picking a color
   already worked here, but nothing on the bar showed it, and on a tablet it needed a long press. With the button on:
   a mouse colors the words when it lets go, a finger or stylus colors them by dragging across (whole words), and a tap
   on a highlight takes it off. Up-and-down drags still scroll the page (touch-action: pan-y on the text). */
const hiOn = () => tlOn() && !drOn() && !!TL.hi;
const hiCol = () => HLC.includes(TL.hc) ? TL.hc : 'y';
const hiNote = it => !hiOn() ? '' : `<p class="xnote hinote" role="status">Highlight is on: drag across words in the ${it.psg ? 'passage, the ' : ''}question or the answer choices to color them. Tap a highlight to take it off. <span class="hisw">${HLC.map(c => `<button type="button" class="hl-${c}" data-hsw="${c}" aria-pressed="${hiCol() === c}" aria-label="Use ${HLN[c]}" title="${HLN[c]}"></button>`).join('')}<button type="button" class="linkbtn" id="hiclr">Clear all here</button></span></p>`;
const hiStyle = () => hiOn() ? ' style="touch-action:pan-y"' : '';
// A table or other text-only picture under the question can be highlighted too; drawings (SVG) and anything with buttons cannot.
const figBox = it => { const h = figs[it.fig.k](it.fig); return `<div class="fig"${/<svg|<canvas|<button|<input|<select|<textarea/.test(h) ? '' : hlA('f:' + it.id)}>${h}</div>`; };
// Finger highlighting needs touch-action: pan-y on a block around the words. A table that scrolls sideways keeps its scrolling instead.
function hiTouch(){ if (!hiOn()) return; app.querySelectorAll('[data-hl]').forEach(el => { const sc = el.closest('.scroll,.gridw'); if (sc && sc.scrollWidth > sc.clientWidth + 1) return; (el.closest('.opt,.dropt,.fig,th,td') || el).style.touchAction = 'pan-y'; }); }
let hiSup = 0, hiSupK = '';
// Coloring words on an answer choice must not also pick that choice: the click that ends a mouse selection inside the
// choice, or that follows a finger drag across it, is dropped. A plain click or tap still picks the choice.
document.addEventListener('click', e => { if (!tlOn() || drOn() || !(e.target instanceof Element)) return; const lab = e.target.closest('label'); if (!lab || !app.contains(lab)) return;
  const s = window.getSelection(), k = (lab.querySelector('[data-hl]') || lab.closest('[data-hl]') || {}).dataset;
  if ((k && k.hl === hiSupK && Date.now() - hiSup < 300) || (s && !s.isCollapsed && s.toString().trim() && (lab.contains(s.anchorNode) || lab.contains(s.focusNode)))){ e.preventDefault(); e.stopPropagation(); } }, true); // also keeps Cross out from taking it as a tap
function hiAt(el, x, y){
  let r = null;
  try { if (document.caretRangeFromPoint) r = document.caretRangeFromPoint(x, y);
    else if (document.caretPositionFromPoint){ const p = document.caretPositionFromPoint(x, y); if (p){ r = document.createRange(); r.setStart(p.offsetNode, p.offset); r.collapse(true); } } } catch (e) { r = null; }
  return r && el.contains(r.startContainer) ? hlOffsets(el, r)[0] : -1;
}
// Whole words: a finger is not exact, so the color runs from the start of the first word touched to the end of the last.
// A word never runs on into the next paragraph, heading or table cell, where the text has no space in between.
function hiSnap(el, a, b){
  const own = n => { const q = n.parentElement; return q && q.matches('mark.hl') ? q.parentElement : q; }, cut = new Set(); let t = '', last = null;
  for (const [n, p] of hlText(el)){ const o = own(n); if (o !== last) cut.add(p); last = o; t += n.data; }
  let s = Math.min(a, b), e = Math.max(a, b);
  while (s > 0 && !cut.has(s) && /\S/.test(t[s - 1])) s--;
  while (e < t.length && !cut.has(e) && /\S/.test(t[e])) e++;
  return [s, e];
}
// While the finger moves, the color is shown as a see-through layer over the words. The text itself is only changed when
// the finger lifts: redrawing it mid-drag removes the element the touch started on, and its later events are then lost.
function hiPrev(el, s, t){
  let box = document.getElementById('hiprev'); if (!el){ if (box) box.remove(); return; }
  if (!box){ box = document.createElement('div'); box.id = 'hiprev'; box.setAttribute('aria-hidden', 'true'); document.body.appendChild(box); }
  const out = [], r = document.createRange();
  for (const [n, p] of hlText(el)){ const a = Math.max(s, p), b = Math.min(t, p + n.data.length); if (a >= b || !n.data.slice(a - p, b - p).trim()) continue;
    r.setStart(n, a - p); r.setEnd(n, b - p); for (const q of r.getClientRects()) if (q.width > 1) out.push(`<i class="hl-${hiCol()}" style="left:${q.left}px;top:${q.top}px;width:${q.width}px;height:${q.height}px"></i>`); }
  box.innerHTML = out.join('');
}
let hiD = null;
document.addEventListener('pointerdown', e => { hiD = null; hiPrev(null);
  if (!hiOn() || e.pointerType === 'mouse' || e.isPrimary === false || !(e.target instanceof Element)) return;
  const el = e.target.closest('[data-hl]'); if (!el || !app.contains(el) || e.target.closest('button,a,input,select,textarea')) return;
  const a = hiAt(el, e.clientX, e.clientY); if (a < 0) return;
  hiD = { id: e.pointerId, el, a, b: a, x: e.clientX, y: e.clientY, on: false }; });
document.addEventListener('pointermove', e => { const d = hiD; if (!d || e.pointerId !== d.id) return;
  if (!d.on){ if (Math.abs(e.clientX - d.x) < 8 && Math.abs(e.clientY - d.y) < 8) return; d.on = true; hlPop(null); try { window.getSelection().removeAllRanges(); } catch (x) {} }
  const b = hiAt(d.el, e.clientX, e.clientY); if (b < 0 || b === d.b) return; d.b = b;
  hiPrev(d.el, ...hiSnap(d.el, d.a, b)); });
function hiEnd(e, keep){ const d = hiD; if (!d || e.pointerId !== d.id) return; hiD = null; hiPrev(null); if (!d.on || !keep || !tlOn() || !document.contains(d.el)) return;
  const k = d.el.dataset.hl, T = tl(), [s, t] = hiSnap(d.el, d.a, d.b); if (t <= s) return;
  T.hl[k] = [...hlCut(T.hl[k] || [], s, t), [s, t, hiCol()]]; save(); hlPaint(d.el, T.hl[k]); hiSup = Date.now(); hiSupK = k; }
document.addEventListener('pointerup', e => hiEnd(e, true));
document.addEventListener('pointercancel', e => hiEnd(e, false));

// Line reader: a clear band over one line of text, the rest of the page dimmed. Follows the mouse or finger; ▲ ▼ move it a line.
function lrPlace(){ const b = document.getElementById('lr'); if (!b) return; const h = b.offsetHeight; TL.lrY = Math.max(0, Math.min(innerHeight - h, TL.lrY)); b.style.top = TL.lrY + 'px'; }
document.addEventListener('pointermove', e => { if (!TL.lr || e.pointerType !== 'mouse' || !document.getElementById('lr')) return; const b = document.getElementById('lr'); TL.lrY = e.clientY - b.offsetHeight / 2; lrPlace(); });
document.addEventListener('pointerdown', e => { if (!TL.lr || e.pointerType === 'mouse' || !document.getElementById('lr') || e.target.closest('.tbar,.lrbtn,#tpanel')) return; const b = document.getElementById('lr'); TL.lrY = e.clientY - b.offsetHeight / 2; lrPlace(); });
document.addEventListener('keydown', e => { if (!TL.lr || !document.getElementById('lr') || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); TL.lrY += (e.key === 'ArrowDown' ? 1 : -1) * document.getElementById('lr').offsetHeight * .8; lrPlace(); } });

// Calculator keyboard typing while the calculator is open.
document.addEventListener('keydown', e => { if (TL.panel !== 'calc' || !tlOn() || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  const m = { Enter: 'eq', '=': 'eq', Backspace: 'del', Escape: 'clr', '*': '×', x: '×', '/': '÷', '-': '−', '+': '+', '^': '^', '(': '(', ')': ')', '.': '.', '%': '%', p: 'π' }, v = /^\d$/.test(e.key) ? e.key : m[e.key];
  if (!v || (v === '%' && calcKind() === 'sci') || (/[\^π]/.test(v) && calcKind() !== 'sci')) return; e.preventDefault(); calcKey(v); tlPanel(); });

function tlItemsHtml(){
  const T = tl(), n = items.length, lo = minQ(), hi = maxQ(), once = tlFlow().once;
  return `<p class="note" style="margin:0 0 8px">${tlFlow().noBack || (once && st.subject !== 'read') ? 'On this test you answer each question once and keep going, like test day.' : once ? 'You can go back to the questions about this passage. Earlier ones are closed, like test day.' : 'Tap a number to go to that question.'}</p><div class="qgrid">${items.map((it, j) => { const a = hasAns(it, st.ans[it.id]), mk = T.mk[it.id], nt = (T.nt[it.id] || '').trim();
    return `<button type="button" data-qj="${j}" ${(tlFlow().noBack && j !== st.i) || j < lo || j > hi ? 'disabled' : ''} class="${a ? 'ans' : 'skip'}${j === st.i ? ' cur' : ''}${mk ? ' mk' : ''}" aria-label="Question ${j + 1}${a ? ', answered' : ', not answered'}${mk ? ', marked for review' : ''}${nt ? ', has a note' : ''}">${j + 1}${mk ? '<i class="qf">🚩</i>' : ''}${nt ? '<i class="qn">✎</i>' : ''}${a ? '' : '<i class="qs" aria-hidden="true">!</i>'}</button>`; }).join('')}</div>
    <p class="note qkey"><span class="ans">1</span> answered <span class="skip">1<i class="qs">!</i></span> not answered <span>🚩</span> marked <span>✎</span> note</p>
    ${partQ() ? '<p class="note">Part 1 is closed. You can still open every question in Part 2.</p>' : ''}${n < st.seq.length || (st.mode !== 'topic' && n < (sets[st.mode] || sets.sample).length) ? '<p class="note">More questions appear as you go. This test picks the next question from your answers.</p>' : ''}`;
}
// End of test, like the real flow: a review screen with every question number (flags on marked ones), then End test, then a yes/no check.
function tlReviewHtml(){
  const T = tl(), f0 = tlFlow(), noBack = f0.noBack || (f0.once && !(st.i > minQ())), lo = minQ();
  if (TL.confirm) return `<p><b>End the test now?</b></p><p>After you end it, you can't change your answers.</p><p class="row-b" style="margin-top:14px"><button type="button" class="sun" id="tlfin">Yes, end the test</button><button type="button" class="ghost" id="tlno">No, go back</button></p>`;
  const un = items.filter(it => !hasAns(it, st.ans[it.id]) && it.type !== 'write').length, mk = items.filter(it => T.mk[it.id]).length;
  return `<p>You reached the end. ${noBack ? '' : 'Tap a number to look at a question again.'}</p>
    <div class="qgrid">${items.map((it, j) => { const a = hasAns(it, st.ans[it.id]) || it.type === 'write', m = T.mk[it.id];
      return `<button type="button" data-qj="${j}" ${noBack || j < lo ? 'disabled' : ''} class="${a ? 'ans' : 'skip'}${m ? ' mk' : ''}" aria-label="Question ${j + 1}${a ? '' : ', not answered'}${m ? ', marked for review' : ''}">${j + 1}${m ? '<i class="qf">🚩</i>' : ''}${a ? '' : '<i class="qs" aria-hidden="true">!</i>'}</button>`; }).join('')}</div>
    ${un ? `<p class="note" style="margin-top:10px">${un} not answered (!).</p>` : ''}${mk ? `<p class="note">${mk} marked for review (🚩).</p>` : ''}
    <p class="row-b" style="margin-top:14px"><button type="button" class="sun" id="tlend">End test</button>${noBack ? '' : '<button type="button" class="ghost" data-tp="close">Keep working</button>'}</p>`;
}
const TLP = { disp: 'Display', items: 'Questions', calc: 'Calculator', ref: 'Reference sheet', notes: 'Notes', help: 'Test tools', review: 'Review', dict: 'Dictionary' };
// Toolbar style: 'tn' for states whose test runs on TestNav (items/state-plat.js); the tool names change, the tools do not.
const tnOn = () => !!(prof && prof.plat === 'tn');
const TLN = { disp: 'Contrast', items: 'Review', ref: 'Exhibits: reference sheet', notes: 'Notepad' };
const tlp = k => (drOn() && DRN[k]) || (tnOn() && TLN[k]) || TLP[k];
// Zoom of the test area: the Magnifier's own steps in the DRC style, the zoom buttons everywhere else.
const tzv = () => drOn() ? TL.mag || 1 : TZ[tzGet()];
function tlPanel(){
  let p = document.getElementById('tpanel');
  document.body.classList.toggle('tpopen', !!(TL.panel && tlOn()));
  if (!TL.panel || !tlOn()){ if (p) p.remove(); return; }
  const it = items[st.i], T = tl(), nk = notesKind();
  const inner = TL.panel === 'disp' ? (d => `<p><b>Colors</b></p><div class="tdc">${TDC.map(([v, l]) => `<button type="button" data-td="${v}" class="tdc-${v || 'none'}" aria-pressed="${(d.c || '') === v}">${l}</button>`).join('')}</div><p style="margin-top:14px"><b>Text</b></p><label class="tdf"><input type="checkbox" id="tdfont" ${d.f ? 'checked' : ''}> Easy-to-read text: a plainer font with more space between letters, words and lines</label><p class="note">These settings stay on this device.</p>`)(tdGet()) : TL.panel === 'items' ? tlItemsHtml() : TL.panel === 'calc' ? calcHtml() : TL.panel === 'ref' ? refSheet() : TL.panel === 'dict' ? dictHtml() : TL.panel === 'review' ? tlReviewHtml()
    : TL.panel === 'mag' ? drMagHtml() : TL.panel === 'help' && drOn() ? drHelp()
    : TL.panel === 'notes' ? (nk === 'test' ? `<label for="tlnote" class="note">Notes for the whole test. They stay here as you move between questions.</label><textarea id="tlnote" rows="9">${esc(T.gn || '')}</textarea>`
      : `<label for="tlnote" class="note">Scratch notes for question ${st.i + 1}. They stay with this question.</label><textarea id="tlnote" rows="7">${esc(T.nt[it.id] || '')}</textarea>`)
    : `<ul class="thelp">
        ${tnOn() ? `<li><b>Review:</b> see every question, jump to one, and find the ones you skipped (!) or bookmarked (🚩).</li>
        <li><b>Bookmark:</b> flag a question you want to check again before you finish.</li>
        <li><b>Answer eliminator:</b> turn it on, then tap answer choices you know are wrong to put a red ✕ on them. Tap again to take it off. Press <b>Pointer</b> to go back to choosing answers.</li>`
        : `<li><b>Questions:</b> see every question, jump to one, and find the ones you skipped (!) or marked (🚩).</li>
        <li><b>Mark:</b> flag a question you want to check again before you finish.</li>
        <li><b>Cross out:</b> turn it on, then tap answer choices you know are wrong. Tap again to bring one back. With a mouse you can also right-click a choice.</li>`}
        <li><b>Highlight:</b> turn it on, then drag across words in the passage, the question, a table or the answer choices to color them. Pick one of four colors in the yellow bar. Tap a highlight to take it off. You can also select words at any time and pick a color.</li>
        <li><b>Line reader:</b> shows one line at a time. Move it with the mouse, tap where you are reading, or use the ▲ ▼ buttons or arrow keys.</li>
        ${ttsHelp()}
        <li><b>Zoom:</b> make the words and pictures bigger or smaller.</li><li><b>${tnOn() ? 'Contrast' : 'Display'}:</b> change the colors or use easier-to-read text with more spacing.</li>
        ${nk ? `<li><b>${tnOn() ? 'Notepad' : 'Notes'}:</b> ${nk === 'test' ? 'a notepad for the whole test.' : 'scratch notes for each question.'}</li>` : ''}
        <li><b>Work space:</b> under each question, a page to write or draw on with a stylus, a finger or a mouse. It is not scored.</li>
        ${calcKind() ? `<li><b>Calculator:</b> a ${calcKind() === 'sci' ? 'scientific' : 'four-function'} calculator, like the one on test day for this grade.</li>` : ''}
        ${refOn() ? '<li><b>' + (tnOn() ? 'Exhibits' : 'Reference sheet') + ':</b> formulas and measurement facts you can look at any time.</li>' : ''}
        ${toolOn('dict') ? '<li><b>Dictionary:</b> type any word to see what it means, like the dictionary on test day.</li>' : ''}
        ${toolOn('ruler') ? '<li><b>Ruler:</b> drag it to move it and drag the round handle to turn it. Centimeters are on top and inches below.</li>' : ''}
        ${toolOn('protractor') ? '<li><b>Protractor:</b> drag it to move it and drag the round handle to turn it. Put the center mark on the corner of the angle and line up one side with 0.</li>' : ''}
        ${toolOn('draw') ? '<li><b>Graph/Draw:</b> a see-through grid you can move over the question. Add points, connect them with lines or draw freely. It is not scored.</li>' : ''}
        <li>Your answers save on their own as you go.</li></ul><p class="note">These work like the tools on computer-based state tests, so test day feels familiar. Owlmark is not connected to any state or testing company.</p>`;
  if (!p){ p = document.createElement('aside'); p.id = 'tpanel'; app.appendChild(p); }
  p.className = 'tp-' + TL.panel + (TL.panel === 'ref' && st.subject === 'sci' ? ' tp-sci' : ''); p.setAttribute('aria-label', tlp(TL.panel));
  p.innerHTML = `<div class="tph"><b>${tlp(TL.panel)}</b><button type="button" class="tpx" data-tp="close" aria-label="Close">✕</button></div><div class="tpb">${inner}</div>`;
  // Drag the panel by its title bar (wide screens); the place is kept while the test is open.
  if (TL.pos && innerWidth > 640 && TL.panel !== 'review'){ p.style.left = TL.pos[0] + 'px'; p.style.top = TL.pos[1] + 'px'; p.style.right = 'auto'; p.style.bottom = 'auto'; }
  const hd = p.querySelector('.tph');
  hd.onpointerdown = e => { if (innerWidth <= 640 || TL.panel === 'review' || e.target.closest('button')) return; const r = p.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; hd.setPointerCapture(e.pointerId);
    hd.onpointermove = m => { TL.pos = [Math.max(0, Math.min(innerWidth - r.width, m.clientX - dx)), Math.max(0, Math.min(innerHeight - 60, m.clientY - dy))]; p.style.left = TL.pos[0] + 'px'; p.style.top = TL.pos[1] + 'px'; p.style.right = 'auto'; p.style.bottom = 'auto'; };
    hd.onpointerup = () => { hd.onpointermove = null; }; };
  p.querySelectorAll('[data-tp=close]').forEach(b => b.onclick = () => { TL.panel = null; tlPanel(); tlBarSync(); });
  p.querySelectorAll('[data-qj]').forEach(b => b.onclick = () => { st.i = +b.dataset.qj; if (TL.panel === 'review') TL.panel = null; save(); render(); goPractice(); });
  p.querySelectorAll('[data-ck]').forEach(b => b.onclick = () => { calcKey(b.dataset.ck); tlPanel(); const f = document.querySelector(`#tpanel [data-ck="${CSS.escape(b.dataset.ck)}"]`); if (f) f.focus({ preventScroll: true }); });
  p.querySelectorAll('[data-mag]').forEach(b => b.onclick = () => { TL.mag = +b.dataset.mag; question(); });
  p.querySelectorAll('[data-td]').forEach(b => b.onclick = () => { const d = tdGet(); d.c = b.dataset.td; tdSet(d); question(); });
  const tf = p.querySelector('#tdfont'); if (tf) tf.onchange = () => { const d = tdGet(); d.f = tf.checked; tdSet(d); question(); };
  const fin = p.querySelector('#tlfin'); if (fin) fin.onclick = () => { TL.panel = null; TL.review = true; TL.confirm = false; tlPanel(); go(1); };
  const end = p.querySelector('#tlend'); if (end) end.onclick = () => { TL.confirm = true; tlPanel(); p.querySelector('#tlfin').focus(); };
  const no = p.querySelector('#tlno'); if (no) no.onclick = () => { TL.confirm = false; tlPanel(); };
  const df = p.querySelector('#dictf'); if (df){ df.onsubmit = e => { e.preventDefault(); TL.dq = df.querySelector('input').value; dictLookup(TL.dq).then(r => { TL.dr = r; tlPanel(); const i = document.querySelector('#dictf input'); if (i) i.focus(); }); }; if (TL.panel === 'dict' && !TL.dr) df.querySelector('input').focus(); }
  const ta = p.querySelector('#tlnote'); if (ta) ta.oninput = () => { if (nk === 'test') T.gn = ta.value; else T.nt[it.id] = ta.value; save(); };
}
/* Read aloud (full-length tests, grades 3-8): follows the child's state (items/state-tts.js). Where any student can have it
   the button is always there; where a school decides, a parent turns it on for the child (kids.tts). It reads the question and
   the answers with the device's voice. A reading passage is never read; in the other subjects the shared task or
   information box has a button of its own. */
const ttsRule = () => STATE && STATE.tts ? STATE.tts(curState(), st.subject, st.grade) : '';
const ttsKid = () => { const k = st.kid && kidById(st.kid); return !!(k && k.tts); };
const ttsHas = () => { const r = ttsRule(); return r === 'on' || (r === 'ask' && ttsKid()); };
// The line under the test choices: says the button is there, or (parents only) where to turn it on.
function ttsNote(){
  const r = ttsRule(), k = st.kid && kidById(st.kid), rd = st.subject === 'read' ? ' The passage is not read.' : '';
  if (ttsHas()) return `<p class="note">🔊 Full-length practice has a Read aloud button for the questions and answers.${rd}</p>`;
  return r === 'ask' && k && !kidTalk() ? `<p class="note">🔊 Does ${esc(k.nick)} have test questions read aloud at school? You can <a href="#account" data-capto="1">turn on Read aloud</a> for full-length practice: press Edit next to ${esc(k.nick)}.</p>` : '';
}
// The re-check after a full test has it too, so both are taken the same way.
const ttsOn = () => tlOn() && (st.mode === 'full' || st.mode === 'recheck') && ttsHas();
// One tool button for all three toolbar styles. The small label is the part that turns into "Stop".
const ttsTool = () => ttsOn() ? '<button type="button" class="tb" id="tlsay"><span aria-hidden="true">🔊</span><small data-stop="Stop">Read aloud</small></button>' : '';
const ttsHelp = () => ttsOn() ? `<li><b>Read aloud:</b> hear the question and the answers. Tap it again to stop.${st.subject === 'read' ? ' It does not read the passage.' : ''}</li>` : '';
// Text of a table or a box on the page, line by line, one line per table row.
function ttsDom(el){
  const c = el.cloneNode(true); c.querySelectorAll('.pn,.sr').forEach(x => x.remove());
  c.querySelectorAll('tr').forEach(r => { const p = document.createElement('p'); p.textContent = [...r.children].map(x => x.textContent.trim()).filter(Boolean).join(', ') + '.'; r.replaceWith(p); });
  c.querySelectorAll('h4,h5,caption').forEach(x => { x.before('\n'); x.after('\n'); });
  return boxTexts(c);
}
// What is read for one question, by question type. Answers are always read (sayChoices is for K-2 word reading). Parts of a two-part question come through here one at a time.
function ttsTexts(it){
  const L = [it.stem], list = (h, a) => L.push(`${h}: ${a.join(', ')}.`), abc = a => a.forEach((c, j) => L.push(`${String.fromCharCode(65 + j)}. ${c}`));
  if (it.type === 'multi' && !/(choose|select) (all|two|three|four|\d)\b/i.test(String(it.stem).replace(/<[^>]+>/g, ''))) L.push(it.n ? `Choose ${NUMW[it.n] || it.n} answers.` : 'Select all that apply.');
  if (it.type === 'mc' || it.type === 'multi') abc(it.choices);
  // In reading these are sentences of the passage, which stays silent.
  else if (it.type === 'hot' && it.opts && st.subject !== 'read') L.push(...[it.lead].filter(Boolean), ...it.opts);
  else if (it.type === 'ebsr') it.parts.forEach((p, k) => L.push(`Part ${'AB'[k]}.`, ...ttsTexts(p)));
  else if (it.type === 'write') L.push(...(it.plan || []));
  else if (it.type === 'drop'){ L.push(it.text.replace(/\{\d\}/g, ' blank ')); it.opts.forEach((o, k) => list(it.opts.length > 1 ? `Choices for blank ${k + 1}` : 'Choices', o)); }
  else if (it.type === 'match'){ if (it.opts){ it.rows.forEach(r => L.push(r[0])); list('Choices', it.opts); } else it.rows.forEach(r => L.push(`${r[0]} blank ${r[1]}`)); }
  else if (it.type === 'drag'){ list('Labels', it.tiles); list('Boxes', it.bins); }
  else if (it.type === 'fill'){ L.push(it.head.filter(Boolean).join(', ') + '.'); it.rows.forEach(r => L.push(r.map(c => c === null ? 'blank' : c).join(', ') + '.')); }
  return L.filter(Boolean).map(String);
}
function ttsBind(it){
  const none = 'Not available here', b = document.getElementById('tlsay'), lab = b && b.querySelector('small'), box = document.getElementById('tlsayp');
  if (b) b.onclick = () => { const L = ttsTexts(it), f = app.querySelector('.stem + .fig table'); if (f) L.splice(1, 0, ...ttsDom(f.closest('.fig')));
    if (!readOut(L, lab, undefined, true)) lab.textContent = none; };
  if (box) box.onclick = () => { if (!readOut(ttsDom(app.querySelector('.psg-box')), box, undefined, true)) box.textContent = none; };
}
function tlBarSync(){ document.querySelectorAll('#app [data-tt]').forEach(b => { const t = b.dataset.tt, d = drOn() ? drPressed(t) : null; b.setAttribute('aria-pressed', String(d !== null ? !!d : t === 'x' ? TL.x : t === 'ptr' ? !TL.x && !TL.lr && !TL.hi : t === 'hi' ? !!TL.hi : t === 'ru' || t === 'gd' || t === 'pr' ? !!TL[t] : t === 'lr' ? TL.lr : t === 'mk' ? !!tl().mk[items[st.i].id] : TL.panel === t)); }); }
function tlBar(it){
  if (drOn()) return drBar(it);
  const tz = tzGet(), mk = !!tl().mk[it.id], nk = notesKind(), ck = calcKind(), canX = it.type === 'mc' || it.type === 'multi' || it.type === 'ebsr';
  const B = (t, ic, lab, extra = '') => `<button type="button" class="tb" data-tt="${t}" aria-pressed="false" ${extra}><span aria-hidden="true">${ic}</span><small>${lab}</small></button>`;
  const P = toolOn('protractor') ? B('pr', '◓', 'Protractor') : '';
  if (tnOn()) return `<div class="tbar tn" role="toolbar" aria-label="Test tools">
    <div class="tg">${B('items', '☰', 'Review')}${B('mk', mk ? '🚩' : '🔖', mk ? 'Bookmarked' : 'Bookmark')}</div>
    <div class="tg mid">${B('ptr', '➤', 'Pointer')}${canX ? B('x', '✕', 'Eliminator') : ''}${B('hi', '🖍', 'Highlight')}${nk ? B('notes', '✎', 'Notepad') : ''}${B('lr', '▭', 'Line reader')}${ttsTool()}${toolOn('ruler') ? B('ru', '📏', 'Ruler') : ''}${P}${ck ? B('calc', '🧮', 'Calculator') : ''}</div>
    <div class="tg">${refOn() ? B('ref', '📐', 'Exhibits') : ''}${B('disp', 'Aa', 'Contrast')}${B('zo', '−', 'Zoom out', tz ? '' : 'disabled')}${B('zi', '+', 'Zoom in', tz < TZ.length - 1 ? '' : 'disabled')}${B('help', '?', 'Help')}</div></div>
    ${TL.x && canX ? '<p class="xnote" role="status">The answer eliminator is on: tap a choice to put an ✕ on it or take it off. Tap <b>Pointer</b> to choose answers.</p>' : ''}${hiNote(it)}`;
  return `<div class="tbar" role="toolbar" aria-label="Test tools">
    <div class="tg">${B('items', '☰', 'Questions')}${B('mk', mk ? '🚩' : '⚐', mk ? 'Marked' : 'Mark')}${canX ? B('x', '<s>ab</s>', 'Cross out') : ''}${B('hi', '🖍', 'Highlight')}</div>
    <div class="tg">${B('lr', '▭', 'Line reader')}${ttsTool()}${nk ? B('notes', '✎', 'Notes') : ''}${ck ? B('calc', '🧮', 'Calculator') : ''}${refOn() ? B('ref', '📐', 'Reference') : ''}${toolOn('ruler') ? B('ru', '📏', 'Ruler') : ''}${P}${toolOn('dict') ? B('dict', '📖', 'Dictionary') : ''}${toolOn('draw') ? B('gd', '▦', 'Graph/Draw') : ''}
      ${B('disp', 'Aa', 'Display')}${B('zo', '−', 'Zoom out', tz ? '' : 'disabled')}${B('zi', '+', 'Zoom in', tz < TZ.length - 1 ? '' : 'disabled')}${B('help', '?', 'Help')}</div></div>
    ${TL.x && canX ? '<p class="xnote" role="status">Cross out is on: tap a choice to cross it out or bring it back. Tap <b>Cross out</b> again to choose answers.</p>' : ''}${hiNote(it)}`;
}
// Called from question() after it draws the page.
function tlBind(it, finish){
  const T = tl();
  app.querySelectorAll('[data-hl]').forEach(el => { const L = T.hl[el.dataset.hl]; if (L && L.length) hlPaint(el, L); });
  hiTouch();
  // Crossed-out choices
  const xs = T.x[it.id] || [];
  app.querySelectorAll('.opt').forEach((o, j) => { if (xs.includes(j)){ o.classList.add('xd'); o.insertAdjacentHTML('beforeend', '<span class="sr"> (crossed out)</span>'); } });
  const toggleX = j => { const cur = T.x[it.id] || [], on = !cur.includes(j); T.x[it.id] = on ? cur.concat(j) : cur.filter(x => x !== j);
    // Crossing out a picked choice un-picks it. Two-part questions: the choice belongs to Part A (q0) or Part B (q1).
    if (on){ const a = st.ans[it.id], inp = app.querySelectorAll('.opt')[j].querySelector('input'), v = +inp.value, k = it.type === 'ebsr' ? +inp.name.slice(1) : -1;
      if (k >= 0 && Array.isArray(a)){ const b = a.slice(); b[k] = Array.isArray(b[k]) ? b[k].filter(x => x !== v) : b[k] === v ? undefined : b[k]; st.ans[it.id] = b; }
      else if (it.type === 'mc' && a === v) delete st.ans[it.id]; else if (it.type === 'multi' && Array.isArray(a)) st.ans[it.id] = a.filter(x => x !== v); }
    save(); question(); };
  app.querySelectorAll('.opt').forEach((o, j) => {
    o.addEventListener('click', e => { if (TL.x){ e.preventDefault(); toggleX(j); } }, true);
    o.addEventListener('contextmenu', e => { if (window.getSelection().toString()) return; e.preventDefault(); toggleX(j); });
    o.querySelector('input').addEventListener('change', () => { if ((T.x[it.id] || []).includes(j)){ T.x[it.id] = T.x[it.id].filter(x => x !== j); save(); o.classList.remove('xd'); } });
  });
  app.querySelectorAll('[data-tt]').forEach(b => b.onclick = () => { const t = b.dataset.tt;
    if (drOn() && drTool(t)) return;
    if (t === 'mk'){ T.mk[it.id] = !T.mk[it.id]; if (!T.mk[it.id]) delete T.mk[it.id]; save(); question(); return; }
    if (t === 'x'){ TL.x = !TL.x; question(); return; }
    if (t === 'lr'){ TL.lr = !TL.lr; if (TL.lr) hlPop(null); question(); return; }
    if (t === 'hi'){ TL.hi = !TL.hi; hlPop(null); question(); return; }
    if (t === 'ptr'){ TL.x = false; TL.lr = false; TL.hi = false; question(); return; }
    if (t === 'ru' || t === 'gd' || t === 'pr'){ TL[t] = !TL[t]; question(); return; }
    if (t === 'zi' || t === 'zo'){ tzSet(tzGet() + (t === 'zi' ? 1 : -1)); question(); return; }
    TL.panel = TL.panel === t ? null : t; tlPanel(); tlBarSync(); });
  app.querySelectorAll('[data-hsw]').forEach(b => b.onclick = () => { TL.hc = b.dataset.hsw; question(); });
  const hclr = document.getElementById('hiclr');
  if (hclr) hclr.onclick = () => { app.querySelectorAll('[data-hl]').forEach(el => { delete tl().hl[el.dataset.hl]; }); save(); question(); };
  tlBarSync(); ttsBind(it);
  // Line reader
  if (TL.lr){ const b = document.createElement('div'); b.id = 'lr'; b.setAttribute('aria-hidden', 'true'); b.style.height = (2.3 * tzv()) + 'em';
    const ctl = document.createElement('div'); ctl.className = 'lrbtn'; ctl.innerHTML = '<button type="button" data-lr="-1" aria-label="Line reader up">▲</button><button type="button" data-lr="1" aria-label="Line reader down">▼</button><button type="button" data-lr="0" aria-label="Turn off the line reader">✕</button>';
    app.appendChild(b); app.appendChild(ctl);
    if (!TL.lrY){ const s = app.querySelector('.psg-text p, .stem'); TL.lrY = s ? s.getBoundingClientRect().top - 6 : innerHeight / 3; }
    lrPlace();
    ctl.querySelectorAll('[data-lr]').forEach(x => x.onclick = () => { const d = +x.dataset.lr; if (!d){ TL.lr = false; question(); return; } TL.lrY += d * b.offsetHeight * .8; lrPlace(); }); }
  document.body.classList.toggle('plat-tn', tnOn());
  drFull(drOn()); if (drOn()) drBind();
  if (TL.ru && toolOn('ruler')) rulerMount();
  if (TL.pr && toolOn('protractor')) protrMount();
  if (TL.gd && toolOn('draw')) drawMount(it);
  tlPanel(); tlQTimer(it);
  // Questions that share a passage: number tabs to move between them.
  if (it.psg){ const key = [].concat(it.psg).join('+'), js = items.map((x, j) => x.psg && [].concat(x.psg).join('+') === key ? j : -1).filter(j => j >= 0);
    const tabs = app.querySelector('.qtabs'); if (tabs && js.length > 1) tabs.innerHTML = `<span class="note">Questions for this ${it.pt ? 'task' : 'passage'}:</span>${js.map(j => `<button type="button" data-qj="${j}" ${j > maxQ() ? 'disabled' : ''} class="${j === st.i ? 'cur' : ''}${hasAns(items[j], st.ans[items[j].id]) ? ' ans' : ''}" ${j === st.i ? 'aria-current="true"' : ''}>${j + 1}${T.mk[items[j].id] ? '🚩' : ''}</button>`).join('')}`;
    if (tabs) tabs.querySelectorAll('[data-qj]').forEach(b => b.onclick = () => { st.i = +b.dataset.qj; save(); render(); }); }
  // Finishing with skipped or marked questions: show them first, once.
  return () => { if (!finish || TL.review) return false;
    if (drOn()){ drOpen('review'); return true; }
    // The list is open already: Finish goes on to "End the test now?", and once more ends it (it used to open the same list again and again).
    if (TL.panel === 'review' && document.getElementById('tpanel')){ if (TL.confirm){ TL.panel = null; TL.review = true; TL.confirm = false; tlPanel(); return false; } TL.confirm = true; tlPanel(); document.getElementById('tlfin')?.focus(); return true; }
    TL.confirm = false; TL.panel = 'review'; tlPanel(); tlBarSync(); const p = document.getElementById('tpanel'); if (p) p.querySelector('button:not(.tpx)')?.focus(); return true; };
}
/* Dictionary (Texas STAAR reading: TEA requires a dictionary for RLA tests). Our data comes from WordNet 3.1
   (Princeton University, free license; notice in public/dict/LICENSE.txt), cut down to everyday senses with rude words
   and senses removed, split into files by the first two letters (public/dict/ab.json ...). Nothing is sent anywhere. */
const DICT = {};
const DPOS = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb' };
const DIRR = { went: 'go', gone: 'go', ran: 'run', ate: 'eat', eaten: 'eat', saw: 'see', seen: 'see', took: 'take', taken: 'take', gave: 'give', given: 'give', came: 'come', made: 'make', said: 'say', told: 'tell', found: 'find', thought: 'think', brought: 'bring', bought: 'buy', caught: 'catch', taught: 'teach', felt: 'feel', kept: 'keep', left: 'leave', meant: 'mean', met: 'meet', paid: 'pay', sold: 'sell', sent: 'send', spent: 'spend', stood: 'stand', understood: 'understand', won: 'win', wrote: 'write', written: 'write', spoke: 'speak', spoken: 'speak', broke: 'break', broken: 'break', chose: 'choose', chosen: 'choose', drove: 'drive', driven: 'drive', flew: 'fly', flown: 'fly', grew: 'grow', grown: 'grow', knew: 'know', known: 'know', rode: 'ride', ridden: 'ride', rose: 'rise', risen: 'rise', sang: 'sing', sung: 'sing', swam: 'swim', swum: 'swim', threw: 'throw', thrown: 'throw', wore: 'wear', worn: 'wear', began: 'begin', begun: 'begin', drew: 'draw', drawn: 'draw', fell: 'fall', fallen: 'fall', forgot: 'forget', forgotten: 'forget', hid: 'hide', hidden: 'hide', lay: 'lie', lain: 'lie', led: 'lead', lost: 'lose', shook: 'shake', slept: 'sleep', struck: 'strike', swept: 'sweep', woke: 'wake', children: 'child', men: 'man', women: 'woman', feet: 'foot', teeth: 'tooth', mice: 'mouse', geese: 'goose', people: 'person', better: 'good', best: 'good', worse: 'bad', worst: 'bad', was: 'be', were: 'be', is: 'be', are: 'be', been: 'be', had: 'have', has: 'have', did: 'do', does: 'do', done: 'do' };
async function dictPart(k){ if (!(k in DICT)){ try { const r = await fetch('dict/' + k.replace(/'/g, '_') + '.json'); DICT[k] = r.ok ? await r.json() : {}; } catch(e){ return null; } } return DICT[k]; }
async function dictGet(w){ const d = await dictPart(w.length > 1 ? w.slice(0, 2) : w); return d === null ? null : d[w] || false; }
async function dictLookup(q){
  const w = String(q || '').toLowerCase().trim().replace(/[’]/g, "'").replace(/[^a-z' -]/g, '').replace(/\s+/g, ' ');
  if (!w) return null;
  const tries = [w]; if (DIRR[w]) tries.push(DIRR[w]);
  const add = x => x && x.length > 1 && !tries.includes(x) && tries.push(x);
  if (/ies$/.test(w)) add(w.slice(0, -3) + 'y'); if (/ied$/.test(w)) add(w.slice(0, -3) + 'y'); if (/es$/.test(w)) add(w.slice(0, -2)); if (/s$/.test(w)) add(w.slice(0, -1));
  if (/ed$/.test(w)){ add(w.slice(0, -2)); add(w.slice(0, -1)); if (/(.)\1ed$/.test(w)) add(w.slice(0, -3)); }
  if (/ing$/.test(w)){ add(w.slice(0, -3)); add(w.slice(0, -3) + 'e'); if (/(.)\1ing$/.test(w)) add(w.slice(0, -4)); }
  if (/ier$|iest$/.test(w)) add(w.replace(/ier$|iest$/, 'y')); if (/er$/.test(w)){ add(w.slice(0, -2)); add(w.slice(0, -1)); } if (/est$/.test(w)){ add(w.slice(0, -3)); add(w.slice(0, -2)); }
  if (/ly$/.test(w)) add(w.slice(0, -2));
  let failed = false;
  for (const t of tries){ const e = await dictGet(t.replace(/ /g, '_')); if (e === null){ failed = true; continue; } if (e) return { q: w, word: t, e }; }
  return { q: w, e: null, failed };
}
function dictHtml(){
  const r = TL.dr;
  const body = !r ? '<p class="note">Type a word and press Search.</p>'
    : !r.e ? `<p class="note">${r.failed ? 'The dictionary could not load. Check the internet connection and try again.' : `No entries found for "<b>${esc(r.q)}</b>". Check the spelling, or try the base form of the word (for example "run" for "running").`}</p>`
    : `${r.word !== r.q ? `<p class="note">Showing <b>${esc(r.word)}</b>, the base form of "${esc(r.q)}".</p>` : ''}<p class="dcount">Entries found: ${r.e.length}</p>` + r.e.map(([pos, ss]) => `<div class="dent"><p><b class="dw">${esc(r.word)}</b> <i>${DPOS[pos] || pos}</i></p><ol>${ss.map(([d, ex, syn]) => `<li>${esc(d)}${ex ? `<br><span class="dex">"${esc(ex)}"</span>` : ''}${syn ? `<br><small class="dsyn">Similar: ${esc(syn)}</small>` : ''}</li>`).join('')}</ol></div>`).join('');
  return `<form id="dictf" class="dictf" role="search"><input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Word to look up" value="${esc(TL.dq || '')}"><button type="submit">Search</button></form><div class="dres" aria-live="polite">${body}</div><p class="note dsrc">Definitions from WordNet 3.1, Princeton University.</p>`;
}
/* Extra test-day tools some states give (prof.tools). Texas STAAR math (Nick's screenshots 2026-12-17): a ruler that can be
   dragged and turned, with centimeters on top and inches below, and Graph/Draw, a see-through grid that floats over the
   question where students add points, connect them and draw. Our own design. Neither is saved or scored. */
const toolOn = k => !!(prof && prof.tools && prof.tools.includes(k)) && tlOn();
function dragBy(handle, box, get, set, skip){
  handle.addEventListener('pointerdown', e => { if (skip && skip(e)) return; e.preventDefault(); const p0 = get(), x0 = e.clientX, y0 = e.clientY;
    handle.setPointerCapture(e.pointerId);
    const mv = ev => set({ ...p0, x: p0.x + ev.clientX - x0, y: p0.y + ev.clientY - y0 });
    const up = () => { handle.removeEventListener('pointermove', mv); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up); };
    handle.addEventListener('pointermove', mv); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up); });
}
function rulerSvg(){
  const PX = 96, W = 9 * PX + 24, H = 112, cm = PX / 2.54, L = [];
  for (let k = 0; k <= 230; k++){ const x = 12 + k * cm / 10; if (x > W - 10) break; const h = k % 10 ? (k % 5 ? 8 : 13) : 20; L.push(`<line x1="${x.toFixed(1)}" y1="0" x2="${x.toFixed(1)}" y2="${h}"/>`); if (!(k % 10)) L.push(`<text x="${x.toFixed(1)}" y="34" text-anchor="middle">${k / 10}</text>`); }
  for (let k = 0; k <= 72; k++){ const x = 12 + k * PX / 8, h = k % 8 ? (k % 4 ? (k % 2 ? 7 : 11) : 15) : 22; L.push(`<line x1="${x}" y1="${H}" x2="${x}" y2="${H - h}"/>`); if (!(k % 8)) L.push(`<text x="${x}" y="${H - 28}" text-anchor="middle">${k / 8}</text>`); }
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g stroke="#222" stroke-width="1">${L.filter(x => x[1] === 'l').join('')}</g><g font-size="13" font-family="Nunito Sans,sans-serif" fill="#222">${L.filter(x => x[1] === 't').join('')}<text x="30" y="34">cm</text><text x="30" y="${H - 28}">in.</text></g></svg>`;
}
function rulerMount(){
  const r = document.createElement('div'); r.id = 'ruler'; r.setAttribute('role', 'group'); r.setAttribute('aria-label', 'Ruler. Drag it to move it. Drag the round handle to turn it.');
  r.innerHTML = `<div class="rbody">${rulerSvg()}</div><span class="rrot" title="Turn the ruler"></span><div class="rbtns"><button type="button" data-ru="x">Close</button><button type="button" data-ru="r">Reset</button></div>`;
  app.appendChild(r);
  const home = () => ({ x: Math.max(8, (innerWidth - r.offsetWidth) / 2), y: Math.max(80, innerHeight * .45), a: 0 });
  const place = p => { TL.ruP = p; r.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.a}deg)`; };
  place(TL.ruP || home());
  dragBy(r.querySelector('.rbody'), r, () => TL.ruP, place);
  const rot = r.querySelector('.rrot');
  rot.addEventListener('pointerdown', e => { e.preventDefault(); rot.setPointerCapture(e.pointerId); const b = r.querySelector('.rbody').getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    const a0 = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI, p0 = TL.ruP;
    const mv = ev => place({ ...p0, a: Math.round(p0.a + Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI - a0) });
    const up = () => { rot.removeEventListener('pointermove', mv); rot.removeEventListener('pointerup', up); };
    rot.addEventListener('pointermove', mv); rot.addEventListener('pointerup', up); });
  r.querySelectorAll('[data-ru]').forEach(b => b.onclick = () => { if (b.dataset.ru === 'x'){ TL.ru = false; question(); } else place(home()); });
}
/* Protractor (states that give one, e.g. Colorado grades 4-7): a see-through half circle with both scales, 0 to 180 each way.
   Drag to move, drag the round handle to turn. The center mark sits on the middle of the straight edge. Our own design. */
function protrSvg(){
  const R = 220, cx = 230, cy = 230, L = [], T = [], pt = (a, r) => [(cx + r * Math.cos(a * Math.PI / 180)).toFixed(1), (cy - r * Math.sin(a * Math.PI / 180)).toFixed(1)];
  for (let a = 0; a <= 180; a++){ const len = a % 10 ? (a % 5 ? 8 : 13) : 20, [x1, y1] = pt(a, R), [x2, y2] = pt(a, R - len); L.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
    if (!(a % 10)){ const [xo, yo] = pt(a, R - 34), [xi, yi] = pt(a, R - 56); T.push(`<text x="${xo}" y="${yo}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${90 - a} ${xo} ${yo})">${a}</text>${a % 180 ? `<text x="${xi}" y="${yi}" class="in" text-anchor="middle" dominant-baseline="middle" transform="rotate(${90 - a} ${xi} ${yi})">${180 - a}</text>` : ''}`);
      const [xa, ya] = pt(a, R - 68), [xb, yb] = pt(a, 40); L.push(`<line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}" stroke-opacity=".25"/>`); } }
  return `<svg width="460" height="252" viewBox="0 0 460 252" aria-hidden="true"><path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} L ${cx + R} ${cy + 18} L ${cx - R} ${cy + 18} Z" fill="rgba(255,253,240,.72)" stroke="#555" stroke-width="1.5"/>
    <g stroke="#222" stroke-width="1">${L.join('')}<line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}"/></g><g font-size="13" font-family="Nunito Sans,sans-serif" fill="#222">${T.join('')}</g>
    <style>#protr text.in{fill:#b3261e;font-size:11.5px}</style><circle cx="${cx}" cy="${cy}" r="5" fill="none" stroke="#d62828" stroke-width="2"/><line x1="${cx}" y1="${cy - 12}" x2="${cx}" y2="${cy + 12}" stroke="#d62828" stroke-width="1.5"/></svg>`;
}
function protrMount(){
  const r = document.createElement('div'); r.id = 'protr'; r.setAttribute('role', 'group'); r.setAttribute('aria-label', 'Protractor. Drag it to move it. Drag the round handle to turn it.');
  r.innerHTML = `<div class="rbody">${protrSvg()}</div><span class="rrot" title="Turn the protractor"></span><div class="rbtns"><button type="button" data-pr="x">Close</button><button type="button" data-pr="r">Reset</button></div>`;
  app.appendChild(r);
  const sc = Math.min(1, (innerWidth - 40) / 460); r.querySelector('svg').style.width = 460 * sc + 'px'; r.querySelector('svg').style.height = 252 * sc + 'px';
  r.style.transformOrigin = `50% ${230 * sc}px`; r.querySelector('.rrot').style.top = (230 * sc - 11) + 'px';
  const home = () => ({ x: Math.max(8, (innerWidth - r.offsetWidth) / 2), y: Math.max(80, innerHeight * .3), a: 0 });
  const place = p => { TL.prP = p; r.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.a}deg)`; };
  place(TL.prP || home());
  dragBy(r.querySelector('.rbody'), r, () => TL.prP, place);
  const rot = r.querySelector('.rrot');
  rot.addEventListener('pointerdown', e => { e.preventDefault(); rot.setPointerCapture(e.pointerId); const b = r.getBoundingClientRect(), p0 = TL.prP, cx = p0.x + r.offsetWidth / 2, cy = p0.y + 230 * sc;
    const a0 = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
    const mv = ev => place({ ...p0, a: Math.round(p0.a + Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI - a0) });
    const up = () => { rot.removeEventListener('pointermove', mv); rot.removeEventListener('pointerup', up); };
    rot.addEventListener('pointermove', mv); rot.addEventListener('pointerup', up); });
  r.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => { if (b.dataset.pr === 'x'){ TL.pr = false; question(); } else place(home()); });
}
const GD_COLORS = [['#d62828', 'Red'], ['#1d4ed8', 'Blue'], ['#15803d', 'Green'], ['#111111', 'Black']];
function drawMount(it){
  const O = TL.gdOpt, D = TL.gdData[it.id] = TL.gdData[it.id] || { pts: [], lines: [], strokes: [] };
  const w = Math.min(420, innerWidth - 16), h = Math.min(420, innerHeight - 230);
  const g = document.createElement('div'); g.id = 'gdraw'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-label', 'Graph and draw');
  g.innerHTML = `<div class="gdh"><b>Graph/Draw</b><small>Drag here to move</small><button type="button" class="tpx" data-gd="x" aria-label="Close Graph/Draw">✕</button></div>
    <div class="gdo"><label>See-through <input type="range" min="0.15" max="1" step="0.05" value="${O.a}" data-gdo="a"></label>
      <label>Grid <select data-gdo="g">${[[20, 'Small'], [30, 'Medium'], [45, 'Large']].map(([v, l]) => `<option value="${v}" ${O.g === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label>Color <select data-gdo="c">${GD_COLORS.map(([v, l]) => `<option value="${v}" ${O.c === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
    <div class="gdb">${[['pt', 'Add point'], ['ln', 'Connect line'], ['dr', 'Draw']].map(([m, l]) => `<button type="button" data-gdm="${m}" aria-pressed="${O.m === m}">${l}</button>`).join('')}<button type="button" data-gd="r">Reset</button></div>
    <canvas width="${w}" height="${h}" aria-label="Drawing grid"></canvas>`;
  g.style.width = (w + 16) + 'px'; app.appendChild(g);
  const place = p => { p = { x: Math.max(-w / 2, Math.min(innerWidth - 80, p.x)), y: Math.max(0, Math.min(innerHeight - 60, p.y)) }; TL.gdP = p; g.style.transform = `translate(${p.x}px, ${p.y}px)`; };
  place(TL.gdP || { x: Math.max(8, innerWidth - w - 40), y: 140 });
  dragBy(g.querySelector('.gdh'), g, () => TL.gdP, place, e => e.target.closest('button'));
  const cv = g.querySelector('canvas'), cx = cv.getContext('2d');
  const paint = () => { cx.clearRect(0, 0, w, h); cx.fillStyle = `rgba(255,255,255,${O.a})`; cx.fillRect(0, 0, w, h);
    cx.strokeStyle = 'rgba(80,90,230,.55)'; cx.lineWidth = 1; cx.beginPath();
    for (let x = .5; x < w; x += O.g){ cx.moveTo(x, 0); cx.lineTo(x, h); } for (let y = .5; y < h; y += O.g){ cx.moveTo(0, y); cx.lineTo(w, y); } cx.stroke();
    cx.lineWidth = 2.5; cx.lineCap = 'round';
    for (const [c, pts] of D.strokes){ cx.strokeStyle = c; cx.beginPath(); pts.forEach(([x, y], k) => k ? cx.lineTo(x, y) : cx.moveTo(x, y)); cx.stroke(); }
    for (const [a, b, c] of D.lines){ cx.strokeStyle = c; cx.beginPath(); cx.moveTo(D.pts[a][0], D.pts[a][1]); cx.lineTo(D.pts[b][0], D.pts[b][1]); cx.stroke(); }
    D.pts.forEach(([x, y, c], k) => { cx.fillStyle = c; cx.beginPath(); cx.arc(x, y, k === D.sel ? 7 : 5, 0, 7); cx.fill(); }); };
  const at = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const near = ([x, y]) => { let best = -1, d0 = 16; D.pts.forEach(([a, b], k) => { const d = Math.hypot(a - x, b - y); if (d < d0){ d0 = d; best = k; } }); return best; };
  cv.addEventListener('pointerdown', e => { e.preventDefault(); const p = at(e);
    if (O.m === 'pt'){ const s = [Math.round((p[0] - .5) / O.g) * O.g + .5, Math.round((p[1] - .5) / O.g) * O.g + .5]; if (near(s) < 0) D.pts.push([s[0], s[1], O.c]); paint(); return; }
    if (O.m === 'ln'){ const k = near(p); if (k < 0) return; if (D.sel == null || D.sel === k) D.sel = D.sel === k ? null : k; else { D.lines.push([D.sel, k, O.c]); D.sel = null; } paint(); return; }
    cv.setPointerCapture(e.pointerId); const s = [O.c, [p]]; D.strokes.push(s);
    const mv = ev => { s[1].push(at(ev)); paint(); }, up = () => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); };
    cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); });
  g.querySelectorAll('[data-gdo]').forEach(el => el.oninput = () => { const k = el.dataset.gdo; O[k] = k === 'c' ? el.value : +el.value; paint(); });
  g.querySelectorAll('[data-gdm]').forEach(b => b.onclick = () => { O.m = b.dataset.gdm; D.sel = null; g.querySelectorAll('[data-gdm]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); paint(); });
  g.querySelectorAll('[data-gd]').forEach(b => b.onclick = () => { if (b.dataset.gd === 'x'){ TL.gd = false; question(); } else { D.pts = []; D.lines = []; D.strokes = []; D.sel = null; paint(); } });
  paint();
}
/* Test-day flow on full-length Florida tests (Nick's card): Grades 3-8 math must answer before Next;
   Grades 3+ reading may move around inside a passage set but must answer the whole set before the next passage;
   K-2 Star tests: answer before Next, no going back, and a time limit per question (a timeout counts as wrong and moves on).
   Samples, weekly practice and other states' tests stay flexible. */
/* The other states with adaptive tests (Nehal, 2026-12-30: "Yes, match each state"), read in the states' own test directions that day.
   ANS_BACK: every question must be answered before Next, and a child may go back. ANS_ONCE: answered questions stay closed; in reading a child
   may go back inside the passage. ANS_SCI: the document speaks for the science test, too. Not confirmed, so left open: AR DC ME MI NH NV UT. */
const ANS_BACK = 'CA CT DE HI ID IN MN OR SD WA WV WY'.split(' '), ANS_ONCE = 'AK ND NE VA VT'.split(' '), ANS_SCI = 'CT HI IN MN OR SD WV WY'.split(' ');
let qtick = null;
const psgKey = x => x && x.psg ? [].concat(x.psg).join('+') : null;
function tlFlow(){
  if (!tlOn() || st.mode !== 'full') return {};
  if (prof){ const s = curState(), u = st.subject, sci = u === 'sci'; if (gnum() < 3 || !(u === 'math' || u === 'read' || (sci && ANS_SCI.includes(s)))) return {};
    return ANS_ONCE.includes(s) ? { must: true, once: true } : ANS_BACK.includes(s) ? { must: true } : {}; }
  if (bank.style === 'star') return { must: true, noBack: true, qsec: bank.short === 'Star Math' ? 240 : bank.short === 'Star Reading' ? (st.i < 10 ? 120 : 180) : 150 };
  if (gnum() >= 3) return st.subject === 'math' ? { must: true } : { set: true };
  return {};
}
// Returns a message when the rules say the child can't move on yet.
function tlBlock(it){
  const f = tlFlow(), T = tl();
  if (f.must && it.type !== 'write' && !hasAns(it, st.ans[it.id])) return begun(st.ans[it.id]) ? 'Finish this question first. Every part needs an answer.' : 'Answer this question first. Not sure? Choose your best guess.';
  if (f.set && it.psg){ const k = psgKey(it), nx = items[st.i + 1];
    if (!nx || psgKey(nx) !== k){ const miss = items.findIndex(x => psgKey(x) === k && x.type !== 'write' && !hasAns(x, st.ans[x.id]));
      if (miss >= 0) return `Answer question ${miss + 1} first. Finish every question about this passage before the next one.`; } }
  return '';
}
function tlQTimer(it){
  clearInterval(qtick); qtick = null;
  const f = tlFlow(); if (!f.qsec) return;
  if (!st.qd || st.qd.id !== it.id){ st.qd = { id: it.id, end: Date.now() + f.qsec * 1000 }; save(); }
  const run = () => { const el = document.getElementById('qtmr'); if (!el){ clearInterval(qtick); return; }
    // Like the test clock: time away from the test is given back, so a question is never skipped while the child is gone.
    const now = Date.now(), q = st.qd;
    if (offTest()){ if (!q.aw){ q.aw = q.seen && now - q.seen > 15000 ? q.seen : now; save(); } return; }
    if (q.aw){ q.end += Math.max(0, now - q.aw); q.aw = 0; q.seen = now; save(); }
    else if (q.seen && now - q.seen > 15000){ q.end += now - q.seen; q.seen = now; save(); }
    else if (!q.seen || now - q.seen > 5000){ q.seen = now; save(); }
    const ms = Math.max(0, q.end - now);
    el.textContent = `⏱ ${Math.floor(Math.ceil(ms / 1000) / 60)}:${String(Math.ceil(ms / 1000) % 60).padStart(2, '0')} for this question`;
    el.classList.toggle('qlow', ms <= 15000);
    if (ms <= 0){ clearInterval(qtick); qtick = null; go(1); } };
  run(); qtick = setInterval(run, 250);
}
/* ===== Test screen for states whose test runs on DRC INSIGHT (plat 'drc' in items/state-plat.js) =====
   Same tools in the same places a child finds them on test day, in Owlmark's own design, icons and wording:
     top bar      Question list (left), Options and Help (right)
     tools row    Pointer, Cross-off, Highlighter, Notepad, Magnifier, Line guide, Masking, Ruler, Protractor, References, Calculator
     bottom bar   Pause, Review / End test, Back, Next, Flag
     pages        Pause (up to 20 minutes), Review (table of questions with a filter), Submit check
   Source for what each tool does: Missouri MAP Grade-Level Examiner's Manual 2025-26, section 6 and Appendix B;
   South Carolina's online tools script and Wisconsin's 2025-26 Accessibility Guide agree.
   Shared pieces (notes, calculator, highlights, ruler) come from the test-day tools above. */
const drOn = () => !!(prof && prof.plat === 'drc') && tlOn();
const DRN = { disp: 'Options: colors and text', items: 'Go to question', ref: 'References', notes: 'Notepad', mag: 'Magnifier', help: 'Help' };
const DR_PAUSE = 20 * 60000;
let drTick = null;

/* ----- bars ----- */
const drBtn = (t, ic, lab, extra = '') => `<button type="button" class="tb" data-tt="${t}" aria-pressed="false" ${extra}><span aria-hidden="true">${ic}</span><small>${lab}</small></button>`;
function drBar(it){
  const canX = ['mc', 'multi', 'ebsr'].includes(it.type), B = drBtn;
  const note = TL.x && canX ? '<p class="xnote" role="status">Cross-off is on: tap a choice to put an ✕ on it or take it off. Tap <b>Pointer</b> to choose answers.</p>'
    : TL.hi ? '<p class="xnote" role="status">The highlighter is on: select words to highlight them, and tap a highlight to remove it. <button type="button" class="linkbtn" id="drhc">Clear all highlights here</button></p>' : '';
  return `<div class="tbar dr" role="toolbar" aria-label="Test tools">
    <div class="drtop"><button type="button" class="drq" data-tt="items" aria-pressed="false">Question ${st.i + 1} <span aria-hidden="true">▾</span><span class="sr">, open the question list</span></button>
      <div class="tg">${B('disp', '⚙', 'Options')}${B('help', '?', 'Help')}</div></div>
    <div class="tg drtools">${B('ptr', '➤', 'Pointer')}${ttsTool()}${canX ? B('x', '✕', 'Cross-off') : ''}${B('hi', '🖍', 'Highlighter')}${notesKind() ? B('notes', '🗒', 'Notepad') : ''}${B('mag', '🔍', TL.mag > 1 ? `Zoom ${TL.mag}×` : 'Magnifier')}${B('lg', '☰', 'Line guide')}${B('mask', '◧', 'Masking')}${toolOn('ruler') ? B('ru', '📏', 'Ruler') : ''}${toolOn('protractor') ? B('pr', '◓', 'Protractor') : ''}${refOn() ? B('ref', '📐', 'References') : ''}${calcKind() ? B('calc', '🧮', 'Calculator') : ''}</div></div>${note}
    ${TL.mk ? `<p class="xnote" role="status">Masking is on. <button type="button" class="linkbtn" data-ma="add">Add a mask</button> <button type="button" class="linkbtn" data-ma="hide">${TL.mkHide ? 'Show' : 'Hide'} masks</button> <button type="button" class="linkbtn" data-ma="off">Close masking</button></p>` : ''}`;
}
function drNav(it){
  const mk = !!tl().mk[it.id];
  return `<div class="nav2 drnav"><div class="tg">${drBtn('pause', '⏸', 'Pause')}${drBtn('rev', '☑', 'Review / End test')}</div>
    <div class="drgo"><button class="ghost" id="back" type="button" ${st.i > minQ() ? '' : 'disabled'}><span aria-hidden="true">←</span> Back</button><button class="sun" id="next" type="button">Next <span aria-hidden="true">→</span></button></div>
    <div class="tg">${drBtn('mk', mk ? '🚩' : '⚐', mk ? 'Flagged' : 'Flag')}</div></div>`;
}
const drPressed = t => t === 'x' ? TL.x : t === 'hi' ? TL.hi : t === 'ptr' ? !TL.x && !TL.hi : t === 'lg' ? TL.lg : t === 'mask' ? TL.mk : t === 'mag' ? TL.mag > 1 || TL.panel === 'mag' : null;
// Returns true when the tool was handled here; the shared tools (notes, calculator ...) fall through to app.js.
function drTool(t){
  if (t === 'ptr') TL.x = TL.hi = false;
  else if (t === 'x'){ TL.x = !TL.x; TL.hi = false; }
  else if (t === 'hi'){ TL.hi = !TL.hi; TL.x = false; hlPop(null); }
  else if (t === 'lg') TL.lg = !TL.lg;
  else if (t === 'mask'){ TL.mk = !TL.mk; TL.mkHide = false; if (TL.mk && !drMasks().length) drMaskAdd(); }
  else if (t === 'pause'){ st.pz = Date.now(); TL.panel = null; save(); render(); goPractice(); return true; }
  else if (t === 'rev'){ drOpen('review'); return true; }
  else return false;
  question(); return true;
}
function drBind(){
  const hc = document.getElementById('drhc');
  if (hc) hc.onclick = () => { app.querySelectorAll('[data-hl]').forEach(el => { delete tl().hl[el.dataset.hl]; }); save(); question(); };
  app.querySelectorAll('[data-ma]').forEach(b => b.onclick = () => { const a = b.dataset.ma;
    if (a === 'add'){ TL.mkHide = false; drMaskAdd(); } else if (a === 'hide') TL.mkHide = !TL.mkHide; else TL.mk = false;
    question(); });
  if (TL.lg) drGuide();
  if (TL.mk && !TL.mkHide) drMaskMount();
}

/* ----- magnifier: 1.5 to 4 times (2 at most on a phone, where more would leave a word or two per line) ----- */
const drMags = () => innerWidth < 700 ? [1.5, 2] : [1.5, 2, 3, 4];
const drMagHtml = () => `<p class="note">Make the question and passage bigger.</p><div class="drmag">${[1, ...drMags()].map(v => `<button type="button" data-mag="${v}" aria-pressed="${(TL.mag || 1) === v}">${v === 1 ? 'Off' : v + '×'}</button>`).join('')}</div>`;

/* ----- highlighter: with a mouse, letting go paints the words; on touch screens the color menu opens ----- */
let drPtr = 'mouse';
document.addEventListener('pointerdown', e => { drPtr = e.pointerType || 'mouse'; }, true);
document.addEventListener('pointerup', () => { if (!tlOn() || !TL.hi || drPtr !== 'mouse') return;
  setTimeout(() => { if (tlOn() && TL.hi && hlSelect()) hlApply(drOn() ? 'y' : hiCol()); }, 0); });
document.addEventListener('click', e => { if (!tlOn() || !TL.hi || !(e.target instanceof Element)) return;
  const m = e.target.closest('mark.hl'), el = m && m.closest('[data-hl]'), s = window.getSelection();
  if (!el || !app.contains(el) || (s && !s.isCollapsed)) return;
  const r = document.createRange(); r.selectNodeContents(m);
  const [a] = hlOffsets(el, r), T = tl(), k = el.dataset.hl; T.hl[k] = (T.hl[k] || []).filter(([x, y]) => !(a >= x && a < y));
  if (m.closest('label')) e.preventDefault();
  save(); hlPaint(el, T.hl[k]); });

/* ----- line guide: one straight line under the text, moved by its handle or the arrow keys ----- */
function drGuide(){
  const g = document.createElement('div'); g.id = 'lguide';
  g.innerHTML = '<span role="slider" tabindex="0" aria-orientation="vertical" aria-label="Line guide. Drag it, or use the up and down arrow keys." aria-valuemin="0" aria-valuemax="100"></span>';
  app.appendChild(g);
  const h = g.firstChild, set = y => { TL.lgY = Math.max(0, Math.min(innerHeight - 6, y)); g.style.top = TL.lgY + 'px'; h.setAttribute('aria-valuenow', Math.round(TL.lgY / innerHeight * 100)); };
  const s = app.querySelector('.psg-text p, .stem'); set(TL.lgY || (s ? s.getBoundingClientRect().top + 30 : innerHeight / 3));
  dragBy(g, g, () => ({ x: 0, y: TL.lgY }), p => set(p.y));
  h.onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); set(TL.lgY + (e.key === 'ArrowDown' ? 10 : -10)); } };
}

/* ----- masking: boxes that cover part of a question; kept per question while the test is open ----- */
const drMasks = () => { const id = items[st.i].id; return (TL.masks[id] = TL.masks[id] || []); };
const drMaskAdd = () => { const L = drMasks(), k = L.length % 6; L.push({ x: 12 + k * 24, y: 12 + k * 24, w: Math.min(300, app.clientWidth - 40), h: 130 }); };
function drMaskMount(){
  const lay = document.createElement('div'); lay.id = 'masks'; app.querySelector('.tq').before(lay);
  drMasks().forEach((m, k) => {
    const d = document.createElement('div'); d.className = 'mask';
    d.innerHTML = `<div class="mh" tabindex="0" role="group" aria-label="Mask ${k + 1}. Drag to move, or use the arrow keys."><span aria-hidden="true">⠿</span><button type="button" aria-label="Remove mask ${k + 1}">✕</button></div><i class="mr" title="Change the size"></i>`;
    lay.appendChild(d);
    const put = () => { m.x = Math.max(-m.w + 60, Math.min(lay.clientWidth - 60, m.x)); m.y = Math.max(-20, m.y); d.style.cssText = `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`; }; put();
    const mh = d.querySelector('.mh');
    dragBy(mh, d, () => ({ x: m.x, y: m.y }), p => { m.x = p.x; m.y = p.y; put(); }, e => e.target.closest('button'));
    mh.onkeydown = e => { const v = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (v && e.target === mh){ e.preventDefault(); m.x += v[0]; m.y += v[1]; put(); } };
    dragBy(d.querySelector('.mr'), d, () => ({ x: m.w, y: m.h }), p => { m.w = Math.max(90, p.x); m.h = Math.max(50, p.y); put(); });
    d.querySelector('button').onclick = () => { drMasks().splice(k, 1); question(); };
  });
}

/* ----- full screen: during the test the site's menu, title and other page sections are hidden. Pause > Save and exit leaves. ----- */
function drFull(on){ document.body.classList.toggle('plat-drc', on); }
window.addEventListener('hashchange', () => drFull(false));

/* ----- pages: pause, review, submit check ----- */
function drOpen(p){ TL.page = p; TL.panel = null; hlPop(null); render(); goPractice(); }
// The test can end once every question has been given out (it picks later questions from earlier answers).
const drAllOut = () => { const cp = calcPlan(); return !(cp && !st.part2) && (st.seq.length >= (st.mode === 'weekly' && st.wn ? st.wn : (sets[st.mode] || sets.sample).length) || !units.some(u => !u.ids.some(id => st.seq.includes(id)))); };
function drUnpause(){ const now = Date.now(); st.t0 += now - st.pz; st.seen = now; st.pz = 0; clearInterval(drTick); drTick = null; save(); } // paused time does not count
function drExit(){ drUnpause(); drFull(false); if (curView() === 'family'){ practiceOn(false); renderFamily(); window.scrollTo(0, 0); } else { resumeAsk = true; render(); goPractice(); } }
function drPage(){
  clearInterval(drTick); drTick = null;
  drFull(drOn());
  if (!drOn() || !(st.pz || TL.page)) return false;
  tlPanel();
  if (st.pz) drPausePage(); else if (TL.page === 'stop') drStopPage(); else drReviewPage();
  return true;
}
function drPausePage(){
  app.innerHTML = `<div class="drpage drmid" role="region" aria-label="Test paused"><h3>Your test is paused</h3><p>Take a break. Your answers are saved${timed() ? ' and the clock has stopped' : ''}.</p>
    <p class="drclock" id="drleft" role="timer"></p><p class="note">On test day a pause can last up to 20 minutes. After that you sign in again.</p>
    <div class="row-b"><button class="sun" type="button" id="drres">Resume</button><button class="ghost" type="button" id="drexit">Save and exit</button></div></div>`;
  document.getElementById('drres').onclick = () => { drUnpause(); render(); goPractice(); };
  document.getElementById('drexit').onclick = drExit;
  const run = () => { const el = document.getElementById('drleft'); if (!el || !st.pz){ clearInterval(drTick); return; }
    const s = Math.ceil((st.pz + DR_PAUSE - Date.now()) / 1000); if (s <= 0) return drExit();
    el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  drTick = setInterval(run, 1000); run();
}
const drBlank = it => !hasAns(it, st.ans[it.id]);
function drReviewPage(){
  const T = tl(), un = items.filter(drBlank).length, all = drAllOut(), f = TL.rf || 'all';
  const rows = items.map((it, j) => ({ it, j, u: drBlank(it), m: !!T.mk[it.id] })).filter(r => f === 'all' || (f === 'un' ? r.u : f === 'mk' ? r.m : r.u || r.m));
  const psgName = it => it.psg ? [].concat(it.psg).map(p => (psgOf(p) || {}).title).filter(Boolean).join(' and ') : '';
  app.innerHTML = `<div class="drpage"><h3>Review your test</h3>
    <div class="drrh"><p>${un ? `<span class="drbang">${un}</span> ${un === 1 ? 'question is' : 'questions are'} not answered.` : 'You answered every question so far.'} Tap a question to go back to it.</p>
      <label>Show <select id="drf">${[['all', 'All questions'], ['both', 'Flagged or not answered'], ['un', 'Not answered'], ['mk', 'Flagged']].map(([v, l]) => `<option value="${v}" ${f === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      ${timed() ? '<span id="tmr" aria-live="off"></span>' : ''}</div>
    <div class="drtab"><table><thead><tr><th>Question</th><th>Not answered</th><th>Flagged</th>${st.subject === 'read' ? '<th class="drpc">Passage</th>' : ''}</tr></thead><tbody>${rows.map(r => `<tr><td><button type="button" class="linkbtn" data-rj="${r.j}" ${r.j < minQ() ? 'disabled' : ''}>Question ${r.j + 1}</button></td><td>${r.u ? '<span class="drbang" role="img" aria-label="Not answered">!</span>' : ''}</td><td>${r.m ? '<span role="img" aria-label="Flagged">🚩</span>' : ''}</td>${st.subject === 'read' ? `<td class="drpc">${esc(psgName(r.it))}</td>` : ''}</tr>`).join('') || `<tr><td colspan="4">No questions to show.</td></tr>`}</tbody></table></div>
    ${minQ() ? '<p class="note">Part 1 is closed, so its questions can\'t be opened.</p>' : ''}
    ${all ? '' : '<p class="note">More questions are coming. This practice test picks them from your answers, so you can end the test after the last one.</p>'}
    <div class="row-b"><button class="sun" type="button" id="drback">Return to questions</button><button class="ghost" type="button" id="drend" ${all ? '' : 'disabled'}>End test</button></div></div>`;
  document.getElementById('drf').onchange = e => { TL.rf = e.target.value; drReviewPage(); if (timed()) clock(); document.getElementById('drf').focus(); };
  app.querySelectorAll('[data-rj]').forEach(b => b.onclick = () => { st.i = +b.dataset.rj; TL.page = null; save(); render(); goPractice(); });
  document.getElementById('drback').onclick = () => { TL.page = null; render(); goPractice(); };
  document.getElementById('drend').onclick = () => drOpen('stop');
}
function drStopPage(){
  const un = items.filter(drBlank).length;
  app.innerHTML = `<div class="drpage drmid"><h3><span aria-hidden="true">🛑</span> Ready to turn in your test?</h3>
    <p class="${un ? 'drwarn' : 'drok'}">${un ? `${un} ${un === 1 ? 'question is' : 'questions are'} still not answered.` : 'You answered every question.'}</p>
    <p>Want to check or change an answer?</p><p><button class="sun" type="button" id="drrr">Return to review</button></p>
    <p style="margin-top:22px">All done? After you submit, you can't change your answers.</p><p><button class="ghost" type="button" id="drsub">Submit</button></p>${timed() ? '<p class="note"><span id="tmr" aria-live="off"></span></p>' : ''}</div>`;
  document.getElementById('drrr').onclick = () => drOpen('review');
  document.getElementById('drsub').onclick = () => { TL.page = null; st.i = Math.max(0, st.seq.length - 1); st.done = true; st.t1 = Date.now(); save(); render(); goPractice(); };
}
const drHelp = () => `<ul class="thelp"><li><b>Question ▾:</b> open the list and jump to any question.</li>
  <li><b>Pointer:</b> the normal arrow for choosing answers. Tap it to leave Cross-off or the Highlighter.</li>
  ${ttsHelp()}<li><b>Cross-off:</b> put an ✕ on choices you know are wrong.</li>
  <li><b>Highlighter:</b> select words to color them. Tap a highlight to remove it.</li>
  ${notesKind() ? `<li><b>Notepad:</b> ${notesKind() === 'test' ? 'notes for the whole test.' : 'scratch notes for each question.'}</li>` : ''}
  <li><b>Work space:</b> under each question, a page to write or draw on with a stylus, a finger or a mouse. It is not scored.</li>
  <li><b>Magnifier:</b> make everything bigger. The other tools still work.</li>
  <li><b>Line guide:</b> a line you drag down the page to keep your place.</li>
  <li><b>Masking:</b> cover parts of the page so you can focus. Drag the top to move a mask and the corner to resize it.</li>
  ${toolOn('ruler') ? '<li><b>Ruler:</b> drag it to move it and drag the round handle to turn it.</li>' : ''}${toolOn('protractor') ? '<li><b>Protractor:</b> put the center mark on the corner of the angle and line up one side with 0.</li>' : ''}
  ${refOn() ? '<li><b>References:</b> formulas and measurement facts.</li>' : ''}${calcKind() ? `<li><b>Calculator:</b> a ${calcKind() === 'sci' ? 'scientific' : 'four-function'} calculator.</li>` : ''}
  <li><b>Options:</b> change the colors or use easier-to-read text.</li><li><b>Flag:</b> mark a question to check later. It shows up on the Review page.</li>
  <li><b>Pause:</b> take a break for up to 20 minutes.</li><li><b>Review / End test:</b> see what is flagged or not answered, and turn in the test.</li></ul>
  <p class="note">On a keyboard, hold Alt (Option on a Mac) and press N for Next, B for Back, F for Flag, P for Pause, R for Review or O for Options.</p>
  <p class="note">These work like the tools on computer-based state tests, so test day feels familiar. Owlmark is not connected to any state or testing company.</p>`;
document.addEventListener('keydown', e => { if (!e.altKey || e.ctrlKey || e.metaKey || !drOn() || st.pre || st.partAsk || st.pz || TL.page) return;
  const b = { KeyN: '#next', KeyB: '#back', KeyF: '[data-tt=mk]', KeyP: '[data-tt=pause]', KeyR: '[data-tt=rev]', KeyO: '[data-tt=disp]' }[e.code], el = b && app.querySelector(b);
  if (el && el.offsetParent){ e.preventDefault(); el.click(); } });
function tlReset(){ clearInterval(qtick); qtick = null; TL.panel = null; TL.x = false; TL.lr = false; TL.lrY = 0; TL.review = false; TL.hi = false; TL.mag = 1; TL.lg = false; TL.lgY = 0; TL.mk = false; TL.masks = {}; TL.page = null; TL.rf = 'all'; hlPop(null); document.body.classList.remove('tpopen', 'plat-drc'); }
let skipAsk = null, psgOpen = false;
// "You have not answered this yet": under the buttons, or just above the bottom bar in the DRC style.
const flowPut = m => { const nav = document.getElementById('next').closest('.nav2'); if (nav.classList.contains('drnav')) nav.prepend(m); else nav.after(m); };
// The note after Next ("You have not answered this question yet"). It goes away by itself after a while, with a tap on it, or as soon as the child does something else,
// because on a phone it lies over the buttons above it (Nehal 2026-12-30). Doing something on the question also means that Next warns again before it skips.
let flowT = 0; const flowOff = () => { clearTimeout(flowT); const m = document.getElementById('flowmsg'); if (m) m.remove(); };
const flowSay = t => { flowOff(); const m = document.createElement('p'); m.id = 'flowmsg'; m.className = 'flowmsg'; m.setAttribute('role', 'status'); flowPut(m); m.innerHTML = `<span>${esc(t)}</span> <button type="button" aria-label="Close this note">✕</button>`; m.onclick = flowOff; flowT = setTimeout(flowOff, 8000); };
document.addEventListener('pointerup', e => { const el = e.target; if (!el.closest || el.closest('#next, #flowmsg')) return; if (el.closest('button, input, label, canvas, select, textarea')) skipAsk = null; const m = document.getElementById('flowmsg'); if (m) setTimeout(() => { if (m.isConnected) flowOff(); }, 350); }, true); // later than the click, so that nothing moves under the finger
document.addEventListener('input', () => { if (document.getElementById('flowmsg')) flowOff(); });
/* ----- Work space: a place to write under every question, in all grades and subjects (Nehal, 2026-12-30) -----
   A grade 5 student's idea (Nehal, 2026-12-27): write the steps on the screen with a stylus instead of on scratch paper.
   Drawn with a stylus, a finger or a mouse. Each question keeps its own page until a new practice starts. The strokes stay
   in this browser tab (sessionStorage): they are never sent anywhere, never saved to the account and never scored.
   Once a stylus has been used, fingers no longer draw, so a resting hand leaves no marks; a finger tap on Pen turns
   finger writing back on. */
// Math and science ask for steps, reading and social studies for notes. Kindergarten to grade 2 gets the shortest words.
const jotLab = () => jotOpen ? '✏️ Hide my work space' : gnum() < 3 ? '✏️ Open my work space' : `✏️ Open a work space to write your ${st.subject === 'math' || st.subject === 'sci' ? 'steps' : 'notes'}`;
const jotNote = () => gnum() < 3 ? 'Write or draw here. It is not scored.' : `Your scratch paper. Write or draw your ${st.subject === 'math' || st.subject === 'sci' ? 'steps' : 'notes'} with a stylus, a finger or a mouse. It is not scored, and it stays with this question until you finish.`;
let jotOpen = (() => { try { return localStorage.getItem('owl.jot') === '1'; } catch (e) { return false; } })(), jotPen = false, jotTool = 'pen', jotMem = {};
const jotKey = id => 'owl.jotd.' + id;
const jotGet = id => { if (!jotMem[id]){ let d = null; try { d = JSON.parse(sessionStorage.getItem(jotKey(id)) || 'null'); } catch (e) {} jotMem[id] = d && Array.isArray(d.s) ? d : { s: [], h: 0 }; } return jotMem[id]; };
const jotPut = id => { try { sessionStorage.setItem(jotKey(id), JSON.stringify(jotMem[id])); } catch (e) {} };
function jotReset(){ jotMem = {}; jotTool = 'pen'; try { for (let i = sessionStorage.length - 1; i >= 0; i--){ const k = sessionStorage.key(i); if (k && k.indexOf('owl.jotd.') === 0) sessionStorage.removeItem(k); } } catch (e) {} }
const jotHtml = () => `<div class="jot" id="jot"><button type="button" class="ghost small" data-jot="tog" aria-expanded="${jotOpen}" aria-controls="jotb">${jotLab()}</button>
  <div class="jotb" id="jotb"${jotOpen ? '' : ' hidden'}><p class="note">${jotNote()}</p>
  <div class="jott" role="toolbar" aria-label="Work space tools"><button type="button" data-jot="pen" aria-pressed="${jotTool === 'pen'}">✏️ Pen</button><button type="button" data-jot="eraser" aria-pressed="${jotTool === 'eraser'}">▱ Eraser</button><button type="button" data-jot="undo">↩ Undo</button><button type="button" data-jot="clear">Clear</button><button type="button" data-jot="more">＋ More room</button><button type="button" data-jot="less">－ Less room</button></div>
  <canvas id="jotcv" role="img" aria-label="My work space"></canvas></div></div>`;
function jotMount(it){
  const box = document.getElementById('jot'); if (!box) return;
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), body = box.querySelector('.jotb'), tog = box.querySelector('[data-jot="tog"]'), d = jotGet(it.id);
  let W = 0, H = 0, cur = null, pid = null;
  const shown = () => { const c = d.s.map(x => !!x.c).lastIndexOf(true); return d.s.slice(c + 1); };
  // How many extra pieces of room the drawing needs. The page starts at its usual length each time the question is opened, and only stays longer when the child wrote that far down.
  const base = () => innerWidth < 600 ? 240 : 320, need = () => { let y = 0; for (const s of shown()) if (!s.e) for (let i = 1; i < s.p.length; i += 2) if (s.p[i] > y) y = s.p[i]; return Math.min(3, Math.max(0, Math.ceil((y + 6 - base()) / 200))); };
  d.h = need();
  const sizes = () => { box.querySelector('[data-jot="more"]').disabled = d.h >= 3; box.querySelector('[data-jot="less"]').disabled = d.h <= need(); }; // Less room never hides what the child wrote
  const stroke = s => { const p = s.p; ctx.globalCompositeOperation = s.e ? 'destination-out' : 'source-over'; ctx.lineWidth = s.e ? 24 : 2.6; ctx.beginPath(); ctx.moveTo(p[0], p[1]); if (p.length < 4) ctx.lineTo(p[0] + .01, p[1]); for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]); ctx.stroke(); };
  const draw = () => { if (!W) return; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H); ctx.strokeStyle = getComputedStyle(cv).color; shown().forEach(stroke); ctx.globalCompositeOperation = 'source-over'; };
  // The canvas is as wide as the question. Its drawing surface follows the screen's pixel density (and the test's Zoom tool), so ink stays sharp.
  const fit = () => { H = base() + (d.h || 0) * 200; cv.style.height = H + 'px'; W = cv.clientWidth; if (!W) return;
    const r = cv.getBoundingClientRect(), k = Math.min(4, Math.max(1, r.width / W) * (window.devicePixelRatio || 1)); cv.width = Math.round(W * k); cv.height = Math.round(H * k); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.lineCap = ctx.lineJoin = 'round'; draw();
    sizes(); };
  const at = e => { const r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * W * 2) / 2, Math.round((e.clientY - r.top) / r.height * H * 2) / 2]; };
  const end = e => { if (e.pointerId !== pid) return; pid = null; if (cur){ d.s.push(cur); cur = null; if (d.s.length > 1500) d.s.splice(0, d.s.length - 1500); jotPut(it.id); sizes(); } };
  cv.onpointerdown = e => { if (pid != null || (e.pointerType === 'mouse' && e.button > 0)) return;
    if (e.pointerType === 'pen') jotPen = true; else if (jotPen && e.pointerType === 'touch') return; // a hand resting beside the stylus
    e.preventDefault(); pid = e.pointerId; try { cv.setPointerCapture(pid); } catch (x) {}
    ctx.strokeStyle = getComputedStyle(cv).color; cur = { p: at(e) }; if (jotTool === 'eraser') cur.e = 1; stroke(cur); };
  cv.onpointermove = e => { if (e.pointerId !== pid || !cur) return; e.preventDefault(); const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [], all = ev.length ? ev : [e];
    for (const x of all){ const q = at(x), p = cur.p, n = p.length; if (q[0] === p[n - 2] && q[1] === p[n - 1]) continue; stroke({ e: cur.e, p: [p[n - 2], p[n - 1], q[0], q[1]] }); p.push(q[0], q[1]); } };
  cv.onpointerup = end; cv.onpointercancel = end;
  box.querySelectorAll('.jott [data-jot]').forEach(b => b.onclick = () => { const k = b.dataset.jot;
    if (k === 'pen' || k === 'eraser'){ jotTool = k; box.querySelectorAll('[data-jot="pen"],[data-jot="eraser"]').forEach(x => x.setAttribute('aria-pressed', x.dataset.jot === k)); return; }
    let grow = k === 'more' || k === 'less';
    if (k === 'undo'){ if (!d.s.length) return; d.s.pop(); if (need() > (d.h || 0)){ d.h = need(); grow = true; } }
    else if (k === 'clear'){ if (!shown().length) return; d.s.push({ c: 1 }); } // Undo brings the page back
    else if (k === 'more') d.h = Math.min(3, d.h + 1);
    else if (k === 'less') d.h = Math.max(need(), d.h - 1);
    jotPut(it.id); if (grow) fit(); else { draw(); sizes(); } });
  // A finger tap on Pen turns finger writing back on after a stylus was used.
  box.querySelector('[data-jot="pen"]').onpointerdown = e => { if (e.pointerType === 'touch') jotPen = false; };
  tog.onclick = () => { jotOpen = !jotOpen; try { localStorage.setItem('owl.jot', jotOpen ? '1' : '0'); } catch (e) {} body.hidden = !jotOpen; tog.setAttribute('aria-expanded', jotOpen); tog.textContent = jotLab(); if (jotOpen) fit(); };
  jotFit = fit; if (jotOpen) fit();
}
let jotFit = null;
window.addEventListener('resize', () => { if (jotFit && jotOpen && document.getElementById('jotcv')) jotFit(); });

function question(){
  sigFlush();
  if (rdNow) readStop(); // the button that says Stop is about to be drawn again
  if (!items[st.i]) return render(); // render() brings the place back inside the set
  if (drPage()) return; // paused, or on the review page (DRC style)
  sigStart(items[st.i]);
  const tp = st.mode === 'topic', it = items[st.i], a = st.ans[it.id], n = tp || st.mode === 'recheck' ? items.length : Math.max(items.length, (st.mode === 'weekly' && st.wn ? st.wn : (sets[st.mode] || sets.sample).length) + items.filter(x => x.stretch).length);
  // Bonus (next-grade challenge) questions are extra: the count stays "of 10" and they are labeled as a bonus.
  const nS = tp ? 0 : items.filter(x => x.stretch).length, qBase = Math.max(1, n - nS), qCur = tp ? st.i + 1 : items.slice(0, st.i + 1).filter(x => !x.stretch).length;
  const qLabel = it.stretch ? '⭐ Bonus question' : `Question ${qCur} of ${qBase}`, qPct = Math.min(100, ((it.stretch ? qCur : qCur - 1) / qBase) * 100);
  const qAns = items.filter(x => !x.stretch && hasAns(x, st.ans[x.id])).length;
  const chk = tp && st.chk && st.chk[it.id], ok = chk && correct(it, a), retry = tp && st.try1 && st.try1[it.id] !== undefined;
  const canRetry = it.type !== 'write', hintOn = tp && !chk && retry, ltid = st.daily ? (st.dtop || {})[it.id] : st.topic, L = tp && ltid && lessonOf(ltid);
  const qa = `${it.say ? '<button class="btn" id="say" type="button" style="margin-bottom:12px">🔊 Listen</button>' : bank.style==='star' && bank.tts !== false ? '<button class="ghost" id="say" type="button" style="margin-bottom:12px" aria-label="Read to me">🔊 Read to me</button>' : ''}
    ${it.stretch ? `<p class="stretch">⭐ Bonus question! You are doing so well that here is one from ${gname(it.stretch)}. It is extra: it does not count in your score, right or wrong.</p>` : ''}
    ${tlOn() && it.psg ? '<div class="qtabs"></div>' : ''}${it.psg && st.subject !== 'read' && ttsOn() ? `<button type="button" class="ghost small" id="tlsayp" style="margin-bottom:12px">🔊 Read the ${it.pt ? 'task' : 'information'} aloud</button>` : ''}<div class="stem"${tlOn() ? ` data-hl="s:${esc(it.id)}"${hiStyle()}` : ''}>${escB(it.stem)}</div>
    ${it.fig ? figBox(it) : ''}
    ${body(it, a)}
    ${jotHtml()}
    ${hintOn ? `<div class="fb h" role="status" data-rdbox><b>Almost! Try once more.</b><p>${esc(tryNote(it, st.try1[it.id]) || diagnose(it, st.try1[it.id]) || 'Read the question again slowly, then try a different answer.')}</p>${(h => h ? `<p><span class="bem">💡</span> ${esc(h)}</p>` : '')(stepHint(it) ? (it.formula ? stepHint(it) : 'Step 1: ' + stepHint(it)) : hintTip(it, L))}<p>${rdBtn()}</p></div>` : ''}
    ${chk && it.type === 'write' ? `<div class="fb y" role="status" data-rdbox><b>Your answer is saved.</b><p>A written answer has no single right wording. Check yours against this list:</p><ul>${(it.rubric || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>${it.model ? `<details><summary>See a sample answer</summary><p style="white-space:pre-line">${esc(it.model)}</p></details>` : ''}<p class="rdrow">${rdBtn()}</p></div>` : chk ? `<div class="fb ${ok ? 'y' : 'n'}" role="status" data-rdbox><b>${ok ? (retry ? 'You got it on the second try! <span class="bem">👏</span>' : PRAISE[st.i % PRAISE.length]) : 'Not yet.'}</b>${ok ? '' : ` The answer is <b>${esc(String(key(it)).trim())}</b>.`}
      ${!ok && pickNote(it, a) ? `<p>${esc(pickNote(it, a))}</p>` : ''}
      ${!ok && diagnose(it, a) ? `<p><span class="bem">🔍</span> ${esc(diagnose(it, a))}</p>` : ''}
      ${it.why || colMatch(it) ? `<div class="wbox">${ok ? '' : '<b>How to solve it:</b> '}${colWork(it) || whyHtml(it.why)}</div>` : ''}
      <p class="rdrow">${rdBtn()}${!ok && L ? `<button type="button" class="ghost small" id="relesson">📘 Review the lesson</button>` : ''}</p></div>` : ''}`;
  const cpl = tlOn() ? calcPlan() : null, cOff = tlOn() && calcOffAt(st.i);
  const cPart = cpl ? `<div class="cpart">Part ${st.i < cpl.at ? 1 : 2} of 2 · ${cOff ? 'No calculator' : 'Calculator allowed'}</div>` : cOff ? '<div class="cpart">No calculator on this question</div>' : it.pt ? `<div class="cpart">Performance task · question ${items.filter((x, j) => x.pt && j <= st.i).length} of ${items.filter(x => x.pt).length}</div>` : '';
  if (TL.panel === 'calc' && !calcKind()) TL.panel = null;
  app.innerHTML = `
    ${practiceHead(tp)}<div class="bar">${whoQ()}<span>${qLabel}${tlOn() && tl().mk[it.id] ? ' <span title="Marked for review">🚩</span>' : ''}</span><div class="track"><i style="width:${qPct}%"></i></div>${tlFlow().qsec ? '<span id="qtmr" aria-live="off"></span>' : ''}${timed() ? '<span id="tmr" aria-live="off"></span>' : tp && st.daily ? `<span class="note">${DPART[(st.dpart || {})[it.id]] || ''}</span>` : tp && topicOf() ? '' : `<span class="note">${it.psg && (psgOf(setKey(it)) || {}).all4 ? 'Mixed task: ' : ''}${esc(cats[it.cat])}</span>`}${!tp && tlOn() ? `<span class="note" id="qans">${qAns} answered</span>` : ''}${isSimQ(it) && !(prof && prof.simFixed && ['full', 'sample', 'weekly'].includes(st.mode)) ? '<span class="lv m">🔬 Simulation</span>' : ''}</div>
    ${tlOn() ? tlBar(it) : ''}${cPart}<div class="tq${tlOn() && tzv() >= 2 ? ' big' : ''}${tlOn() ? (d => (d.c ? ' tdc-' + d.c : '') + (d.f ? ' tdf-on' : ''))(tdGet()) : ''}"${tlOn() && tzv() > 1 ? ` style="zoom:${tzv()}"` : ''}>
    ${it.psg ? `<div class="psg${psgOpen ? ' open' : ''}"><div class="psg-box" tabindex="0"${tlOn() ? ` data-hl="p:${esc([].concat(it.psg).join('+'))}"${hiStyle()}` : ''}>${passage(it.psg)}</div><button type="button" class="linkbtn psgx" id="psgx">${psgOpen ? `Make the ${it.pt ? 'task' : 'passage'} box smaller` : `Show the whole ${it.pt ? 'task' : 'passage'}`}</button><div>${qa}</div></div>` : qa}
    </div>${drOn() ? drNav(it) : `<div class="nav2">
      <button class="ghost" id="back" type="button" ${st.i > minQ() && !tlFlow().noBack ? '' : 'disabled'}>Back</button>
      <button class="sun" id="next" type="button">${tp && !chk ? (hintOn ? 'Check again' : 'Check answer') : tp ? (st.i === n-1 ? 'Finish and see results' : 'Next question') : st.i === n-1 || (st.i === items.length-1 && !units.some(u => !u.ids.some(id => st.seq.includes(id)))) ? 'Finish and see report' : 'Next question'}</button>
    </div>${curView() === 'family' ? `<p class="qexit"><button class="linkbtn" id="qexit" type="button">⏸ Take a break</button><small class="note">${st.preview ? 'Your place is kept on this device.' : 'Saved on this device. Come back here to finish.'}</small></p>` : ''}`}`;
  jotMount(it);
  const qx = document.getElementById('qexit'); if (qx) qx.onclick = () => { readStop(); save(); practiceOn(false); if (timed()) clock(); renderFamily(); window.scrollTo(0, 0); };

  app.querySelectorAll('input[name=q]').forEach(el => el.onchange = () => {
    if (it.type === 'mc'){ st.ans[it.id] = +el.value; sigAns(it); }
    else { if (it.n && app.querySelectorAll('input[name=q]:checked').length > it.n) el.checked = false; // "Choose two": no more than two
      st.ans[it.id] = [...app.querySelectorAll('input[name=q]:checked')].map(x => +x.value); }
    save();
  });
  // Two-part questions: Part A and Part B answers are kept together as [a, b].
  if (it.type === 'ebsr') app.querySelectorAll('input[name^=q]').forEach(el => { const k = +el.name.slice(1); if (!(k >= 0)) return; el.onchange = () => {
    const p = it.parts[k], v = (st.ans[it.id] || []).slice();
    if (p.type === 'mc') v[k] = +el.value;
    else { if (p.n && app.querySelectorAll(`input[name=q${k}]:checked`).length > p.n) el.checked = false; v[k] = [...app.querySelectorAll(`input[name=q${k}]:checked`)].map(x => +x.value); }
    st.ans[it.id] = v; save(); }; });
  if (it.type === 'drag'){ if (dragSel != null && !it.tiles[dragSel]) dragSel = null; dragBind(it, chk); }
  app.querySelectorAll('[data-h]').forEach(b => b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); b.click(); } });
  app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => {
    if (chk) return;
    const k = b.dataset.nm === 'q' ? -1 : +b.dataset.nm.slice(1), p = k < 0 ? it : it.parts[k], max = p.answer.length, j = +b.dataset.h;
    let cur = (k < 0 ? st.ans[it.id] : (st.ans[it.id] || [])[k]) || [];
    cur = cur.includes(j) ? cur.filter(x => x !== j) : [...cur, j].slice(-max); // a new pick past the limit replaces the oldest one
    if (k < 0) st.ans[it.id] = cur; else { const v = (st.ans[it.id] || []).slice(); v[k] = cur; st.ans[it.id] = v; }
    save(); app.querySelectorAll(`[data-h][data-nm="${b.dataset.nm}"]`).forEach(x => x.setAttribute('aria-pressed', cur.includes(+x.dataset.h)));
  });
  app.querySelectorAll('[data-gm]').forEach(r => r.onchange = () => { const v = (st.ans[it.id] || []).slice(); v[+r.dataset.gm] = r.value; st.ans[it.id] = v; save(); });
  app.querySelectorAll('[data-fc]').forEach(x => { x.oninput = () => { const v = (Array.isArray(st.ans[it.id]) ? st.ans[it.id] : []).slice(); v[+x.dataset.fc] = x.value; st.ans[it.id] = v; save(); };
    x.onkeydown = e => { if (e.key !== 'Enter') return; e.preventDefault(); const n = app.querySelector(`[data-fc="${+x.dataset.fc + 1}"]`); (n || document.getElementById('next')).focus(); }; });
  const wr = document.getElementById('wr');
  if (wr) wr.oninput = () => { st.ans[it.id] = wr.value; save(); const c = document.getElementById('wrn'); if (c) c.textContent = wr.value.trim().split(/\s+/).filter(Boolean).length + ' words'; };
  const ent = document.getElementById('ent');
  if (ent){ ent.oninput = () => { st.ans[it.id] = ent.value; save(); }; ent.onkeydown = e => { if (e.key === 'Enter'){ e.preventDefault(); document.getElementById('next').click(); } }; }
  // After Check answer, Enter moves on to the next question.
  if (tp && chk) document.getElementById('next').focus({ preventScroll: true });
  else if (hintOn && ent) ent.focus({ preventScroll: true });
  // Shading: tap toggles one part; dragging paints (or erases, if the first part was shaded) every part it crosses. No re-render, so a drag keeps going.
  const shw = app.querySelector('[data-sh]');
  if (shw && !chk){ let paint = null;
    const setP = b => { const k = +b.dataset.p, s = st.ans[it.id] || Array(it.parts).fill(false); if (paint === null) paint = !s[k]; if (s[k] === paint) return;
      s[k] = paint; st.ans[it.id] = s; b.setAttribute('aria-pressed', paint); const c = document.getElementById('shc'); if (c) c.textContent = s.filter(Boolean).length; save(); };
    shw.addEventListener('pointerdown', e => { const b = e.target.closest('[data-p]'); if (!b) return; e.preventDefault(); paint = null; setP(b); });
    shw.addEventListener('pointermove', e => { if (paint === null) return; const b = document.elementFromPoint(e.clientX, e.clientY); const p = b && b.closest && b.closest('[data-p]'); if (p && shw.contains(p)) setP(p); });
    const end = () => { paint = null; }; ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => shw.addEventListener(ev, end));
    shw.querySelectorAll('[data-p]').forEach(b => b.onclick = e => { if (e.detail === 0){ paint = null; setP(b); paint = null; } }); // keyboard: Enter or Space
  }
  if (ent) keysBind(app, ent, () => { st.ans[it.id] = ent.value; save(); });
  const brw = app.querySelector('[data-bars]');
  if (brw && !chk){ const inc = it.inc || it.step || 1, setB = (j, v) => { if (it.given && it.given[j] != null) return; const V = barsVals(it, st.ans[it.id]); V[j] = Math.max(0, Math.min(it.max, Math.round(v / inc) * inc)); st.ans[it.id] = V; save(); question(); };
    app.querySelectorAll('[data-bv]').forEach(b => b.onclick = () => { const [j, d] = b.dataset.bv.split(',').map(Number); setB(j, barsVals(it, st.ans[it.id])[j] + d * inc); const nb = app.querySelector(`[data-bv="${j},${d}"]`); if (nb) nb.focus({ preventScroll: true }); });
    brw.querySelector('svg').addEventListener('click', e => { const sv = e.currentTarget, [L, cw, Tp, u, step, max] = sv.dataset.b.split(',').map(Number), r = sv.getBoundingClientRect(), k = sv.viewBox.baseVal.width / r.width;
      const j = Math.floor(((e.clientX - r.left) * k - L) / cw), y = (e.clientY - r.top) * k, base = Tp + Math.ceil(max / step) * u; if (j < 0 || j >= it.cats.length || y > base + 4) return;
      setB(j, it.style === 'dot' ? Math.ceil((base - 8 - y) / (u * .8) + .5) : (base - y) / u * step); }); }
  // Plotting: click the grid (snaps to the nearest crossing) or type x and y.
  const plw = app.querySelector('[data-plot]');
  if (plw && !chk){
    const need = it.line ? 2 : (it.n || 1), put = (x, y) => { const g = it.grid; if (x < g.x[0] || x > g.x[1] || y < g.y[0] || y > g.y[1]) return false;
      let P = (st.ans[it.id] || []).slice(); const k = P.findIndex(p => p[0] === x && p[1] === y);
      if (k >= 0) P.splice(k, 1); else { P.push([x, y]); if (P.length > need) P = P.slice(P.length - need); }
      st.ans[it.id] = P; save(); question(); return true; };
    plw.querySelector('svg').addEventListener('click', e => { const sv = e.currentTarget, [x0, , , y1, L, Tp, u, dx, dy] = sv.dataset.g.split(',').map(Number), r = sv.getBoundingClientRect(), k = sv.viewBox.baseVal.width / r.width;
      put(x0 + Math.round(((e.clientX - r.left) * k - L) / u) * dx, y1 - Math.round(((e.clientY - r.top) * k - Tp) / u) * dy); });
    const px = document.getElementById('px'), py = document.getElementById('py'), add = () => { const x = typedNum(px.value.replace('−', '-')), y = typedNum(py.value.replace('−', '-'));
      if (x === null || y === null || !Number.isInteger(x) || !Number.isInteger(y) || !put(x, y)){ px.setCustomValidity('Type whole numbers inside the grid.'); px.reportValidity(); } };
    document.getElementById('padd').onclick = add; [px, py].forEach(el => el.onkeydown = e => { if (e.key === 'Enter'){ e.preventDefault(); add(); } });
    document.getElementById('pclr').onclick = () => { st.ans[it.id] = []; save(); question(); };
  }
  app.querySelectorAll('[data-m]').forEach(s => s.onchange = () => {
    const v = st.ans[it.id] || []; v[+s.dataset.m] = s.value; st.ans[it.id] = v; save();
  });
  if (chk) app.querySelectorAll('input, select, [data-p], [data-h], [data-bv], [data-ins]').forEach(el => el.disabled = true);
  if (hintOn && it.type === 'mc'){ const w = app.querySelector(`input[name=q][value="${st.try1[it.id]}"]`); if (w){ w.disabled = true; w.closest('.opt').classList.add('tried'); } }
  const fin = !tp && (st.i === n-1 || (st.i === items.length-1 && !units.some(u => !u.ids.some(id => st.seq.includes(id)))));
  const tlFinish = tlOn() ? tlBind(it, fin) : () => false;
  const rl = document.getElementById('relesson'); if (rl) rl.onclick = () => showLesson(ltid, () => { render(); goPractice(); }, 1, curPart && curPart.id === ltid ? curPart.i : null);
  document.getElementById('back').onclick = () => go(-1);
  document.getElementById('next').onclick = () => {
    if (tp && !chk){ const v = st.ans[it.id]; if (v == null || v === '' || (Array.isArray(v) && !v.length)){ const nb = document.getElementById('next'); nb.textContent = it.type === 'write' ? 'Write an answer first' : 'Choose an answer first'; setTimeout(() => { if (nb.isConnected) nb.textContent = 'Check answer'; }, 1600); return; }
      if (Array.isArray(v) && it.type !== 'write' && !hasAns(it, v)){ const nb = document.getElementById('next'); nb.textContent = 'Finish your answer first'; setTimeout(() => { if (nb.isConnected) nb.textContent = retry ? 'Check again' : 'Check answer'; }, 1800); return; } // a half-done answer does not use up a try
      if (!retry && canRetry && !correct(it, v)){ st.try1 = st.try1 || {}; st.try1[it.id] = Array.isArray(v) ? JSON.parse(JSON.stringify(v)) : v; if (!Array.isArray(v)) st.ans[it.id] = it.type === 'entry' ? '' : undefined; save(); question(); const f = app.querySelector('.fb'); if (f) f.scrollIntoView({block:'nearest'}); const e2 = document.getElementById('ent'); if (e2) e2.focus(); return; }
      st.chk = st.chk || {}; st.chk[it.id] = 1; if (st.i + 1 < st.seq.length) lvReady(st.i + 1, () => { lvNext(st.i + 1); save(); }); save(); question(); const f = app.querySelector('.fb'); if (f) f.scrollIntoView({block:'nearest'}); return; }
    const why = tlOn() && tlBlock(it);
    if (why){ const nb = document.getElementById('next'), was = nb.textContent; nb.textContent = why.split('.')[0]; flowSay(why); setTimeout(() => { if (nb.isConnected) nb.textContent = was; }, 1800); return; }
    if (!tp && !hasAns(it, st.ans[it.id]) && skipAsk !== it.id && TL.panel !== 'review'){ skipAsk = it.id;
      flowSay(begun(st.ans[it.id]) ? 'This question is not finished yet. Finish it, or press Next again to go on.' : 'You have not answered this question yet. Answer it, or press Next again to skip it.'); return; }
    skipAsk = null;
    if (tlFinish()) return;
    go(1);
  };
  app.querySelectorAll('[data-listen]').forEach(b => b.onclick = () => { const p = psgOf(b.dataset.listen);
    if (!readOut(p.paras, b)){ b.textContent = 'Audio is not available in this browser'; const t = app.querySelector(`[data-txt="${b.dataset.listen}"]`); if (t) t.hidden = false; } });
  app.querySelectorAll('[data-showtxt]').forEach(b => b.onclick = () => { const t = app.querySelector(`[data-txt="${b.dataset.showtxt}"]`); if (t){ t.hidden = !t.hidden; b.textContent = t.hidden ? 'Show the words' : 'Hide the words'; } });
  const px = document.getElementById('psgx'); if (px) px.onclick = () => { psgOpen = !psgOpen; px.parentNode.classList.toggle('open', psgOpen); px.textContent = psgOpen ? `Make the ${it.pt ? 'task' : 'passage'} box smaller` : `Show the whole ${it.pt ? 'task' : 'passage'}`; };
  const sb = document.getElementById('say');
  if (sb) sb.onclick = () => { if (!speak(it, sb)){ if (it.heard){ sb.outerHTML = `<p class="note" style="margin:0 0 12px">This browser cannot read aloud. Ask a grown-up to read this to you: ${esc(it.heard)}</p>`; } else sb.textContent = 'Read-aloud is not available in this browser'; } };
  qrepMount(it);
  if (timed()) clock();
}
/* "Report a problem" under every question: one tap and a fixed reason. It sends the question id, the reason and the
   state-grade-subject only: no typing, no account and nothing about the child, so kids and guests can use it. */
const QREP = new Set();
function qrepMount(it){
  const nb = document.getElementById('next'); if (!nb || !nb.parentNode || document.getElementById('qrep')) return;
  const box = document.createElement('div'); box.id = 'qrep'; box.className = 'qrep';
  const done = () => { box.innerHTML = '<span role="status">✓ Thank you. We will check this question.</span>'; };
  const closed = () => { box.innerHTML = '<button class="linkbtn" type="button" data-qr="open">⚑ Report a problem with this question</button>'; };
  if (QREP.has(it.id)) done(); else closed();
  box.onclick = e => { const b = e.target.closest && e.target.closest('[data-qr]'); if (!b) return; const v = b.dataset.qr;
    if (v === 'open'){ box.innerHTML = '<span class="qrq">What is wrong with this question?</span> ' + [['a', 'The answer marked right is wrong'], ['b', 'Two answers fit, or none does'], ['c', 'The question is hard to understand'], ['m', 'A picture, sound or button does not work'], ['o', 'Something else']].map(([k, t]) => `<button class="btn ghost sm" type="button" data-qr="${k}">${t}</button>`).join(' ') + ' <button class="linkbtn" type="button" data-qr="x">Cancel</button>'; return; }
    if (v === 'x'){ closed(); return; }
    box.innerHTML = '<span role="status">Sending…</span>';
    const k = st.kid && (fam.kids || []).find(x => x.id === st.kid), code = (k && k.state) || (!st.kid && typeof gState === 'function' && gState()) || 'FL';
    apiCall('/api/qreport', 'POST', { id: it.id, why: v, ctx: `${code}-${st.grade}-${st.subject}-${st.mode || 'sample'}` }).then(() => { QREP.add(it.id); done(); })
      .catch(() => { box.innerHTML = '<span role="status">Your report did not go through.</span> <button class="btn ghost sm" type="button" data-qr="open">Try again</button>'; });
  };
  // One tidy row under the buttons: the report link on the left, "Take a break" on the right (Nehal 2026-12-28).
  const foot = document.createElement('div'), qx = document.getElementById('qexit'), brk = qx && qx.closest('.qexit'); foot.className = 'qfoot';
  (document.getElementById('flowmsg') || nb.closest('.nav2') || nb.parentNode).after(foot); foot.append(box); if (brk) foot.append(brk);
}

function go(d, asked){
  readStop(); sigFlush();
  if (d > 0 && !asked && (st.mode === 'topic' || st.i + d >= st.seq.length)){ lvReady(st.i + d, () => { lvNext(st.i + d); go(d, 1); }); return; } // the reply is nearly always here already
  // Moving from Part 1 to Part 2 of a two-part math test: show the changeover screen first. Part 1 cannot be reopened after it.
  const cp = calcPlan(); if (cp && !st.part2 && d > 0 && st.i < cp.at && st.i + d >= cp.at){ st.partAsk = 1; if (st.seq.length <= cp.at) extend(); TL.panel = null; save(); render(); goPractice(); return; }
  st.i = Math.max(minQ(), st.i + d);
  if (st.i >= st.seq.length && !extend()){ st.i = st.seq.length-1; st.done = true; st.t1 = Date.now(); }
  save(); render();
  goPractice();
}

// A filled-in table in words: "Goldfish: 7; Turtle: 9", with the column name when a row has more than one box.
function fillText(it, a){ let k = -1; return it.rows.map(r => { const c = r.map((x, j) => x === null ? (k++, [it.head[j], a[k]]) : null).filter(Boolean);
  return c.length ? `${r[0]}: ${c.map(([h, v]) => (c.length > 1 ? h + ' ' : '') + (typeof v === 'number' ? v.toLocaleString() : v || '?')).join(', ')}` : ''; }).filter(Boolean).join('; '); }
function shown(it, a){
  if (a == null || (Array.isArray(a) && !a.length)) return 'No answer';
  if (it.type === 'mc') return it.choices[a];
  if (it.type === 'multi') return a.map(j => it.choices[j]).join('; ');
  if (it.type === 'hot') return a.map(j => it.opts[j]).join(' / ');
  if (it.type === 'ebsr') return it.parts.map((p, k) => `Part ${'AB'[k]}: ${shown(p, a[k])}`).join(' · ');
  if (it.type === 'entry') return `${a} ${it.unit || ''}`.trim();
  if (it.type === 'write') return String(a);
  if (it.type === 'fill') return fillText(it, a);
  if (it.type === 'shade') return `${a.filter(Boolean).length} of ${it.parts} parts shaded`;
  if (it.type === 'match') return it.rows.map((r,j) => it.opts ? `${r[0]}: ${a[j]||'?'}` : `${r[0]} ${a[j]||'?'} ${r[1]}`).join(it.opts ? '; ' : ', ');
  if (it.type === 'drop') return it.text.replace(/\{(\d)\}/g, (m, k) => `[${a[k] || '?'}]`);
  if (it.type === 'drag') return dragText(it, a);
  if (it.type === 'plot') return 'Points plotted: ' + a.map(ptS).join(', ');
  if (it.type === 'bars'){ const V = barsVals(it, a); return it.cats.map((c, j) => it.given && it.given[j] != null ? null : `${c}: ${V[j]}`).filter(Boolean).join(', '); }
}
function key(it){
  if (it.type === 'mc') return it.choices[it.answer];
  if (it.type === 'multi') return it.answer.map(j => it.choices[j]).join('; ');
  if (it.type === 'hot') return it.answer.map(j => it.opts[j]).join(' / ');
  if (it.type === 'ebsr') return it.parts.map((p, k) => `Part ${'AB'[k]}: ${key(p)}`).join(' · ');
  if (it.type === 'entry') return `${it.frac || it.shownAns ? (it.shownAns || it.answer) : it.answer.toLocaleString()} ${it.unit || ''}`.trim();
  if (it.type === 'fill') return fillText(it, it.answer);
  if (it.type === 'shade') return `${it.answer} of ${it.parts} parts shaded`;
  if (it.type === 'match') return it.rows.map((r,j) => it.opts ? `${r[0]}: ${it.answer[j]}` : `${r[0]} ${it.answer[j]} ${r[1]}`).join(it.opts ? '; ' : ', ');
  if (it.type === 'drop') return it.text.replace(/\{(\d)\}/g, (m, k) => `[${it.answer[k]}]`);
  if (it.type === 'drag') return dragText(it, it.answer);
  if (it.type === 'bars') return it.cats.map((c, j) => it.given && it.given[j] != null ? null : `${c}: ${it.answer[j]}`).filter(Boolean).join(', ');
  if (it.type === 'plot') return it.answer.shape ? `Any ${SHAPE_NM[it.answer.shape]}${it.answer.area != null ? ` with an area of ${it.answer.area} square units` : ''}${it.answer.perim != null ? ` with a perimeter of ${it.answer.perim} units` : ''}, such as the one with corners ${it.answer.pts.map(ptS).join(', ')}` : it.answer.line ? `Any two points on the line, such as ${it.answer.ex.map(ptS).join(' and ')}` : it.answer.pts.map(ptS).join(', ');
}

// The checklist under a written answer. On a child's own sign-in it stays locked until a parent opens it.
function wpBox(it, lock){
  const m = (st.wp || {})[it.id], blank = !String(st.ans[it.id] || '').trim();
  return `<fieldset class="wpbox" data-wp="${esc(it.id)}"><legend>Checklist for a strong answer</legend>
    <p class="note">${blank ? 'Nothing was written, so there is nothing to score.' : lock ? 'A parent scores this answer. Parent: tap the button, then tick each line the answer really does.' : 'Parent: tick each line the answer really does. Each line is 1 point.'}</p>
    ${!blank && lock ? '<p style="margin:0 0 8px"><button type="button" class="sun small" data-wpopen>A parent is here to score</button></p>' : ''}
    ${it.rubric.map((x, j) => `<label><input type="checkbox" data-j="${j}"${m && m[j] === 1 ? ' checked' : ''}${blank || lock ? ' disabled' : ''}><span>${esc(x)}</span></label>`).join('')}
    ${blank || lock ? '' : `<label class="wpnone"><input type="checkbox" data-none${m && !m.includes(1) ? ' checked' : ''}><span>None of these yet (0 points)</span></label>`}
    <p class="wppts" role="status"></p></fieldset>`;
}
function wpBind(list){
  const app = document.getElementById('app'), sum = document.getElementById('wpsum'); if (!list.length) return;
  const can = list.filter(i => String(st.ans[i.id] || '').trim());
  // A blank answer earns no points; it counts as checked once the parent has scored another answer.
  const paint = () => { const t = wpSum(list), left = can.filter(i => !(st.wp || {})[i.id]).length;
    sum.innerHTML = !can.length ? '<b>Written answers</b><span>None were written.</span>'
      : `<b>Written answers: ${t.n ? `${t.got} of ${t.max} points` : 'not scored yet'}</b><span>${t.n ? 'Parent-scored, not part of the score above.' : 'A parent can score them with the checklist.'}${left && t.n ? ` ${left} still to check.` : ''}</span>${left ? `<button type="button" class="linkbtn" id="wpgo">${t.n ? 'Keep scoring' : 'Score them now'}</button>` : ''}`;
    const go = document.getElementById('wpgo'); if (go) go.onclick = () => { const i = can.find(i => !(st.wp || {})[i.id]), el = i && app.querySelector(`[data-wp="${i.id}"]`); if (el){ el.closest('section').scrollIntoView({ behavior: 'smooth', block: 'start' }); const f = el.querySelector('input:not(:disabled),button'); if (f) f.focus({ preventScroll: true }); } };
    app.querySelectorAll('[data-wp]').forEach(f => { const m = (st.wp || {})[f.dataset.wp]; f.querySelector('.wppts').textContent = m && String(st.ans[f.dataset.wp] || '').trim() ? `Parent score: ${m.filter(x => x === 1).length} of ${m.length} points` : ''; }); };
  app.querySelectorAll('[data-wp]').forEach(f => { const id = f.dataset.wp, it = list.find(i => i.id === id), boxes = [...f.querySelectorAll('[data-j]')], none = f.querySelector('[data-none]');
    const put = m => { st.wp = { ...(st.wp || {}) }; if (m) st.wp[id] = m; else delete st.wp[id];
      const any = can.some(i => st.wp[i.id]); list.filter(i => !can.includes(i)).forEach(i => { if (any) st.wp[i.id] = i.rubric.map(() => 0); else delete st.wp[i.id]; });
      wpSave(list); paint(); };
    boxes.forEach(b => b.onchange = () => { const m = boxes.map(x => x.checked ? 1 : 0); if (none) none.checked = false; put(m.includes(1) ? m : null); });
    if (none) none.onchange = () => { boxes.forEach(b => b.checked = false); put(none.checked ? it.rubric.map(() => 0) : null); };
    const op = f.querySelector('[data-wpopen]'); if (op) op.onclick = () => { st.wpOpen = 1; const y = f.getBoundingClientRect().top; report(); const g = [...app.querySelectorAll('[data-wp]')].find(x => x.dataset.wp === id); if (g){ window.scrollBy(0, g.getBoundingClientRect().top - y); const c = g.querySelector('input:not(:disabled)'); if (c) c.focus({ preventScroll: true }); } }; });
  paint();
}
/* ===== Lost Points Report (Nick, 2026-12-23): why each point was lost on a full-length state-style test =====
   1. During the test the device notes, per question: time on screen, whether the answer was changed, and whether an
      earlier answer was right. These notes (st.sig) stay on the device.
   2. When the test ends, each lost point gets one possible reason (blank, changed, fast, format, late, slip) and each of
      the most-missed skills gets two new, plain, untimed questions: the re-check.
   3. Only a skill answered right twice on the re-check counts as known, and only then is the reason used. Two misses =
      not learned yet, one of each = not sure. So the reason is tested, not guessed from the clock alone.
   The account gets totals per reason and skill plus the re-check question ids (owl.lp.<kid>.s), never answers or times.
   Pilot: math, grades 3-8, Florida, Texas and Massachusetts, on a paid plan. */
const LP_STATES = ['FL', 'TX', 'MA'], LP_SKILLS = 5, LP_DAYS = 7, LP_IDLE = 180000;
const LP_WHY = {
  learn: ['Not learned yet', 'Start with the lesson, then a practice set. Extra tests will not fix these.'],
  fast: ['Knew it, but answered very fast', 'Before pressing Next, read the question once more and ask, "Did I answer what it asked?"'],
  chg: ['Knew it, but changed a right answer', 'Change an answer only after finding the mistake in the first one.'],
  slip: ['Knew it, but slipped', 'Nothing else stood out. Write the steps on scratch paper and check the last one.'],
  fmt: ['Knew it, but lost it on the question format', 'Practice questions with tables, drop-downs, several answers and two parts.'],
  late: ['Knew it, but lost it near the end', 'Scores dipped in the last part of the test. Take a short stretch break, and build up to full-length tests.'],
  blank: ['Knew it, but left it blank', 'Watch the clock, use Review before finishing, and answer every question, even with a best guess.'],
  unsure: ['Not sure yet', 'One re-check question right and one wrong. A practice set will show which it is.'],
  nc: ['Not checked', 'The re-check covers the skills that lost the most points.']
};
const LP_CARE = ['fast', 'chg', 'slip'];
const lpPts = n => `${n} point${n === 1 ? '' : 's'}`;
const lpOn = (k, subj = st.subject, g = st.grade) => !!k && subj === 'math' && +g >= 3 && +g <= 8 && LP_STATES.includes(k.state || 'FL') && family(subj);
const lpAll = kid => { try { return JSON.parse(localStorage.getItem(`owl.lp.${kid}.s`)) || {}; } catch(e){ return {}; } };
const lpTrim = o => Object.fromEntries(Object.keys(o).sort((a, b) => a - b).slice(-12).map(t => [t, o[t]]));
function lpPut(kid, t0, r){ const o = lpAll(kid), key = `owl.lp.${kid}.s`; o[t0] = { ...r, at: Date.now() }; try { localStorage.setItem(key, JSON.stringify(lpTrim(o))); syncMark(key); } catch(e){} }
// What the child did on each question. Time counts only while the question is on screen, 3 minutes at most per look.
let sigNow = null;
const sigOn = () => !!st && st.started && !st.done && !st.pre && !st.preview && st.mode === 'full' && lpOn(kidById(st.kid));
const sigOf = id => { const s = st.sig = st.sig || {}; return s[id] = s[id] || { ms: 0 }; };
function sigAns(it){
  if (!it || !sigOn()) return; const a = st.ans[it.id]; if (!hasAns(it, a)) return;
  const g = sigOf(it.id), v = JSON.stringify(a); if (g.l === v) return;
  if (g.l !== undefined) g.c = (g.c || 0) + 1;
  g.l = v; if (credit(it, a)[0] === (it.points || 1)) g.r = 1; else g.w = 1;
}
function sigFlush(){ const s = sigNow; sigNow = null; if (!s || s.st !== st || !byId[s.id]) return; sigAns(byId[s.id]); sigOf(s.id).ms += Math.min(LP_IDLE, Date.now() - s.t); }
function sigStart(it){ if (sigOn() && !document.hidden) sigNow = { st, id: it.id, t: Date.now() }; }
document.addEventListener('visibilitychange', () => { if (document.hidden){ if (sigNow){ sigFlush(); save(); } } else if (sigOn() && !st.partAsk && !st.pz && items && items[st.i] && document.querySelector('#app .tq')) sigStart(items[st.i]); });
const lpPlain = it => it.type === 'mc' || (it.type === 'entry' && !it.eqn && !it.rule && !it.expr);
const lpTopic = it => topicsFor().find(t => TOPICS.match(t, it));
// Very fast = less time than a quick read of the question takes, or far under the child's own usual time.
const lpFast = (it, ms, med) => ms > 0 && (ms < 3000 + String(it.stem || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length * 250 || (ms < med * .3 && ms < 20000));
function lpBuild(k, res){
  if (!lpOn(k) || st.mode !== 'full' || st.preview || !st.sig || lpAll(k.id)[st.t0]) return;
  const S = st.sig, ms = res.map(r => (S[r.it.id] || {}).ms || 0).filter(Boolean).sort((a, b) => a - b), med = ms[ms.length >> 1] || 0;
  const cut = Math.floor(res.length * .75), share = l => l.reduce((s, r) => s + r.pt, 0) / Math.max(1, l.reduce((s, r) => s + r.mx, 0));
  const dip = res.length >= 20 && share(res.slice(0, cut)) - share(res.slice(cut)) >= .15;
  const tag = (r, i) => { const g = S[r.it.id] || {}; return !begun(r.a) ? 'blank' : g.r && g.c ? 'chg' : lpFast(r.it, g.ms || 0, med) ? 'fast' : !lpPlain(r.it) ? 'fmt' : dip && i >= cut ? 'late' : 'slip'; };
  const by = {}, ch = [0, 0]; let lost = 0, nc = 0, fast = 0;
  res.forEach((r, i) => { const g = S[r.it.id] || {}; if (r.ok){ if (g.c && g.w) ch[1]++; return; }
    const w = tag(r, i), n = r.mx - r.pt, t = lpTopic(r.it); lost += n; if (g.r && g.c) ch[0]++; if (w === 'fast') fast++;
    if (!t){ nc += n; return; } const x = by[t.id] = by[t.id] || { t, n: 0, p: {}, m: [] }; x.n += n; x.p[w] = (x.p[w] || 0) + n; x.m.push(r.it); });
  const used = new Set(st.seq), sk = {};
  for (const x of Object.values(by).sort((a, b) => b.n - a.n)){ const q = Object.keys(sk).length < LP_SKILLS ? lpPick(x, used) : [];
    if (q.length < 2) nc += x.n; else { q.forEach(id => used.add(id)); sk[x.t.id] = { n: x.n, p: x.p, q }; } }
  if (!Object.keys(sk).length) return;
  lpPut(k.id, st.t0, { b: bankKey(), t1: st.t1, lost, nc, sk, ch, fast });
  try { localStorage.setItem(`owl.lprv.${k.id}`, JSON.stringify(st)); } catch(e){}   // this device only: reopens the test's explanations after the re-check
}
// Two new plain questions on the same skill: same standard and close in difficulty to the missed ones, one typed and one multiple choice when possible.
function lpPick(x, used){
  const code = it => (it.align || {})['FL-BEST'] || Object.values(it.align || {})[0], codes = new Set(x.m.map(code)), d = x.m.reduce((s, i) => s + (i.diff || 2), 0) / x.m.length, seen = seenGet();
  const pool = topicPool(x.t).filter(it => lpPlain(it) && !used.has(it.id) && !x.m.some(m => sameStory(m, it))), out = [];
  const cost = it => (seen.has(it.id) ? 40 : 0) + (codes.has(code(it)) ? 0 : 10) + Math.abs((it.diff || 2) - d) * 3 + (out[0] ? (out[0].type === it.type ? 2 : 0) + (stemFam(out[0]) === stemFam(it) || sameStory(out[0], it) ? 5 : 0) : 0);
  while (out.length < 2){ const c = pool.filter(it => !out.includes(it)).map(it => [cost(it), Math.random(), it]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0]; if (!c) break; out.push(c[2]); }
  return out.map(it => it.id);
}
// A skill practiced since the test can no longer show what the child knew on test day, so the re-check leaves it out.
const lpLive = (kid, r) => Object.keys(r.sk).filter(id => !(fam.hist[kid] || []).some(x => x.t0 > r.t1 && (x.mode === 'topic:' + id || (x.mode === 'daily' && x.tops && x.tops[id]))));
const lpOpen = (kid, r) => !!r && !r.done && Date.now() - r.t1 < LP_DAYS * 864e5 && lpLive(kid, r).length > 0;
const lpLast = (k, subj) => { const o = lpAll(k.id), t = Object.keys(o).filter(t => o[t].b === SUBJ[subj].pre + k.grade).sort((a, b) => b - a)[0]; return t ? { t0: +t, r: o[t] } : null; };
function startRecheck(kid, t0){
  const r = lpAll(kid)[t0], b = r && Object.keys(SUBJ).find(s => SUBJ[s].pre + r.b.slice(SUBJ[s].pre.length) === r.b && s === 'math'); if (!b || !lpOpen(kid, r)) return;
  resumeAsk = false; st = fresh(r.b.slice(SUBJ[b].pre.length), kid, b); st.mode = 'recheck'; setup(st.grade);
  const ids = lpLive(kid, r).filter(id => r.sk[id].q.every(q => byId[q])); if (!ids.length) return;
  st.preview = pvFor(kid); st.started = true; jotReset(); st.lp = t0; st.t0 = Date.now(); st.tl = null; tlReset();
  st.seq = [0, 1].flatMap(j => ids.map(id => r.sk[id].q[j])); save();
  if (curView() === 'family') practiceOn(true); render(); goPractice();
}
function lpSum(r){
  const o = {}, add = (w, n) => { if (n) o[w] = (o[w] || 0) + n; }; add('nc', r.nc);
  for (const [id, s] of Object.entries(r.sk)){ const v = (r.res || {})[id];
    if (v === undefined) add('nc', s.n); else if (v === 0) add('learn', s.n); else if (v === 1) add('unsure', s.n);
    else for (const [w, n] of Object.entries(s.p)) add(w === 'late' && r.rest === 0 ? 'slip' : w, n); }   // no rest before the re-check: it can't show that tiredness was the reason
  return o;
}
const lpNames = (r, v) => Object.keys(r.sk).filter(id => (r.res || {})[id] === v).map(id => (TOPICS[r.b] || []).find(t => t.id === id)).filter(Boolean);
function lpHtml(k, r){
  const o = lpSum(r), knew = Object.keys(o).filter(w => !['learn', 'unsure', 'nc'].includes(w)), kn = knew.reduce((s, w) => s + o[w], 0), care = LP_CARE.reduce((s, w) => s + (o[w] || 0), 0), chk = r.lost - (o.nc || 0), nk = esc(k.nick);
  const order = ['learn', ...knew.sort((a, b) => o[b] - o[a]), 'unsure', 'nc'].filter(w => o[w]), learn = lpNames(r, 0), half = lpNames(r, 1);
  const list = (l, w) => l.length ? `<div class="lpfix"><p class="plab">${w}</p>${l.map(t => `<button type="button" class="ghost small" data-do="topic" data-id="${esc(k.id)}" data-s="math" data-g="${esc(r.b)}" data-t="${esc(t.id)}">📘 ${esc(t.name)}</button>`).join('')}</div>` : '';
  return `<p>${kn ? `<b>${kn} of the ${lpPts(chk)} we checked</b> ${kn === 1 ? 'was' : 'were'} on skills ${nk} already knows.` : !learn.length ? `The re-check has no clear answer yet for the ${lpPts(chk)} we checked: on ${half.length === 1 ? 'this skill' : 'each of these skills'}, ${nk} got one question right and one wrong.` : `None of the ${lpPts(chk)} we checked ${chk === 1 ? 'was' : 'were'} on a skill ${nk} already knows, so lessons will help most.`}</p>
    <ul class="lprows">${order.map(w => `<li class="${w === 'learn' ? 'lo' : w === 'unsure' || w === 'nc' ? 'gr' : 'kn'}"><b class="lpn">${o[w]}</b><span><b>${LP_WHY[w][0]}</b><small>${LP_WHY[w][1]}</small></span></li>`).join('')}</ul>
    ${care ? `<p class="note"><b>Signs of carelessness: ${lpPts(care)}.</b> These are points on known skills that were answered very fast, changed from right to wrong, or slipped.${r.ch[1] ? ` Changing answers is not bad: ${r.ch[1]} change${r.ch[1] === 1 ? '' : 's'} turned a wrong answer into a right one.` : ''}</p>` : ''}
    ${list(learn, 'Teach these first')}${list(half, learn.length ? 'Then practice these' : 'Practice these next')}
    <p class="note"><small>An Owlmark estimate from two questions per skill, not an official score. Two right answers can still be luck, so use this as a guide.</small></p>`;
}
// Kids see what they showed they can do and what to learn next, not the list of slips.
function lpKid(r){ const y = lpNames(r, 2), n = [...lpNames(r, 0), ...lpNames(r, 1)], li = l => l.map(t => esc(t.name)).join(', ');
  return `${y.length ? `<p>⭐ <b>You know this:</b> ${li(y)}. Next time, slow down and check your answer.</p>` : ''}${n.length ? `<p>💪 <b>Work on next:</b> ${li(n)}.</p>` : ''}`; }
function lpAsk(k, r, btn){
  const n = lpLive(k.id, r).length, kv = !!fam.kidMode;
  return `<h3>${kv ? 'Quick re-check' : 'Why were points lost?'}</h3>
    <p>${kv ? `Try ${n * 2} new questions on skills you missed. No clock and no score. Show what you know!` : `${esc(k.nick)} lost ${lpPts(r.lost)} on the full test. A ${n * 2}-question re-check, with no timer, shows which were on skills ${esc(k.nick)} already knows and which still need teaching.`}</p>
    ${kv ? '' : `<p class="note"><b>Noticed during the test:</b> ${r.fast ? `${r.fast} missed question${r.fast === 1 ? ' was' : 's were'} answered very fast` : 'no missed question was answered very fast'}, and ${r.ch[0] ? `${r.ch[0]} right answer${r.ch[0] === 1 ? ' was changed to a wrong one' : 's were changed to wrong ones'}` : 'no right answer was changed to a wrong one'}.</p>`}
    <p class="note">${kv ? 'Take a break first. Tomorrow is a good day for it.' : `Best after a break, later today or tomorrow, and before practicing these skills. Open until ${fmtDate(r.t1 + LP_DAYS * 864e5)}.`}</p>
    <div class="row-b">${btn}</div>`;
}
function lpCard(k, subj){
  if (!lpOn(k, subj, k.grade)) return ''; const l = lpLast(k, subj); if (!l) return '';
  if (l.r.done === 1) return `<div class="asec lp"><h3>${fam.kidMode ? 'What your re-check showed' : 'Lost Points Report'}</h3>${fam.kidMode ? lpKid(l.r) : `<p class="note">Full test on ${fmtDate(l.r.t1)}, ${lpPts(l.r.lost)} lost</p>${lpHtml(k, l.r)}`}</div>`;
  return lpOpen(k.id, l.r) ? `<div class="asec lp">${lpAsk(k, l.r, `<button class="sun" type="button" data-do="recheck" data-id="${esc(k.id)}" data-s="${subj}" data-t="${l.t0}">🔎 Start the re-check</button>`)}</div>` : '';
}
function lpReport(){
  const k = kidById(st.kid), r0 = k && lpAll(k.id)[st.lp], app = document.getElementById('app'); if (!r0){ st = fresh(st.grade, st.kid); save(); render(); return; }
  const ok = id => correct(byId[id], st.ans[id]); let r = r0;
  if (!r.done){ const res = {}; for (const [id, s] of Object.entries(r.sk)) if (s.q.every(q => st.seq.includes(q))) res[id] = s.q.filter(ok).length;
    r = { ...r, res, done: 1, rest: st.t0 - r.t1 >= 18e5 ? 1 : 0 };
    if (!st.preview){ lpPut(k.id, st.lp, r); seenAdd(st.seq); } }
  let old = null; try { old = JSON.parse(localStorage.getItem(`owl.lprv.${k.id}`)); } catch(e){} if (!old || old.t0 !== st.lp || st.preview) old = null;
  const home = `<a class="btn sun" href="${fam.kidMode ? '#family' : '#child/' + esc(k.id)}">${fam.kidMode ? '🏠 Back to my page' : `See ${esc(k.nick)}'s progress`}</a>`;
  app.innerHTML = `<h3>${fam.kidMode ? 'Re-check done!' : `Lost Points Report · ${gname(st.grade)} math`}</h3><section class="rbox lp">${fam.kidMode ? lpKid(r) : lpHtml(k, r)}</section>
    <section class="rbox"><h3>Re-check questions</h3><p class="note" style="margin-top:-4px">Tap a question to see how to solve it.</p><div class="review">${st.seq.map((id, j) => { const it = byId[id], y = ok(id);
      return `<details class="rv"><summary><h3><span>${j + 1}.</span> <span class="tag ${y ? 'y' : 'n'}">${y ? 'Correct' : 'Not yet'}</span> <small>${esc((lpTopic(it) || {}).name || itemSkill(it))}</small></h3></summary><p><b>Question:</b> ${escLn(it.stem)}</p>${it.fig ? `<div class="fig">${figs[it.fig.k](it.fig)}</div>` : ''}<p><b>${fam.kidMode ? 'Your answer' : 'Answer given'}:</b> ${escB(shown(it, st.ans[id]))}</p>${y ? '' : `<p><b>Correct answer:</b> ${escB(key(it))}</p>`}<div class="wbox" data-rdbox><b>How to solve it:</b> ${colWork(it) || whyHtml(it.why)}<p class="rdrow">${rdBtn()}</p></div></details>`; }).join('')}</div></section>
    <div class="nav2">${old ? '<button class="ghost" id="lpold" type="button">See the explanations from the full test</button>' : ''}${home}</div>`;
  const b = document.getElementById('lpold'); if (b) b.onclick = () => { st = old; save(); render(); goPractice(); };
  app.querySelectorAll('[data-do=topic]').forEach(b => b.onclick = () => { const g = st.grade; st = fresh(g, k.id, 'math'); save(); setup(g); const id = b.dataset.t; lessonOf(id) ? showLesson(id, () => startTopic(id)) : startTopic(id); });
}
// Test results of a child who is no longer on this device are not kept.
function lpClean(all){ try { Object.keys(localStorage).filter(x => /^owl\.lprv\./.test(x) && (all || !kidById(x.slice(9)))).forEach(x => localStorage.removeItem(x)); } catch(e){} }

// One set of words for a test score, on the report and on the test-ready path, in every subject.
const bandOf = p => p >= 80 ? 'Ready' : p >= 60 ? 'On track' : p >= 40 ? 'Getting there' : 'Needs support';
function report(){
  const all = items.map(it => { const a = st.try1 && st.try1[it.id] !== undefined ? st.try1[it.id] : st.ans[it.id], [pt, mx] = credit(it, a); return { it, a, ok: pt === mx, pt, mx }; }), res = all.filter(r => !r.it.stretch && r.it.type !== 'write'), wres = all.filter(r => r.it.type === 'write'), sres = all.filter(r => r.it.stretch);
  const got = res.reduce((s, r) => s + r.pt, 0), tot = res.reduce((s, r) => s + r.mx, 0), pct = Math.round(got / Math.max(1, tot) * 100), ptsNote = tot !== res.length;
  const band = pct >= 80 ? [bandOf(pct), 'Strong work across the board. Keep skills fresh with a full-length test.']
    : pct >= 60 ? [bandOf(pct), 'Solid in most areas. Focus practice on the skills listed below.']
    : pct >= 40 ? [bandOf(pct), 'Some skills are clicking. Short daily practice on the skills below will help most.']
    : [bandOf(pct), `Start with the explanations below${fam.kidMode ? '' : ' together'}, then try a few questions a day.`];
  // Topic sets: talk about this one skill, not the whole test.
  const tpName = st.mode === 'topic' && topicOf() ? topicOf().name : '', kid0 = kidById(st.kid) && !fam.kidMode ? kidById(st.kid).nick : '';
  if (st.daily){ const who = kidById(st.kid) && !fam.kidMode ? kidById(st.kid).nick : 'You', tg = who === 'You' ? '' : ' together';
    band.splice(0, 2, ...(pct === 100 ? ['Perfect day', `${who} did today's 10 minutes and got every question right. Come back tomorrow to keep the streak going.`]
      : pct >= 80 ? ['Great day', `${who} did today's 10 minutes and got most of them right. Come back tomorrow to keep the streak going.`]
      : pct >= 50 ? ['Good work', `${who} did today's 10 minutes. Look at the missed questions below${tg}; tomorrow's mix brings those skills back.`]
      : ['Keep going', `Today's skills were tricky. Read the explanations below${tg}. Tomorrow's mix brings them back with easier questions first.`])); }
  if (tpName && topicOf().sim){ // one investigation covers several skills, so nothing is "mastered" here
    band.splice(0, 2, ...(pct >= 80 ? ['Great work', `${kid0 ? kid0 + ' used' : 'You used'} the data well. Try another simulation.`]
      : pct >= 60 ? ['Good work', `Look at the missed questions below${kid0 ? ' together' : ''}. For each one, find the row of the data table that answers it.`]
      : ['Keep going', `Read the explanations below${kid0 ? ' together' : ''}, then run the trials again and change one setting at a time.`]));
  } else if (tpName){
    // The label follows the dashboard's rule (skillStatus): a topic is mastered at 80% or more over ALL of its scored practice,
    // with at least 8 scored questions. A beta report (2026-12-27) had "Almost mastered" here at 8 of 9 while the dashboard
    // counted the topic as mastered and offered its certificate. The topic's name is printed as written (it can hold names
    // such as Athens and Rome), never lowercased.
    const kT = kidById(st.kid), who = kT && !fam.kidMode ? kT.nick : 'You', me = who === 'You', tg = me ? '' : ' together', nMiss = res.filter(r => !r.ok).length;
    const row = kT ? skillStatus({ grade: st.grade }, st.subject, (fam.hist[kT.id] || []).filter(x => x.t0 !== st.t0)).find(x => x.t.id === topicOf().id) : null;
    const cOk = (row ? row.ok : 0) + got, cN = (row ? row.n : 0) + tot, cum = Math.round(cOk / Math.max(1, cN) * 100), mast = pct >= 80 && cum >= 80 && cN >= 8;
    band.splice(0, 2, ...(pct === 100 && mast ? ['Mastered', `${who} got every question right. ${tpName} is mastered! Pick a new topic or keep going with this week's plan.`]
      : mast ? ['Mastered', `${who} ${me ? 'have' : 'has'} this topic down: ${tpName}. Look at the missed question${nMiss === 1 ? '' : 's'} below${tg}, then pick a new topic or keep going with this week's plan.`]
      : pct >= 80 ? ['Almost mastered', `A strong set on this topic: ${tpName}. ${cN < 8 ? 'A topic is marked mastered after at least 8 scored questions with 80% or more right. One more set like this should do it.' : `Over all of the practice on this topic, ${me ? 'you are' : who + ' is'} at ${cum}% (${cOk} of ${cN} points). 80% or more makes it mastered, and sets like this one will get it there.`}`]
      : pct >= 60 ? ['Practicing', `${who} ${me ? 'are' : 'is'} still learning this topic: ${tpName}. Review the lesson and try this set again in a day or two.`]
      : ['Needs help', `${tpName} is still new for ${me ? 'you' : who}. Read the lesson${tg}, then try the set again.`]));
  }
  const mins = Math.max(1, Math.round((st.t1 - st.t0) / 60000));
  const lvNow = levels(st.seq, st.ans);
  const byCat = Object.keys(cats).map(c => { const r = res.filter(x => x.it.cat === c); return { c, n: r.reduce((s, x) => s + x.mx, 0), ok: r.reduce((s, x) => s + x.pt, 0), lv: lvNow[c] || 2 }; }).filter(b => b.n);
  const miss = res.filter(r => !r.ok);
  const kid = kidById(st.kid);
  if (st.seenAt !== st.t0 && !st.preview){ st.seenAt = st.t0; seenAdd(st.seq); if (st.planDay){ const sv = plGet(); if (sv){ sv.done[st.planDay] = Date.now(); plSet(sv); } } save(); }
  if (kid && st.saved !== st.t0 && !st.preview){
    lpBuild(kid, res); st.saved = st.t0; save();
    const rec = { kid: kid.id, t0: st.t0, t1: st.t1, grade: st.grade, test: bank.short, subj: st.subject, mode: modeKey(), got, n: tot,
      cats: Object.fromEntries(byCat.map(b => [b.c, [b.ok, b.n, b.lv]])), mk: mistakeKinds(miss), tops: (ts => res.reduce((o, r) => { const t = ts.find(t => TOPICS.match(t, r.it)); if (t){ const v = o[t.id] = o[t.id] || [0, 0]; v[1] += r.mx; v[0] += r.pt; } return o; }, {}))(topicsFor()), missed: [...new Set(miss.map(r => r.it.align['FL-BEST'] || Object.values(r.it.align || {})[0]).filter(Boolean))].sort(),
      skills: res.reduce((o, r) => { const c = (r.it.align || {})['FL-BEST'] || Object.values(r.it.align || {})[0]; if (c) { const v = o[c] = o[c] || [0, 0]; v[1] += r.mx; v[0] += r.pt; } return o; }, {}) };
    apiCall('/api/results', 'POST', rec).then(loadFam).catch(x => { const n = document.getElementById('savenote');
      if ((sendLater(x) || x.status === 404) && unsentSet([...unsentGet(), rec])){ (fam.hist[kid.id] = fam.hist[kid.id] || []).push(rec); if (n) n.textContent = x.status === 403 || x.status === 404 ? `Someone else is signed in on this browser now. This result is kept on this device and goes to ${kid.nick}'s account the next time ${kid.nick} or a parent signs in here.` : UNSENT_NOTE; return; }
      st.saved = null; save(); if (n) n.textContent = 'We could not save this result. Check your connection and reload the page to try again.'; });
  }

  // Analysis: skill-area levels, benchmark breakdown, comparison with the last try, pacing, earned stickers.
  // Skills waiting for a re-check keep their answers closed until it is done, so the re-check stays fair.
  const lpR = kid && !st.preview && st.mode === 'full' ? lpAll(kid.id)[st.t0] : null, lpWait = !!lpR && lpOpen(kid.id, lpR), held = r => lpWait && !r.ok && !!lpR.sk[(lpTopic(r.it) || {}).id];
  const prevH = kid ? (fam.hist[kid.id] || []).filter(x => x.t0 !== st.t0) : [];
  const prev = prevH.filter(x => x.grade === st.grade && x.test === bank.short && x.mode === modeKey()).pop();
  // Topic practice counts toward the day's 10 minutes (tenDays); say so when this result is what completes it or adds to it.
  const tenNow = !!kid && !st.preview && st.mode === 'topic' && !st.daily && family(st.subject) && tenDays([...prevH, { t0: st.t0, t1: st.t1, grade: st.grade, test: bank.short, subj: st.subject, mode: modeKey(), n: tot }], st.subject, Date.now() - 2 * 864e5).has(dToday());
  const ranked = byCat.filter(b => b.n).map(b => ({ ...b, p: Math.round(b.ok / b.n * 100) })).sort((a, b) => a.p - b.p);
  const focus = ranked.filter(b => b.p < 80).slice(0, 2);
  const bench = {};
  res.forEach(r => { const c = itemSkill(r.it), x = bench[c] || (bench[c] = { c, cat: r.it.cat, ok: 0, n: 0, ex: null, ms: [] }); x.n++; if (r.ok) x.ok++; else { const ex = (r.it.heard ? 'Heard: ' + r.it.heard : r.it.stem).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); if (!x.ex) x.ex = ex; x.ms.push(ex); } });
  const weakB = Object.values(bench).filter(b => b.ok < b.n).sort((a, b) => (a.ok / a.n) - (b.ok / b.n) || a.c.localeCompare(b.c));
  const pace = timed() ? { per: (st.t1 - st.t0) / 60000 / items.length, target: testMinutes() / items.length } : null;
  const wchk = wres.filter(r => (r.it.rubric || []).length).map(r => r.it), wlock = fam.kidMode && !st.wpOpen;
  const wAny = wchk.some(i => String(st.ans[i.id] || '').trim());
  if (kid && !st.preview && wAny){
    waPut(kid, wres, `${gname(st.grade)} ${prof || !ccMode() ? tinfo('short') : SUBJ[st.subject].name} · ${st.mode === 'full' ? 'Full-length practice' : st.mode === 'weekly' ? 'Weekly practice' : st.mode === 'topic' ? (st.daily ? 'Daily 10 minutes' : 'Topic practice' + (topicOf() ? ': ' + topicOf().name : '')) : 'Quick sample'}`);
    // Ticks a parent made on the dashboard show here too, when this device has none of its own.
    const w = waGet(kid.id, st.t0); if (w && !Object.keys(st.wp || {}).length && w.q.some(x => x.m)){ st.wp = {}; w.q.forEach(x => { if (x.m) st.wp[x.id] = x.m; }); wchk.forEach(i => { if (!String(st.ans[i.id] || '').trim()) st.wp[i.id] = i.rubric.map(() => 0); }); }
  }
  const newBadges = kid && !st.preview ? (() => { const before = earned(prevH, kid), cur = { t0: st.t0, t1: st.t1, grade: st.grade, test: bank.short, subj: st.subject, mode: modeKey(), got, n: tot, cats: Object.fromEntries(byCat.map(b => [b.c, [b.ok, b.n]])), missed: [] }; const after = earned([...prevH, cur], kid); return badgesOf(stkList([...prevH, cur], kid)).filter(b => after.has(b[0]) && !before.has(b[0])); })() : [];

  app.innerHTML = `
    ${kid ? `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 10px"><p class="note" id="savenote" style="margin:0">${st.preview ? `👀 <b>Parent preview.</b> This result was not saved, and ${esc(kid.nick)}'s scores, plan and skills did not change.` : unsentGet().some(x => x.kid === kid.id && x.t0 === st.t0) ? UNSENT_NOTE : fam.kidMode ? 'Saved to your account.' : `Saved to ${esc(kid.nick)}'s account.`}</p><a class="btn sun" href="${fam.kidMode ? '#family' : '#child/' + esc(kid.id)}">${fam.kidMode ? '🏠 Back to my page' : `See ${esc(kid.nick)}'s progress`}</a></div>` : ''}
    <div class="rjump" role="group" aria-label="Go to a part of this report"><button type="button" data-rj="rpq">Question review</button><button type="button" data-rj="rpm">What this means</button>${weakB.length ? '<button type="button" data-rj="rps">Skills to practice next</button>' : ''}</div>
    <h3>${fam.kidMode ? 'Your score report' : 'Parent score report'} · ${gname(st.grade)} ${esc(prof || !ccMode() ? tinfo('short') : SUBJ[st.subject].name /* Star is Florida's K-2 test */)} · ${st.mode==='full' ? 'Full-length practice' : st.mode === 'weekly' ? 'Weekly practice' : st.mode === 'topic' ? (st.daily ? 'Daily 10 minutes' : (topicOf() && topicOf().sim ? 'Simulation practice: ' : 'Topic practice: ') + esc(topicOf() ? topicOf().name : '')) : 'Quick sample'}</h3>
    <div class="score">
      <div><div class="big">${got}/${tot}</div><p class="bigu">${ptsNote ? 'points' : `question${tot === 1 ? '' : 's'} right`}</p><span class="band-label">${band[0]}</span><p class="note" style="margin:0">${ptsNote ? `${got} of ${tot} points on ${res.length} question${res.length > 1 ? 's' : ''} (some are worth 2 points) · ${pct}%` : `${pct}% correct${wres.length ? ` on the ${res.length} question${res.length === 1 ? '' : 's'} scored by Owlmark` : ''}`}${wres.length ? `. Plus ${wres.length === 1 ? '1 written answer' : `${wres.length} written answers`} ${wchk.length ? 'for a parent to score' : 'to read together'}, not in this score` : ''}${st.mode === 'topic' ? '' : ` · ${mins} minute${mins>1?'s':''}`}</p>${(st.mode === 'weekly' && st.wq || st.mode === 'full') && !fam.kidMode ? `<p class="note" style="margin:4px 0 0"><b>How hard it was:</b> ${lvSay(st.seq)}. ${st.mode === 'full' && st.lvM ? 'Every child gets the same mix.' : 'The questions follow your child\'s level, so look at this and the score together.'}</p>` : ''}
        ${wchk.length ? '<div class="wpsum" id="wpsum" role="status"></div>' : ''}
        ${kid && !st.preview && wAny ? `<p class="note" style="margin:6px 0 0"><small>${kid.wsave ? `These written answers are saved to the family account for ${WA_DAYS} days, so a parent can also score them from the to-do list on the parent dashboard.` : `${fam.kidMode ? 'Parents: to' : 'To'} score from your own dashboard on any device, turn on "Save written answers" for ${esc(kid.nick)} under Account, Children.`}</small></p>` : ''}
        ${prev ? `<p class="note" style="margin:6px 0 0">Last time: ${pctOf(prev)}% · ${delta(pct - pctOf(prev))}</p>` : ''}</div>
      <div><p>${band[1]}</p>
        <div class="cats">${byCat.map(b => { const p = b.n ? Math.round(b.ok/b.n*100) : 0, L = level(p), pc = prev && prev.cats && prev.cats[b.c]; return `<div class="cat"><span>${esc(tpName && byCat.length === 1 ? tpName : cats[b.c])} <em class="lv ${L[1]}">${L[0]}</em> ${st.mode === 'topic' ? '' : `<small class="wk">${LVL[b.lv]}</small>`}</span><span>${b.ok} of ${b.n}${pc && pc[1] && p !== Math.round(pc[0]/pc[1]*100) ? ' ' + delta(p - Math.round(pc[0]/pc[1]*100)) : ''}</span><div class="track"><i style="width:${b.ok/b.n*100}%"></i></div></div>`; }).join('')}</div>
      </div>
    </div>
    ${newBadges.length && family() ? `<div class="newstk"><h3>New ${stkW(kid, newBadges.length)} for ${fam.kidMode ? 'you' : esc(kid.nick)}!</h3><div class="stks">${newBadges.map(b => stickerChip(b, true)).join('')}</div></div>` : ''}
    ${lpWait ? `<section class="rbox lp">${lpAsk(kid, lpR, '<button class="sun" type="button" id="lpgo">🔎 Start the re-check</button><button class="linkbtn" type="button" id="lpskip">Skip it and show every explanation</button>')}</section>` : lpR && lpR.done === 1 ? `<section class="rbox lp"><h3>${fam.kidMode ? 'What your re-check showed' : 'Lost Points Report'}</h3>${fam.kidMode ? lpKid(lpR) : lpHtml(kid, lpR)}</section>` : ''}
    <section class="rbox" id="rpm"><h3>What this means</h3>
    <ul class="insights">
      ${ranked.length && ranked[ranked.length-1].p >= 80 ? `<li><b>Strongest area:</b> ${esc(cats[ranked[ranked.length-1].c])} (${ranked[ranked.length-1].p}%).</li>` : ''}
      ${weakB.length ? weakB.slice(0, 2).map(b => `<li><b>Focus on ${esc(b.c)}</b> (${b.ok} of ${b.n} right, for example: "${esc(b.ex.length > 70 ? b.ex.slice(0, 67) + '...' : b.ex)}")${fam.kidMode ? '' : `. At home: ${esc(homeTip(b.ms, b.cat))}`}</li>`).join('') : focus.map(b => `<li><b>Focus on ${esc(cats[b.c])}</b> (${b.p}%)${fam.kidMode ? '' : `. At home: ${esc(tipFor(b.c))}`}</li>`).join('')}
      ${!focus.length ? (bank.style === 'star' ? `<li>Every skill area is at 80% or higher. ${fam.kidMode ? 'Great work! Come back for another short practice soon.' : 'A short practice a few times a week keeps it that way.'}</li>` : '<li>Every skill area is at 80% or higher. Try a full-length test to build stamina for test day.</li>') : ''}
      ${pace ? `<li><b>Pacing:</b> about ${pace.per.toFixed(1)} minutes per question. The real test allows about ${pace.target.toFixed(1)}. ${pace.per > pace.target ? 'Practice working a little faster on easier questions.' : pace.per < pace.target / 3 && pct < 80 ? (fam.kidMode ? 'You finished quickly. Slow down and check each answer.' : 'Your child finished quickly. Encourage slowing down and checking work.') : 'That is a comfortable pace.'}</li>` : ''}
      ${sres.length ? `<li><b>Challenge questions:</b> ${esc(kid && !fam.kidMode ? kid.nick : 'You')} did so well that the test added ${sres.length} question${sres.length>1?'s':''} from ${gname(sres[0].it.stretch)} and got ${sres.filter(r => r.ok).length} right. These are not part of the score.</li>` : ''}
      ${tenNow ? `<li>✓ This practice counts as ${fam.kidMode ? 'your 10 minutes for today' : 'today’s 10 minutes'}.</li>` : ''}
      ${st.mode === 'topic' && !st.daily ? `<li>${topicOf() && topicOf().sim ? 'Try another simulation, or practice one skill at a time in the topic list.' : pct >= 80 ? 'This topic looks strong. Try another topic or a full-length test.' : 'Try another set on this topic in a day or two. Each set has new questions.'}</li>` : ''}
      ${st.mode === 'sample' ? '<li>This was a short sample. A full-length test gives a much clearer picture of each skill area.</li>' : ''}
    </ul></section>
    ${st.mode === 'sample' && !family() && !fam.kidMode ? upsell('Full-length tests') : ''}
    ${wres.map((r, wj) => `<section class="rbox"${wj ? '' : ' id="wpfirst"'}><h3>Written response (not in the score)</h3><p class="note">${esc(prof && prof.writeNote || 'Read the answer together and score it with the checklist. On test day, trained readers score this kind of answer with the state\'s own scoring guide, so these points are only a guide.')}</p>${r.it.pt ? `<details class="ptd"><summary>See the task: ${esc(psgOf(r.it.psg).title)}</summary>${passage(r.it.psg)}</details>` : ''}<p><b>Prompt:</b> ${escLn(r.it.stem)}</p><div style="white-space:pre-wrap;background:#f6fafb;color:#10262d;border-radius:12px;padding:12px 14px">${esc(String(st.ans[r.it.id] || '').trim() || 'No answer was written.')}</div><p class="note">${String(st.ans[r.it.id] || '').trim().split(/\s+/).filter(Boolean).length} words</p>${(r.it.rubric || []).length ? wpBox(r.it, wlock) : ''}${r.it.model ? `<details><summary>See a sample strong answer</summary><p style="white-space:pre-wrap">${esc(r.it.model)}</p></details>` : ''}</section>`).join('')}
    ${weakB.length ? `<section class="rbox" id="rps"><h3>Skills to practice next</h3><div class="scroll"><table class="hist"><thead><tr><th>Skill</th><th>Right</th><th>Example question missed</th></tr></thead><tbody>${weakB.map(b => `<tr><td><b>${esc(b.c)}</b><br><small>${esc(cats[b.cat] || '')}</small></td><td class="nw">${b.ok} of ${b.n}</td><td>${esc(b.ex.length > 110 ? b.ex.slice(0, 107) + '...' : b.ex)}</td></tr>`).join('')}</tbody></table></div></section>` : '<section class="rbox"><p>No missed questions. Nice!</p></section>'}
    <section class="rbox" id="rpq"><h3>Question review</h3><p class="note" style="margin-top:-4px">Tap a question to open it. Questions to review again are open.</p>
    <div class="review">${all.map((r,j) => `
      <details class="rv"${r.ok || r.it.type === 'write' ? '' : ' open'}><summary><h3><span>${j+1}.</span> ${(() => { const t1 = st.try1 && st.try1[r.it.id] !== undefined, fixed = !r.ok && t1 && correct(r.it, st.ans[r.it.id]); return r.it.type === 'write' ? '<span class="tag s">Written answer</span>' : `<span class="tag ${r.ok ? 'y' : fixed || r.pt ? 's' : 'n'}">${r.ok ? (r.mx > 1 ? `Correct (${r.mx} points)` : 'Correct') : fixed ? 'Right on 2nd try' : r.pt ? `Partly right (${r.pt} of ${r.mx} points)` : 'Not yet'}</span>`; })()}${r.it.stretch ? ` <span class="tag s">Challenge, ${gname(r.it.stretch)}</span>` : ''} <small>${esc(itemSkill(r.it))}</small></h3></summary>
      ${r.it.psg && psgOf([].concat(r.it.psg)[0]) ? `<p><b>${r.it.pt ? 'Performance task' : 'Passage'}:</b> ${[].concat(r.it.psg).map(id => esc(psgOf(id).title)).join(' and ')}</p>` : ''}
      <p><b>Question:</b> ${esc(r.it.type === 'ebsr' ? (r.it.stem.replace(/\s*This question has two parts\..*$/, '') + ' ' + r.it.parts.map((p, k) => `Part ${'AB'[k]}: ${p.stem}`).join(' ')).trim() : r.it.stem)}</p>
      ${st.try1 && st.try1[r.it.id] !== undefined ? `<p><b>${fam.kidMode ? 'Your first answer' : 'First answer'}:</b> ${escB(shown(r.it, st.try1[r.it.id]))} · <b>Second try:</b> ${escB(shown(r.it, st.ans[r.it.id]))}</p>` : `<p><b>${fam.kidMode ? 'Your answer' : "Your child's answer"}:</b> ${escB(shown(r.it, st.ans[r.it.id]))}</p>`}
      ${r.ok || held(r) || r.it.type === 'write' || correct(r.it, st.ans[r.it.id]) ? '' : `<p><b>Correct answer:</b> ${escB(key(r.it))}</p>`}
      ${!r.ok && !held(r) && pickNote(r.it, st.ans[r.it.id]) ? `<p>${esc(pickNote(r.it, st.ans[r.it.id]).replace(/ (A select-all question|The whole question) is right only.*$/, r.pt ? '' : '$&'))}</p>` : ''}
      ${r.it.type === 'write' ? '<p class="note">The checklist and a sample answer are above, under Written response.</p>' : held(r) ? '<p class="note">🔒 The answer and steps open after the re-check.</p>' : `<div class="wbox" data-rdbox><b>How to solve it:</b> ${colWork(r.it) || whyHtml(r.it.why)}<p class="rdrow">${rdBtn()}</p></div>`}
      ${!r.ok && !held(r) && r.it.traps && st.ans[r.it.id] != null && r.it.traps[st.ans[r.it.id]] ? `<p><b>About that choice:</b> ${esc(r.it.traps[st.ans[r.it.id]])}</p>` : ''}
      </details>`).join('')}</div></section>
    ${bank.style==='star' ? '<p class="note">The real test is adaptive (it gets harder or easier as you answer) and reports a scale score. This practice shows percent correct by skill area instead.</p>' : ''}
    ${timed() && st.t1 - st.t0 >= testMinutes()*60000 ? '<p class="note">Time ran out. Unanswered questions count as not yet.</p>' : ''}
    <p class="note" style="margin-top:18px">${prof && prof.note ? kidVoice(esc(prof.note)) : ccMode() ? 'Practice results are not official state test scores and do not predict a state test result.' : 'Practice results are not official FAST scores and do not predict a FAST achievement level.'}</p>
    <div class="nav2">${st.mode === 'topic' && !st.planDay && !st.daily ? `<span class="row-b"><button class="ghost" id="tagain" type="button">🔁 Try again</button><button class="ghost" id="again" type="button">Pick another topic</button></span>` : !st.planDay && (st.mode === 'weekly' || st.mode === 'full') ? `<span class="row-b"><button class="ghost" id="tagain" type="button">🔁 Try again</button><button class="ghost" id="again" type="button">Pick another test</button></span>` : st.daily ? '<button class="ghost" id="again" type="button">More practice</button>' : `<button class="ghost" id="again" type="button">Try again or pick another ${kid ? 'test' : 'grade'}</button>`}${kid ? `<a class="btn sun" href="${fam.kidMode ? '#family' : '#child/' + esc(kid.id)}">${fam.kidMode ? '🏠 Back to my page' : `See ${esc(kid.nick)}'s progress`}</a>` : `<a class="btn sun" href="${fam.state === 'in' ? '#account' : '#create'}">${fam.state === 'in' ? 'Add a child to save results' : 'Save results with a free account'}</a>`}</div>`;
  app.querySelectorAll('[data-rj]').forEach(b => b.onclick = () => { const x = document.getElementById(b.dataset.rj), h = x && x.querySelector('h3'); if (!x) return; x.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); if (h){ h.tabIndex = -1; h.focus({ preventScroll: true }); } });
  wpBind(wchk);
  const lg = document.getElementById('lpgo'); if (lg) lg.onclick = () => startRecheck(kid.id, st.t0);
  const ls = document.getElementById('lpskip'); if (ls) ls.onclick = () => askYes('Skip the re-check?', 'You will see every answer now. Owlmark then cannot tell why these points were lost.', 'Skip it', 'Keep the re-check', () => { lpPut(kid.id, st.t0, { ...lpR, done: 2 }); render(); goPractice(); });
  app.querySelectorAll('.lp [data-do=topic]').forEach(b => b.onclick = () => { const id = b.dataset.t; st = fresh(st.grade, kid.id, 'math'); save(); setup(st.grade); lessonOf(id) ? showLesson(id, () => startTopic(id)) : startTopic(id); });
  const tagain = document.getElementById('tagain');
  if (tagain && st.mode !== 'topic'){ const m = st.mode; tagain.onclick = () => { st = fresh(st.grade, st.kid, st.subject); startTest(m); }; document.getElementById('again').onclick = () => { pane = 'test'; reset(); goPractice(); }; }
  else if (tagain){ const tid = st.topic; tagain.onclick = () => startTopic(tid); document.getElementById('again').onclick = () => { reset(); const ts = document.getElementById('tsearch'); if (ts) ts.closest('section').scrollIntoView({ behavior: 'smooth', block: 'start' }); }; }
  else document.getElementById('again').onclick = reset;
}

function reset(e){
  if (e && e.type === 'click' && st.started && !st.done && Object.keys(st.ans || {}).length && !askOk){ askYes('Start over?', 'Your answers so far will be erased.', 'Yes, start over', 'Keep going', () => reset(e)); return; }
  resumeAsk = false; inTest(false); st = fresh(st.grade, st.kid); save(); render(); }
// A test left unfinished on this device: ask before dropping back into it (guests; a child's page has its own Keep going button).
let resumeAsk = hadOpen;
/* A visitor's unfinished practice (Nehal 2026-12-30: "How can a user know that he can keep going"). A reload in the middle of it goes straight back
   to the question; owl.intest says that the practice was on the screen of this browser tab. Coming back later, a thin bar at the top of the homepage leads to it. */
const inTest = on => { try { on ? sessionStorage.setItem('owl.intest', '1') : sessionStorage.removeItem('owl.intest'); } catch (e) {} };
let jumpBack = (() => { try { const n = performance.getEntriesByType('navigation')[0]; return hadOpen && ['', '#practice'].includes(location.hash) && sessionStorage.getItem('owl.intest') === '1' && !!n && n.type !== 'navigate'; } catch (e) { return false; } })();
if (jumpBack){ resumeAsk = false; try { history.scrollRestoration = 'manual'; } catch (e) {} }
/* The score report after a reload (Nehal 2026-12-30: "I went back up to see something and the page reloaded ... Now I can't review that test").
   When the page goes away while a report is on the screen, this browser tab notes which one, how far down it was and which questions were open;
   a reload shows it again at that place. repSee: a report that is still on this device can be opened again from the child's page. */
const repOn = () => { const a = document.getElementById('app'), b = a && st && st.started && st.done ? a.getBoundingClientRect() : null; return !!b && b.height > 0 && b.bottom > 0 && b.top < innerHeight && (st.kid ? curView() === 'family' && document.getElementById('practice').classList.contains('on') : !curView()); };
const repNote = () => { try { if (repBack) return; repOn() ? sessionStorage.setItem('owl.inrep', JSON.stringify({ t0: st.t0, y: Math.round(-document.getElementById('app').getBoundingClientRect().top), op: [...document.querySelectorAll('#app details.rv')].map(d => d.open ? 1 : 0) })) : sessionStorage.removeItem('owl.inrep'); } catch (e) {} };
let repBack = (() => { try { const n = performance.getEntriesByType('navigation')[0], r = JSON.parse(sessionStorage.getItem('owl.inrep') || 'null'); return r && st && st.started && st.done && r.t0 === st.t0 && n && n.type !== 'navigate' ? r : null; } catch (e) { return null; } })();
if (repBack) try { history.scrollRestoration = 'manual'; } catch (e) {}
addEventListener('pagehide', repNote); document.addEventListener('visibilitychange', () => { if (document.hidden) repNote(); });
function repPut(){ const r = repBack; if (!r || fam.state === 'loading') return; if (!st.done || st.t0 !== r.t0){ repBack = null; return; }
  const d = [...document.querySelectorAll('#app details.rv')]; if (!d.length && st.mode !== 'recheck') return; // the questions are still on their way
  repBack = null; if (d.length === (r.op || []).length) d.forEach((x, i) => { x.open = !!r.op[i]; });
  const go = () => window.scrollTo({ top: Math.max(0, document.getElementById('app').getBoundingClientRect().top + window.scrollY + (Number(r.y) || 0)), behavior: 'instant' }); go(); requestAnimationFrame(go); }
const repSee = k => st.started && st.done && st.kid === k.id && !st.preview && st.mode !== 'recheck' && !document.getElementById('practice').classList.contains('on');
const toTest = () => { if (document.body.classList.contains('plat-drc')) window.scrollTo({ top: 0, behavior: 'instant' }); else { const nav = document.querySelector('body > nav'); window.scrollTo({ top: Math.max(0, document.getElementById('app').getBoundingClientRect().top + window.scrollY - (nav ? nav.offsetHeight : 0) - 12), behavior: 'instant' }); } };
function wipBar(){ const b = document.getElementById('wipbar'); if (!b) return; b.hidden = !(resumeAsk && st.started && !st.done && !st.kid && !curView());
  if (!b.hidden) b.querySelector('button').onclick = () => { resumeAsk = false; render(); toTest(); }; }
function resumeCard(){
  const app = document.getElementById('app'), tp = st.mode === 'topic', done = wipN(st), tot = (st.seq || []).length;
  const what = st.daily ? 'daily 10 minutes' : tp ? 'topic practice' : st.mode === 'full' ? 'full-length practice test' : st.mode === 'weekly' ? 'weekly practice' : st.mode === 'recheck' ? 're-check' : 'quick sample';
  app.innerHTML = `<div class="gstart"><h3>You have practice in progress</h3><p>${gname(st.grade)} ${SUBJ[st.subject] ? SUBJ[st.subject].name.toLowerCase() : ''} ${what}: ${done} question${done === 1 ? '' : 's'} answered so far.</p>
    <div class="row-b"><button class="sun" type="button" id="rsgo">Keep going</button><button class="ghost" type="button" id="rsnew">Start something new</button></div><p class="note">Starting something new erases the answers from this one.</p></div>`;
  document.getElementById('rsgo').onclick = () => { resumeAsk = false; render(); };
  document.getElementById('rsnew').onclick = () => { resumeAsk = false; st = fresh(st.grade, st.kid); save(); render(); };
}
// Before question 1 of any test: what to expect, and that it can be finished later. The clock starts on the button.
// Whose practice this is, on top of every question (children who share a computer).
const whoQ = () => { const k = kidById(st.kid); return k && !st.preview ? `<span class="whoq">${avatar(k)[0]} ${esc(k.nick)} · ${gname(k.grade)}</span>` : ''; };
function preTest(){
  const fl = tlFlow(), app = document.getElementById('app'), m = st.mode, mins = testMinutes(), n = m === 'weekly' ? (st.wq || st.seq || []).length || sets.weekly.length : (sets[m] || sets.sample).length;
  const name = m === 'full' ? 'Full-length practice test' : m === 'weekly' ? 'Weekly practice' : 'Quick sample';
  app.innerHTML = `<div class="gstart pretest">${whoQ()}<p class="note" style="margin:0">${gname(st.grade)} ${SUBJ[st.subject] ? SUBJ[st.subject].name.toLowerCase() : ''}</p><h3 style="margin-top:4px">${name}: before you start</h3>
    <ul class="prelist">
      <li>📋 <b>${n} questions${m === 'full' ? wrN() : ''}.</b>${m === 'full' ? (prof && prof.general ? ' This is a long practice test, so it takes a while.' : prof && prof.lenNote ? ' ' + prof.lenNote : ' This is as long as the real test, so it takes a while.') : ''}</li>
      <li>⏱️ ${mins ? `<b>${mins >= 120 ? `${mins} minutes (${+(mins / 60).toFixed(1)} hours)` : mins + ' minutes'} on the clock.</b> That is the most time allowed, not how long it should take. The clock starts when you press Start.` : '<b>No timer.</b> Take your time.'}</li>
      <li>⏸️ <b>Need a break?</b> Just close the page. ${st.preview ? 'This preview is kept on this device so you can come back to it (nothing is added to your child\'s progress)' : 'Your answers are saved on this device'}${mins ? ' and the clock stops while you are away' : ''}. Press <b>Keep going</b> when you come back.</li>
      ${calcPlan() ? (p => `<li>🧮 <b>Two parts, like test day.</b> ${p.last ? `Questions 1 to ${p.at} allow a calculator. Questions ${p.at + 1} to ${p.n} do not.` : `Questions 1 to ${p.at} have no calculator. Questions ${p.at + 1} to ${p.n} do.`} Have scratch paper ready.</li>
${fl.must ? '' : `
      <li>↩️ You can go back and change an answer inside the part you are working on.</li>`}`)(calcPlan()) : fl.must ? '' : '<li>↩️ You can go back and change an answer before you finish.</li>'}
      ${fl.must ? `<li>✅ <b>Answer each question before you go on, like test day.</b> ${fl.noBack || fl.once ? (fl.once && st.subject === 'read' ? 'You can go back to questions about the same passage, but not to earlier ones.' : 'You cannot go back to it later, so check your answer first.') : `You can go back and change an answer${calcPlan() ? ' inside the part you are working on' : ''}.`}</li>` : ''}
      ${m !== 'sample' && st.subject === 'math' && +st.grade >= 6 ? '<li>⌨️ <b>Some answers are typed.</b> <button type="button" class="linkbtn" id="prewarm">Try the answer box first</button> (about 2 minutes, not scored).</li>' : ''}
      ${m === 'full' && tasks.length ? `<li>🧩 <b>The last ${tasks[0].ids.length} questions are a performance task.</b> They are all about one real-life situation. Some ask your child to explain in writing; a parent can score those with a checklist.</li>` : ''}
      ${m === 'full' ? `<li>🔢 <b>How the score works.</b> ${prof && prof.scoreNote ? esc(prof.scoreNote) : 'Some questions are worth 2 points, so the score can be out of more points than there are questions.'}${writeN() ? ` The ${writeN() === 1 ? 'written answer is' : `${writeTxt()} written answers are`} not in the score; a parent can score ${writeN() === 1 ? 'it' : 'them'} with a checklist.` : ''}</li>` : ''}
      ${!(prof && prof.simFixed) && (m === 'full' ? simSets().some(t => t.onT) : (st.seq || []).some(id => isSimQ(byId[id]))) ? '<li>🔬 <b>Questions marked Simulation have an investigation to run.</b> Choose the settings, run each trial and use your own data table to answer.</li>' : ''}
      <li>💡 A test has no hints. At the end you see your score and how to solve every question.</li>
    </ul>
    <div class="row-b"><button class="sun" type="button" id="prego">Start</button><button class="ghost" type="button" id="preno">Not now</button></div></div>`;
  document.getElementById('prego').onclick = () => { st.pre = 0; st.t0 = Date.now(); st.seen = st.t0; save(); render(); goPractice(); };
  const pw = document.getElementById('prewarm'); if (pw) pw.onclick = () => typeWarm(0);
  document.getElementById('preno').onclick = () => { const again = st.mode === 'sample' && !family(); st = fresh(st.grade, st.kid, st.subject); save(); if (again){ try { localStorage.setItem(capKey(), Math.max(0, samplesToday() - 1)); syncMark(capKey()); } catch(e){} } render(); };
}
/* Typing warm-up for grades 6-8: the answer box itself takes practice (New York has a whole sampler for its equation editor),
   so a child can learn it before a test instead of losing points to it. Not scored and nothing is saved. */
const WARM = [
  ['Type negative seven.', { answer: -7, shownAns: '−7' }, 'Tap − first, then type 7.'],
  ['Type three fourths as a fraction.', { answer: .75, frac: true, shownAns: '3/4' }, 'Type 3, tap / for the fraction bar, then type 4.'],
  ['Type the mixed number two and one half.', { answer: 2.5, frac: true, shownAns: '2 1/2' }, 'Type 2, a space, then 1/2. The decimal 2.5 is also right.'],
  ['Type this expression: 3 times x, plus 5.', { expr: '3x + 5', form: 'simple', shownAns: '3x + 5' }, 'You do not need a times sign between 3 and x.'],
  ['Type this expression: x squared, minus 4.', { expr: 'x^2 - 4', form: 'simple', shownAns: 'x² − 4' }, 'Use ^ for an exponent: x^2 reads as x².'],
  ['Type this expression: 2 times the quantity x minus 3. Use parentheses.', { expr: '2(x - 3)', form: 'factor', gcf: '2', shownAns: '2(x − 3)' }, 'Put the 2 right before the parentheses.'],
  ['Type this inequality: n is at least 4.', { eqn: { kind: 'ineq', v: 'n', op: '>=', b: 4 }, shownAns: 'n ≥ 4' }, '"At least 4" means 4 or more. Tap ≥.'],
  ['Type this equation: y equals 2x plus 1.', { eqn: { kind: 'lin', y: 'y', v: 'x', expr: '2x + 1' }, shownAns: 'y = 2x + 1' }, 'Include the = sign.', 7]
];
function typeWarm(k, val, msg){
  const app = document.getElementById('app'), W = WARM.filter(w => +st.grade >= (w[3] || 6)), w = W[k], back = () => { render(); goPractice(); };
  if (!w){ app.innerHTML = `<div class="gstart"><h3>You know the answer box!</h3><p>On the test, check how your answer reads before you press Next.</p><div class="row-b"><button class="sun" type="button" id="wback">Back to the test</button></div></div>`; document.getElementById('wback').onclick = back; document.getElementById('wback').focus(); return; }
  const it = { id: 'warm', type: 'entry', unit: '', ...w[1] }, ok = msg === 'y';
  app.innerHTML = `<div class="gstart"><p class="note" style="margin:0">Typing warm-up · ${k + 1} of ${W.length} · not scored</p><h3 style="margin-top:4px">${esc(w[0])}</h3><p class="note">💡 ${esc(w[2])}</p>${body(it, val || '')}
    ${msg ? `<div class="fb ${ok ? 'y' : 'n'}" role="status"><b>${ok ? 'That works!' : 'Not yet.'}</b>${ok ? '' : ` It should read ${esc(w[1].shownAns)}. Try again.`}</div>` : ''}
    <div class="row-b"><button class="sun" type="button" id="wgo">${ok ? 'Next' : 'Check'}</button><button class="ghost" type="button" id="wback">Back to the test</button></div></div>`;
  const e = document.getElementById('ent'), go1 = () => ok ? typeWarm(k + 1) : typeWarm(k, e.value, correct(it, e.value) ? 'y' : 'n');
  keysBind(app, e, () => {}); e.onkeydown = x => { if (x.key === 'Enter'){ x.preventDefault(); go1(); } };
  document.getElementById('wgo').onclick = go1; document.getElementById('wback').onclick = back; (ok ? document.getElementById('wgo') : e).focus();
}
// Changeover screen between the no-calculator and calculator parts, like the one on computer-based state tests.
function partScreen(){
  const app = document.getElementById('app'), p = calcPlan(), T = tl(), one = items.slice(0, p.at), un = one.filter(x => !hasAns(x, st.ans[x.id]) && x.type !== 'write').length;
  const k = calcKind(p.last ? 0 : p.at) === 'basic' ? 'four-function' : 'scientific';
  app.innerHTML = `<div class="gstart partcard"><p class="note" style="margin:0">End of Part 1</p><h3>${p.last ? 'Next: Part 2, no calculator' : `Next: Part 2, with a calculator`}</h3>
    <p>${p.last ? `The calculator goes away now. Do the last ${p.n - p.at} questions by hand and use scratch paper.` : `For the other ${p.n - p.at} questions you may use the ${k} calculator. Press 🧮 Calculator in the toolbar to open it.`}</p>
    <p><b>Check Part 1 first.</b> Once you start Part 2, you can't go back to these questions. ${un ? `${un} ${un === 1 ? 'is' : 'are'} not answered yet (!).` : 'You answered all of them.'} Tap a number to look again.</p>
    <div class="qgrid">${one.map((x, j) => { const a = hasAns(x, st.ans[x.id]) || x.type === 'write', m = T.mk[x.id]; return `<button type="button" data-pj="${j}" class="${a ? 'ans' : 'skip'}${m ? ' mk' : ''}" aria-label="Question ${j + 1}${a ? '' : ', not answered'}${m ? ', marked for review' : ''}">${j + 1}${m ? '<i class="qf">🚩</i>' : ''}${a ? '' : '<i class="qs" aria-hidden="true">!</i>'}</button>`; }).join('')}</div>
    ${timed() ? '<p class="note">The clock is still running: <span id="tmr" aria-live="off"></span></p>' : ''}
    <div class="row-b"><button class="sun" type="button" id="p2go">Start Part 2</button></div></div>`;
  app.querySelectorAll('[data-pj]').forEach(b => b.onclick = () => { st.partAsk = 0; st.i = +b.dataset.pj; save(); render(); goPractice(); });
  document.getElementById('p2go').onclick = () => { st.partAsk = 0; st.part2 = 1; st.i = p.at; save(); render(); goPractice(); };
  tlPanel(); if (timed()){ clock(); tick = setInterval(clock, 1000); }
}
function packOops(){
  clearInterval(tick); tick = null;
  document.getElementById('app').innerHTML = `<div class="gstart"><h3>The questions did not load</h3><p>Please check the internet connection and try again. ${st.started ? 'Your answers so far are safe on this device.' : ''}</p><div class="row-b"><button class="sun" type="button" id="packre">Try again</button></div></div>`;
  document.getElementById('packre').onclick = () => { render(); };
}
function render(){
  sigFlush();
  wipBar(); if (jumpBack) toTest(); // the practice comes on screen at once, while its questions are still loading
  // An unfinished practice waits for the family when we do not know the child's state yet (saved before 2026-12-30).
  if (st.kid && st.started && st.home === undefined && fam.state === 'loading'){ document.getElementById('app').innerHTML = '<p class="note" role="status">Loading your practice…</p>'; return; }
  if (!BANK[bkey(st.grade)]) st = fresh(gradesFor(st.subject)[0] || '3', st.kid);
  setup(st.grade);
  if (packErr) return packOops(); // before anything looks at the saved place in a test, so that place is kept
  if (st.started && !Array.isArray(st.seq)){ st = fresh(st.grade, st.kid); save(); }
  // A saved test can name questions this visitor no longer gets (the plan ended, or the sample changed): go on with the others.
  if (PACKS && st.started && st.seq.some(id => !byId[id])){ const l = st.seq.filter(id => byId[id]); if (st.done || !l.length) st = fresh(st.grade, st.kid); else { st.i = l.indexOf(st.seq.slice(st.i).find(id => byId[id]) || l[l.length - 1]); st.seq = l; } save(); }
  if (st.started && !st.seq.length) extend();
  if (resumeAsk && st.started && !st.done && !st.kid && curView() !== 'family'){ inTest(false); return resumeCard(); }
  items = st.started ? st.seq.map(id => byId[id]).filter(Boolean) : (sets[st.mode] || sets.sample);
  // Nothing to ask (a practice opened before its questions were here): pick the set again, or go back to the start screen. Never an empty page.
  if (st.started && !st.done && !items.length){ const t = st.mode === 'topic' && topicOf(); if (t) items = (st.seq = topicSeq(t)).map(id => byId[id]).filter(Boolean); if (!items.length){ st = fresh(st.grade, st.kid, st.subject); items = sets[st.mode] || sets.sample; } save(); }
  if (st.i >= items.length) st.i = Math.max(0, items.length - 1);
  if (!Number.isInteger(st.i) || st.i < 0) st.i = 0;
  clearInterval(tick); tick = null;
  if (!tlOn()) tlReset();
  if (!st.started) intro();
  else if (st.done) st.mode === 'recheck' ? lpReport() : report();
  else if (st.pre) preTest();
  else if (st.partAsk && calcPlan()) partScreen();
  else { question(); if (timed()){ clock(); tick = setInterval(clock, 1000); } else tick = setInterval(() => { if (st.started && !st.done && !(st.pz && drOn())) awayTick(); }, 5000); }
  if (kidById(st.kid) && !fam.kidMode && (st.started ? st.preview : whoIs(st.kid) === 'me')) document.getElementById('app').insertAdjacentHTML('afterbegin', `<p class="pvbar">👀 Parent preview · nothing here is saved to ${esc(kidById(st.kid).nick)}'s progress</p>`);
  focusMode(!!st.started);
  inTest(st.started && !st.done && !st.kid); if (jumpBack){ jumpBack = false; toTest(); } repPut();
}
// While a child works on a lesson, questions or a report, the practice is the whole page: the dashboard is hidden.
function focusMode(on){ const p = document.getElementById('practice'); if (p) p.classList.toggle('busy', on); }
/* Family area: sign in, consent, add/edit/remove children, history, data controls. */
const famEl = document.getElementById('famapp');
let planPicked = (() => { try { return localStorage.getItem('owl.plan.picked') === '1'; } catch(e){ return false; } })();
let savedNote = '';
let signEmail = '';   // the email typed on a sign-in screen, carried over to Forgot password and back
document.addEventListener('input', e => { if (e.target.id === 'aue') signEmail = e.target.value.trim().slice(0, 254); });
let famDelStep = 1, famAskStep = 1;
let famEdit = null, famDel = null, famView = null, famAsk = null, famNote = '', paidNote = false;
// After checkout: say the plan is active only once the server has the payment confirmation (it can trail the redirect by a few seconds).
let paidLate = false;
function paidBox(){
  if (!paidNote) return '';
  const pl = fam.plan || {};
  return `<div class="panel done" style="margin-bottom:18px" role="status"><h3>Thank you!</h3><p>${pl.active
    ? pl.subject === 'sci' ? 'Your Science plan is active. Daily 10 minutes, full-length tests, topic lessons and Owl Notes are unlocked in science (grades 3 to 8).'
    : `Your ${planName(pl)} is active. The weekly plan, daily 10 minutes, full-length tests and topic lessons are unlocked${pl.subject ? ' in ' + SUBJ[pl.subject].name.toLowerCase() + '. Science (grades 3 to 8) is included too, and so is social studies in the grades where your state has it' : ''}.`
    : paidLate ? 'Your payment is still being confirmed. This can take a minute or two. Refresh this page shortly, and your plan will show here. You will not be charged twice.'
    : 'We are confirming your payment. This usually takes a few seconds, and this page updates by itself.'}</p></div>`;
}
// The sticky header wraps to two or three rows on narrow screens. Anchors and the test toolbar need its real height.
{ const nv = document.querySelector('nav'), put = () => document.documentElement.style.setProperty('--navh', nv.offsetHeight + 'px');
  if (nv){ put(); window.ResizeObserver ? new ResizeObserver(put).observe(nv) : window.addEventListener('resize', put); } }
const busy = (btn, on, label) => { if (btn){ btn.disabled = on; if (label) btn.textContent = label; } };
/* Pages. The homepage is marketing only. Sign in (#signin, #create, #forgot), My kids (#family)
   and Account (#account) are separate pages, shown by the hash so the practice engine stays on one page. */
// The subject tabs with that subject's features right under them (Nehal 2026-12-28: "moving the subject features under the subjects on both
// parent and child's pages so they can easily follow and see what is available and what they are on"). The child page (cur = 'home') and the
// plan, topic and test views (cur = the open pane) draw the same two rows, so the place a child is in is always the filled one.
function subjNav(k, subj, cur){
  const home = cur === 'home', id = esc(k.id), lock = family(subj) ? '' : ' <span role="img" aria-label="paid plan">🔒</span>', now = x => x === cur ? ' class="fbi on" aria-current="page"' : ' class="fbi"';
  const go = (pn, d) => `<button${now(pn)} type="button" ${home ? `data-do="${d}" data-id="${id}" data-s="${subj}"` : `data-pane="${pn}"`}>${PANES[pn][1]}${pn === 'test' ? '' : lock}</button>`;
  return `<div class="tabs2 subjtabs" role="group" aria-label="Subject">${subjList(k.state, k.grade).map(x => `<a href="#child/${id}" ${home ? 'data-subj' : 'data-s'}="${x}"${x === subj ? ' aria-current="page"' : ''}>${SUBJ[x].name}</a>`).join('')}</div>
    <div class="fbar" role="navigation" aria-label="${SUBJ[subj].name} activities"><b>${SUBJ[subj].name}:</b><button${now('home')} type="button"${home ? '' : ' id="panehome"'}>${fam.kidMode ? '🏠 My page' : '🏠 Overview'}</button>${hasPlan(subj, k.grade) ? go('plan', 'practice') : ''}${go('topic', 'topics')}${OWL_NOTE_IDS[`${subj}-${k.grade}`] ? `<a class="fbi" href="${notesHref(subj, k.grade)}">📒 Owl Notes</a>` : ''}${go('test', 'test')}</div>`;
}
const PANES = { plan: ['📅 Weekly plan', '📅 Weekly plan'], topic: ['🎯 Practice by topic', '🎯 Practice by topic'], test: ['📝 Practice tests', '📝 Take a practice test'] };
let pane = 'plan', acctTab = 'signin', famChild = null, famSubj = 'math', famDone = null, kidCred = null, signMode = 'in', signNext = '', signMsg = '', pwOpen = false, pwDone = false;
const VIEWS = { signin: 'signin', create: 'signin', forgot: 'signin', kid: 'signin', family: 'family', account: 'account', 'account-pw': 'account' };
const curView = () => document.body.dataset.view || '';
const practiceOn = on => { const p = document.getElementById('practice'); if (p) p.classList.toggle('on', on); if (!on){ prLeft(); if (sessNew) setTimeout(sessFollow, 0); else if (st.kid) setTimeout(() => { try { if (st.kid) wipTake(st.kid); } catch(e){} }, 0); } };
/* The browser's Back button: opening the practice from a child's page adds a history step at the same address, so Back
   closes the practice and shows the child's page again (unfinished work stays saved), and Forward opens it again. */
const prIn = () => !!(history.state && history.state.pr);
const prOpen = () => { if (curView() === 'family' && !prIn()) history.pushState({ pr: 1 }, ''); };
const prLeft = () => { if (prIn()) history.replaceState(null, ''); };
addEventListener('popstate', () => { const p = document.getElementById('practice'), on = p && p.classList.contains('on'); if (curView() !== 'family' || fam.state !== 'in') return;
  if (on && !prIn()){ readStop(); if (st.started && !st.done) save(); practiceOn(false); renderFamily(); window.scrollTo(0, 0); }
  else if (!on && prIn()){ p.classList.add('on'); render(); goPractice(); } });
let pageAt = '';   // the page route() last showed: 'home', 'family', 'child/<id>', 'account', ...
function toChild(id){ const h = '#child/' + id; if (location.hash !== h) history.pushState(null, '', h); route(); window.scrollTo(0, 0); }
function route(){
  const h0 = location.hash.slice(1) || (fam.state === 'loading' && document.documentElement.classList.contains('maybein') ? 'family' : ''), cm = /^child\/(k_[A-Za-z0-9_-]+)$/.exec(h0), h = cm ? 'family' : h0, v = VIEWS[h] || '';
  famChild = cm ? cm[1] : null;
  if (h === 'signin') signMode = 'in'; else if (h === 'create') signMode = 'create'; else if (h === 'forgot') signMode = 'forgot'; else if (h === 'kid') signMode = 'kid';
  // A kid sign-in only ever sees its own page: stickers, progress and practice.
  document.body.classList.toggle('kidmode', fam.state === 'in' && !!fam.kidMode);
  document.body.classList.toggle('signedin', fam.state === 'in');
  // The code on a printed worksheet: the answers open over the page the visitor would see anyway.
  const ws = /^ws\/([A-Za-z0-9]{8})$/.exec(h0);
  if (ws && ['in', 'out'].includes(fam.state)){ history.replaceState(null, '', fam.state === 'in' ? '#family' : '#'); setTimeout(() => wsAnswers(ws[1].toUpperCase()), 50); route(); return; }
  if (fam.state === 'in' && fam.kidMode && fam.kids[0]){
    const first = pageAt !== 'kid', k = fam.kids[0];
    pageAt = 'kid'; famChild = k.id; document.body.dataset.view = 'family';
    if (first){ practiceOn(!k.picked || !!(st.started && (!st.done || repBack))); window.scrollTo(0, 0); }
    navSync(); renderSign(); renderFamily(); renderAccount(); kidPick(); return;
  }
  // owlmarkapp.com/#beta-feedback (the link in beta invites): sign in first if needed, then the survey opens on My kids.
  if (h0 === 'beta-feedback'){
    if (fam.state === 'out'){ signNext = 'beta-feedback'; signMode = 'in'; location.replace('#signin'); return; }
    if (fam.state === 'in'){ location.replace('#family'); setTimeout(betaOpen, 50); return; }
  }
  if (fam.state === 'in' && v === 'signin'){ location.replace('#' + (signNext || 'family')); signNext = ''; return; }
  if (fam.state === 'out' && (v === 'family' || v === 'account')){ signNext = cm ? h0 : h; signMode = 'in'; location.replace('#signin'); return; }
  const prev = curView();
  if (v) document.body.dataset.view = v; else delete document.body.dataset.view;
  if (v !== prev){ famAsk = null; famDel = null; pwDone = false; }
  // Arriving at the family area on a child's own page reopens that child's unfinished practice. Moving between
  // My kids and a child's page always closes the practice, so the page matches its address.
  const page = fam.state === 'in' ? (cm ? h0 : v || 'home') : 'wait';
  if (page !== pageAt){ const arrive = v !== prev || pageAt === 'wait'; pageAt = page;
    practiceOn(arrive && v === 'family' && !!(st.started && (!st.done || repBack) && st.kid) && (famChild ? famChild === st.kid : fam.kids.length === 1)); }
  if (h === 'account-pw') pwOpen = true;
  if (v && v !== prev) window.scrollTo(0, 0);
  if (!v && prev && h){ const el = document.getElementById(h); if (el) el.scrollIntoView(); }
  navSync(); renderSign(); renderFamily(); renderAccount(); wipBar();
}
window.addEventListener('hashchange', route);
// "See progress" / "Back to my page" on a report: close the practice and show the child's page (also when the address is #child/...).
document.addEventListener('click', e => { const a = e.target.closest('#app a[href="#family"], #app a[href^="#child/"]'); if (!a || curView() !== 'family') return; e.preventDefault(); practiceOn(false); if (fam.kidMode) { renderFamily(); window.scrollTo(0, 0); } else toChild(a.getAttribute('href').split('/')[1] || st.kid); });
// "My kids" in the header also leaves an open practice chooser when the address is still #child/... (route() sees no page change).
document.addEventListener('click', e => { if (e.target.closest('nav a[href="#family"]') && curView() === 'family'){ practiceOn(false); if (location.hash === '#family') renderFamily(); window.scrollTo(0, 0); } });
// A link to the page you are already on: go back to the top of it (e.g. "See progress" after a test).
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash && VIEWS[location.hash.slice(1)]){ practiceOn(false); window.scrollTo(0, 0); } });
function goPractice(at){ if (curView() === 'family'){ practiceOn(true); prOpen(); } if (document.body.classList.contains('plat-drc')){ window.scrollTo({ top: 0, behavior: 'instant' }); return; } (document.getElementById(at || 'practice') || document.getElementById('practice')).scrollIntoView({ block: 'start' }); }
// "including 2 written answers": the chooser's total then adds up with the test description, which counts them apart.
// Counted from the state profile: the written questions of a full test, and a performance task's own ("2 or 3" when tasks differ).
const writeN = () => { if (!prof) return 0; if (prof.writeN) return prof.writeN; // a profile whose written answers sit inside its sets states the count (Colorado science)
  if (st.subject === 'math') return prof.explain || (fullTasks.length ? Math.max(...fullTasks.map(taskW)) : 0);
  const W = fullLead.filter(i => i.type === 'write'); if (!W.length) return 0;
  // Quotas about the same questions (1 by question 12, 2 by question 26) count once; quotas about different ones add up.
  const by = {}; (prof.quota || []).forEach(x => { const m = fullLead.filter(x.test); if (m.length && m.every(i => i.type === 'write')){ const k = m.map(i => i.id).join(); by[k] = Math.max(by[k] || 0, x.n); } });
  const n = Math.max((prof.mix && prof.mix.resp) || 0, Object.values(by).reduce((a, v) => a + v, 0));
  return Math.min(n, ...(prof.cap || []).filter(x => W.every(x.test)).map(x => x.n)); };
const taskW = t => t.ids.filter(id => byId[id].type === 'write').length;
const writeTxt = () => { const n = writeN(), lo = st.subject === 'math' && !(prof && prof.explain) && fullTasks.length ? Math.min(...fullTasks.map(taskW)) : n; return lo < n ? `${lo} or ${n}` : String(n); };
const wrN = () => { const w = writeN(); return w ? `, including ${writeTxt()} written answer${w === 1 ? '' : 's'}` : ''; };
// A kid's first sign-in: pick their own sticker, then practice.
function kidPick(){
  const k = fam.kids[0], app = document.getElementById('app'); if (!k || k.picked || !app || st.started) return;
  app.innerHTML = `<div class="kidpick"><h3 class="wq">Hi, ${esc(k.nick)}! Pick your look.</h3><p>This shows up next to your name. You can change it later.</p>${stickerPick(k)}<div class="row-b" style="margin-top:16px"><button class="sun" type="button" id="kpgo">Continue</button></div></div>`;
  document.getElementById('kpgo').onclick = async () => {
    const r = app.querySelector('input[name=ks]:checked'), v = r ? Number(r.value) : (k.c || 0);
    try { await apiCall('/api/kid/sticker', 'POST', { sticker: v }); } catch(e){}
    k.c = v; k.picked = 1; navSync(); render(); practiceOn(false); renderFamily(); window.scrollTo(0, 0); // land on their own page (daily 10 minutes first)
  };
}
function navSync(){
  document.body.classList.toggle('signed-in', fam.state === 'in');
  const n = document.getElementById('navacct'); if (!n) return;
  const v = curView(), cur = x => v === x ? ' aria-current="page"' : '';
  n.innerHTML = fam.state === 'in' && fam.kidMode && fam.kids[0]
    ? `<button class="linkbtn navlink" type="button" id="navme">${avatar(fam.kids[0])[0]} My page</button><button class="linkbtn navlink" type="button" id="navout">Sign out</button>`
    : fam.state === 'in'
    ? `<a class="navlink" href="#family"${cur('family')}>My kids</a><a class="navlink" href="#account"${cur('account')}>Account</a><button class="linkbtn navlink" type="button" id="navout">Sign out</button>`
    : `<a class="navlink" href="#signin"${cur('signin')}>Sign in</a><a class="btn sun" href="#create"><span class="wide">Create free account</span><span class="narrow">Join free</span></a>`;
  const o = document.getElementById('navout'); if (o) o.onclick = signOut;
  const me = document.getElementById('navme'); if (me) me.onclick = () => { practiceOn(false); renderFamily(); window.scrollTo(0, 0); };
}
// Leaving an account returns the device to a plain guest: default grade and subject, and no state left over from a child.
// A signed-in kid reads the test description too, so it must speak to the kid: no "your child", no tips for the grown-up.
// The same goes for a parent's device after "<child> is practicing" was picked.
const kidTalk = () => !!fam.kidMode || (curView() === 'family' && !!st.kid && whoIs(st.kid) === 'kid');
// A parent reading a child's chooser sees the child's name instead of "your child".
function kidVoice(t){ if (!kidTalk()) { const k = kidById(st.kid); return k ? t.replace(/\b[Yy]our child\b/g, () => esc(k.nick)) : t; }
  return splitSents(t).map(x => x.replace(/Your child reads on their own/g, 'You read on your own').replace(/\b([Yy])our child can\b/g, (m, y) => y + 'ou can').replace(/let your child work/g, 'let you work'))
    .filter(x => !/your child|sit nearby|grown-?up|parent/i.test(x)).join(' '); }
function goneClean(flash){ lpClean(true); if (flash) wipClean(); st = fresh('3', null, 'math'); save(); famDone = null; kidCred = null; try { localStorage.removeItem('owl.gstate'); if (flash) sessionStorage.setItem('owl.flash', flash); } catch(e){} }
async function signOut(to){
  // Show right away that the tap worked: the server call can take a moment on a slow connection.
  document.querySelectorAll('#navout, [data-a=logout]').forEach(x => { x.disabled = true; x.textContent = 'Signing out…'; });
  try { await apiCall('/api/auth/logout', 'POST', {}); } catch(e){}
  if (st.kid && wipOpen(st)){ if (!st.pz && !st.aw && !st.pre) st.aw = Date.now(); save(); } // kept for the next sign-in, and the test clock waits
  fam = { state: 'out', kids: [], hist: {} }; st.kid = null; save(); famAsk = null; famEdit = null; inHint(false); try { localStorage.removeItem('owl.notes.paid'); } catch(e){}
  goneClean();
  // A clean load is the only sure way to clear plan buttons, the chooser and sample counts from the signed-in view.
  try { localStorage.removeItem(BACKK); } catch (e) {}
  if (typeof to === 'string' && to){ history.replaceState(null, '', location.pathname + to); location.reload(); } else location.replace(location.pathname);
}
/* Coming back to a browser where someone is still signed in (Nehal 2026-12-30: "a prompt should confirm the user as keep working or sign out").
   A sister or brother on the same laptop used to practice in the other child's account without noticing. After BACK_MS without a tap, a key or scrolling the
   page asks once, for a child and for a parent. The time of the last tap is kept on the device only. While the question is open the test clock waits. */
const BACK_MS = 30 * 60000, BACKK = 'owl.lastuse'; let backAt = 0, backBox = null;
const backGet = () => { try { return +localStorage.getItem(BACKK) || 0; } catch (e) { return 0; } };
const backPut = () => { backAt = Date.now(); try { localStorage.setItem(BACKK, backAt); } catch (e) {} };
function backAsk(){
  if (fam.state !== 'in' || backBox || document.hidden) return false;
  const last = backGet(); if (!last){ backPut(); return false; } if (Date.now() - last < BACK_MS) return false;
  const k = fam.kidMode && fam.kids[0], t = Date.now(), d = backBox = document.createElement('div'); if (k && !k.picked){ backBox = null; backPut(); return false; }
  d.className = 'whoask backask'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'backh');
  d.innerHTML = `<div class="whobox"><h3 id="backh">${k ? `<span class="bav" style="background:${avBg(k.c)}">${avatar(k)[0]}</span> Is this ${esc(k.nick)}?` : 'Welcome back! Keep working?'}</h3>
    <p class="note">${k ? `${esc(k.nick)} (${gname(k.grade)}) is still signed in here. If you are someone else, please sign out first.` : `You are still signed in to your family's account${fam.email ? ` (<b>${esc(fam.email)}</b>)` : ''}. On a shared computer, sign out when you are done.`}</p>
    <button class="sun" type="button" data-b="1">${k ? `Yes, I'm ${esc(k.nick)}. Keep working` : 'Keep working'}</button><button class="ghost" type="button" data-b="">${k ? 'No, sign out' : 'Sign out'}</button></div>`;
  const keep = () => { if (st.started && !st.done && !st.aw && !st.pz){ st.t0 += Date.now() - t; st.seen = Date.now(); save(); } d.remove(); backBox = null; backPut(); };
  d.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const b = [...d.querySelectorAll('button')], i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + 1) % 2].focus(); });
  const [yes, no] = d.querySelectorAll('button'); yes.onclick = keep; no.onclick = () => { yes.disabled = no.disabled = true; no.textContent = 'Signing out…'; signOut(k ? '#kid' : ''); };
  document.body.appendChild(d); yes.focus(); backClose = keep; return true;
}
let backClose = null;
['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(n => document.addEventListener(n, e => { if (backBox || fam.state !== 'in') return; if (backAsk()){ if (e.cancelable && (n === 'keydown' || n === 'pointerdown')) e.preventDefault(); e.stopPropagation(); return; } if (Date.now() - backAt > 20000) backPut(); }, { capture: true, passive: n === 'wheel' || n === 'touchmove' }));
document.addEventListener('visibilitychange', () => { backAsk(); }); addEventListener('pageshow', () => { backAsk(); }); addEventListener('focus', () => { backAsk(); });
addEventListener('storage', e => { if (e.key === BACKK && backBox && Date.now() - +e.newValue < BACK_MS) backClose(); }); // answered in another tab
const offlinePanel = '<div class="panel" style="max-width:560px"><h3>Parent accounts</h3><p>Sign-in works on owlmarkapp.com. This copy of the page cannot reach our server.</p></div>';
const pwIn = (id, ac) => `<div class="pwrow"><input id="${id}" type="password" autocomplete="${ac}" maxlength="200" spellcheck="false"><button type="button" class="ghost" data-show="${id}" aria-pressed="false">Show</button></div>`;
const bindShow = root => root.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { const i = document.getElementById(b.dataset.show), on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.textContent = on ? 'Hide' : 'Show'; b.setAttribute('aria-pressed', on); });
const emailOk = e => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);

function renderSign(){
  const el = document.getElementById('signapp'); if (!el) return;
  if (curView() !== 'signin'){ el.innerHTML = ''; return; }
  if (fam.state === 'offline'){ el.innerHTML = offlinePanel; return; }
  if (fam.state === 'loading'){ el.innerHTML = '<p class="note">Loading...</p>'; return; }
  if (signMsg){
    el.innerHTML = `<div class="authbox panel done"><h2>${signMsg === NOKEEP ? 'You are not signed in yet' : 'Check your email'}</h2><p id="aumsg"></p>${signMsg === NOKEEP ? '<p><button class="sun" type="button" id="auagain">Try again</button></p>' : `<p class="note">The link expires in 60 minutes. Not there? Check spam, or <button class="linkbtn" type="button" id="auagain">try again</button>.</p><p><a href="#signin">Back to sign in</a></p>`}</div>`;
    el.querySelector('#aumsg').textContent = signMsg; document.getElementById('auagain').onclick = () => { signMsg = ''; renderSign(); }; return;
  }
  const m = signMode, tab = (h, t) => `<a href="#${h}"${(h === 'signin' ? 'in' : h) === m ? ' aria-current="page"' : ''}>${t}</a>`;
  const tabs = `<div class="tabs2" role="navigation" aria-label="Sign in or create an account">${tab('signin', 'Parent sign in')}${tab('kid', 'Kid sign in')}${tab('create', 'Create account')}</div>`;
  const emailIn = `<div><label for="aue">${m === 'create' ? 'Your email' : 'Email'}</label><input id="aue" type="email" autocomplete="${m === 'create' ? 'email' : 'username'}" maxlength="254" value="${esc(signEmail)}"></div>`;
  const note = famNote ? `<p class="${/first|then choose/i.test(famNote) ? 'infonote' : 'err'}" role="status">${esc(famNote)}</p>` : '';
  const body = m === 'kid'
    ? `${tabs}<h2>Hi! Ready to practice?</h2><p>Type the username and password your grown-up gave you.</p>
       <form id="auf" novalidate><div><label for="auk">Username</label><input id="auk" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="30"></div>
         <div><label for="aup">Password</label>${pwIn('aup', 'current-password')}</div>
         <p class="err" id="auerr" role="alert"></p><div><button class="sun" type="submit" id="aubtn">Let's go!</button></div></form>
       <div class="kidhelp"><p><b>Forgot your username or password?</b> Ask your grown-up. They can see your username and make a new password on their Account page, under Children.</p>
         <p><b>No username yet?</b> You can still practice for free, no sign-up needed.</p><p><a class="btn ghost" href="#practice">Try free practice</a></p>
         <p class="note">Grown-ups: <a href="#create">create a free parent account</a> to save your child's results, or <a href="#signin">sign in</a> to find their username.</p></div>`
    : m === 'forgot'
    ? `<h2>Forgot your password?</h2><p>Enter the email for your parent account. We'll send you a link to choose a new password.</p>
       <form id="auf" novalidate>${emailIn}<p class="err" id="auerr" role="alert"></p>
       <div class="row-b"><button class="sun" type="submit" id="aubtn">Email me a link</button><a href="#signin">Back to sign in</a></div></form>`
    : m === 'create'
    ? `${tabs}<h2>Create a free parent account</h2>${note}<p>Accounts are for parents and guardians. After you add a child, they get a simple kid sign-in that can only practice. Kids never need an email.</p>
       <form id="auf" novalidate>${emailIn}
         <div><label for="aup">Choose a password</label>${pwIn('aup', 'new-password')}<small>At least 8 characters.</small></div>
         <div class="hp" aria-hidden="true"><label for="auweb">Leave this empty</label><input id="auweb" tabindex="-1" autocomplete="off"></div>
         <label class="check"><input type="checkbox" id="auadult"> <span>I am 18 or older and a parent or legal guardian.</span></label>
         <label class="check"><input type="checkbox" id="auterms"> <span>I agree to the <a href="/terms" target="_blank" rel="noopener">terms of use</a> and <a href="/privacy" target="_blank" rel="noopener">privacy notice</a>.</span></label>
         <p class="err" id="auerr" role="alert"></p><div><button class="sun" type="submit" id="aubtn">Create account</button></div></form>
       <p class="note">Already have an account? <a href="#signin">Sign in</a></p>`
    : `${tabs}<h2>Sign in</h2>${note}
       <form id="auf" novalidate>${emailIn}<div><label for="aup">Password</label>${pwIn('aup', 'current-password')}</div>
         <p class="err" id="auerr" role="alert"></p>
         <div class="row-b"><button class="sun" type="submit" id="aubtn">Sign in</button><a href="#forgot">Forgot password?</a></div></form>
       <p class="note">New to Owlmark? <a href="#create">Create a free account</a>. On your child's tablet, sign in once with your email and password and it stays signed in for 30 days.</p>
       <p class="note">Used an email sign-in link before? Choose <a href="#forgot">Forgot password?</a> to set a password for your account.</p>`;
  // A plan picked on the home page before signing in is kept (see buy()); say so here, so the parent knows it was not lost.
  const wp = m !== 'kid' ? wantPlan() : null;
  el.innerHTML = `<div class="authbox panel">${wp ? `<p class="note" id="auwant" style="margin:0 0 12px"><b>Your choice is saved: ${esc(wp.label)}.</b> ${m === 'create' ? 'Create your free parent account' : 'Sign in'} and you can continue to checkout from your family page.</p>` : ''}${body}</div>`;
  bindShow(el);
  const f = document.getElementById('auf'), er = document.getElementById('auerr'), btn = document.getElementById('aubtn'), label = btn.textContent;
  f.onsubmit = async e => {
    e.preventDefault();
    if (m === 'kid'){
      const login = document.getElementById('auk').value.trim(), password = document.getElementById('aup').value.trim();
      er.textContent = !login ? 'Please type your username.' : !password ? 'Please type your password.' : ''; if (er.textContent) return;
      busy(btn, true, 'Signing in...');
      try { await apiCall('/api/auth/kid', 'POST', { login, password }); backPut(); await loadFam(); if (fam.state === 'out'){ signMsg = NOKEEP; renderSign(); return; } history.replaceState(null, '', location.pathname + '#kid'); route(); render(); window.scrollTo(0, 0); }
      catch(x){ er.textContent = x.message; busy(btn, false, label); }
      return;
    }
    const email = document.getElementById('aue').value.trim(), pwEl = document.getElementById('aup'), password = pwEl ? pwEl.value : '';
    const adult = m === 'create' && document.getElementById('auadult').checked, terms = m === 'create' && document.getElementById('auterms').checked;
    er.textContent = !emailOk(email) ? 'Please enter a valid email address.'
      : m === 'in' && !password ? 'Please enter your password.'
      : m === 'create' && password.length < 8 ? 'Please use a password of at least 8 characters.'
      : m === 'create' && !adult ? 'Only a parent or guardian 18 or older can have an account.'
      : m === 'create' && !terms ? 'Please agree to the terms and privacy notice to continue.' : '';
    if (er.textContent) return;
    busy(btn, true, m === 'forgot' ? 'Sending...' : m === 'create' ? 'Creating...' : 'Signing in...');
    try {
      if (m === 'forgot'){ await apiCall('/api/auth/start', 'POST', { email, reset: true }); signMsg = `If there is an Owlmark account for ${email}, we sent it a link to choose a new password.`; renderSign(); return; }
      if (m === 'create') await apiCall('/api/auth/register', 'POST', { email, password, adult, terms, website: document.getElementById('auweb').value });
      else await apiCall('/api/auth/login', 'POST', { email, password });
      const next = signNext || 'family'; famNote = ''; backPut(); await loadFam(); // loadFam's route() uses up signNext
      if (fam.state === 'out'){ signMsg = NOKEEP; renderSign(); return; }
      location.hash = next; signNext = '';
    } catch(x){ er.textContent = x.message; busy(btn, false, label); }
  };
}

function consentBox(){
  return `<div class="consent">
    <h4>Parental consent</h4>
    <p>To save <span class="kcn2">your child</span>'s progress, Owlmark will collect and keep:</p>
    <ul><li>the <b>nickname</b>, <b>grade</b>, <b>state</b>, <b>sticker</b> and <b>weekly goals</b> you choose,</li><li>a <b>kid username</b> and a <b>kid password</b> we make (the password is stored scrambled), so your child can sign in to practice,</li><li>your child's <b>practice results and progress</b>: scores, which skills were missed, which questions they've already seen and which plan days are done.</li></ul>
    <p>We use this only to show you your child's progress. We never sell it, show ads, or share it except with our hosting and email providers. You can see, download or delete it at any time, and you can withdraw consent, which deletes all child data. Details are in our <a href="/privacy" target="_blank" rel="noopener">privacy notice</a>. We'll email you a confirmation tomorrow.</p>
    <label class="check"><input type="checkbox" id="kcons"> <span>I am <span class="kcn">this child</span>'s parent or legal guardian, and I consent to Owlmark collecting and using this information as described.</span></label>
  </div>`;
}
const gradeOpts = sel => ['K','1','2','3','4','5','6','7','8','9','10'].map(g => `<option value="${g}" ${g===sel?'selected':''}>${g==='K'?'Kindergarten':'Grade '+g}</option>`).join('');
// A child's state picks the standards: Florida uses B.E.S.T. (with FAST-style tests), everywhere else Common Core.
const STATES = 'AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming|XX Outside the United States'.split('|').map(x => [x.slice(0, 2), x.slice(3)]);
const stateOpts = sel => '<option value="">Choose a state</option>' + STATES.map(([c, n]) => `<option value="${c}" ${c === sel ? 'selected' : ''}>${n}</option>`).join('');
const stdOfState = c => c === 'FL' ? 'fl' : c ? 'cc' : null;
// Each state's standards and test in plain English, with full names, so parents know what Owlmark practices.
const TEST_FULL = { FAST: 'Florida Assessment of Student Thinking', STAAR: 'State of Texas Assessments of Academic Readiness', PSSA: 'Pennsylvania System of School Assessment',
  'New York State Tests': 'Grades 3 to 8 English Language Arts and Mathematics Tests', CAASPP: 'California Assessment of Student Performance and Progress',
  DeSSA: 'Delaware System of Student Assessments', ISAT: 'Idaho Standards Achievement Test', SBAC: 'Smarter Balanced Assessment', 'DC CAPE': 'DC Comprehensive Assessment of Progress in Education', 'DC CAPE Next': 'DC Comprehensive Assessment of Progress in Education' };
const CC_FULL = '<b>Common Core State Standards</b>, the grade-by-grade math and English skills that most US states share (many states use them under their own name)';
const kidWhere = k => { if (!k.state) return ''; const nm = (STATES.find(x => x[0] === k.state) || ['', ''])[1], T = STATE && STATE.tests[k.state], g = k.grade;
  // The named test for this child's grade: Florida K-2 take Star, most state tests start in Grade 3.
  const has = !g || (T && ['math', 'read'].some(x => T[x] && T[x].grades && T[x].grades[g]));
  const k2 = !!g && /^(K|1|2)$/.test(g), t = k.state === 'FL' ? (k2 ? 'Star' : 'FAST') : T && has ? T.name : '';
  return nm + (t ? ` · ${t} practice` : k2 && T ? ` · ${T.name} starts in Grade 3` : ''); };
// States whose own math standards decide the topics (items/std-own.js).
const ownMath = c => Object.keys(window.OWL_MATH_OWN || {}).some(k => k.endsWith('~' + c));
const stdShort = c => c === 'FL' ? 'Florida B.E.S.T. Standards' : 'Common Core State Standards';
function stdBlurb(c){
  if (!c) return '';
  if (c === 'FL') return 'Florida public schools teach the <b>B.E.S.T. Standards</b> (Benchmarks for Excellent Student Thinking): the skills Florida expects students to learn in each grade. Owlmark\'s questions follow them, and practice tests match the format of the <b>FAST</b> (Florida Assessment of Student Thinking), the test Florida students take three times a year.';
  if (c === 'XX') return `Owlmark follows the ${CC_FULL}. More countries are coming.`;
  const t = STATE && STATE.tests[c], st = (STATES.find(x => x[0] === c) || [, 'Your state'])[1];
  const test = t ? ` Full-length practice tests are built like ${/^[A-Z][a-z]+'s /.test(t.name) ? '' : 'the '}<b>${esc(t.name)}</b>${TEST_FULL[t.name] ? ` (${esc(TEST_FULL[t.name])})` : ''}, the test ${esc(st)} students take each spring.` : '';
  if (c === 'TX') return `Texas schools teach the <b>TEKS</b> (Texas Essential Knowledge and Skills). Owlmark's math and reading topics follow the TEKS grade by grade, with money skills in grades 3 to 8.${test}`;
  const OWNSTD = { VA: ['Mathematics Standards of Learning', 'SOL, 2023'], OK: ['Oklahoma Academic Standards', '2022'], NE: ["Nebraska's College and Career Ready Standards", '2022'], SC: ['South Carolina College- and Career-Ready Standards', '2025'], IN: ['Indiana Academic Standards', '2023'], MN: ['Minnesota Academic Standards', '2007 in grades 3 to 8, which the state test still uses, and 2022 in Kindergarten to grade 2'] };
  if (OWNSTD[c]) return `Owlmark's math topics follow ${esc(st)}'s own standards, grade by grade: the <b>${OWNSTD[c][0]}</b> (${OWNSTD[c][1]}). Reading topics follow the skills that the state's English language arts standards name in each grade.${test}`;
  if (ownMath(c)) return `Owlmark's math and reading topics follow ${c === 'DC' ? "the District of Columbia" : esc(st)}'s own ${c === 'NY' ? '<b>Next Generation Learning Standards</b>' : c === 'PA' ? '<b>Pennsylvania Core Standards</b>' : 'standards'}, grade by grade.${test}`;
  return `Owlmark's questions follow the ${CC_FULL}.${test}`;
}
const stdNote = c => stdBlurb(c);
// Adding a child is one question per screen (name, grade, sticker, consent); editing shows everything at once.
// Two sets: animal stickers (K-5) and icons (Grades 6-8). The child's grade picks which set shows first; the other is one tap away.
const stickerPick = (k, grade) => { const old = olderG(grade != null ? grade : k ? k.grade : '3'), cur = k ? (k.c || 0) % AVATARS.length : (old ? AV_TEEN : 0) + fam.kids.length % AV_TEEN;
  const set = (t, from) => `<div class="avpick" data-avset="${t}"${(t === 'teen') !== old ? ' hidden' : ''}>${AVATARS.slice(from, from + AV_TEEN).map((a, i) => { const j = from + i; return `<label class="avopt"><input type="radio" name="ks" value="${j}" ${j === cur ? 'checked' : ''}><span class="avtile"><span class="av" style="background:${avBg(j)}" aria-hidden="true">${a[0]}</span><span class="avname">${a[1]}</span></span></label>`; }).join('')}</div>`;
  return `<div class="avsets">${set('kid', 0)}${set('teen', AV_TEEN)}<button type="button" class="linkbtn avswap" data-avswap>${old ? 'Show the animal stickers' : 'Show icons for older kids'}</button></div>`; };
// Show one set; when its tile is not the one picked, pick the same spot in the shown set.
function avShow(root, old){
  root.querySelectorAll('.avsets').forEach(w => { const sh = old ? 'teen' : 'kid';
    w.querySelectorAll('[data-avset]').forEach(d => d.hidden = d.dataset.avset !== sh);
    const on = w.querySelector('input[name=ks]:checked'), vis = w.querySelector(`[data-avset="${sh}"]`);
    if (on && on.closest('[hidden]')){ const n = +on.value % AV_TEEN, x = vis.querySelectorAll('input[name=ks]')[n]; if (x) x.checked = true; }
    const b = w.querySelector('[data-avswap]'); if (b) b.textContent = old ? 'Show the animal stickers' : 'Show icons for older kids'; });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-avswap]'); if (!b) return; const w = b.closest('.avsets'); avShow(w.parentElement, !w.querySelector('[data-avset="kid"]').hidden); });
document.addEventListener('change', e => { const t = e.target, n = t.id === 'kst' && document.getElementById('kstn2'); if (n) n.innerHTML = t.value ? `New: <b>${esc(kidWhere({ state: t.value }))}</b>. We'll ask you to confirm when you save: the readiness estimate starts over and the weekly plan may change.` : ''; });
document.addEventListener('change', e => { const t = e.target; if (t.name === 'kgr' || t.id === 'kg'){ const f = t.closest('form'); if (f) avShow(f, olderG(t.value)); } });
const kidForm = k => k ? `<form class="kform" data-f="${esc(k.id)}" novalidate>
    ${k.login ? `<p class="note" style="margin:0">Kid sign-in username: <b>${esc(k.login.replace(/^[a-z]/, c => c.toUpperCase()))}</b>. For a new kid password, close this form and press "New kid password" next to ${esc(k.nick)}. Math and reading are both included for every child.</p>` : ''}
    <div><label for="kn">First name or nickname</label><input id="kn" maxlength="20" autocomplete="off" value="${esc(k.nick)}"><small>A first name or nickname is all we need. No last names.</small></div>
    <div><label for="kst">State</label><select id="kst">${stateOpts(k.state || '')}</select><small>Sets the standards and the practice test format for your state. Changing it switches practice tests to the new state's test; past results are kept.</small><p class="note" id="kstn2" aria-live="polite" style="margin:6px 0 0">${k.state ? 'Now: <b>' + esc(kidWhere(k)) + '</b>' : ''}</p></div>
    <div><label for="kg">Grade</label><select id="kg" ${k.gradeLeft === 0 ? 'disabled' : ''}>${gradeOpts(k.grade)}</select><small>${k.gradeLeft === 0 ? `Grade changes are used up for this year. The next one opens on ${fmtDate(k.gradeNext)}.` : `Changing the grade starts that grade's plan and skills list; earlier results stay in the history. You can change the grade ${k.gradeLeft == null ? 3 : k.gradeLeft} more time${k.gradeLeft === 1 ? '' : 's'} this year (3 a year).`}</small></div>
    <fieldset class="gr pgoals"><legend>Plan goals (paid plans)</legend><label><input type="checkbox" name="kpg" value="1" ${pgOf(k) & 1 ? 'checked' : ''}> Finish this week's plan days</label><label><input type="checkbox" name="kpg" value="2" ${pgOf(k) & 2 ? 'checked' : ''}> Take the weekly practice</label><label><input type="checkbox" name="kpg" value="4" ${pgOf(k) & 4 ? 'checked' : ''}> Do the daily 10 minutes ${DAILY_GOAL} days a week</label></fieldset>
    <div><label for="kgoal">Correct answers goal</label><select id="kgoal">${[[0,'No goal'],[10,'10 correct answers a week'],[25,'25 correct answers a week'],[50,'50 correct answers a week'],[100,'100 correct answers a week']].map(([v, t]) => `<option value="${v}" ${v === (k.goal || 0) ? 'selected' : ''}>${t}</option>`).join('')}</select><small>Optional, on top of the plan goals. It counts every correct answer in the week, from all practice. 25 is about three 10-question sessions.</small></div>
    <fieldset class="gr pgoals"><legend>Read aloud on full practice tests</legend><label><input type="checkbox" id="ktts" ${k.tts ? 'checked' : ''}> Read the questions and answers aloud</label><small>For grades 3 to 8. Turn it on if ${esc(k.nick)} has test questions read aloud at school. The button shows on the subjects where your state's test can offer it. Reading passages are not read aloud.</small></fieldset>
    <fieldset class="gr pgoals"><legend>Finish on another device</legend><label><input type="checkbox" id="kcy" ${k.carry ? 'checked' : ''}> Let ${esc(k.nick)} start a practice on one device and finish it on another</label><small>Off: an unfinished practice stays on the device where it was started. On: the answers ${esc(k.nick)} has chosen so far and the place in the practice are saved to your account, so it can go on at any device where ${esc(k.nick)} or you sign in. We delete them when the practice is finished, 30 days after the last answer, or at once when you turn this off. Typed writing, notes and highlights always stay on the device.</small></fieldset>
    <fieldset class="gr pgoals"><legend>Written answers</legend><label><input type="checkbox" id="kws" ${k.wsave ? 'checked' : ''}> Save ${esc(k.nick)}'s written answers so I can score them from my dashboard</label><small>Off: what ${esc(k.nick)} types in a written answer stays on the device it was typed on, and you score it on the score report there. On: the written answers from each practice are saved to your family account for ${WA_DAYS} days, so you can read and score them from the to-do list on your dashboard, on any device. Turning this off deletes the saved writing. Please remind ${esc(k.nick)} not to type names, addresses or other personal details in an answer. More in the <a href="/privacy">privacy notice</a>.</small></fieldset>
    <fieldset class="gr"><legend>Profile sticker or icon</legend>${stickerPick(k)}</fieldset>
    <p class="err" id="kerr" role="alert"></p>
    <div class="row-b"><button class="sun" type="submit" id="kbtn">Save</button><button class="ghost" type="button" id="kcancel">Cancel</button></div>
  </form>`
  : `<form class="kform wiz" data-f="" novalidate>
    <div class="wbar" aria-hidden="true"><i></i></div><p class="note wcount" aria-live="polite"></p>
    <div class="wstep" data-st="1"><h3 class="wq"><label for="kn">What's your child's first name or nickname?</label></h3><input id="kn" maxlength="20" autocomplete="off" placeholder="e.g. Rey or Bee"><small>That's all we need: no last name and no email. We'll make a simple kid login for them at the end.</small></div>
    <div class="wstep" data-st="2" hidden><h3 class="wq"><label for="kst">Let's match <span class="wn"></span> with what their school teaches. Which state?</label></h3><select id="kst">${stateOpts('')}</select><p class="note" id="kstn" aria-live="polite"></p><small>We only use the state to choose the standards. We don't ask for the school or city.</small></div>
    <div class="wstep" data-st="3" hidden><h3 class="wq" id="kgq">What grade is <span class="wn"></span> in?</h3><div class="gtiles" role="radiogroup" aria-labelledby="kgq">${['K','1','2','3','4','5','6','7','8'].map(g => `<label class="gtile"><input type="radio" name="kgr" value="${g}"><span>${g === 'K' ? 'K' : g}<small>${g === 'K' ? 'Kinder' : 'Grade'}</small></span></label>`).join('')}</div><small>Choose the grade <span class="wn"></span> is in now. You can change it up to 3 times a year.</small></div>
    <div class="wstep" data-st="4" hidden><h3 class="wq">Pick a look for <span class="wn"></span></h3><fieldset class="gr"><legend class="sr">Profile sticker or icon</legend>${stickerPick(null)}</fieldset></div>
    <div class="wstep" data-st="5" hidden><h3 class="wq" id="kgoq">Set weekly goals for <span class="wn"></span></h3><fieldset class="gr pgoals"><legend>Plan goals (with a paid plan)</legend><label><input type="checkbox" name="kpg" value="1" checked> Finish this week's plan days</label><label><input type="checkbox" name="kpg" value="2" checked> Take the weekly practice</label><label><input type="checkbox" name="kpg" value="4" checked> Do the daily 10 minutes ${DAILY_GOAL} days a week</label></fieldset><p class="note" style="margin:14px 0 8px"><b>Optional:</b> correct answers a week</p><div class="gtiles goals" role="radiogroup" aria-labelledby="kgoq">${[[10,'Starter'],[25,'Steady'],[50,'Super'],[0,'No goal']].map(([v, t]) => `<label class="gtile"><input type="radio" name="kgo" value="${v}" ${v === 25 ? 'checked' : ''}><span>${v || '–'}<small>${v ? t + ': correct answers a week' : 'Maybe later'}</small></span></label>`).join('')}</div><small>You'll see progress toward the goals on <span class="wn"></span>'s page and in your weekly email. The number counts every correct answer in the week, from all practice: 25 is about three 10-question sessions.</small></div>
    <div class="wstep" data-st="6" hidden><h3 class="wq">One last thing: your consent</h3>${consentBox()}</div>
    <p class="err" id="kerr" role="alert"></p>
    <div class="row-b"><button class="sun" type="button" id="knext">Next</button><button class="sun" type="submit" id="kbtn" hidden>Add child</button><button class="ghost" type="button" id="kback" hidden>Back</button>${fam.kids.length ? '<button class="ghost" type="button" id="kcancel">Cancel</button>' : ''}</div>
  </form>`;
function bindKidForm(rerender){
  const f = document.querySelector('.kform');
  if (f) f.onsubmit = async e => {
    e.preventDefault();
    const nick = document.getElementById('kn').value.trim().replace(/\s+/g, ' '), gr = f.querySelector('input[name=kgr]:checked'), grade = gr ? gr.value : document.getElementById('kg').value, kerr = document.getElementById('kerr');
    const cons = document.getElementById('kcons');
    kerr.textContent = !nick ? 'Please enter a nickname.' : /@|\d{3,}/.test(nick) ? 'Please use a short nickname, not an email or number.' : cons && !cons.checked ? 'Please check the consent box to save your child\'s progress.' : '';
    if (kerr.textContent) return;
    const btn = document.getElementById('kbtn'); busy(btn, true, 'Saving…');
    try {
      const ks = f.querySelector('input[name=ks]:checked'), sticker = ks ? Number(ks.value) : undefined;
      const state = (document.getElementById('kst') || {}).value || undefined;
      const go = f.querySelector('input[name=kgo]:checked'), gsel = document.getElementById('kgoal'), goal = go ? Number(go.value) : gsel ? Number(gsel.value) : undefined;
      const pgb = [...f.querySelectorAll('input[name=kpg]')], pgoal = pgb.length ? pgb.reduce((a, b) => a + (b.checked ? Number(b.value) : 0), 0) : undefined;
      const was = f.dataset.f ? kidById(f.dataset.f) : null, tn = c => { const w = kidWhere({ state: c }); return w ? w.replace(' · ', ' (').replace(' practice', ')') : 'no state'; };
      const stCh = was && state && was.state !== state, grCh = was && grade && was.grade !== grade;
      // Confirm inside the form (a browser can hide a pop-up confirm, which made Save look broken).
      const sig = `${state}|${grade}`;
      if ((stCh || grCh) && f.dataset.ok !== sig){
        f.dataset.ok = sig; let c = document.getElementById('kconf'); if (!c){ c = document.createElement('div'); c.id = 'kconf'; c.className = 'confirm'; c.setAttribute('role', 'alert'); kerr.before(c); }
        c.innerHTML = `<p><b>${esc(stCh ? `Switch ${nick} from ${tn(was.state)} to ${tn(state)}?` : `Move ${nick} from ${gname(was.grade)} to ${gname(grade)}?`)}</b></p><ul style="margin:6px 0 6px 18px;padding:0"><li>Practice tests and topics follow the new ${stCh ? 'state test' : 'grade'}.</li><li>The readiness estimate starts over, because it is worked out for one test and grade.</li><li>The weekly plan may show different topics for this week.</li></ul><p style="margin:0">Past scores, ${stkW(was, 2)}, streak and goals are kept. Press <b>Yes, save this change</b> to go ahead.</p>`;
        busy(btn, false, 'Yes, save this change'); c.scrollIntoView({ block: 'center' }); return; }
      if (f.dataset.f){ await apiCall('/api/kids/' + f.dataset.f, 'PUT', { nick, grade, sticker, state, goal, pgoal, tts: document.getElementById('ktts').checked, wsave: !!(document.getElementById('kws') || {}).checked, carry: !!(document.getElementById('kcy') || {}).checked });
        savedNote = stCh ? `Saved. ${nick} now practices for ${tn(state)}.` : grCh ? `Saved. ${nick} is now in ${gname(grade)}.` : `Saved ${nick}'s changes.`; setTimeout(() => { savedNote = ''; }, 20000); }
      else { const r = await apiCall('/api/kids', 'POST', { nick, grade, sticker, state, goal, pgoal, consent: cons ? fam.consentVersion : undefined }); try { localStorage.setItem('owl.child', r.id); } catch(e){} famDone = { id: r.id, nick, login: r.login, password: r.password, state, goal, step: 1 }; }
      famEdit = null; await loadFam(); if (famDone && location.hash !== '#family') location.hash = '#family'; window.scrollTo(0, 0); // the new login card must be on screen
    } catch(x){ kerr.textContent = x.message; busy(btn, false, 'Save'); }
  };
  const cancel = document.getElementById('kcancel'); if (cancel) cancel.onclick = () => { famEdit = null; rerender(); };
  // Step-by-step add-child flow.
  if (f && f.classList.contains('wiz')){
    const steps = [...f.querySelectorAll('.wstep')], n = steps.length, nx = document.getElementById('knext'), bk = document.getElementById('kback'), sb = document.getElementById('kbtn'), kerr = document.getElementById('kerr');
    let at = 0;
    const show = () => {
      steps.forEach((s, i) => s.hidden = i !== at);
      f.querySelector('.wbar i').style.width = Math.round((at + 1) / (n + 1) * 100) + '%';
      f.querySelector('.wcount').textContent = `Step ${at + 1} of ${n}`;
      const nm = document.getElementById('kn').value.trim() || 'your child';
      f.querySelectorAll('.wn').forEach(x => x.textContent = nm);
      nx.hidden = at === n - 1; sb.hidden = at !== n - 1; bk.hidden = at === 0; sb.textContent = `Add ${nm === 'your child' ? 'child' : nm}`; f.querySelectorAll('.kcn').forEach(x => x.textContent = nm === 'your child' ? 'this child' : nm); f.querySelectorAll('.kcn2').forEach(x => x.textContent = nm);
      const first = steps[at].querySelector('input:checked, input:not([type=radio]):not([type=checkbox])') || steps[at].querySelector('input'); if (first) first.focus({ preventScroll: true });
      // On phones the next step would open where the last one was scrolled; bring the card's top into view.
      const hd = document.querySelector('header'), hh = hd && getComputedStyle(hd).position === 'sticky' ? hd.offsetHeight : 0, top = f.getBoundingClientRect().top; if (top < hh || top > innerHeight * .6) window.scrollBy(0, top - hh - 12);
    };
    const next = () => {
      kerr.textContent = '';
      if (steps[at].dataset.st === '3' && !f.querySelector('input[name=kgr]:checked')){ kerr.textContent = 'Please choose a grade.'; return; }
      if (at === 0){ const v = document.getElementById('kn').value.trim(); kerr.textContent = !v ? 'Please enter a first name or nickname.' : /@|\d{3,}|https?:/i.test(v) ? 'Please use a first name or nickname, not an email or number.' : ''; if (kerr.textContent) return; }
      if (at === 1 && !document.getElementById('kst').value){ kerr.textContent = 'Please choose a state.'; return; }
      if (at < n - 1){ at++; show(); }
    };
    const kst = document.getElementById('kst'); kst.onchange = () => { kerr.textContent = ''; document.getElementById('kstn').innerHTML = stdNote(kst.value); };
    nx.onclick = next; bk.onclick = () => { kerr.textContent = ''; at = Math.max(0, at - 1); show(); };
    f.addEventListener('keydown', e => { if (e.key === 'Enter' && at < n - 1 && e.target.tagName === 'INPUT'){ e.preventDefault(); next(); } });
    show();
  }
}
// The day of the first full-price charge on a plan with a promo code: the first renewal on or after the day the promo ends.
// Renewals fall on the same day of each month or year (a day the month does not have moves to its last day, as Stripe does).
function planFirstPay(pl){
  if (!pl.renews || !pl.discountEnd) return 0;
  // Worked out in UTC, as Stripe does: in local time a renewal across a clock change lands an hour early and looks like it is still inside the promo.
  const r0 = new Date(pl.renews), day = r0.getUTCDate(), step = pl.interval === 'year' ? 12 : 1;
  for (let i = 0; i < 60; i++){ const d = new Date(r0.getTime()); d.setUTCDate(1); d.setUTCMonth(r0.getUTCMonth() + i * step);
    d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
    if (d.getTime() >= pl.discountEnd) return d.getTime(); }
  return 0;
}
function planLine(){
  const pl = fam.plan || {}, renew = pl.renews ? fmtDate(pl.renews) : '', ended = pl.hasCustomer && pl.status && pl.status !== 'none';
  // A promo code that makes the plan free for some months (Nehal 2026-12-28: the line said "$9.99 a month, renews Jan 28" on a plan with six
  // free months). The first full charge is the first renewal on or after the day the promo ends; planFirstPay() works that day out.
  const price = pl.subject ? (pl.interval === 'year' ? '$59 a year' : '$6.99 a month') : (pl.interval === 'year' ? '$79 a year' : '$9.99 a month');
  const pay = pl.discount && pl.discountEnd ? planFirstPay(pl) : 0, freeNow = pl.discount && pl.discountFree && !pl.canceling && pl.status !== 'past_due' && (!pl.discountEnd || pl.discountEnd > Date.now());
  // A discount that ends on or before the next renewal no longer lowers a charge, so nothing is said about it. nextDue is Stripe's own figure
  // for the next charge, in cents (Nehal 2026-12-28 sent a screenshot of the older, vaguer line).
  const cuts = pl.discount && !freeNow && (!pl.discountEnd || pl.discountEnd > pl.renews), due = cuts && typeof pl.nextDue === 'number' ? '$' + (pl.nextDue / 100).toFixed(2) : '';
  // One short dated sentence per line (Nehal 2026-12-28): when the plan started, what the promo code covers and until when, then the price and its first day.
  const yr = pl.interval === 'year', D = t => `<b class="nb">${fmtDate(t)}</b>`, lines = [];
  if (pl.started) lines.push(`Your subscription started on ${D(pl.started)}.`);
  if (pl.status === 'past_due') lines.push('<b>Your last payment failed. Please update your card.</b>', `The regular price is ${price}.`);
  else if (pl.canceling) lines.push(`Your plan is canceled. You keep access until ${renew ? D(pl.renews) : 'the end of the period you paid for'}, and it will not renew.`);
  else if (freeNow) lines.push(`Your promo code covers the full cost${pay ? ` until ${D(pay)}` : ''}.`, ...(pay ? [`From ${D(pay)}, the price is <b>${price}</b>, unless you cancel before then.`] : []));
  else {
    if (cuts) lines.push(pl.discountEnd ? `Your discount lasts until ${D(pl.discountEnd)}.` : 'A discount is on your plan.');
    if (renew) lines.push(`Your next payment is ${due ? `<b>${due}</b> ` : cuts ? '' : `<b>${price.split(' ')[0]}</b> `}on ${D(pl.renews)}.${cuts ? '' : ` The plan renews every ${yr ? 'year' : 'month'}.`}`);
    if (cuts || !renew) lines.push(`The regular price is ${price}.`);
  }
  if (pl.subject) lines.push(pl.subject === 'sci' ? 'Math and reading are on the free plan.' : `Science and social studies are included. ${pl.subject === 'math' ? 'Reading' : 'Math'} is on the free plan.`);
  return !billing ? '' : pl.active
    ? `<div class="planbar"><div class="pinfo"><p><b>${planName(pl)}</b> (${yr ? 'yearly' : 'monthly'})</p>${lines.map(l => `<p>${l}</p>`).join('')}</div><span class="row-b">${pl.canceling ? '' : upgrades(pl).map((k, i) => `<button class="${i ? 'ghost' : 'sun'}" type="button" data-buy="${k}">${i ? '' : 'Upgrade: '}${UP_BTN[k]}</button>`).join('')}<button class="ghost" type="button" data-a="portal">Manage billing</button>${pl.canceling ? '' : '<button class="ghost" type="button" data-a="portal">Cancel plan</button>'}</span></div>${freeNow || due || pl.canceling ? '' : `<p class="note"><small>${cuts ? 'Manage billing shows the exact amount with your discount.' : 'If you have an older rate, Manage billing shows your exact payment.'}</small></p>`}${pl.canceling || !upgrades(pl).length ? '' : `<p class="note">${freeNow ? '<b>Your plan is free now.</b> Upgrading can charge your card today: the new plan\'s price, less what your promo code takes off.' : pl.discount ? 'Upgrading can charge your card today: the new plan\'s price, less what your discount takes off.' : `Upgrading charges the difference today: the unused part of your current plan is taken off the new price.${pl.interval === 'year' ? '' : ' A yearly plan saves about a third.'}`}</p>`}`
    : `<div class="planbar"><span>You're on the <b>Free plan</b>: 3 quick samples a day in each subject for each child, up to 3 children.${ended ? ` Your ${pl.subject || pl.interval ? planName(pl) : 'paid plan'} ${pl.status === 'canceled' ? 'has ended' : 'is not active'}.` : ''}</span><span class="row-b"><button class="sun" type="button" data-buy="month">Family, $9.99/month</button><button class="ghost" type="button" data-buy="year">or $79/year</button><button class="ghost" type="button" data-buy="math">Math only, $6.99/month</button><button class="ghost" type="button" data-buy="read">Reading only, $6.99/month</button>${ended ? '<button class="ghost" type="button" data-a="portal">Billing history</button>' : ''}</span></div>`;
}
// The line under the plan names only the buttons that planLine() shows in the same state.
function planNote(){
  const pl = fam.plan || {};
  if (pl.active && pl.canceling) return 'Manage billing opens the secure billing page, where you can keep the plan going, change your card or see receipts.';
  if (pl.active) return 'Your plan renews automatically until you cancel. Manage billing and Cancel plan both open the secure billing page for your card, your receipts and canceling. If you cancel, you keep access until the end of the current period.';
  const back = 'Your children\'s profiles and results are still here. To start again, choose a plan above. Plans renew automatically until you cancel.';
  if (pl.hasCustomer && pl.status === 'canceled') return 'There is nothing left to cancel, and that plan will not be charged again. Billing history opens your past receipts. ' + back;
  if (pl.hasCustomer && pl.status && pl.status !== 'none') return 'Billing history opens the secure billing page, where you can check your card and receipts. ' + back;
  return 'Plans renew automatically until you cancel, and you can cancel at any time from this page.';
}
const ASKS = {
  revoke: ['Withdraw consent?', 'This deletes all of your children\'s profiles and results. You can add them again later by giving consent again.', 'Withdraw and delete', 'Every child profile and all of their results will be deleted for good.'],
  account: ['Delete your account?', 'This deletes your account, all child profiles and all results. This cannot be undone.', 'Delete everything', 'Your account, every child profile and all results will be deleted for good. A paid plan ends too.']
};
const askBox = () => !famAsk ? '' : famAskStep < 2
  ? `<div class="confirm" style="margin:12px 0"><p><b>${ASKS[famAsk][0]} (step 1 of 2)</b> ${ASKS[famAsk][1]}</p><div class="row-b"><button class="sun" type="button" data-a="yes1">Yes, continue</button><button class="ghost" type="button" data-a="no">Cancel</button></div></div>`
  : `<div class="confirm" style="margin:12px 0"><p><b>Last check (step 2 of 2).</b> ${ASKS[famAsk][3]} To confirm, type <b>DELETE</b> in the box.</p><label class="sr" for="aconf">Type DELETE to confirm</label><input id="aconf" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Type DELETE" style="max-width:240px"><p class="err" id="aerr" role="alert"></p><div class="row-b"><button class="sun" type="button" data-a="yes">${ASKS[famAsk][2]}</button><button class="ghost" type="button" data-a="no">Cancel, keep everything</button></div></div>`;
function bindActions(root, rerender){
  root.querySelectorAll('[data-a]').forEach(b => b.onclick = async () => {
    const a = b.dataset.a;
    if (a === 'revoke' || a === 'account'){ famAsk = a; famAskStep = 1; rerender(); return; }
    if (a === 'yes1'){ famAskStep = 2; rerender(); const c = document.getElementById('aconf'); if (c) c.focus(); return; }
    if (a === 'yes'){ const c = document.getElementById('aconf'), e = document.getElementById('aerr'); if (!c || c.value.trim().toUpperCase() !== 'DELETE'){ if (e) e.textContent = 'Nothing was deleted. Type the word DELETE in the box to confirm.'; if (c) c.focus(); return; } }
    if (a === 'no'){ famAsk = null; rerender(); return; }
    if (a === 'logout') return signOut();
    if (a === 'pwopen'){ pwOpen = true; pwDone = false; rerender(); const c = document.getElementById('pwcur') || document.getElementById('pwnew'); if (c) c.focus(); return; }
    if (a === 'pwclose'){ pwOpen = false; rerender(); return; }
    if (a === 'nowant'){ setWant(null); rerender(); return; }
    if (a === 'free'){ setWant(null); planPicked = true; try { localStorage.setItem('owl.plan.picked', '1'); } catch(e){} rerender(); const kn = document.getElementById('kn'); if (kn) kn.focus(); return; }
    if (a === 'portal'){ busy(b, true); try { location.href = (await apiCall('/api/billing/portal', 'POST', {})).url; } catch(x){ famNote = x.message; rerender(); } return; }
    busy(b, true);
    try {
      if (a === 'yes' && famAsk === 'revoke'){ await apiCall('/api/consent/revoke', 'POST', {}); (fam.kids || []).forEach(k => kidGone(k.id)); }
      if (a === 'yes' && famAsk === 'account'){ await apiCall('/api/account', 'DELETE', {}); (fam.kids || []).forEach(k => kidGone(k.id)); famAsk = null; fam = { state: 'out', kids: [], hist: {} }; goneClean('Your account, every child profile and all results were deleted. Any paid plan has ended.'); location.replace(location.pathname); return; }
      famAsk = null; await loadFam();
    } catch(x){ const e = document.getElementById('aerr'); if (e) e.textContent = x.message; busy(b, false); }
  });
}

// Weekly goal: correct answers since Monday this week.
const weekStart = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return +d; };
const goalNow = (k, subj) => { const t = weekStart(); return (fam.hist[k.id] || []).filter(x => x.t0 >= t && (!subj || subjOfResult(x) === subj)).reduce((s, x) => s + (x.got || 0), 0); };
// Plan goals (paid plans; k.pg bits: 1 = finish this week's plan days, 2 = take the weekly practice, 4 = daily 10 minutes on DAILY_GOAL days).
const DAILY_GOAL = 5;
const dailyDaysWk = (k, subj) => tenDays(fam.hist[k.id] || [], subj, weekStart()).size;
// This week's required plan days across the child's subjects that have a started plan (light weeks need day 1 only).
function planGoal(k, only){
  let done = 0, need = 0, brk = null;
  for (const s of only ? [only] : ['math', 'read']) {
    const bk = SUBJ[s].pre + k.grade, pl = planFor(bk, k.state); if (!family(s) || !pl || !PLANS.schedule) continue;
    let sv = null; try { sv = JSON.parse(localStorage.getItem(`owl.plan.${k.id}.${bk}`)); } catch(e){} if (!sv || !sv.done){ brk = PLANS.current(PLANS.schoolStart(), pl.weeks.length).brk || brk; continue; }
    const now = planNow(sv, pl); if (now.brk) { brk = now.brk; continue; }
    const wk = PLANS.schedule(pl, sv.start).weeks[now.n - 1]; if (!wk) continue;
    const req = wk.kind === 'light' ? 1 : wk.days.length;
    need += req; for (let i = 0; i < req; i++) if (sv.done[`${now.n}-${i}`]) done++;
  }
  return { done, need, brk };
}
const weeklyDone = (k, subj) => (fam.hist[k.id] || []).some(x => x.mode === 'weekly' && x.t0 >= weekStart() && (!subj || subjOfResult(x) === subj));
const pgOf = k => k.pg == null ? 3 : k.pg;
// With subj (a child page tab), every goal counts that subject only (Nick 2026-12-16); without it, both together.
function goalBar(k, subj){
  const paid = family('any'), pg = paid ? pgOf(k) : 0, rows = [], parts = [];
  if (pg & 1 && (!subj || hasPlan(subj, k.grade))) {
    const g = planGoal(k, subj), sg = subj ? planGoal(k) : g;
    // Saved to the account so the weekly email can show it too.
    if (fam.state === 'in') { const key = `owl.goal.${k.id}.wk`, v = JSON.stringify({ wk: weekStart(), done: sg.done, need: sg.need, by: Object.fromEntries(CORE.map(x => { const q = planGoal(k, x); return [x, { done: q.done, need: q.need }]; })) }); try { if (localStorage.getItem(key) !== v) { localStorage.setItem(key, v); syncMark(key); } } catch(e){} }
    if (g.need) { parts.push(Math.min(1, g.done / g.need)); rows.push([g.done >= g.need, `Weekly plan: ${Math.min(g.done, g.need)} of ${g.need} days done`, g.done / g.need]); }
    else rows.push([g.brk ? null : false, g.brk ? `Weekly plan: ${g.brk}, no plan days this week` : 'Weekly plan: start it with the 📅 Weekly plan button']);
  }
  if (pg & 4) { const n = dailyDaysWk(k, subj); parts.push(Math.min(1, n / DAILY_GOAL)); rows.push([n >= DAILY_GOAL, `${subj ? SUBJ[subj].name + ' daily' : 'Daily'} 10 minutes: ${Math.min(n, DAILY_GOAL)} of ${DAILY_GOAL} days${subj ? ' (tests and weekly practice do not count here)' : ''}`, n / DAILY_GOAL]); }
  if (pg & 2) { const d = weeklyDone(k, subj); parts.push(d ? 1 : 0); rows.push([d, d ? 'Weekly practice: done' : 'Weekly practice: not taken yet', d ? 1 : 0]); }
  if (k.goal) { const n = goalNow(k, subj); parts.push(Math.min(1, n / k.goal)); rows.push([n >= k.goal, `${Math.min(n, k.goal)} of ${k.goal} correct ${subj ? SUBJ[subj].name.toLowerCase() + ' ' : ''}answers`, n / k.goal]); }
  if (!rows.length) return '';
  const p = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length * 100) : 0, all = parts.length > 0 && rows.every(r => r[0] !== false);
  return `<div class="goal"><div class="ring" style="--p:${p}" role="img" aria-label="${p}% of weekly goals"><span>${p}%</span></div><div><b>${subj ? SUBJ[subj].name + ' goals this week' : 'Weekly goals'}</b>${all ? ' 🎉 All done!' : ''}<ul class="glist">${rows.map(([ok, t, v]) => `<li class="${ok ? 'ok' : ''}">${ok == null ? '–' : ok ? '✓' : '○'} ${esc(t)}${v != null && parts.length > 1 ? ` <small>(${Math.round(Math.min(1, v) * 100)}%)</small>` : ''}</li>`).join('')}</ul><small>${parts.length > 1 ? `The circle is how much of these ${parts.length} goals is done (their average), not a test score. ` : ''}Resets every Monday.</small></div></div>`;
}
const loginCard = (nick, login, password) => `<div class="logincard"><p class="note" style="margin:0 0 6px">${esc(nick)}'s Owlmark login</p><p>Username: <b>${esc(login)}</b></p><p>Password: <b>${esc(password)}</b></p><p class="note" style="margin:6px 0 0">Sign in at owlmarkapp.com, then choose Kid sign in.</p></div>`;
// Prints just the login card from this page (no pop-up window, which browsers often block).
function printCard(nick, login, password){
  let el = document.getElementById('printcard'); if (!el){ el = document.createElement('div'); el.id = 'printcard'; document.body.appendChild(el); }
  el.innerHTML = `<div class="pcard"><h2>🦉 ${esc(nick)}'s Owlmark login</h2><p>Username: <b>${esc(login)}</b></p><p>Password: <b>${esc(password)}</b></p><p class="pnote">Go to owlmarkapp.com and choose <b>Kid sign in</b>.</p></div>`;
  document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  window.print();
}

/* A child's own page: switcher, Math / Reading tabs, skills by status, goal, recent activity, scores, stickers. */
// Bank short names miss grades or state-named tests (STAAR Reading, CAASPP ELA...), so fall back to the test name.
const READ_TEST = /Reading|ELA|Literacy|English/i;
const subjOfResult = x => { if (x.subj && SUBJ[x.subj]) return x.subj; /* the server fills it in, also for old results (src/subject.js); the rest is for a result not saved yet */ if (/Civics EOC/i.test(x.test || '')) return 'socfl'; if (/Civics/i.test(x.test || '')) return 'civ'; if (/DeSSA Social Studies/i.test(x.test || '')) return 'socde'; if (/Georgia Milestones Social Studies/i.test(x.test || '')) return 'socga'; if (/ILEARN Social Studies/i.test(x.test || '')) return 'socin'; if (/KSA Social Studies/i.test(x.test || '')) return 'socky'; if (/LEAP Social Studies/i.test(x.test || '')) return 'socla'; if (/MCAP Social Studies/i.test(x.test || '')) return 'socmd'; if (/M-STEP Social Studies/i.test(x.test || '')) return 'socmi'; if (/TCAP Social Studies/i.test(x.test || '')) return 'soctn'; if (/SOL Social Studies/i.test(x.test || '')) return 'socva'; if (/Forward Social Studies/i.test(x.test || '')) return 'socwi'; if (/Social Studies/i.test(x.test || '')) return 'soc'; if (/Science/i.test(x.test || '')) return 'sci'; const k = Object.keys(BANK).find(k => BANK[k].short === x.test && (k === x.grade || k === 'R' + x.grade)); return k ? (k[0] === 'R' ? 'read' : 'math') : READ_TEST.test(x.test || '') ? 'read' : 'math'; };
function skillStatus(k, subj, all){
  const key = SUBJ[subj].pre + k.grade, home = k.state || curState(), ts = topicsAll(key, home), core = topicsOf(key, home); // topics outside the state's own list show once they have been practiced
  // One cumulative percentage per skill (Nick 2026-12-17): every question answered on that skill, from topic sets,
  // tests, weekly practice and daily practice. Newer results carry right/total per skill (tops). Older ones only have
  // right/total per standard, which is used only when that standard belongs to a single skill in this grade.
  const owners = {}; ts.forEach(t => t.codes.forEach(c => (owners[c] = owners[c] || []).push(t.id)));
  const tot = {}; const add = (id, ok, n) => { const v = tot[id] = tot[id] || [0, 0]; v[0] += ok; v[1] += n; };
  for (const x of all){
    if (x.grade !== k.grade || subjOfResult(x) !== subj) continue;
    const m = String(x.mode); if (m.startsWith('topic:') && !m.startsWith('topic:sim-')){ const id = m.slice(6); if (ts.some(t => t.id === id)) add(id, x.got || 0, x.n || 0); continue; }
    if (x.tops) for (const [id, v] of Object.entries(x.tops)) add(id, v[0], v[1]);
    else for (const [c, v] of Object.entries(x.skills || {})) if (owners[c] && owners[c].length === 1) add(owners[c][0], v[0], v[1]);
  }
  return ts.filter(t => core.includes(t) || tot[t.id]).map(t => {
    const [ok, n] = tot[t.id] || [0, 0], pct = n ? Math.round(ok / n * 100) : null;
    const s = !n ? 'n' : pct >= 80 && n >= 8 ? 'm' : pct < 60 && n >= 5 ? 'h' : 'p'; // under 5 questions: too few to judge, no % shown
    return { t, s, pct, ok, n, key };
  });
}
/* Test readiness forecast: an Owlmark estimate from the last 8 weeks of practice in this subject and grade.
   Each reporting category's accuracy is weighted toward recent work (half weight every 3 weeks, full tests count 1.5x);
   the overall level is the average of categories with enough answers. It is never an official or predicted score. */
const READY_MIN = 30, READY_CAT_MIN = 5, READY_LV = [[75, 'On track', 'ok'], [60, 'Close', 'mid'], [0, 'Needs work', 'low']];
function readiness(k, subj, mine){
  const now = Date.now(), from = now - 56 * 864e5, pre = SUBJ[subj].pre, bk = BANK[pre + k.grade]; if (!bk) return null;
  const prof = STATE && STATE.profile && k.state && (k.state !== 'FL' || (SUBJ[subj] || {}).only) ? STATE.profile(k.state, subj, k.grade) : null;
  const names = prof ? prof.cats : bk.cats, rows = mine.filter(x => x.grade === k.grade && x.t0 >= from && x.cats);
  const acc = {}; let total = 0;
  for (const x of rows) {
    const w = Math.pow(0.5, (now - x.t0) / (21 * 864e5)) * (x.mode === 'full' ? 1.5 : 1);
    for (const [c, v] of Object.entries(x.cats)) { if (!names[c] || !v[1]) continue; const a = acc[c] = acc[c] || { g: 0, n: 0, raw: 0 }; a.g += w * v[0]; a.n += w * v[1]; a.raw += v[1]; total += v[1]; }
  }
  const cats = Object.keys(names).map(c => ({ c, name: PLAIN_CAT[names[c]] || names[c], raw: acc[c] ? acc[c].raw : 0, p: acc[c] && acc[c].n ? Math.round(acc[c].g / acc[c].n * 100) : null }));
  const ready = cats.filter(c => c.raw >= READY_CAT_MIN && c.p != null);
  const test = prof ? (prof.short || STATE.tests[k.state].name) : k.state === 'FL' || !k.state ? bk.short : null;
  const miss = {}; rows.forEach(x => (x.missed || []).forEach(c => miss[c] = (miss[c] || 0) + 1));
  // Skills to practice first: missed most often, in the weakest skill areas.
  const catOf = PACKS ? PACKS.catOf[pre + k.grade] || {} : {}; for (const it of PACKS ? [] : bk.items) { const c = it.align && (it.align['FL-BEST'] || it.align.BEST); if (c && !catOf[c]) catOf[c] = it.cat; }
  const pOf = c => { const x = cats.find(y => y.c === catOf[c]); return x && x.p != null ? x.p : 70; };
  const codes = Object.keys(miss).sort((a, b) => miss[b] * (101 - pOf(b)) - miss[a] * (101 - pOf(a)));
  if (total < READY_MIN || ready.length < Math.ceil(cats.length / 2)) return { test, cats, total, codes, open: false };
  const p = Math.round(ready.reduce((s, c) => s + c.p, 0) / ready.length), lv = READY_LV.find(l => p >= l[0]);
  return { test, cats, total, codes, open: true, p, lv };
}
function readyCard(k, subj, mine){
  const r = readiness(k, subj, mine); if (!r) return '';
  const what = r.test ? `the ${esc(r.test)} test` : `${gname(k.grade)} ${SUBJ[subj].name.toLowerCase()}`;
  const head = `<h3>Ready for ${what}?</h3>`;
  if (!r.open) return `<div class="asec rdy">${head}<p class="bignum">${Math.min(r.total, READY_MIN)} <small style="font-size:.45em;font-weight:700">of ${READY_MIN}</small></p><p style="margin:0 0 2px;font-weight:700">answers collected</p><p class="note">At ${READY_MIN} answers we show an estimate for each skill area: on track (${READY_LV[0][0]}% or more correct lately), close (${READY_LV[1][0]} to ${READY_LV[0][0] - 1}%) or needs work. A weekly practice gets there fastest.</p><p class="note"><small>${READY_MIN} answers is still a small sample, so read the first estimate as a rough guide. It gets steadier each week. It is Owlmark's estimate, not an official score.</small></p></div>`;
  const help = skillLinks(r.codes, k, 3);
  return `<div class="asec rdy">${head}<p class="rlv ${r.lv[2]}"><b>${r.lv[1]}</b> <span>${r.p}% correct lately</span></p>
    <div class="rcats">${r.cats.map(c => { const has = c.raw >= READY_CAT_MIN && c.p != null, lv = has && READY_LV.find(l => c.p >= l[0]);
      return `<div class="rc"><div class="rtop"><span>${esc(c.name)}</span>${has ? `<b class="${lv[2]}">${c.p}% · ${lv[1]}</b>` : '<small class="note">not enough practice yet</small>'}</div>${has ? `<div class="rbar ${lv[2]}" title="The line marks ${READY_LV[0][0]}%, on track"><i style="width:${c.p}%"></i><u style="left:${READY_LV[0][0]}%"></u></div>` : ''}</div>`; }).join('')}</div>
    <p class="note rkey"><span class="ok">●</span> ${READY_LV[0][0]}% or more: on track <span class="mid">●</span> ${READY_LV[1][0]}–${READY_LV[0][0] - 1}%: close <span class="low">●</span> under ${READY_LV[1][0]}%: needs work</p>
    ${help ? `<p class="note"><b>Most helpful to practice next:</b> ${help}</p>` : ''}
    <p class="note"><small>An Owlmark estimate from the last 8 weeks of practice, with recent work counting more. It is not an official score and doesn't predict a test result.</small></p></div>`;
}
/* Mistake fingerprint (Nick chose 2026-12-17): each missed question is sorted into a kind of mistake, using the
   same checks as the "Almost! Try once more" feedback (diagnose). Results save only the counts per kind ({kind: n}),
   never the answers. A kind becomes a pattern when it shows up 3+ times in 2+ sessions over the last 8 weeks.
   If diagnose() wording changes, keep MK_RE in step. */
const MK = {
  regroup: ['Regrouping slips', 'Answers are off by 10 or 100 after carrying or borrowing.', 'Have your child say each step out loud: "7 + 5 is 12, write 2, carry the 1 ten."', /add|subtract/i],
  place: ['Place value mix-ups', 'A zero goes missing or digits land in the wrong place.', 'Write numbers in a place-value chart (thousands, hundreds, tens, ones) before working.', /place value|multiples of 10|decimal/i],
  operation: ['Picking the wrong operation', 'Adding when the story needs subtracting or multiplying, and so on.', 'Before solving, ask: "Are we joining, taking away, making equal groups or sharing?"', /word problem|multi-step/i],
  steps: ['Stopping before the last step', 'The first step is right, but the problem has one more step.', 'After each answer, ask: "Did I answer the actual question?"', /multi-step|word problem/i],
  areaPerim: ['Mixing up area and perimeter', 'Finding the distance around when the question asks for the space inside, or the other way.', 'Area = cover the inside (tiles). Perimeter = walk the edge (fence).', /area|perimeter/i],
  calc: ['Small calculation slips', 'The method is right, but one fact or sum is off by a little.', 'Check by working backward: if 32 ÷ 4 = 8, then 8 × 4 should be 32.', /fact|fluen|multiplication|add|subtract/i],
  sign: ['Positive and negative signs', 'The size of the answer is right, but the sign is wrong.', 'Use a number line: left is negative, right is positive.', /integer|rational|negative|signed/i],
  time: ['Telling and counting time', 'Clocks or elapsed time come out wrong.', 'Count on from the start time in jumps of 10 minutes, then to the next hour.', /time/i],
  pattern: ['Finding the rule in patterns', 'The next number is guessed before the rule is found.', 'Ask: "What happens from each number to the next?" Then test the rule on every pair.', /pattern/i],
  mainIdea: ['Picking a detail instead of the main idea', 'Choosing one true detail when the question asks what the whole text is about.', 'After reading, ask your child to tell you what the text was about in one sentence.', /main idea|central idea|summar/i],
  theme: ['Theme versus plot', 'Choosing something that happens instead of the lesson the story teaches.', 'Ask: "What did the main character learn, and what can we learn from that?"', /theme/i],
  vocab: ['Word meaning from context', 'Picking a meaning that does not fit the sentence.', 'Swap the chosen meaning into the sentence and reread it. Does it still make sense?', /context|word|vocab|figurative/i],
  evidence: ['Answers the text does not back up', 'Choosing an answer that sounds right but is not supported by the text.', 'Ask: "Where does it say that? Show me the words."', /evidence|key details|author|central/i],
  misread: ['Answering a different question', 'The choice is in the text but does not answer what was asked.', 'Have your child put the question in their own words before choosing.', null],
  grammar: ['Grammar and sentence rules', 'Sentence types, punctuation or language labels mixed up.', 'Read sentences aloud together and listen for the end mark and the pause.', /grammar|punct|language|convention|sentence/i]
};
const MK_RE = [['areaPerim', /added only two sides|is the area, the space inside|is the perimeter|For area, multiply/], ['steps', /step 1|middle step|left out one|two steps|added all three|count something twice|leave out part/],
  ['operation', /looks like you (added|subtracted|multiplied)|which operation/], ['place', /extra zero|zero missing|place value|wrong order/], ['regroup', /regrouping|carried|carrying/],
  ['sign', /check the sign/], ['calc', /So close|Check your adding|Check your multiplying|Check it by|Add the numbers again/],
  ['mainIdea', /only one small detail|does not really talk about that|good summary/], ['theme', /a theme is a lesson|does not show that lesson/], ['vocab', /Put your choice in place of the words/],
  ['evidence', /does not prove this idea|backed up by words/], ['misread', /do not answer this question/]];
function mistakeKind(it, a){
  if (a == null || a === '' || !it || it.type === 'write') return null;
  try {
    if (clockHint(it, a)) return 'time';
    if (patternHint(it)) return 'pattern';
    if (!it.psg && it.practice && it.type === 'mc' && langDiag(it, a)) return 'grammar';
    if (bank && bank.ms){ // Grades 6-8: compare the numbers directly (sign, decimal point)
      const n = x => { const t = String(x == null ? '' : x).replace(/[−–]/g, '-').replace(/[, $%]/g, ''); return /^-?\d*\.?\d+$/.test(t) ? Number(t) : null; };
      const v = n(it.type === 'mc' ? it.choices[a] : a), c = n(it.type === 'mc' ? it.choices[it.answer] : it.answer);
      if (v != null && c != null && c !== 0 && v !== c){ if (v === -c) return 'sign'; const q = Math.abs(v / c); if ([10, 100, 0.1, 0.01].some(r => Math.abs(q - r) < 1e-9)) return 'place'; }
    }
    const d = diagnose(it, a); if (!d) return null;
    const hit = MK_RE.find(([, re]) => re.test(d)); return hit ? hit[0] : null;
  } catch(e){ return null; }
}
const mistakeKinds = miss => miss.reduce((o, r) => { const k = mistakeKind(r.it, r.a); if (k) o[k] = (o[k] || 0) + 1; return o; }, {});
function fingerprint(mine){
  const since = Date.now() - 8 * 7 * 864e5, by = {};
  for (const x of mine) if ((x.t1 || x.t0) >= since && x.mk) for (const [k, n] of Object.entries(x.mk)) if (MK[k] && n > 0){ const b = by[k] = by[k] || { k, n: 0, s: 0, last: 0 }; b.n += n; b.s++; b.last = Math.max(b.last, x.t1 || x.t0); }
  return Object.values(by).filter(b => b.n >= 3 && b.s >= 2).sort((a, b) => b.n - a.n || b.last - a.last).slice(0, 3);
}
function fingerCard(k, subj, mine){
  const fp = fingerprint(mine), key = SUBJ[subj].pre + k.grade, ts = TOPICS[key] || [];
  const head = `<h3>${fam.kidMode ? 'Mistakes that keep coming back' : 'Mistake fingerprint'}</h3>`, since = Date.now() - 8 * 7 * 864e5;
  // Only results saved after the fingerprint started (2026-12-17) carry mistake counts (x.mk is an object, even if empty).
  const tracked = mine.filter(x => x.mk && typeof x.mk === 'object' && (x.t1 || x.t0) >= since);
  if (!fp.length){
    const seen = {}; for (const x of tracked) for (const [kk, n] of Object.entries(x.mk)) if (MK[kk]) seen[kk] = (seen[kk] || 0) + n;
    const top = Object.entries(seen).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const intro = 'Owlmark looks at <b>how</b> each wrong answer went wrong, for example a regrouping slip or stopping one step early. A pattern shows here when the same kind of mistake happens 3 or more times in 2 or more sessions.';
    return `<div class="asec mkf">${head}<p class="note">${!tracked.length ? `Starts with ${esc(k.nick || 'your child')}'s next practice. ${intro}` : `No repeat patterns yet in ${tracked.length} practice session${tracked.length > 1 ? 's' : ''} checked so far. ${intro}`}</p>
      ${top.length ? `<p class="note"><b>Seen so far:</b> ${top.map(([kk, n]) => `${esc(MK[kk][0].toLowerCase())} (${n})`).join(', ')}</p>` : ''}</div>`;
  }
  return `<div class="asec mkf">${head}<p class="note">The kinds of mistakes that keep coming back, from the last 8 weeks.</p>
    ${fp.map(b => { const [name, what, tip, re] = MK[b.k], t = re && ts.find(t => re.test(t.name));
      return `<div class="mkrow"><div class="mktop"><b>${esc(name)}</b><span class="mkn">${b.n} times</span></div><p>${esc(what)}</p><p class="note"><b>At home:</b> ${esc(tip)}</p>${t ? `<button type="button" class="ghost small" data-do="topic" data-id="${esc(k.id)}" data-s="${subj}" data-g="${k.grade}" data-t="${t.id}">🛠️ Fix it: ${esc(t.name)}</button>` : ''}</div>`; }).join('')}
    <p class="note"><small>Counts only the kind of mistake, never your child's answers.</small></p></div>`;
}
/* Daily 10 minutes (paid plans): one Start button that mixes about 10 questions from the child's own data:
   a warm-up review of a skill practiced a while ago (spaced review), a skill to fix (missed lately or weak),
   then this week's plan topic (or the next skill not started). Finishing one in either subject counts toward
   the streak; weekends and school breaks never break it. Streaks come from saved results, so they follow the child
   to every device. */
const DAILY_N = 10, DPART = { fresh: '🔁 Warm-up review', fix: '🛠️ Fix a mistake', now: '✨ New this week' };
const dToday = () => dayKey(Date.now());
/* Which days count as "10 minutes done" (Nehal 2026-12-27: topic practice counts too, not only the daily mix).
   A day counts with a finished daily mix, or when that day's topic practice (topic sets, plan days, simulation sets) adds up
   to DAILY_PTS scored points (about one finished set) or 10 minutes; one result counts for 20 minutes at most. Tests and
   the weekly practice never count. The same rule is in src/reports.js (tenDays) and src/worksheet.js. */
const DAILY_PTS = 8, DAILY_MS = 6e5, DAILY_CAP = 12e5;
function tenDays(h, subj, from){
  const out = new Set(), acc = {};
  for (const x of h){ const m = String(x.mode); if ((from && x.t0 < from) || (subj && subjOfResult(x) !== subj)) continue;
    const d = dayKey(x.t1 || x.t0);
    if (m === 'daily') out.add(d);
    else if (m.startsWith('topic:')){ const a = acc[d] = acc[d] || [0, 0]; a[0] += x.n || 0; a[1] += Math.max(0, Math.min(DAILY_CAP, (x.t1 || x.t0) - x.t0)); if (a[0] >= DAILY_PTS || a[1] >= DAILY_MS) out.add(d); } }
  return out;
}
const dailyDone = (k, subj) => tenDays(fam.hist[k.id] || [], subj, Date.now() - 2 * 864e5).has(dToday());
function dailyStreak(k, subj){
  const days = tenDays(fam.hist[k.id] || [], subj);
  const d = new Date(); d.setHours(12, 0, 0, 0); if (!days.has(dayKey(+d))) d.setDate(d.getDate() - 1); // today isn't over yet
  let n = 0;
  for (let i = 0; i < 400; i++, d.setDate(d.getDate() - 1)){
    if (days.has(dayKey(+d))) n++;
    else if (d.getDay() !== 0 && d.getDay() !== 6 && !brkDay(+d)) break;
  }
  return n;
}
function dailyParts(k, subj){
  const g = BANK[SUBJ[subj].pre + k.grade] ? k.grade : nearG(subj, k.grade), key = SUBJ[subj].pre + g, ts = topicsAll(key, k.state);
  if (!ts.length) return null;
  const kg = { ...k, grade: g }, mine = (fam.hist[k.id] || []).filter(x => subjOfResult(x) === subj && x.grade === g);
  const rows = skillStatus(kg, subj, mine), r = readiness(kg, subj, mine), day = Math.floor(Date.now() / 864e5);
  const used = new Set(), uniq = list => list.filter(t => t && !used.has(t.id) && used.add(t.id));
  // New this week: the weekly plan's topic for this week, else the first skill not started.
  // Before the plan is started, use the week the plan WILL open on (this week of the school year), so the daily set,
  // the plan and the child page all name the same current topic.
  let now = null, planBefore = []; const pl = planFor(key, k.state);
  try { const sv = JSON.parse(localStorage.getItem(`owl.plan.${k.id}.${key}`)); if (pl){ const wn = sv && sv.done ? planNow(sv, pl).n : PLANS.current(PLANS.schoolStart(), pl.weeks.length).n, wk = pl.weeks[wn - 1]; const d = wk && wk.days.find(d => d.topic && !d.review); if (d) now = ts.find(t => t.id === d.topic);
    planBefore = pl.weeks.slice(0, Math.max(0, wn - 1)).flatMap(w => (w.days || []).map(d => d.topic)).map(id => id && ts.find(t => t.id === id)).filter(Boolean).reverse(); } } catch(e){}
  if (!now){ const n0 = rows.find(x => x.s === 'n') || rows.find(x => x.s === 'p'); now = n0 && n0.t; }
  if (now) used.add(now.id);
  // Fix a mistake: skills missed most in the last 8 weeks, then skills that need help.
  const fix = uniq([...(r ? r.codes : []).map(c => codeTopic(key, c, mine)), ...rows.filter(x => x.s === 'h').map(x => x.t)]).slice(0, 2);
  // Warm-up review: practiced skills not touched for the longest time (at least 4 days), else earlier skills in the year.
  const last = t => Math.max(0, ...mine.filter(x => x.mode === 'topic:' + t.id).map(x => x.t1 || x.t0));
  const old = rows.filter(x => (x.s === 'm' || x.s === 'p') && !used.has(x.t.id) && Date.now() - last(x.t) > 4 * 864e5).sort((a, b) => last(a.t) - last(b.t)).map(x => x.t);
  const before = (planBefore.length ? planBefore.filter((t, i, a) => a.indexOf(t) === i).slice(0, 8) : ts.slice(0, Math.max(0, ts.indexOf(now)))).filter(t => !used.has(t.id));
  const rot = a => a.length ? a.slice(day % a.length).concat(a.slice(0, day % a.length)) : a;
  // With nothing to fix yet (a new child), review two earlier skills so the 10 questions cover three skills, not two.
  const fresh = uniq(old.length ? old : rot(before)).slice(0, fix.length ? 1 : 2);
  // Never a one-skill drill: a daily set always mixes at least three skills.
  const short = 3 - fresh.length - fix.length - (now ? 1 : 0);
  if (short > 0) fresh.push(...rot(ts.filter(t => !used.has(t.id))).slice(0, short));
  return { g, key, fresh, fix, now: now ? [now] : [] };
}
function dailyCard(k, subj){
  const p = dailyParts(k, subj); if (!p) return '';
  const done = dailyDone(k, subj), s = dailyStreak(k, subj), kidV = !!fam.kidMode;
  const ws = weekStart(), days = tenDays(fam.hist[k.id] || [], subj, ws);
  // Dots are for this subject only, so a math day never shows a ✓ on the reading card (Nick 2026-12-16). The streak counts either subject.
  const other = subjList(k.state, k.grade).find(x => x !== subj && dailyDone(k, x));
  const dots = ['M', 'T', 'W', 'T', 'F'].map((l, i) => { const t = ws + i * 864e5 + 432e5, on = days.has(dayKey(t)), td = dayKey(t) === dToday(); return `<span class="dd${on ? ' on' : ''}${td ? ' td' : ''}" title="${on ? 'Done' : 'Not done'}">${on ? '✓' : l}</span>`; }).join('');
  const days5 = dailyDaysWk(k, subj);
  const parts = ['fresh', 'fix', 'now'].filter(x => p[x].length).map(x => `<li><b>${DPART[x]}</b><span>${p[x].map(t => esc(t.name)).join(', ')}</span></li>`).join('');
  return `<div class="asec daily${done ? ' dailydone' : ''}"><div class="dhead"><h3>${kidV ? 'Your' : 'Today’s'} 10 minutes</h3>${s ? `<span class="streak" title="Days in a row with a daily ${SUBJ[subj].name.toLowerCase()} 10 minutes (weekends and school breaks don't break it)">🔥 ${s}-day ${SUBJ[subj].name.toLowerCase()} streak</span>` : ''}</div>
    <p class="dbadge"><span aria-hidden="true">⏰</span> ${esc(SUBJ[subj].name)} daily 10 minutes: ${Math.min(days5, 5)} of 5 days this week</p>
    <div class="dweek" aria-label="${esc(SUBJ[subj].name)} days this week"><small class="dwl">${esc(SUBJ[subj].name)} this week</small>${dots}</div>
    ${!done && other ? `<p class="note" style="margin:0 0 8px">✓ ${esc(SUBJ[other].name)} 10 minutes done today. ${esc(SUBJ[subj].name)} is next${kidV ? '!' : '.'}</p>` : ''}
    ${done ? `<p class="ddone">✓ Done for today${kidV ? '! Great job.' : '.'} Come back tomorrow to keep the streak going.</p>` : `<ol class="dparts">${parts}</ol>`}
    <div class="row-b"><button class="${done ? 'ghost' : 'sun'}" type="button" data-do="daily" data-id="${esc(k.id)}" data-s="${subj}">${done ? 'Do another 10' : `Start ${kidV ? 'my' : 'today’s'} 10 minutes`}</button></div>
    <p class="note"><small>About ${DAILY_N} ${SUBJ[subj].name.toLowerCase()} questions picked for ${kidV ? 'you' : esc(k.nick)}, with a hint and a second try on each. A finished topic set or plan day in ${SUBJ[subj].name.toLowerCase()} counts as the day's 10 minutes too.</small></p></div>`;
}
/* Printable worksheets (Nehal 2026-12-24): paid plans, math, Kindergarten to grade 8 (K to 2 since 2026-12-30). Finishing the Daily 10 unlocks one worksheet for
   that child that day; one "weekly" sheet (kind "any") needs no practice first. The server keeps the count (src/worksheet.js).
   The daily sheet has up to 10 new questions on two pages at most. The weekly one has 20, like the weekly practice test. The answers are not on it: the code on the sheet opens them here,
   in the account it was made for. There is no download button on purpose. */
const WS_G = ['K', '1', '2', '3', '4', '5', '6', '7', '8'], WS_N = 10, WS_PAGES = 8, wsGot = {}, wsAsked = {}; // wsGot: child -> { now, used } from the server
const wsFor = k => family('math') && WS_G.includes(k.grade);
const wsTz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch(e){ return ''; } };
const wsLoad = async (k, again) => { if (!again && wsGot[k.id] && wsGot[k.id].day === dToday()) return wsGot[k.id];
  const d = await apiCall(`/api/worksheet?kid=${encodeURIComponent(k.id)}&tz=${encodeURIComponent(wsTz())}`); return wsGot[k.id] = { now: d.now, used: d.used, day: dToday() }; };
// "Sunday, December 27": day n of this week, counted from Monday (the server's week, too).
const wsDay = n => { const d = new Date(weekStart()); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }); };
function wsCard(k){
  if (!wsFor(k)) return '';
  // What was already printed today or this week comes from the server, once a day for each child.
  if (wsAsked[k.id] !== dToday()){ wsAsked[k.id] = dToday(); wsLoad(k).then(d => { if (d.now.length && curView() === 'family') renderFamily(); }).catch(() => {}); }
  const g = wsGot[k.id], ok = g && g.day === dToday(), kidV = !!fam.kidMode, has = kd => ok && g.now.find(x => x.kind === kd), done = dailyDone(k), day = has('day'), any = has('any'), nk = esc(k.nick);
  const btn = (kd, label, cls) => `<button class="${cls}" type="button" data-ws="${kd}" data-id="${esc(k.id)}">${label}</button>`;
  return `<div class="asec wscard"><h3>🖨️ ${kidV ? 'Your worksheet' : 'Printable worksheet'}</h3>
    <p class="note">${day ? `Today's worksheet is ready. You can print it again until the end of today.` : done ? (kidV ? 'You finished your 10 minutes, so today\'s worksheet is unlocked!' : `${nk} finished 10 minutes today, so today's worksheet is unlocked. It has up to ${/^[K12]$/.test(k.grade) ? 8 : WS_N} new questions, picked from today's practice.`)
      : `🔒 ${kidV ? 'Finish your 10 minutes today to unlock a paper worksheet.' : `Unlocks when ${nk} finishes 10 minutes of practice today. One new worksheet each day.`}`}</p>
    <div class="row-b">${day ? btn('day', 'Open today\'s worksheet', 'sun') : done ? btn('day', 'Make today\'s worksheet', 'sun') : ''}${kidV ? '' : any ? btn('any', 'Open this week\'s worksheet', 'ghost') : btn('any', 'Make this week\'s worksheet', 'ghost')}</div>
    <p class="err" role="alert"></p>
    ${kidV ? '' : `<p class="note"><small>${any ? `You can print this week's worksheet again until the end of ${wsDay(6)}. A new one is ready on ${wsDay(7)}.` : 'The weekly worksheet needs no practice first. Each child gets one a week, with ' + (k.grade === 'K' ? 12 : WEEKLY_N) + ' questions on the same topics as the weekly practice test. You can print it again until the end of ' + wsDay(6) + '.'} Answers are not on the paper. Scan the code on the sheet to open them in your account.</small></p>`}</div>`;
}
// Questions that work on paper: no passage, no "click" or "drag", and an answer you can write, circle or check.
const WS_T = new Set(['mc', 'multi', 'entry', 'ebsr', 'match']);
const wsK2 = key => /^[K12]$/.test(key);
// Kindergarten to grade 2: "say" only tells the voice how to read "5 + 7 = ?", so those print. A picture question about colors does not: printers may use gray.
const wsOk = (it, k2) => WS_T.has(it.type || 'mc') && !it.psg && !it.reason && !it.pt && (k2 ? !(it.fig && /\b(colou?rs?|red|blue|green|yellow|orange|purple|pink|brown)\b/i.test([it.stem, ...(it.choices || [])].join(' '))) : !it.say) && (!it.fig || !!figs[it.fig.k]) && !/\b(click|drag|tap|type|drop-?down|menu|on-?screen|keyboard|listen)\b/i.test([it.stem, ...(it.parts || []).map(x => x.stem)].join(' '));
const wsWr = it => (it.type || 'mc') === 'mc' && it.choices.every(c => /^\d{1,4}$/.test(c)) && !/\bwhich\b/i.test(it.stem) && /\?|\u25a1|_/.test(it.stem) && [...it.id].reduce((a, c) => a + c.charCodeAt(0), 0) % 2 === 0;
// wr (K to 2): about half of the questions with a number for an answer leave out the choices, so the child writes the number.
const wsItem = (key, it) => { const x = mix({ type: 'mc', ...it }, BANK[key].shuffle); return wsK2(key) && wsWr(it) ? { ...x, wr: true } : x; };
function wsPick(k, kind, used){
  const p = dailyParts(k, 'math'); if (!p) return null;
  const ts = TOPICS[p.key] || [], all = BANK[p.key].items.filter(it => !it.rsv && wsOk(it, wsK2(p.key))), pool = t => all.filter(it => TOPICS.match(t, it));
  // Today's sheet starts with the skills missed in today's 10 minutes; then what the Daily 10 would pick: fix, new, review.
  const today = kind === 'day' ? (fam.hist[k.id] || []).filter(x => x.mode === 'daily' && subjOfResult(x) === 'math' && dayKey(x.t1 || x.t0) === dToday()) : [];
  const miss = {}; for (const x of today) for (const [id, v] of Object.entries(x.tops || {})) if (v[1] > v[0]) miss[id] = (miss[id] || 0) + v[1] - v[0];
  const list = [...Object.keys(miss).sort((a, b) => miss[b] - miss[a]).map(id => ts.find(t => t.id === id)), ...p.fix, ...p.now, ...p.fresh].filter((t, i, a) => t && a.indexOf(t) === i && pool(t).length >= 4).slice(0, 4);
  if (!list.length) list.push(...ts.filter(t => pool(t).length >= 4).slice(0, 3));
  // The weekly sheet is the weekly practice test on paper: as many questions, from the same topics in the same shares (Nehal 2026-12-24).
  const k2 = wsK2(p.key), N = kind === 'any' ? p.key.endsWith('K') ? 12 : WEEKLY_N : k2 ? 8 : WS_N; let turns = list;
  if (kind === 'any'){
    let sv = null; try { sv = JSON.parse(localStorage.getItem(`owl.plan.${k.id}.${p.key}`)); } catch(e){}
    const wt = weeklyTopics(planFor(p.key, k.state), sv && sv.done ? sv : null).map(o => ({ ...o, t: ts.find(t => t.id === o.id) })).filter(o => o.t && pool(o.t).length >= 4);
    if (wt.length){ const want = weeklyShare(wt, N); turns = []; for (let r = 0; turns.length < N; r++) wt.forEach((o, i) => { if (r < want[i]) turns.push(o.t); }); }
  }
  let seen = new Set(); try { seen = new Set(JSON.parse(localStorage.getItem(`owl.seen.${k.id}.${BANK[p.key].short}.${p.g}`) || '[]')); } catch(e){}
  const old = new Set(used), h = Date.now() | 0, j = id => { let x = h; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0) % 1e6; };
  const told = [], fams = {}, types = {};
  for (let i = 0; told.length < N && i < N * 4; i++){
    const fc = x => fams[stemFam(x)] || 0, tc = x => types[x.type || 'mc'] || 0, warm = x => x.one && told.filter(y => y.one).length >= N / 5 ? 1 : 0, th = x => x.think && told.filter(y => y.think).length < N * .4 ? 1 : 0;
    const it = pool(turns[i % turns.length]).filter(x => !told.includes(x)).map(x => [x, told.some(y => sameStory(y, x)) ? 1 : 0]).sort(([a, ra], [b, rb]) => old.has(a.id) - old.has(b.id) || seen.has(a.id) - seen.has(b.id) || ra - rb || warm(a) - warm(b) || fc(a) - fc(b) || th(b) - th(a) || isRich(b) - isRich(a) || Math.abs((a.diff || 2) - 2) - Math.abs((b.diff || 2) - 2) || tc(a) - tc(b) || j(a.id) - j(b.id)).map(x => x[0])[0];
    if (it){ told.push(it); fams[stemFam(it)] = fc(it) + 1; types[it.type || 'mc'] = tc(it) + 1; }
  }
  if (k2) told.sort((a, b) => (a.diff || 2) - (b.diff || 2) || !!a.think - !!b.think); // little ones start with the easy questions
  return { key: p.key, qs: told.map(x => x.id) };
}
// How a question looks on paper.
function wsBody(it){
  if (it.wr) return '<p class="wswr">Write the number: <i></i></p>';
  if (it.type === 'mc' || it.type === 'multi') return `${it.type === 'multi' ? `<p class="wsn">${it.n ? `Choose ${NUMW[it.n] || it.n} answers.` : 'Check all the right answers.'}</p>` : ''}<ul class="wsc${it.choices.every(c => String(c).length < 26) ? it.choices.every(c => String(c).length < 10) ? ' two four' : ' two' : ''}">${it.choices.map((c, i) => `<li><i class="${it.type === 'multi' ? 'sq' : ''}"></i><b>${String.fromCharCode(65 + i)}.</b> <span>${escB(c)}</span></li>`).join('')}</ul>`;
  if (it.type === 'ebsr') return it.parts.map((p, i) => `<p class="wsp"><b>Part ${'AB'[i]}.</b> ${escB(p.stem)}</p>${wsBody(p)}`).join('');
  if (it.type === 'entry') return `<p class="wsa">Answer: <u></u> ${esc(it.unit || '')}</p>`;
  if (it.type === 'match'){ if (!it.opts) return `<ul class="wsc two">${it.rows.map(r => `<li><span>${r[0]}</span> <i class="big"></i> <span>${r[1]}</span></li>`).join('')}</ul><p class="wsn">Write &lt;, &gt; or = in each circle.</p>`;
    return `<table class="wst"><thead><tr><th></th>${it.opts.map(o => `<th>${esc(o)}</th>`).join('')}</tr></thead><tbody>${it.rows.map(r => `<tr><th>${esc(r[0])}</th>${it.opts.map(() => '<td><i></i></td>').join('')}</tr>`).join('')}</tbody></table>`; }
  return '';
}
// K to 2: a story without a picture gets a box to draw or write in.
const wsDraw = it => !it.fig && !it.parts && String(it.stem).length > 45 && /\d/.test(it.stem) && /\bhow (many|much|long|far|tall|old)\b|\bhave (now|left)\b/i.test(it.stem) && !/equation/i.test(it.stem);
const wsQ = (it, n, k2) => `<section class="wsq q-${it.type}"><b class="wsnum">${n}</b><div><p class="wss">${escLn(it.stem)}</p>${it.fig ? `<div class="fig">${figs[it.fig.k](it.fig)}</div>` : ''}${k2 && wsDraw(it) ? it.wr ? `<div class="wsside"><p class="wsdraw">Draw or write here.</p>${wsBody(it)}</div>` : '<p class="wsdraw">Draw or write here.</p>' + wsBody(it) : wsBody(it)}</div></section>`;
/* The code on the sheet: a QR code (version 3, error level M, up to 42 letters), made here so that no other service learns
   which sheet was printed. */
function qrSvg(text){
  const N = 29, D = 44, E = 26, exp = [], log = []; for (let i = 0, x = 1; i < 255; i++){ exp[i] = x; log[x] = i; x <<= 1; if (x > 255) x ^= 285; }
  const mul = (a, b) => a && b ? exp[(log[a] + log[b]) % 255] : 0, by = [...new TextEncoder().encode(text)]; if (by.length > 42) return '';
  let bits = '0100' + by.length.toString(2).padStart(8, '0') + by.map(b => b.toString(2).padStart(8, '0')).join('') + '0000'; bits = bits.padEnd(Math.ceil(bits.length / 8) * 8, '0');
  const data = bits.match(/.{8}/g).map(b => parseInt(b, 2)); for (let i = 0; data.length < D; i++) data.push(i % 2 ? 17 : 236);
  let gen = [1]; for (let i = 0; i < E; i++){ const g = [...gen, 0]; gen.forEach((c, j) => { g[j + 1] ^= mul(c, exp[i]); }); gen = g; }
  const rem = [...data, ...Array(E).fill(0)]; for (let i = 0; i < D; i++){ const f = rem[i]; if (f) gen.forEach((c, j) => { rem[i + j] ^= mul(c, f); }); }
  const stream = [...data, ...rem.slice(D)].map(b => b.toString(2).padStart(8, '0')).join(''), M = Array.from({ length: N }, () => Array(N).fill(null));
  const eye = (r, c) => { for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) if (M[r + i] && r + i >= 0 && c + j >= 0 && c + j < N) M[r + i][c + j] = i >= 0 && i < 7 && j >= 0 && j < 7 && (i % 6 === 0 || j % 6 === 0 || (i > 1 && i < 5 && j > 1 && j < 5)) ? 1 : 0; };
  eye(0, 0); eye(0, N - 7); eye(N - 7, 0);
  for (let i = 8; i < N - 8; i++) M[6][i] = M[i][6] = i % 2 ? 0 : 1;
  for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) M[22 + i][22 + j] = Math.max(Math.abs(i), Math.abs(j)) === 1 ? 0 : 1;
  // Level M with mask 0 (rows + columns even).
  const fmt = '101010000010010'; for (let i = 0; i < 15; i++){ const v = +fmt[i];
    if (i < 6) M[8][i] = v; else if (i < 8) M[8][i + 1] = v; else if (i === 8) M[7][8] = v; else M[14 - i][8] = v;
    if (i < 7) M[N - 1 - i][8] = v; else M[8][N - 15 + i] = v; }
  M[N - 8][8] = 1;
  let n = 0; for (let c = N - 1, up = true; c > 0; c -= 2, up = !up){ if (c === 6) c--; for (let q = 0; q < N; q++){ const r = up ? N - 1 - q : q; for (const x of [c, c - 1]) if (M[r][x] === null) M[r][x] = +(stream[n++] || 0) ^ ((r + x) % 2 === 0 ? 1 : 0); } }
  return `<svg viewBox="-3 -3 35 35" role="img" aria-label="Code that opens the answers" shape-rendering="crispEdges"><rect x="-3" y="-3" width="35" height="35" fill="#fff"/><path fill="#000" d="${M.flatMap((l, r) => l.map((v, c) => v ? `M${c} ${r}h1v1h-1z` : '')).join('')}"/></svg>`;
}
// The pages are measured, so the site's letters must be there first; a font that arrives later would change every height.
const wsFonts = async () => { try { await Promise.all(['400 15px Nunito', 'italic 400 13px Nunito', '700 15px Nunito', '600 24px Fredoka'].map(f => document.fonts.load(f, 'Aa1÷−√²'))); } catch(e){} };
const wsUrl = id => `https://owlmarkapp.com/#ws/${id}`;
// Lays the questions out on pages of a fixed size, so the name and the sheet number are on every page in every browser.
function wsLay(box, k, key, ids, id, max){
  const its = ids.map(q => BANK[key].items.find(x => x.id === q)).filter(Boolean).map(x => wsItem(key, x)), g = key.slice(-1), k2 = wsK2(key);
  const names = [...new Set(its.map(it => (TOPICS[key].find(t => TOPICS.match(t, it)) || {}).name).filter(Boolean))].slice(0, its.length > WS_N ? 8 : 4);
  const page = first => { const d = document.createElement('div'); d.className = 'wspage' + (k2 ? ' wsk2' : '');
    d.innerHTML = `${first ? `<header><img src="/logo-owl.svg" alt="" width="52" height="52"><div><h1>${its.length > WS_N ? 'Weekly ' : ''}Math ${gname(g)} worksheet</h1><p>${names.map(esc).join(' · ')}</p><p class="wsname"><b>Name:</b> ${esc(k.nick)} <b>Date:</b> <u></u></p>${g === 'K' || g === '1' ? '<p class="wsn">Grown-ups: read each question aloud if your child is still learning to read.</p>' : ''}</div><div class="wsqr"><span class="qr"></span><small>Scan for answers<br>(parent sign-in)</small></div></header>` : ''}<main></main><footer>&nbsp;</footer>`; box.appendChild(d); return d; };
  box.innerHTML = ''; let pg = page(true), used = [];
  its.forEach(it => { const w = document.createElement('div'); w.innerHTML = wsQ(it, used.length + 1, k2); const q = w.firstChild;
    const fits = () => { const m = pg.querySelector('main'); m.appendChild(q); return m.scrollHeight <= m.clientHeight + 1; };
    if (!fits()){ q.remove(); if (max && box.children.length >= max) return; pg = page(false); fits(); } used.push(it.id); });
  const n = box.children.length; [...box.children].forEach((d, i) => { d.querySelector('footer').innerHTML = `<span>Made for ${esc(k.nick)}'s family only. Please do not copy or post.</span><span>owlmarkapp.com · <span class="wsnm"></span>Sheet <b class="wsid"></b> · Page ${i + 1} of ${n}</span>`; });
  if (id) wsStamp(box, id);
  return used;
}
/* The worksheet's name (Nehal 2026-12-27: "subject grade & yyyymmdd", with "weekly" before the subject on weekly sheets):
   "Math Grade 5 20261227" or "Weekly Math Grade 5 20261227", the day the sheet was made. It is in the footer of every page
   and, with "Owlmark Worksheet" in front, it is the page title while the sheet is open, which is the name a saved or mailed PDF gets. */
const wsName = s => { const d = new Date(s.t || Date.now()), p2 = n => String(n).padStart(2, '0'); return `${s.kind === 'any' ? 'Weekly ' : ''}${SUBJ.math.name} ${gname(String(s.grade).slice(-1))} ${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}`; };
function wsNamed(view, s){ const nm = wsName(s); view.box.querySelectorAll('.wsnm').forEach(x => { x.textContent = nm + ' · '; }); if (view.v.dataset.t0 == null) view.v.dataset.t0 = document.title; document.title = 'Owlmark Worksheet ' + nm; }
const wsStamp = (box, id) => { box.querySelectorAll('.wsid').forEach(x => { x.textContent = id; }); const q = box.querySelector('.qr'); if (q) q.innerHTML = qrSvg(wsUrl(id)); };
// On a screen narrower than the paper the whole page is shown smaller, so nothing (the code, a choice) is off to the side.
// Only the preview shrinks: the pages are laid out at full size, and print ignores this (index.html, @media print).
function wsFit(){ const b = document.querySelector('#wsview .wspages'); if (!b) return; const w = b.offsetWidth, z = Math.min(1, b.parentNode.clientWidth / (w + 16));
  b.style.transform = z < 1 ? `translateX(${(b.parentNode.clientWidth - w * z) / 2 - b.offsetLeft}px) scale(${z})` : ''; b.style.marginBottom = z < 1 ? `${-b.offsetHeight * (1 - z)}px` : ''; }
function wsView(){
  let v = document.getElementById('wsview'); if (v) v.remove(); v = document.createElement('div'); v.id = 'wsview'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Worksheet');
  v.innerHTML = '<div class="wsbar"><button class="sun" type="button" id="wsprint" disabled>🖨️ Print</button><span></span><button class="ghost" type="button" id="wsclose">Close</button></div><div class="wspages"></div>';
  const esc1 = e => { if (e.key === 'Escape') shut(); }, back = document.activeElement, shut = () => { if (v.dataset.t0 != null) document.title = v.dataset.t0; v.remove(); removeEventListener('resize', wsFit); document.body.classList.remove('wson'); document.removeEventListener('keydown', esc1); if (back && back.isConnected) back.focus(); };
  // An iPhone or iPad prints the page a little larger than the paper allows, which pushed each footer onto an extra page (Nehal's PDF, 2026-12-27): print smaller there.
  document.body.classList.toggle('wsios', /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1));
  v.shut = shut; addEventListener('resize', wsFit); document.body.appendChild(v); document.body.classList.add('wson'); document.addEventListener('keydown', esc1);
  v.querySelector('#wsclose').onclick = shut; v.querySelector('#wsprint').onclick = () => window.print(); return { v, shut, box: v.querySelector('.wspages') };
}
async function wsOpen(k, kind, btn){
  const err = btn.closest('.asec').querySelector('.err'), say = t => { if (err && err.isConnected) err.textContent = t; };
  say(''); btn.disabled = true; let view = null;
  try {
    const g = await wsLoad(k, true), key = SUBJ.math.pre + nearG('math', k.grade); let s = g.now.find(x => x.kind === kind);
    if (!need(s ? s.grade : key, k.state || '')) throw new Error('The questions did not load. Check your internet connection and try again.');
    view = wsView(); await wsFonts();
    if (s) wsLay(view.box, k, s.grade, s.qs, s.id);
    else {
      const p = wsPick(k, kind, g.used), qs = p && wsLay(view.box, k, p.key, p.qs, '', kind === 'any' ? WS_PAGES : 2); if (!qs || qs.length < 4) throw new Error('We could not make this worksheet. Please try again.');
      s = (await apiCall('/api/worksheet', 'POST', { kid: k.id, kind, tz: wsTz(), qs })).sheet;
      // Another device may have made today's sheet a moment ago: then that one is shown.
      wsLay(view.box, k, s.grade, s.qs, s.id); g.now = g.now.filter(x => x.kind !== kind).concat(s); g.used = g.used.concat(s.qs);
      // Printed questions count as seen, so practice on the screen brings other ones first.
      try { const sk = `owl.seen.${k.id}.${BANK[s.grade].short}.${s.grade}`, l = JSON.parse(localStorage.getItem(sk) || '[]'); localStorage.setItem(sk, JSON.stringify([...new Set([...l, ...s.qs])].slice(-3000))); syncMark(sk); } catch(e){}
      renderFamily();
    }
    wsNamed(view, s);
    const paper = Math.ceil(view.box.children.length / 2); view.v.querySelector('.wsbar span').textContent = `Print on both sides to use ${paper === 1 ? 'one sheet' : `${NUMW[paper] || paper} sheets`} of paper.`;
    wsFit(); view.v.querySelector('#wsprint').disabled = false; view.v.querySelector('#wsprint').focus();
  } catch(x){ if (view) view.shut(); say(x.message); }
  btn.disabled = false;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ws]'); if (!b) return; const k = kidById(b.dataset.id); if (!k) return;
  if (b.dataset.ws === 'any' && !((wsGot[k.id] || {}).now || []).some(x => x.kind === 'any')) return askYes('Make this week\'s worksheet?', `${k.nick} gets one weekly worksheet: ${WEEKLY_N} questions on the same topics as the weekly practice test. You can print it again until the end of ${wsDay(6)}, and the next one is ready on ${wsDay(7)}.`, 'Yes, make it', 'Not now', () => wsOpen(k, 'any', b));
  wsOpen(k, b.dataset.ws, b); });
/* The answers: owlmarkapp.com/#ws/<sheet number>, the address in the code on the sheet. */
async function wsAnswers(id){
  const pv = document.getElementById('wsview'); if (pv && pv.shut) pv.shut(); // the answers never open behind a worksheet preview
  let d = document.getElementById('wsans'); if (d) d.remove(); d = document.createElement('div'); d.id = 'wsans'; d.className = 'whoask'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Worksheet answers');
  const show = (h, foot) => { d.innerHTML = `<div class="whobox wsabox"><div class="wsain">${h}</div><div class="row-b">${foot || ''}<button class="ghost" type="button" data-x="1">Close</button></div></div>`; d.querySelector('[data-x]').onclick = () => { d.remove(); document.body.classList.remove('skopen'); }; };
  document.body.appendChild(d); document.body.classList.add('skopen');
  if (fam.state !== 'in'){ show('<h3>Worksheet answers</h3><p>The answers and step-by-step explanations open in the Owlmark account this worksheet was made for.</p><p class="note">Got this sheet from someone else? You can try free practice for your own child.</p>', '<button class="sun" type="button" id="wsin">Sign in</button><a class="btn ghost" href="#practice" id="wsfree">Try free practice</a>');
    d.querySelector('#wsin').onclick = () => { d.remove(); document.body.classList.remove('skopen'); signNext = 'ws/' + id; signMode = 'in'; location.hash = '#signin'; };
    d.querySelector('#wsfree').onclick = () => { d.remove(); document.body.classList.remove('skopen'); }; return; }
  show('<h3>Worksheet answers</h3><p class="note">Loading…</p>');
  try {
    const s = (await apiCall('/api/worksheet?id=' + encodeURIComponent(id))).sheet, k = kidById(s.kid) || { nick: 'your child', state: '' };
    if (!need(s.grade, k.state || '')) throw new Error('The questions did not load. Check your internet connection and try again.');
    // A grade the child has since left comes as a sample, so some of its questions may be missing.
    const its = s.qs.map(q => BANK[s.grade].items.find(x => x.id === q)), gone = its.filter(x => !x).length;
    show(`<h3>Answers for ${esc(k.nick)}'s worksheet</h3><p class="note">${gname(s.grade)} math · made ${fmtDate(s.t)} · sheet ${esc(s.id)}</p><p class="note">Tap a question to see how to solve it.</p><div class="review">${its.map((x, i) => { if (!x) return ''; const it = wsItem(s.grade, x);
      return `<details class="rv"><summary><h3><span>${i + 1}.</span> ${escB(wsKey(it))}</h3></summary><p><b>Question:</b> ${escLn(it.stem)}</p>${it.fig ? `<div class="fig">${figs[it.fig.k](it.fig)}</div>` : ''}<div class="wbox"><b>How to solve it:</b> ${colWork(it) || whyHtml(it.why)}</div></details>`; }).join('')}</div>${gone ? `<p class="note">${gone} question${gone > 1 ? 's are' : ' is'} no longer available here.</p>` : ''}`);
  } catch(x){ show(`<h3>Worksheet answers</h3><p>${esc(x.message)}</p>`); }
}
// On paper the choices have letters, so the answer says which letter to look for.
const wsKey = it => it.wr ? String(key(it)).trim() : it.type === 'mc' ? `${String.fromCharCode(65 + it.answer)}. ${key(it)}` : it.type === 'multi' ? it.answer.slice().sort((a, b) => a - b).map(j => `${String.fromCharCode(65 + j)}. ${it.choices[j]}`).join('; ') : it.type === 'ebsr' ? it.parts.map((p, i) => `Part ${'AB'[i]}: ${wsKey(p)}`).join(' · ') : String(key(it)).trim();
// This week's plan on the child page, right under the daily 10 (Nick 2026-12-16): the kid sees the next plan day
// and can start it in one tap. The yellow "do this next" border moves here once today's 10 minutes are done.
// Progress charts on the child page, per subject (Nick 2026-12-16: the weekly email's charts, in the app).
const pctN = (g, n) => n ? Math.round(g / n * 100) : 0;
const lvCls = p => p >= 75 ? 'ok' : p >= 60 ? 'mid' : 'low';
const starsHtml = p => { const n = p >= 90 ? 5 : p >= 80 ? 4 : p >= 70 ? 3 : p >= 60 ? 2 : 1; return `<span class="stars" title="${p}% correct" aria-label="${n} of 5 stars">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`; };
function skillsOfRes(k, subj, list){
  const names = {}; for (const [key, ts] of Object.entries(TOPICS)) if (Array.isArray(ts) && subjOfKey(key) === subj) for (const t of ts) for (const c of t.codes || []) if (!names[c]) names[c] = t.name;
  const sk = {}, add = (nm, g, n) => { if (!nm || !n) return; const a = sk[nm] = sk[nm] || { g: 0, n: 0 }; a.g += g; a.n += n; };
  for (const r of list) {
    // Two skills can share one standard (commas and grammar are both ELA.8.C.3.1), so count by skill whenever the result says which.
    const ts = TOPICS[SUBJ[subj].pre + r.grade] || [], tm = String(r.mode).startsWith('topic:') && ts.find(t => 'topic:' + t.id === r.mode);
    if (tm) add(tm.name, r.got, r.n);
    else if (r.tops && Object.keys(r.tops).length) for (const [id, v] of Object.entries(r.tops)) add((ts.find(t => t.id === id) || {}).name, v[0], v[1]);
    else if (r.skills && Object.keys(r.skills).length) for (const [c, v] of Object.entries(r.skills)) add(names[c], v[0], v[1]);
  }
  return sk;
}
/* Skill cards (Nick 2026-12-23): on a child's page a parent can tap a skill name to see what the skill means, one worked
   example from its lesson, the child's results, and a button to practice it. Signed-in kids see plain names (or start the skill). */
const topicNamed = (subj, grade, name) => { const P = SUBJ[subj].pre, gs = [grade, ...ALLG.filter(g => g !== grade)];
  for (const g of gs){ const t = (TOPICS[P + g] || []).find(t => t.name === name); if (t) return { t, g }; } return null; };
const skName = (k, subj, at, name) => fam.kidMode || !at || !(LESSONS[SUBJ[subj].pre + at.g] || {})[at.t.id] ? `<b>${esc(name)}</b>`
  : `<button type="button" class="linkish skn" data-skc="1" aria-haspopup="dialog" data-id="${esc(k.id)}" data-s="${subj}" data-g="${esc(at.g)}" data-t="${esc(at.t.id)}">${esc(name)}</button>`;
function skillCard(from, k, root){
  const { s: subj, g, t: tid } = from.dataset, key = SUBJ[subj].pre + g, t = (TOPICS[key] || []).find(x => x.id === tid); need(key, k ? k.state || '' : ''); const L = (LESSONS[key] || {})[tid]; if (!t || !L || L.hold || !k) return;
  const W = [].concat(L.watch || [])[0], ex = L.ex, note = (OWL_NOTE_IDS[`${subj}-${g}`] || new Set()).has(tid), li = a => `<ol class="lsteps">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
  const r = g === k.grade ? skillStatus(k, subj, fam.hist[k.id] || []).find(x => x.t.id === tid) : null, nk = esc(k.nick);
  const how = !r || !r.n ? `${nk} has not practiced this skill yet.` : `<b>${r.ok} of ${r.n} right</b> in all practice${r.n >= 5 ? ` (${r.pct}%)` : ''}. ${r.s === 'm' ? '🎓 Mastered.' : r.s === 'h' ? 'May need help.' : r.n < 5 ? 'Too few questions to judge yet.' : 'Practicing.'}`;
  const shown = W ? `<p class="lq">${esc(W.q)}</p>${W.board ? boardHtml(W.board) : pics(W) + li(W.steps)}<p class="lans">✅ ${esc(W.a)}</p>${W.careful ? `<p class="lcare"><span class="bem" aria-hidden="true">⚠️</span> <b>Common mistake:</b> ${esc(W.careful)}</p>` : ''}`
    : ex ? `<p class="lq">${esc(ex.q)}</p>${li(String(ex.why || '').split('\n').filter(Boolean))}<p class="lans">✅ ${esc(ex.a)}</p>` : '';
  const d = document.createElement('div'); d.className = 'whoask skask'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'skh');
  d.innerHTML = `<div class="whobox skbox"><button type="button" class="skx" data-x="1" aria-label="Close">✕</button><div class="skin">
      <p class="note">${esc(gname(g))} ${esc(SUBJ[subj].name.toLowerCase())} skill</p><h3 id="skh">${esc(t.name)}</h3>
      <h4>In plain words</h4><p>${L.emoji ? `<span aria-hidden="true">${L.emoji}</span> ` : ''}${esc(L.hook)}</p>
      <h4>How ${nk} is doing</h4><p>${how}</p>
      ${shown ? `<h4>A worked example</h4>${shown}` : ''}
      ${L.card ? '<p class="note">🔒 The full lesson, step by step, comes with a paid plan. <a href="/pricing">See the plans</a></p>' : `<details><summary>How to do it, step by step</summary>${pics(L)}${li(L.steps.map(x => x.replace(/^Step \d+:\s*/i, '')).map(x => x.charAt(0).toUpperCase() + x.slice(1)))}${L.tip ? `<p class="ltip">🦉 <b>Owl tip:</b> ${esc(L.tip)}</p>` : ''}</details>`}</div>
    <div class="row-b"><button class="sun" type="button" data-go="1">Practice this skill</button>${note ? `<a class="btn ghost" href="/owl-notes/#${esc(key)}-${esc(tid)}" target="_blank" rel="noopener">📒 Owl Note</a>` : ''}</div></div>`;
  document.body.appendChild(d); document.body.classList.add('skopen');
  const key2 = e => { if (e.key === 'Escape') return close(true);
      if (e.key !== 'Tab') return; const f = [...d.querySelectorAll('button, a[href], summary')], a = f[0], z = f[f.length - 1];   // Tab stays inside the card
      if (e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); } },
    close = back => { d.remove(); document.body.classList.remove('skopen'); document.removeEventListener('keydown', key2); window.removeEventListener('hashchange', gone); if (back && from.isConnected) from.focus(); }, gone = () => close();
  document.addEventListener('keydown', key2); window.addEventListener('hashchange', gone);
  d.onclick = e => { if (e.target === d || e.target.closest('[data-x]')) return close(true);
    if (e.target.closest('[data-go]')){ close(); const b = root.querySelector('#skgo'); Object.assign(b.dataset, { do: 'topic', id: k.id, s: subj, g, t: tid }); b.click(); } };   // same path as every other Start button: asks who is practicing and protects unfinished work
  d.querySelector('[data-x]').focus();
}
function progCards(k, subj, mine, last){
  const ws = weekStart(), D = 864e5, W = 7 * D, sum = (a, f) => a.reduce((s, x) => s + f(x), 0), kidV = !!fam.kidMode;
  const week = mine.filter(x => x.t0 >= ws), prev = mine.filter(x => x.t0 >= ws - W && x.t0 < ws);
  const n = sum(week, x => x.n || 0), g = sum(week, x => x.got || 0), pn = sum(prev, x => x.n || 0), pg = sum(prev, x => x.got || 0);
  const mins = Math.round(sum(week, x => x.t1 > x.t0 ? Math.min(x.t1 - x.t0, Math.max(1, x.n || 0) * 3 * 6e4) : 0) / 6e4);
  const byDay = Array.from({ length: 7 }, (_, i) => { const r = week.filter(x => x.t0 >= ws + i * D && x.t0 < ws + (i + 1) * D); return { n: sum(r, x => x.n || 0), g: sum(r, x => x.got || 0) }; });
  const days = byDay.filter(d => d.n).length, p = pctN(g, n), spq = n ? Math.round(mins * 60 / n) : 0;
  // Compare with last week only when both weeks have enough questions: 3 out of 3 last week is not a real 100% (Nick's screenshot 2026-12-23).
  const was = n >= 10 && pn >= 10 ? pctN(pg, pn) : null;
  const mx = Math.max(10, ...byDay.map(d => d.n));
  const tile = (big, small, cls = '') => `<div class="ptile"><b class="${cls}">${big}</b><small>${small}</small></div>`;
  const bars = byDay.map((d, i) => `<div class="pbar"><em>${d.n || ''}</em><span class="${d.n ? lvCls(pctN(d.g, d.n)) : ''}" style="height:${d.n ? Math.max(6, Math.round(d.n / mx * 100)) : 0}%"></span><small>${'MTWTFSS'[i]}</small></div>`).join('');
  const sk = skillsOfRes(k, subj, week), skP = skillsOfRes(k, subj, prev);
  const skills = Object.entries(sk).map(([nm, a]) => ({ nm, ...a, p: pctN(a.g, a.n), was: a.n >= 5 && skP[nm] && skP[nm].n >= 5 ? pctN(skP[nm].g, skP[nm].n) : null })).sort((a, b) => b.n - a.n).slice(0, 6);
  const card1 = `<div class="asec prog"><h3>This week</h3>
    <div class="ptiles">${tile(n, 'questions')}${tile(n ? p + '%' : '–', was == null ? 'correct' : `correct<br>last week ${was}%`, n ? lvCls(p) : '')}${tile(days, `day${days === 1 ? '' : 's'} practiced`)}${tile(mins, `minute${mins === 1 ? '' : 's'}${spq ? `<br>${spq} sec each` : ''}`)}</div>
    ${n && n < 20 ? `<p class="note" style="margin:6px 0 0"><small>Only ${n} question${n === 1 ? '' : 's'} so far this week, so the percent can swing a lot.</small></p>` : ''}
    ${n ? `<p class="plab">Questions by day</p><div class="pbars">${bars}</div>
    ${skills.length ? `<p class="plab">Skills this week</p><ul class="pskills">${skills.map(s => { const d = s.was == null ? null : s.p - s.was; return `<li><span>${skName(k, subj, topicNamed(subj, k.grade, s.nm), s.nm)}<small>${s.g} of ${s.n} right${s.was != null ? ` · last week ${s.was}%` : ''}</small></span><span class="pr">${s.n >= 3 ? starsHtml(s.p) : '<small>too few to rate</small>'}<b class="${lvCls(s.p)}">${s.p}%${d ? ` <i class="${d > 0 ? 'ok' : 'dn'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}</i>` : ''}</b></span></li>`; }).join('')}</ul>` : ''}`
    : `<p class="note">No ${SUBJ[subj].name.toLowerCase()} practice yet this week.</p>`}
    ${last ? `<p class="note">Last ${SUBJ[subj].name.toLowerCase()} test: <b>${pctOf(last)}%</b> on ${fmtDate(last.t1 || last.t0)}</p>` : ''}</div>`;
  // Last 6 weeks: share correct per week, and a 4-week practice calendar.
  const trend = Array.from({ length: 6 }, (_, i) => { const a = ws - (5 - i) * W, r = mine.filter(x => x.t0 >= a && x.t0 < a + W), q = sum(r, x => x.n || 0); return { a, p: q ? pctN(sum(r, x => x.got || 0), q) : null }; });
  if (!trend.some(t => t.p != null)) return { week: card1, six: '' };
  const md = t => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const heat = Array.from({ length: 28 }, (_, i) => { const a = ws - 3 * W + i * D, q = sum(mine.filter(x => x.t0 >= a && x.t0 < a + D), x => x.n || 0); return { a, q }; });
  const card2 = `<div class="asec prog"><h3>Last 6 weeks</h3><p class="plab">Correct answers by week <small>(goal: 75%)</small></p>
    <div class="pbars wk"><i class="gline" style="bottom:calc(18px + (100% - 18px) * .6)"></i>${trend.map((t, i) => `<div class="pbar"><em>${t.p == null ? '–' : t.p + '%'}</em><span class="${t.p == null ? '' : lvCls(t.p)}${i < 5 ? ' old' : ''}" style="height:${t.p == null ? 0 : Math.max(4, t.p * .8)}%"></span><small>${i === 5 ? 'This wk' : md(t.a)}</small></div>`).join('')}</div>
    <p class="plab">Days practiced, last 4 weeks</p><div class="pheat">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<small>${d}</small>`).join('')}${heat.map(h => `<span class="h${!h.q ? 0 : h.q < 10 ? 1 : h.q < 25 ? 2 : 3}${h.a > Date.now() ? ' fut' : ''}" title="${md(h.a)}: ${h.q} question${h.q === 1 ? '' : 's'}">${h.a > Date.now() ? '' : new Date(h.a).getDate()}</span>`).join('')}</div>
    <p class="note"><small>Darker = more questions that day.</small></p></div>`;
  return { week: card1, six: card2 };
}
// Name of the school break this week falls in ('' in a normal week), for a plan that is running or not started yet.
function planBreak(k, subj){
  const bk = SUBJ[subj].pre + nearG(subj, k.grade), pl = planFor(bk, k.state); if (!pl || !PLANS.current) return '';
  let sv = null; try { sv = JSON.parse(localStorage.getItem(`owl.plan.${k.id}.${bk}`)); } catch(e){}
  return (sv && sv.done ? planNow(sv, pl) : PLANS.current(PLANS.schoolStart(), pl.weeks.length)).brk || '';
}
function planCard(k, subj){
  const g = nearG(subj, k.grade), bk = SUBJ[subj].pre + g, pl = planFor(bk, k.state), kidV = !!fam.kidMode; if (!pl || !PLANS.schedule || !family(subj)) return '';
  let sv = null; try { sv = JSON.parse(localStorage.getItem(`owl.plan.${k.id}.${bk}`)); } catch(e){}
  const head = `<h3>${kidV ? 'My' : 'This week’s'} plan</h3>`;
  const c0 = sv && sv.done ? null : PLANS.current(PLANS.schoolStart(), pl.weeks.length);
  if (c0 && c0.brk) return `<div class="asec pcard">${head}<p class="note"><b>${esc(c0.brk)}:</b> no plan days this week. The plan picks up at week ${c0.n} on ${brkBack(pl, PLANS.schoolStart(), c0.n) || 'the first school week'}. The 10 minutes and the test-ready path are open any time.</p></div>`;
  if (!sv || !sv.done) return `<div class="asec pcard">${head}<p class="note">${kidV ? 'Three short practice days a week, each with a quick lesson first.' : 'A plan for the school year: one theme a week and three short practice days, each with a quick lesson first.'}</p><div class="row-b"><button class="sun" type="button" data-do="practice" data-id="${esc(k.id)}" data-s="${subj}">📅 ${kidV ? 'Start my plan' : 'Start the weekly plan'}</button></div></div>`;
  const now = planNow(sv, pl), wk = PLANS.schedule(pl, sv.start).weeks[now.n - 1]; if (!wk) return '';
  if (now.brk) return `<div class="asec pcard">${head}<p class="note"><b>${esc(now.brk)}:</b> no plan days right now. Enjoy the break! Week ${now.n} starts on ${brkBack(pl, sv.start, now.n) || 'the first school week'}.</p></div>`;
  const light = wk.kind === 'light', req = light ? 1 : wk.days.length, isDone = i => !!sv.done[`${now.n}-${i}`];
  const label = d => d.test === 'full' ? 'Full-length practice test' : d.test === 'sample' ? 'Mixed review of the last 4 weeks' : (d.review ? 'Review: ' : '') + (((TOPICS[bk] || []).find(t => t.id === d.topic) || {}).name || d.topic);
  const next = wk.days.findIndex((_, i) => !isDone(i)), today = Object.entries(sv.done).some(([key, t]) => key.startsWith(now.n + '-') && dayKey(t) === dToday());
  const allDone = wk.days.every((_, i) => isDone(i) || (light && i)), hot = !allDone && !today && (dailyDone(k, subj) || !dailyParts(k, subj));
  return `<div class="asec pcard${hot ? ' hot' : ''}">${head}<p class="note" style="margin:0 0 10px">Week ${now.n}: <b>${esc(wk.title)}</b>${light ? ' · light week, Day 1 is enough' : ''}${now.n > 1 && !Object.keys(sv.done).length ? `<br><small>The plan follows the school year, so it starts at week ${now.n}. ${kidV ? 'You have' : esc(k.nick) + ' has'} not missed anything.</small>` : ''}</p>
    <ol class="pdays">${wk.days.map((d, i) => `<li class="${isDone(i) ? 'ok' : ''}"><span class="pd">${isDone(i) ? '✓ ' : ''}Day ${i + 1}</span><span class="pl">${esc(label(d))}${light && i ? ' (optional)' : ''}</span>${isDone(i) ? doneOn(sv.done[`${now.n}-${i}`]) : ''}${!isDone(i) && i === next ? `<span class="row-b"><button class="${hot ? 'sun' : 'ghost'}" type="button" data-do="pday" data-id="${esc(k.id)}" data-s="${subj}" data-day="${i}">Start Day ${i + 1}</button></span>` : ''}</li>`).join('')}</ol>
    <p class="note" style="margin:0">${allDone ? (kidV ? 'All done for this week. Great work!' : 'This week’s plan is done.') : today ? (kidV ? 'You did a plan day today. Come back tomorrow for the next one!' : 'A plan day was done today. One a day works best.') : `${Math.min(wk.days.filter((_, i) => isDone(i)).length, req)} of ${req} day${req > 1 ? 's' : ''} done. Each day starts with a short lesson, then ${PLAN_DAY_N} questions.`}</p></div>`;
}
function startDaily(kid, subj){
  const k = kidById(kid), p = k && dailyParts(k, subj); if (!p) return;
  pane = 'plan'; st = fresh(p.g, k.id, subj); setup(st.grade); practiceOn(true);
  Object.assign(st, { preview: pvFor(k.id), mode: 'topic', topic: null, daily: 1, chk: {}, try1: {}, planDay: null, started: true, t0: Date.now(), dpart: {}, dtop: {} });
  const seen = seenGet(), used = new Set(), fams = {}, h = st.t0 | 0;
  const j = id => { let x = h; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return (x >>> 0) % 1e6; };
  // Share the 10 out over the parts this child has (3 review, 4 fix, 3 new when all three are there).
  const W = { fresh: 3, fix: 4, now: 3 }, have = Object.keys(W).filter(x => p[x].length), tot = have.reduce((a, x) => a + W[x], 0), want = {};
  let rest = DAILY_N; have.forEach((x, i) => { want[x] = i === have.length - 1 ? rest : Math.round(DAILY_N * W[x] / tot); rest -= want[x]; });
  const seq = [], told = [];
  // Start level from the child's last results in this subject and grade (at least 20 answers): a child who gets most
  // right starts on hard questions, a child who misses most starts on easy ones. No results yet: medium, and
  // lvNext() then changes the level after each answer. A question family (same question, other numbers) is used at most
  // twice before the level is looked at, so a set never becomes five look-alike questions.
  const rec = (fam.hist[k.id] || []).filter(x => subjOfResult(x) === subj && x.grade === p.g && x.n > 0 && x.got >= 0).sort((x, y) => (x.t1 || x.t0 || 0) - (y.t1 || y.t0 || 0)).slice(-6);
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
  lvStart(() => { save(); render(); goPractice(); });
}
/* Test-ready path (Nick 2026-12-17): check-up test -> fix-it plan of the weakest skills from that test
   (lesson + topic set each) -> retest with new questions -> before/after, then a new plan from the retest.
   Everything comes from saved results, so it works on every device with no extra storage. */
const PATH_MAX = 4, PATH_OK = 70;
function testPath(k, subj, mine){
  const fulls = mine.filter(x => x.mode === 'full' && x.grade === k.grade && x.tops).sort((a, b) => (a.t1 || a.t0) - (b.t1 || b.t0));
  const cur = fulls[fulls.length - 1], prev = fulls[fulls.length - 2]; if (!cur) return { cur: null };
  const key = SUBJ[subj].pre + cur.grade, ts = TOPICS[key] || [], at = cur.t1 || cur.t0;
  const pct = v => v && v[1] ? Math.round(v[0] / v[1] * 100) : null;
  // Weakest skills on the check-up: under 80% with at least 2 questions, lowest first (more misses break ties).
  let weak = Object.entries(cur.tops).map(([id, v]) => ({ t: ts.find(t => t.id === id), v, p: pct(v) }))
    .filter(x => x.t && x.v[1] >= 2 && x.p < 80).sort((a, b) => a.p - b.p || (b.v[1] - b.v[0]) - (a.v[1] - a.v[0])).slice(0, PATH_MAX);
  if (weak.length < 3) for (const r of skillStatus(k, subj, mine)) if (weak.length < 3 && r.s === 'h' && !weak.some(w => w.t.id === r.t.id)) weak.push({ t: r.t, v: cur.tops[r.t.id] || null, p: pct(cur.tops[r.t.id]) });
  const fix = weak.map(w => { const sets = mine.filter(x => x.mode === 'topic:' + w.t.id && (x.t1 || x.t0) > at);
    const best = sets.reduce((b, x) => Math.max(b, pctOf(x)), -1); return { ...w, tries: sets.length, best, done: best >= PATH_OK }; });
  // Before and after: the skills the last plan worked on, last check-up vs this one.
  // Only compare when the child practiced between the two tests, so "before and after" means something.
  const between = prev && mine.some(x => /^topic:/.test(String(x.mode)) && (x.t1 || x.t0) > (prev.t1 || prev.t0) && x.t0 < cur.t0);
  const cmp = between ? Object.keys(prev.tops).map(id => ({ t: ts.find(t => t.id === id), a: pct(prev.tops[id]), b: pct(cur.tops[id]), n: (prev.tops[id] || [])[1] || 0 }))
    .filter(x => x.t && x.a != null && x.b != null && x.n >= 2 && x.a < 80).sort((x, y) => x.a - y.a).slice(0, PATH_MAX) : [];
  return { cur, prev: between ? prev : null, fix, cmp, ready: fix.every(f => f.done) };
}
function pathCard(k, subj, mine){
  if (!family(subj) || !BANK[SUBJ[subj].pre + k.grade]) return '';
  const p = testPath(k, subj, mine), kidV = !!fam.kidMode, who = kidV ? 'you' : esc(k.nick), r = readiness(k, subj, mine);
  const steps = ['Check-up', 'Fix-it plan', 'Retest', 'Compare'];
  const bar = n => `<ol class="tpsteps" aria-label="Path steps">${steps.map((s, i) => `<li class="${i < n ? 'ok' : i === n ? 'on' : ''}"><b>${i < n ? '✓' : i + 1}</b><span>${s}</span></li>`).join('')}</ol>`;
  const head = `<h3>${kidV ? 'My test-ready path' : 'Test-ready path'}</h3>`;
  const tbtn = (label, cls) => `<button class="${cls}" type="button" data-do="pathtest" data-id="${esc(k.id)}" data-s="${subj}">${label}</button>`;
  if (!p.cur) return `<div class="asec tpath">${head}${bar(0)}<p class="note">Start with a full-length check-up test. Owlmark then picks the ${SUBJ[subj].name.toLowerCase()} skills ${who} missed most and builds a short fix-it plan: a lesson and ${TOPIC_N} questions for each. A retest with new questions shows what improved.</p><p class="note"><b>Only a full-length test moves this path.</b> Daily, weekly and topic practice still build ${kidV ? 'your' : 'the'} skills.</p>
    <div class="row-b">${tbtn('📝 Take the check-up test', 'sun')}</div><p class="note"><small>It is as long as the real test, so pick a day with no rush. ${kidV ? 'You' : esc(k.nick)} can stop and finish it later on ${k.carry ? 'any device' : 'the same device'}.</small></p></div>`;
  const when = fmtDate(p.cur.t1 || p.cur.t0), sc = pctOf(p.cur);
  const cmp = p.prev ? `<div class="tpcmp"><p class="plab">Before and after</p><p class="tpscore"><span>Last check-up <b>${pctOf(p.prev)}%</b></span><span aria-hidden="true">→</span><span>This one <b class="${lvCls(sc)}">${sc}%</b></span>${sc !== pctOf(p.prev) ? `<i class="${sc > pctOf(p.prev) ? 'ok' : 'low'}">${sc > pctOf(p.prev) ? '+' : ''}${sc - pctOf(p.prev)}</i>` : ''}</p>
    ${p.cmp.length ? `<ul class="tpcl">${p.cmp.map(x => `<li><span>${skName(k, subj, { t: x.t, g: p.cur.grade }, x.t.name)}</span><span>${x.a}% → <b class="${lvCls(x.b)}">${x.b}%</b></span></li>`).join('')}</ul>` : ''}</div>` : '';
  if (!p.fix.length) return `<div class="asec tpath">${head}${bar(p.prev ? 4 : 2)}${cmp}<p class="note"><b>${sc}% on the check-up from ${when}: ${bandOf(sc)}</b>, with no weak skills to fix. Keep up the weekly plan, and take another check-up in 2 or 3 weeks with new questions.</p><div class="row-b">${tbtn('Take another check-up', 'ghost')}</div></div>`;
  const left = p.fix.filter(f => !f.done).length, nextFix = planBreak(k, subj) ? p.fix.find(f => !f.done) : null; // no plan day to do in a break: the next skill is the next step
  return `<div class="asec tpath${p.ready ? ' hot' : ''}">${head}${bar(p.ready ? 2 : 1)}${cmp}
    <p class="note" style="margin:0 0 10px">${p.prev ? `Retest on ${when}` : `Check-up on ${when}`}: <b>${sc}%, ${bandOf(sc)}</b>. ${p.ready ? `All ${p.fix.length} skills are fixed. Time for the retest!` : `${sc >= 80 ? `A strong score overall. ${p.fix.length === 1 ? 'This skill was' : `These ${p.fix.length} skills were`} the weakest part, so fix ${p.fix.length === 1 ? 'it' : 'them'} next` : `Fix ${p.fix.length === 1 ? 'this skill' : `these ${p.fix.length} skills`} next`} (a short lesson and ${TOPIC_N} questions each), then retest with new questions.`}</p>
    <ol class="pdays tpfix">${p.fix.map(f => `<li class="${f.done ? 'ok' : ''}"><span class="pl">${f.done ? '<b>✓</b> ' : ''}${skName(k, subj, { t: f.t, g: p.cur.grade }, f.t.name)}<br><small class="note">${f.p != null ? `${f.p}% on the ${p.prev ? "retest" : "check-up"}` : 'Needs help in practice'}${f.tries ? ` · practice: best ${f.best}%${f.done ? '' : `, aim for ${PATH_OK}%`}` : ''}</small></span>${f.done ? '' : `<button class="${f === nextFix ? 'sun' : 'ghost small'}" type="button" data-do="topic" data-id="${esc(k.id)}" data-s="${subj}" data-g="${p.cur.grade}" data-t="${f.t.id}">${f.tries ? 'Try again' : 'Start'}</button>`}</li>`).join('')}</ol>
    <div class="row-b">${tbtn(p.ready ? '📝 Take the retest' : 'Retest now anyway', p.ready ? 'sun' : 'linkbtn')}</div>
    <p class="note"><small>${p.ready ? 'The retest uses new questions, then shows before and after.' : `${left} to go. A skill counts as fixed at ${PATH_OK}% or more on its practice set.`}</small></p></div>`;
}
// " (so far: 10 science questions)": says where sticker progress came from when a subject tab is still empty.
const bySubj = all => { const l = Object.keys(SUBJ).map(s => [s, all.filter(x => subjOfResult(x) === s).reduce((a, x) => a + (x.n || 0), 0)]).filter(x => x[1]); return l.length ? ` (so far: ${l.map(([s, n]) => `${n} ${SUBJ[s].name.toLowerCase()}`).join(', ')} question${l.length === 1 && l[0][1] === 1 ? '' : 's'})` : ''; };
function childPage(k){
  if (!hasSubj(famSubj, k.state, k.grade)) famSubj = 'math'; // this child's state or grade has no science test
  const all = fam.hist[k.id] || [], subj = famSubj, mine = all.filter(x => subjOfResult(x) === subj);
  const tests = mine.filter(x => !/^(topic|daily)/.test(String(x.mode))), last = tests[tests.length - 1], av = avatar(k);
  const rows = skillStatus(k, subj, mine), cnt = s => rows.filter(r => r.s === s);
  const grp = (s, title, icon, note) => { const r = cnt(s); return `<details class="sgrp ${s}"${s === 'h' && r.length ? ' open' : ''}><summary><span class="sic" aria-hidden="true">${icon}</span><span><b>${r.length}</b> ${title}</span></summary>
    ${r.length ? `<p class="note">${note}</p><div class="smap">${r.map(x => `<button type="button" class="linkish sk ${x.s}" ${kidV ? 'data-do="topic"' : 'data-skc="1" aria-haspopup="dialog"'} data-id="${esc(k.id)}" data-s="${subj}" data-g="${k.grade}" data-t="${x.t.id}">${esc(x.t.name)}${x.n >= 5 ? ` <small title="${x.ok} of ${x.n} right in all practice">${x.pct}%</small>` : x.n ? ' <small title="Fewer than 5 questions so far">new</small>' : ''}</button>${s === 'm' ? `<button type="button" class="certb" data-cert="${esc(x.t.id)}" data-id="${esc(k.id)}" data-s="${subj}" title="Print a certificate" aria-label="Print a certificate for ${esc(x.t.name)}">🎓</button>` : ''}`).join('')}</div>${s === 'm' ? '<p class="note">Tap 🎓 to print a certificate of mastery.</p>' : ''}` : '<p class="note">None yet.</p>'}</details>`; };
  const wk = weekStart(), week = all.filter(x => x.t0 >= wk && subjOfResult(x) === subj), answered = week.reduce((s, x) => s + (x.n || 0), 0);
  const tname = x => { const key = SUBJ[subjOfResult(x)].pre + x.grade, t = String(x.mode).startsWith('topic:') && (TOPICS[key] || []).find(t => 'topic:' + t.id === x.mode); return t ? t.name : String(x.mode).startsWith('topic:sim-') ? 'Simulation practice' : x.mode === 'daily' ? 'Daily 10 minutes' : x.mode === 'full' ? 'Full-length test' : x.mode === 'weekly' ? 'Weekly practice' : 'Quick sample'; };
  const have = earned(all, k), kidV = !!fam.kidMode, pc = progCards(k, subj, mine, last);
  // One unfinished activity at a time, always shown the same way: what it is, how far, Keep going or Discard.
  const wip = st.started && !st.done && st.kid === k.id && !document.getElementById('practice').classList.contains('on'), wn = wipN(st);
  let wname = ''; if (wip){ let tp = null; try { tp = st.mode === 'topic' && !st.daily ? ((TOPICS[SUBJ[st.subject].pre + st.grade] || []).find(t => t.id === st.topic) || null) : null; } catch(e){}
    wname = (st.daily ? 'Daily 10 minutes' : st.mode === 'topic' && String(st.topic).startsWith('sim-') ? 'Simulation practice' : st.mode === 'topic' ? 'Topic practice' + (tp ? ': ' + tp.name : '') : st.mode === 'full' ? 'Full-length practice test' : st.mode === 'weekly' ? 'Weekly practice' : st.mode === 'recheck' ? 'Re-check' : 'Quick sample'); }
  const wsub = wip && SUBJ[st.subject] ? SUBJ[st.subject].name : '', wprog = wip ? (st.pre ? 'not started yet' : st.mode === 'topic' ? `${wn} of ${(st.seq || []).length} questions answered` : `${wn} question${wn === 1 ? '' : 's'} answered so far`) : '';
  const wipCard = wip ? `<div class="asec wip"><h3>${kidV ? 'You have practice in progress' : 'Practice in progress'}${st.preview ? ' (parent preview)' : ''}</h3><p style="margin:0 0 10px"><b>${esc(wsub)} · ${esc(wname)}</b><br>${wprog}. ${st.preview ? 'This preview is kept on this device only. Nothing is added to ' + esc(k.nick) + '\'s progress.' : (kidV ? 'Your' : 'The') + (k.carry ? ' answers are saved.' : ' answers are saved on this device.')}</p>${st.preview ? '' : wipNote(kidV, esc(k.nick), k.carry)}<div class="row-b"><button class="sun" type="button" data-do="resume">▶︎ Keep going</button><button class="ghost" type="button" data-do="discard">Discard it</button></div></div>` : '';
  const seeCard = repSee(k) && SUBJ[st.subject] ? `<div class="asec wip"><h3>${kidV ? 'Your last practice' : 'Last practice'}</h3><p style="margin:0 0 10px"><b>${esc(SUBJ[st.subject].name)} · ${esc(tname({ mode: st.mode === 'topic' ? (st.daily ? 'daily' : 'topic:' + st.topic) : st.mode, grade: st.grade, subj: st.subject }))}</b><br>The answers and steps stay on this device until the next practice starts.</p><div class="row-b"><button class="ghost" type="button" data-do="seerep">📋 See the answers again</button></div></div>` : '';
  const khelp = kidV ? `<details class="kidhelp khelp"><summary>❓ <b>Help</b></summary>
    <p><b>What do I do first?</b> Your 10 minutes, then one day of your plan. The yellow button shows what to do next.</p>
    <p><b>Stuck on a question?</b> Give it your best try. In practice, a miss gives you a hint and a second try, then the steps. Tests have no hints, but you see how to solve everything at the end.</p>
    <p><b>Need to stop?</b> Tap Take a break under the question, or just close the page. Your answers are saved on this device. Next time, press Keep going.</p>
    <p><b>The owl is not talking?</b> Turn the sound up, switch off silent mode, and press ▶︎ again. You can always read the owl's words in the bubble.</p>
    <p><b>Forgot your username or password?</b> Ask your grown-up. They can see your username and make a new password on their Account page.</p>
    <p><b>Something looks wrong?</b> Tell your grown-up. They can send us a message from their account.</p></details>` : '';
  const guide = `<details class="kidhelp khelp"><summary>📖 <b>How to read this page</b></summary>
    <p><b>Who is practicing.</b> ${whoIs(k.id) === 'me' ? `You chose parent preview, so nothing you start on this page is saved or counted as ${esc(k.nick)}'s work. Use the switch line on this page when ${esc(k.nick)} takes over.` : `Start buttons on this page count as ${esc(k.nick)}'s work. Choose "I'm a parent, just looking" for a parent preview: you can try anything and nothing is saved.`}</p>
    <p><b>Today's 10 minutes, the plan and the test-ready path</b> are the three things ${esc(k.nick)} can do. The 10 minutes is the daily habit, the plan follows the school year with 3 short days a week, and the path is test, fix the weakest skills, retest.</p>
    <p><b>Skills.</b> Each skill has one percent over all practice. <i>Mastered</i> is 80% or better over at least 8 questions, <i>may need help</i> is under 60% over at least 5, and the rest are <i>practicing</i>. 0 mastered is normal in the first week or two: there are not enough questions yet.</p>
    <p><b>Scores are in points.</b> Most questions are worth 1 point and two-part questions are worth 2, so a 10-question set can show 12/12.</p>
    <p><b>Percentages</b> on a few questions swing a lot. Under about 20 questions, treat a number as a first look, not a level.</p>
    <p><b>Ready for the test?</b> After 30 answers Owlmark shows an estimate by skill area: on track (75% or more correct lately), close (60 to 74%) or needs work. Recent practice counts more. It is Owlmark's estimate, not an official score, and it gets steadier every week.</p>
    <p><b>Mistake fingerprint.</b> The kind of mistake that keeps coming back, such as a regrouping slip or stopping one step early, with a tip for home. It needs the same kind of mistake 3 times in 2 sessions.</p>
    ${lpOn(k, 'math', k.grade) ? `<p><b>Lost Points Report.</b> After a full-length math test, a short re-check asks two new questions on each skill that lost the most points. Two right means ${esc(k.nick)} knows the skill, so the report looks at how the point was lost: answered very fast, changed from a right answer, an unfamiliar question format, near the end, or left blank. It is an estimate, not an official score.</p>` : ''}
    <p><b>Goals</b> reset every Monday. Change them, the grade or the state with Edit. Questions? Write to admin@owlmarkapp.com.</p></details>`;
  const html = `${kidV ? '' : `<div class="cswitch" role="navigation" aria-label="Children">${fam.kids.map(c => `<a href="#child/${esc(c.id)}" class="cpill"${c.id === k.id ? ' aria-current="page"' : ''}><span class="av" style="background:${avBg(c.c)}" aria-hidden="true">${avatar(c)[0]}</span>${esc(c.nick)}</a>`).join('')}${fam.kids.length < 3 ? '<button type="button" class="cpill" data-do="addkid">+ Add a child</button>' : ''}</div>${fam.kids.length >= 3 ? `<p class="note capn"><small>${KID_CAP}</small></p>` : ''}`}
    <div class="chead"><span class="av big" style="background:${avBg(k.c)}" role="img" aria-label="${av[1]} picture">${av[0]}</span><div><h2>${kidV ? `Hi, ${esc(k.nick)}!` : `${esc(k.nick)}'s page`}</h2><p class="note">${gname(k.grade)}${kidV ? '' : ` · ${esc(kidWhere(k))}`}${kidV ? (b => b && family(subj) ? `<br>${esc(b)}: no plan days this week. Do your 10 minutes, then try your test-ready path. The yellow button shows what to do next.` : '<br>Do your 10 minutes first, then the next day of your plan. The yellow button shows what to do next.')(planBreak(k, subj)) : `${k.login ? ` · kid username <b>${esc(k.login.replace(/^[a-z]/, c => c.toUpperCase()))}</b>` : ''} · <a href="#account" data-do="edit" data-id="${esc(k.id)}">Edit</a>`}</p></div></div>
    ${kidV ? '' : fbStrip(true)}
    ${kidV ? '' : (w => `<p class="wholine who-${w || 'ask'}">${w === 'kid' ? `🧒 <b>${esc(k.nick)} is practicing.</b> Practice started here is saved to ${esc(k.nick)}'s progress.` : w === 'me' ? `👀 <b>Parent preview.</b> Practice you start here is not saved and does not change ${esc(k.nick)}'s scores, plan or skills.` : `The Start buttons below count as <b>${esc(k.nick)}'s work</b>. We'll ask who is practicing before the first one.`} ${w ? `<button class="linkbtn" type="button" data-do="who" data-id="${esc(k.id)}" data-w="${w === 'kid' ? 'me' : 'kid'}">${w === 'kid' ? "Switch to parent preview" : `${esc(k.nick)} is practicing now`}</button>` : `<button class="linkbtn" type="button" data-do="who" data-id="${esc(k.id)}" data-w="me">I'm just looking</button>`}</p>`)(whoIs(k.id))}
    ${kidV ? '' : guide}
    ${khelp}${wipCard}${seeCard}
    ${subjNav(k, subj, 'home')}
    ${!family(subj) && !kidV ? upsell('The weekly plan, daily practice and full-length tests', subj) : ''}
    <div class="cgrid">
      <div class="ccol">
        ${family(subj) ? dailyCard(k, subj) + (subj === 'math' ? wsCard(k) : '') + planCard(k, subj) + lpCard(k, subj) + pathCard(k, subj, mine) : ''}
        ${kidV && !all.length ? `<div class="asec"><h3>Your progress shows up here</h3><p class="note">After your first practice you will see your skills, scores and ${stkW(k, 2)} on this page.</p></div><div hidden>` : '<div>'}
        <div class="asec"><h3>Skills in ${gname(k.grade)} ${SUBJ[subj].name.toLowerCase()}</h3>
          ${kidV ? grp('h', 'to work on next', '💪', 'These are your best skills to practice next. Tap one to start with a short lesson.') : grp('h', 'may need help', '🚩', 'Under 60% right over at least 5 questions, counting all practice. Tap one to see what it means and practice it.')}
          ${grp('p', 'practicing', '📈', kidV ? 'You are getting there. A few more questions will show what you know.' : 'Just started (fewer than 5 questions), 60–79% right, or 80%+ on fewer than 8 questions.')}
          ${grp('m', 'mastered', '🎓', kidV ? 'You got 8 out of 10 or better on these. Nice work!' : '80% or better over at least 8 questions.')}
          <p class="note">${cnt('n').length} of ${rows.length} skills not started yet.${!kidV && cnt('n').length < rows.length ? ' Tap any skill to see what it means.' : ''}${!kidV && !cnt('m').length ? ' 0 mastered is normal at the start: a skill needs 80% or better over at least 8 questions.' : ''}</p></div>
        ${pc.six}
        <div class="asec"><h3>Practice test scores</h3>${tests.length ? trendChart(tests) + `<p class="note"><small>Tests only. Daily 10 minutes and topic sets count in Skills, This week and Recent activity.</small></p>` : `<p class="note">No ${SUBJ[subj].name.toLowerCase()} practice tests yet.${mine.length ? ` This chart shows tests only. Topic sets and daily practice (${mine.reduce((a, x) => a + (x.n || 0), 0)} questions so far) count in Skills, This week and Recent activity.` : ''}</p>`}</div>
        <div class="asec"><h3>Recent activity</h3>${mine.length || (wip && st.subject === subj && wn) ? `<div class="scroll"><table class="hist"><thead><tr><th>Date</th><th>Activity</th><th>Score</th></tr></thead><tbody>${wip && st.subject === subj && wn ? `<tr><td>${fmtDate(st.t0)}</td><td>${esc(wname)} <em class="lv m">in progress</em></td><td>${wn} answered</td></tr>` : ''}${mine.slice().reverse().slice(0, 10).map(x => `<tr><td>${fmtDate(x.t1 || x.t0)}</td><td>${esc(tname(x))}</td><td>${x.got}/${x.n} (${pctOf(x)}%)${wpNote(k.id, x)}</td></tr>`).join('')}</tbody></table></div>${kidV ? '' : '<p class="note"><small>Scores are in points: two-part questions are worth 2, so a 10-question set can show 12/12.</small></p>'}` : `<p class="note">Nothing yet. ${hasPlan(subj, k.grade) ? 'Tap Weekly plan to start.' : 'Start with today’s 10 minutes or a topic.'}</p>`}</div></div>
      </div>
      <div class="ccol">
        <div class="asec"><h3>Goals</h3>${goalBar(k, subj) || (kidV ? '<p class="note">No weekly goal yet. Ask your grown-up to set one.</p>' : `<p class="note">No weekly goal. <a href="#account" data-do="edit" data-id="${esc(k.id)}">Set one</a></p>`)}</div>
        ${family(subj) && !kidV ? readyCard(k, subj, mine) : ''}
        ${family(subj) && !kidV ? fingerCard(k, subj, mine) : ''}
        ${kidV && !all.length ? '' : pc.week}
        ${rewardCard(k, have.size, kidV)}<div class="asec"><h3>${olderG(k.grade) ? 'Badges' : 'Sticker book'} · ${have.size} of ${stkList(all, k).length * MEDAL.length}</h3><p class="note">${stkW(k, 2).replace(/^./, c => c.toUpperCase())} count all subjects together${bySubj(all)}. Every ${stkW(k, 1)} has five levels: bronze, silver, gold, diamond and crown.</p>${stickerBook(all, k)}</div>
      </div>
    </div>${kidV ? '' : fbStrip()}`;
  // Kid view: one yellow button (the next thing to do); every other start button is plain. Unfinished practice comes first.
  if (!kidV) return html;
  let first = true;
  // Nothing left that needs doing today: no yellow button, so the page must not point to one.
  if (!html.includes('<button class="sun"')) return html.replace(/(Do your 10 minutes[^<]*?) ?The yellow button shows what to do next\./, 'You did today\'s work! Anything more is a bonus.');
  return html.replace(/<button class="sun"/g, m => first ? (first = false, m) : '<button class="ghost"').replace(wip ? /(pcard|tpath) hot/g : /$^/, '$1').replace(wip ? /asec daily(?!done)/g : /$^/, 'asec daily dailydone');
}

/* Parent feedback (signed-in parents only, never kid logins). After 2 weeks on Owlmark a card asks once
   (Not now = ask again in 7 days; never before FB_FROM); a "Send us feedback" link is always on the child page and Account. */
const BETA_TO = new Date(2027, 2, 1).getTime();   // the beta survey (#beta-feedback) is offered until March 1, 2027
const FB_DAY = 86400000, FB_FROM = new Date(2027, 0, 15).getTime();
function fbStrip(top){
  if (fam.state !== 'in' || fam.kidMode) return '';
  let skip = 0; try { skip = +localStorage.getItem('owl.fbskip') || 0; } catch(e){}
  // Beta families invited over the holidays: no ask before Jan 15, 2027 (Nick), then 14 days after sign-up.
  const due = fam.since && Date.now() >= FB_FROM && Date.now() - fam.since >= 14 * FB_DAY && !fam.fbAt && Date.now() - skip > 7 * FB_DAY;
  if (top) return due ? `<div class="banner fbask"><span><span class="bem" aria-hidden="true">🦉</span> <b>How is Owlmark going so far?</b> Two minutes of feedback helps us fix what matters most to your family.</span><span class="row-b"><button class="sun small" type="button" data-fb="open">Share feedback</button><button class="linkbtn" type="button" data-fb="skip">Not now</button></span></div>` : '';
  return due ? '' : `<p class="note fbline">${fam.fbAt ? 'Thanks for your feedback! ' : ''}<button class="linkbtn" type="button" data-fb="open">💬 Send us feedback</button>: what's working, what's confusing, what you'd like next.${Date.now() < BETA_TO ? ' Beta tester? <button class="linkbtn" type="button" data-fb="beta">Fill in the 2-minute beta survey</button>.' : ''}</p>`;
}
const BETA_Q = [
  ['start', 'How easy was it to sign up and add your child?', [['easy', 'Very easy'], ['ok', 'OK'], ['hard', 'Hard']]],
  ['used', 'What has your child used? Pick all that apply.', [['plan', 'Weekly plan'], ['daily', 'Daily 10 minutes'], ['topic', 'Practice by topic'], ['test', 'Full practice test'], ['lessons', 'Lessons'], ['notes', 'Owl Notes']], 1],
  ['minutes', 'On a practice day, about how long does your child practice?', [['0', 'Not started yet'], ['10', 'About 10 minutes'], ['20', 'About 20 minutes'], ['30', '30 minutes or more']]],
  ['level', 'For your child\'s grade, the questions were:', [['easy', 'Too easy'], ['right', 'About right'], ['hard', 'Too hard']]],
  ['like', 'Did the practice feel like your state\'s test?', [['yes', 'Yes'], ['some', 'Somewhat'], ['no', 'No'], ['unsure', 'Not sure']]],
  ['explain', 'Were the step-by-step explanations clear?', [['yes', 'Yes'], ['some', 'Somewhat'], ['no', 'No']]],
  ['pay', 'Would you keep Owlmark at the regular price after the beta?', [['yes', 'Yes'], ['maybe', 'Maybe'], ['no', 'No']]]
];
function fbOpen(beta){
  if (beta === true) return betaOpen();
  let d = document.getElementById('fbdlg');
  if (!d){ d = document.createElement('dialog'); d.id = 'fbdlg'; d.className = 'fbdlg'; d.setAttribute('aria-labelledby', 'fbh'); document.body.appendChild(d); }
  d.innerHTML = `<form id="fbf"><h3 id="fbh">How is Owlmark working for your family?</h3>
    <fieldset class="fbrate"><legend>Your rating</legend>${['😞', '🙁', '😐', '🙂', '😍'].map((e, i) => `<label><input type="radio" name="fbr" value="${i + 1}"><span aria-hidden="true">${e}</span><span class="sr">${i + 1} out of 5</span></label>`).join('')}</fieldset>
    <label for="fbg">What is working well?</label><textarea id="fbg" rows="3" maxlength="1500"></textarea>
    <label for="fbx">What should we fix or add?</label><textarea id="fbx" rows="3" maxlength="1500"></textarea>
    <p class="note">Please leave out your child's full name and school. If we have a question, we'll reply to <b>${esc(fam.email || '')}</b>.</p>
    <p class="err" id="fberr" role="alert"></p>
    <div class="row-b"><button class="sun" type="submit" id="fbsend">Send feedback</button><button class="ghost" type="button" id="fbclose">Cancel</button></div></form>`;
  const close = () => { d.close(); };
  d.querySelector('#fbclose').onclick = close;
  d.querySelector('#fbf').onsubmit = async e => {
    e.preventDefault();
    const r = d.querySelector('input[name=fbr]:checked'), btn = d.querySelector('#fbsend');
    busy(btn, true, 'Sending...');
    try {
      await apiCall('/api/feedback', 'POST', { rating: r ? +r.value : null, good: d.querySelector('#fbg').value, fix: d.querySelector('#fbx').value, page: (location.hash || '#').split('/')[0] });
      fam.fbAt = Date.now();
      d.innerHTML = `<h3 id="fbh">Thank you!</h3><p>Your feedback goes straight to the people who build Owlmark. We read every note.</p><div class="row-b"><button class="sun" type="button" id="fbok">Close</button></div>`;
      d.querySelector('#fbok').onclick = close;
      renderFamily(); renderAccount();
    } catch(x){ d.querySelector('#fberr').textContent = x.message; busy(btn, false, 'Send feedback'); }
  };
  if (d.showModal) d.showModal(); else d.setAttribute('open', '');
}
function betaOpen(){
  let d = document.getElementById('fbdlg');
  if (!d){ d = document.createElement('dialog'); d.id = 'fbdlg'; d.className = 'fbdlg'; d.setAttribute('aria-labelledby', 'fbh'); document.body.appendChild(d); }
  d.innerHTML = `<form id="fbf" class="betaf"><h3 id="fbh">Owlmark beta survey</h3><p class="note">About 2 minutes. Skip any question you like. Your answers shape what we fix first.</p>
    <fieldset class="fbrate"><legend>1. Overall, how is Owlmark working for your family?</legend>${['😞', '🙁', '😐', '🙂', '😍'].map((e, i) => `<label><input type="radio" name="fbr" value="${i + 1}"><span aria-hidden="true">${e}</span><span class="sr">${i + 1} out of 5</span></label>`).join('')}</fieldset>
    ${BETA_Q.map(([k, q, opts, many], i) => `<fieldset class="betaq"><legend>${i + 2}. ${q}</legend>${opts.map(([v, l]) => `<label><input type="${many ? 'checkbox' : 'radio'}" name="bq-${k}" value="${v}"> ${l}</label>`).join('')}</fieldset>`).join('')}
    <fieldset class="betaq betan"><legend>${BETA_Q.length + 2}. How likely are you to recommend Owlmark to another parent? (0 = not at all, 10 = very likely)</legend>${Array.from({ length: 11 }, (_, i) => `<label><input type="radio" name="bq-nps" value="${i}"><span>${i}</span></label>`).join('')}</fieldset>
    <label for="fbg">${BETA_Q.length + 3}. What is working well?</label><textarea id="fbg" rows="3" maxlength="1500"></textarea>
    <label for="fbx">${BETA_Q.length + 4}. What should we fix or add first?</label><textarea id="fbx" rows="3" maxlength="1500"></textarea>
    <p class="note">Please leave out your child's full name and school. Your answers are linked to your account so we can reply to <b>${esc(fam.email || '')}</b>.</p>
    <p class="err" id="fberr" role="alert"></p>
    <div class="row-b"><button class="sun" type="submit" id="fbsend">Send survey</button><button class="ghost" type="button" id="fbclose">Cancel</button></div></form>`;
  const close = () => { d.close(); };
  d.querySelector('#fbclose').onclick = close;
  d.querySelector('#fbf').onsubmit = async e => {
    e.preventDefault();
    const r = d.querySelector('input[name=fbr]:checked'), btn = d.querySelector('#fbsend'), beta = {};
    BETA_Q.forEach(([k, , , many]) => { const c = [...d.querySelectorAll(`input[name="bq-${k}"]:checked`)].map(x => x.value); if (c.length) beta[k] = many ? c : c[0]; });
    const n = d.querySelector('input[name="bq-nps"]:checked'); if (n) beta.nps = +n.value;
    busy(btn, true, 'Sending...');
    try {
      await apiCall('/api/feedback', 'POST', { rating: r ? +r.value : null, good: d.querySelector('#fbg').value, fix: d.querySelector('#fbx').value, page: '#beta-feedback', beta });
      fam.fbAt = Date.now();
      d.innerHTML = `<h3 id="fbh">Thank you!</h3><p>Your answers go straight to the people who build Owlmark. We read every one.</p><div class="row-b"><button class="sun" type="button" id="fbok">Close</button></div>`;
      d.querySelector('#fbok').onclick = close;
      renderFamily(); renderAccount();
    } catch(x){ d.querySelector('#fberr').textContent = x.message; busy(btn, false, 'Send survey'); }
  };
  if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  d.scrollTop = 0;
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-fb]'); if (!b) return;
  if (b.dataset.fb === 'open') fbOpen();
  if (b.dataset.fb === 'beta') fbOpen(true);
  if (b.dataset.fb === 'skip'){ try { localStorage.setItem('owl.fbskip', String(Date.now())); } catch(x){} renderFamily(); }
});

/* Your to-do list (Nehal 2026-12-27): what is waiting for the parent, at the top of the dashboard. Today: written answers to
   read and score (only for children with "Save written answers" on) and an earned reward to give. Hidden when empty. */
function waItem(k, w){
  const t = waTot(w), nk = esc(k.nick), day = new Date(w.t1 || w.t0).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  return `<details class="todo" data-wak="${esc(k.id)}" data-wat="${esc(w.t0)}"><summary><b><span aria-hidden="true">✍️</span> ${t.left ? `Score ${nk}'s written answer${w.q.length > 1 ? 's' : ''}` : `${nk}'s written answer${w.q.length > 1 ? 's' : ''}`}</b><small>${esc(w.name || 'Practice')} · ${day} · <span data-wasum>${waLine(t)}</span></small><span class="todo-go">${t.left ? 'Read and score' : 'Open'} ▾</span></summary>
    <p class="note">Read each answer, then tick every line the answer really does. Each line is 1 point. Points are saved as you tick. They never change the test score.</p>
    ${w.q.map((x, i) => `<section class="waq"><p class="note" style="margin:0">Written answer ${i + 1} of ${w.q.length}${x.t ? ` · about "${esc(x.t)}"` : ''}</p><p><b>Prompt:</b> ${esc(x.p)}</p><div class="wans">${esc(x.a)}</div><p class="note">${String(x.a).split(/\s+/).filter(Boolean).length} words</p>
      <fieldset class="wpbox" data-waq="${i}"><legend>Checklist for a strong answer</legend>${x.r.map((r, j) => `<label><input type="checkbox" data-waj="${j}"${x.m && x.m[j] === 1 ? ' checked' : ''}><span>${esc(r)}</span></label>`).join('')}
        <label class="wpnone"><input type="checkbox" data-wanone${x.m && !x.m.includes(1) ? ' checked' : ''}><span>None of these yet (0 points)</span></label><p class="wppts" role="status">${x.m ? `Parent score: ${x.m.filter(v => v === 1).length} of ${x.r.length} points` : ''}</p></fieldset>
      ${x.s ? `<details><summary>See a sample strong answer</summary><p style="white-space:pre-wrap">${esc(x.s)}</p></details>` : ''}</section>`).join('')}</details>`;
}
function todoCard(){
  if (fam.kidMode || fam.state !== 'in') return '';
  const rows = fam.kids.filter(k => k.wsave).flatMap(k => waAll(k.id).map(w => ({ k, w, left: waTot(w).left }))), open = rows.filter(r => r.left), done = rows.filter(r => !r.left);
  const rw = fam.kids.flatMap(k => { const c = earned(fam.hist[k.id] || [], k).size; return rwOf(k).filter(r => c - (r.b || 0) >= r.n).map(r => ({ k, r })); });
  if (!rows.length && !rw.length) return '';
  return `<div class="asec todos" id="todo"><h3>📋 Your to-do list</h3>
    ${open.length || rw.length ? '' : '<p class="note" style="margin:0 0 8px">Nothing is waiting for you.</p>'}
    ${rw.map(({ k, r }) => `<p class="todo todo-rw"><span><b><span aria-hidden="true">🎁</span> Give ${esc(k.nick)} the reward: ${esc(r.t)}</b><small>${esc(k.nick)} earned it. Then press "Mark as given" on <a href="#child/${esc(k.id)}">${esc(k.nick)}'s page</a>.</small></span></p>`).join('')}
    ${open.map(r => waItem(r.k, r.w)).join('')}
    ${done.length ? `<details class="todo-done"><summary>Written answers scored in the last ${WA_DAYS} days (${done.length})</summary>${done.map(r => waItem(r.k, r.w)).join('')}</details>` : ''}
    ${rows.length ? `<p class="note" style="margin:8px 0 0"><small>Written answers are kept for ${WA_DAYS} days because "Save written answers" is on. You can turn it off for each child under Account, Children, which deletes the saved writing.</small></p>` : ''}</div>`;
}
document.addEventListener('change', e => {
  const inp = e.target; if (!(inp instanceof Element) || !inp.matches('[data-waj],[data-wanone]') || fam.kidMode) return;
  const box = inp.closest('[data-waq]'), d = inp.closest('[data-wak]'); if (!box || !d) return;
  const kid = d.dataset.wak, w = waGet(kid, d.dataset.wat), x = w && w.q[+box.dataset.waq]; if (!x || !kidById(kid)) return;
  const boxes = [...box.querySelectorAll('[data-waj]')], none = box.querySelector('[data-wanone]');
  if (inp === none){ boxes.forEach(b => { b.checked = false; }); x.m = none.checked ? x.r.map(() => 0) : null; }
  else { const m = boxes.map(b => b.checked ? 1 : 0); none.checked = false; x.m = m.includes(1) ? m : null; }
  waSet(kid, w); waScore(kid, w);
  box.querySelector('.wppts').textContent = x.m ? `Parent score: ${x.m.filter(v => v === 1).length} of ${x.r.length} points` : '';
  const sm = d.querySelector('[data-wasum]'); if (sm) sm.textContent = waLine(waTot(w));
});
/* Family reward: a parent picks a real treat earned with new stickers. Kids see it on their page (read only). */
let rwEdit = null; // { id, slot } while a parent is writing or changing a reward
// Nehal 2026-12-28: the choices are 5 to 25 new stickers, a family can set two rewards per child, and a change asks first.
const RW_N = [5, 8, 10, 15, 20, 25], RW_MAX = 2;
const rwOf = k => (Array.isArray(k.rewards) ? k.rewards : k.reward ? [k.reward] : []).filter(r => r && r.t);
function rewardCard(k, count, kidV){
  const list = rwOf(k), nick = esc(k.nick), ed = !kidV && rwEdit && rwEdit.id === k.id ? Math.min(rwEdit.slot, list.length) : -1;
  if (kidV && !list.length) return '';
  const form = slot => { const r = list[slot], pick = r ? RW_N.reduce((a, n) => Math.abs(n - r.n) < Math.abs(a - r.n) ? n : a) : RW_N[0];
    return `<div class="rwrow rwform">
    <label class="note" for="rwt">When ${nick} earns new ${stkW(k)}, ${nick} gets:</label><input id="rwt" maxlength="80" placeholder="Ice cream trip, pick the movie, extra park time..." value="${r ? esc(r.t) : ''}">
    <label class="note" for="rwn">How many new ${stkW(k)}?</label><select id="rwn">${RW_N.map(n => `<option${pick === n ? ' selected' : ''}>${n}</option>`).join('')}</select>
    <p class="note">${nick} will see this on their page. Counting starts from today's ${count} ${stkW(k, count)}. With steady practice, expect about 2 new ${stkW(k)} a week in the first weeks and about 1 a week after that.</p><p class="err" id="rwerr" role="alert"></p>
    <div class="row-b"><button class="sun small" type="button" data-rw="save" data-slot="${slot}" data-id="${esc(k.id)}">Save reward</button><button class="ghost small" type="button" data-rw="cancel">Cancel</button></div></div>`; };
  const row = (r, slot) => { const got = Math.max(0, count - (r.b || 0)), done = got >= r.n;
    return `<div class="rwrow${done ? ' won' : ''}">
    ${done ? `<p class="rwbig">🎉 ${kidV ? 'You earned it' : `${nick} earned it`}: <b>${esc(r.t)}</b>!</p><p class="note">${kidV ? `You earned ${r.n} new ${stkW(k, r.n)}. Show your grown-up!` : `${nick} earned the ${r.n} new ${stkW(k, r.n)} this reward was set for.`}</p>`
      : `<p>${Math.min(got, r.n)} of ${r.n} new ${stkW(k)} toward <b>${esc(r.t)}</b></p><span class="sbar big" aria-hidden="true"><s style="width:${Math.round(100 * got / r.n)}%"></s></span>`}
    ${kidV || ed >= 0 ? '' : `<div class="row-b">${done ? `<button class="sun small" type="button" data-rw="clear" data-slot="${slot}" data-id="${esc(k.id)}">Mark as given</button>` : ''}<button class="ghost small" type="button" data-rw="edit" data-slot="${slot}" data-id="${esc(k.id)}">${done ? 'Set a new reward' : 'Change'}</button>${done ? '' : `<button class="linkbtn" type="button" data-rw="clear" data-slot="${slot}" data-id="${esc(k.id)}">Remove</button>`}</div>`}</div>`; };
  const won = list.some(r => count - (r.b || 0) >= r.n), many = list.length > 1;
  return `<div class="asec rwd${won ? ' won' : ''}"><h3>🎁 ${kidV ? (many ? 'Your rewards' : 'Your reward') : (many ? 'Family rewards' : 'Family reward')}</h3>
    ${!list.length && ed < 0 ? `<p class="note">Pick a real treat ${nick} can earn with new ${stkW(k)}, like an ice cream trip or choosing the family movie. You can set up to two rewards, for example a small one and a big one.</p>` : ''}
    ${list.map((r, i) => ed === i ? form(i) : row(r, i)).join('')}${ed === list.length ? form(ed) : ''}
    ${!kidV && ed < 0 && list.length < RW_MAX ? `<div class="row-b rwadd"><button class="ghost small" type="button" data-rw="edit" data-slot="${list.length}" data-id="${esc(k.id)}">${list.length ? 'Add a second reward' : 'Set a reward'}</button></div>` : ''}</div>`;
}
async function rewardAct(b){
  const k = kidById(b.dataset.id), a = b.dataset.rw, slot = +b.dataset.slot || 0;
  if (a === 'cancel'){ rwEdit = null; renderFamily(); return; }
  if (!k) return;
  if (a === 'edit'){ rwEdit = { id: k.id, slot }; renderFamily(); const t = document.getElementById('rwt'); if (t) t.focus(); return; }
  const list = rwOf(k).slice(), old = list[slot], base = earned(fam.hist[k.id] || [], k).size;
  const body = a === 'save' ? { slot, text: document.getElementById('rwt').value, goal: +document.getElementById('rwn').value, base } : { slot };
  const run = async () => {
    busy(b, true);
    try { await apiCall('/api/kids/' + k.id + '/reward', 'POST', body);
      if (a === 'save'){ const r = { t: body.text.replace(/\s+/g, ' ').trim().slice(0, 80), n: body.goal, b: base, at: Date.now() }; if (old) list[slot] = r; else list.push(r); } else list.splice(slot, 1);
      k.rewards = list; k.reward = list[0] || null; rwEdit = null; renderFamily();
    } catch(x){ const e = document.getElementById('rwerr'); if (e) e.textContent = x.message; else famNote = x.message; busy(b, false); }
  };
  // A change to a reward that is already set asks first: the child sees it, and the count starts again.
  if (!old) return run();
  const got = Math.max(0, base - (old.b || 0)), done = got >= old.n, w = stkW(k);
  if (a === 'save'){
    if (body.text.replace(/\s+/g, ' ').trim().length < 2) return run(); // the server answers with what is missing
    return askYes(done ? 'Replace this reward?' : 'Change this reward?', done ? `${k.nick} already earned "${old.t}". Setting a new reward takes it off ${k.nick}'s page, and the count for the new one starts from today.` : `${k.nick} has ${Math.min(got, old.n)} of ${old.n} new ${w} toward "${old.t}". If you change it, the count starts again from today. ${k.nick} keeps every sticker already earned.`, done ? 'Yes, set the new one' : 'Yes, change it', 'Keep it as it is', run);
  }
  if (done) return run(); // "Mark as given" is the planned end of a reward
  askYes('Remove this reward?', `${k.nick} has ${Math.min(got, old.n)} of ${old.n} new ${w} toward "${old.t}". If you remove it, ${k.nick} will no longer see it.`, 'Yes, remove it', 'Keep it', run);
}

/* Certificate of mastery: one printable page for a mastered skill. */
function printCert(k, tid, subj){
  const key = SUBJ[subj].pre + k.grade, t = (TOPICS[key] || []).find(x => x.id === tid); if (!t) return;
  let el = document.getElementById('printcard'); if (!el){ el = document.createElement('div'); el.id = 'printcard'; document.body.appendChild(el); }
  const day = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  el.innerHTML = `<div class="cert"><img src="/logo-owl.svg" alt="" width="90" height="90"><p class="ck">Certificate of Mastery</p><p>This certificate is proudly awarded to</p><h1>${esc(k.nick)}</h1><p>for mastering</p><h2>${esc(t.name)}</h2><p>${gname(k.grade)} ${SUBJ[subj].name.toLowerCase()} · 80% or better over at least 8 questions</p><p class="cd">${day}</p><p class="cf">🦉 Owlmark · owlmarkapp.com</p></div>`;
  document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  window.print();
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-rw],[data-cert]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if (b.dataset.rw) rewardAct(b); else { const k = kidById(b.dataset.id); if (k) printCert(k, b.dataset.cert, b.dataset.s); }
}, true);

/* My kids: one card per child with Practice and Progress. Adding the first child happens here; editing and removing are on Account. */
const KID_CAP = '3 of 3 child profiles used. Every plan includes up to 3 children. To add a different child, first remove one under <a href="#account" data-capto="1">Account, Children</a>.';
document.addEventListener('click', e => { if (e.target.closest('[data-capto]')) { acctTab = 'kids'; famEdit = null; } });
function renderFamily(){
  if (!famEl) return;
  if (curView() !== 'family'){ famEl.innerHTML = ''; return; }
  if (fam.state === 'loading'){ famEl.innerHTML = '<p class="note">Loading your family…</p>'; return; }
  if (fam.state === 'offline'){ famEl.innerHTML = offlinePanel; return; }
  if (fam.state !== 'in'){ famEl.innerHTML = ''; return; }
  // Skill map: each topic in the child's grade, from topic-set scores and misses on recent tests.
  const skillMap = (k, all) => {
    const ts = TOPICS[k.grade] || []; if (!ts.length) return '';
    const rows = skillStatus(k, 'math', all).map(r => ({ ...r, s: r.s === 'h' ? 'p' : r.s }));
    const n = s => rows.filter(r => r.s === s).length, lab = { m: 'Mastered', p: 'Practicing', n: 'Not started' };
    return `<h4>${gname(k.grade)} skill map (every skill and how it is going) · ${n('m')} of ${rows.length} mastered</h4>
      <p class="note">Mastered means 80% or better over at least 8 questions, counting all practice. ${n('p') ? `${n('p')} practicing, ` : ''}${n('n')} not started yet.</p>
      <div class="smap">${rows.map(r => `<span class="sk ${r.s}" title="${lab[r.s]}${r.n ? `, ${r.pct}% of ${r.n} questions` : ''}"><i aria-hidden="true">${r.s === 'm' ? '✓' : r.s === 'p' ? '◐' : '○'}</i>${esc(r.t.name)}<span class="sr"> (${lab[r.s]})</span></span>`).join('')}</div>`;
  };
  const card = k => {
    const all = fam.hist[k.id] || [], h = all.filter(x => !/^(topic|daily)/.test(String(x.mode))), tps = all.filter(x => String(x.mode).startsWith('topic')), last = h[h.length-1], have = earned(all, k);
    const tname = x => { const t = (TOPICS[SUBJ[subjOfResult(x)].pre + x.grade] || []).find(t => 'topic:' + t.id === x.mode); return t ? t.name : String(x.mode).startsWith('topic:sim-') ? 'Simulation practice' : 'Topic practice'; };
    const weak = [...new Set(h.slice(-3).flatMap(x => x.missed))].slice(0, 8);
    const open = famView === k.id, av = avatar(k), wip = !!wipOf(k.id);
    const subs = Object.keys(SUBJ).map(s => { const r = all.filter(x => subjOfResult(x) === s), n = r.reduce((a, x) => a + (x.n || 0), 0); return { s, n, p: pctN(r.reduce((a, x) => a + (x.got || 0), 0), n) }; })
      .filter(x => x.n || hasSubj(x.s, k.state, k.grade));
    const pr = open && last ? progressOf(h, last, k) : null;
    return `<div class="kid${open ? ' wide' : ''}">
      <div class="khead"><span class="av" style="background:${avBg(k.c)}" role="img" aria-label="${av[1]} picture">${av[0]}</span>
        <div><h3><a href="#child/${esc(k.id)}">${esc(k.nick)}</a></h3><small>${gname(k.grade)} · ${esc(kidWhere(k))} · ${have.size} ${stkW(k, have.size)}</small></div></div>
      ${all.length ? `<ul class="ksubs">${subs.map(x => `<li><b>${SUBJ[x.s].name}</b><span>${x.n ? `<b class="${lvCls(x.p)}">${x.p}%</b> right · ${x.n} question${x.n === 1 ? '' : 's'}` : 'No practice yet'}</span></li>`).join('')}</ul><p class="note"><small>All practice so far. Last practiced ${fmtDate(Math.max(...all.map(x => x.t1 || x.t0)))}.</small></p>` : `<p class="note">No practice yet. Finish a set to earn the first ${stkW(k, 1)}!</p>`}
      ${goalBar(k)}
      ${weak.length && !open ? `<p class="note"><b>Practice next:</b> ${skillLinks(weak, k)}</p>` : ''}
      <div class="row-b"><button class="sun" type="button" data-do="${wip ? 'resume' : 'practice'}" data-id="${esc(k.id)}">${wip ? '▶︎ Keep going' : 'Practice'}</button><a class="btn ghost small" href="#child/${esc(k.id)}">Open ${esc(k.nick)}'s page</a><button class="ghost" type="button" data-do="edit" data-id="${esc(k.id)}">Edit</button></div>
      ${open && !family('any') ? `<div class="prog">${upsell('Progress and the sticker book')}</div>` : ''}
      ${open && family('any') ? `<div class="prog">
        ${h.length ? `<h4>Scores over time</h4>${trendChart(h)}` : ''}
        ${pr ? `<h4>Improvement in ${gname(last.grade)} ${esc(SUBJ[subjOfResult(last)].name.toLowerCase())}</h4>
          <p>${pr.half > 1 ? `First ${pr.half} tests` : 'First test'}: <b>${pr.a}%</b> · ${pr.half > 1 ? `latest ${pr.half}` : 'latest'}: <b>${pr.b}%</b> · ${delta(pr.b - pr.a)}</p>
          <div class="cats">${pr.cats.map(c => `<div class="cat"><span>${esc(c.name)}</span><span>${c.a}% → ${c.b}% ${delta(c.b - c.a)}</span><div class="track"><i style="width:${c.b}%"></i></div></div>`).join('')}</div>
          ${pr.fixed.length ? `<p class="note"><b>Skills now right that were missed before:</b> ${[...new Set(pr.fixed.map(c => skillOf(c).name))].map(esc).join(', ')}</p>` : ''}
          ${pr.still.length ? `<p class="note"><b>Still tricky (missed more than once):</b> ${skillLinks(pr.still, k, 6)}</p>` : ''}`
        : h.length ? '<p class="note">Finish one more test in the same grade to see improvement by skill area.</p>' : ''}
        ${skillMap(k, all)}
        <h4>${olderG(k.grade) ? 'Badges' : 'Sticker book'} · ${have.size} of ${stkList(all, k).length * MEDAL.length}</h4>
        ${stickerBook(all, k)}
        ${h.length ? `<h4>All tests</h4><div class="scroll"><table class="hist"><thead><tr><th>Date</th><th>Test</th><th>Score</th></tr></thead><tbody>${h.slice().reverse().map(x => `<tr><td>${fmtDate(x.t1 || x.t0)}</td><td>${gname(x.grade)} ${esc(x.test)}, ${x.mode==='full'?'full':'sample'}</td><td>${x.got}/${x.n} (${pctOf(x)}%)${wpNote(k.id, x)}</td></tr>`).join('')}</tbody></table></div>` : ''}
        ${tps.length ? `<h4>Topic practice</h4><div class="scroll"><table class="hist"><thead><tr><th>Date</th><th>Topic</th><th>Score</th></tr></thead><tbody>${tps.slice().reverse().slice(0, 30).map(x => `<tr><td>${fmtDate(x.t1 || x.t0)}</td><td>${gname(x.grade)} ${esc(tname(x))}</td><td>${x.got}/${x.n} (${pctOf(x)}%)</td></tr>`).join('')}</tbody></table></div>` : ''}
      </div>` : ''}
    </div>`;
  };
  const pl = fam.plan || {};
  const choosing = billing && !pl.active && !fam.kids.length && !planPicked && !famEdit;
  const steps = n => `<ol class="steps">${['Choose a plan', 'Add your child', 'Take a practice test'].map((t, i) => `<li class="${i < n ? 'ok' : i === n ? 'now' : ''}"><span>${i < n ? '✓' : i + 1}</span>${t}</li>`).join('')}</ol>`;
  // The three plan cards are copied from the home page's pricing section, so the welcome screen always says what the home page
  // says (Nehal, 2026-12-28: "not in sync with the homepage"). Only the buttons differ: here each card starts a plan directly.
  const homeCard = (i, two, btns) => { const c = document.querySelectorAll('#pricing .pcgrid > .pcard')[i]; if (!c) return '';
    const n = c.cloneNode(true);
    n.querySelectorAll('[data-monthly]').forEach(el => { el.textContent = el.getAttribute('data-monthly'); el.removeAttribute('data-monthly'); el.removeAttribute('data-annual'); });
    n.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    n.querySelectorAll('ul a').forEach(l => l.replaceWith(document.createTextNode(l.textContent)));
    const pb = n.querySelector('.pcbtn'); if (!pb) return ''; pb.className = 'pcbtn' + (two ? ' two' : ''); pb.innerHTML = btns; return n.outerHTML; };
  const homeCards = [homeCard(0, false, '<button class="ghost" type="button" data-a="free">Start free</button>'),
    homeCard(1, true, [['math', 'Math, $6.99/mo'], ['math_year', 'Math, $59/yr'], ['read', 'Reading, $6.99/mo'], ['read_year', 'Reading, $59/yr']].map(([k, t]) => `<button class="ghost" type="button" data-buy="${k}" style="padding-left:2px;padding-right:2px;font-size:13px;white-space:nowrap">${t}</button>`).join('')),
    homeCard(2, true, '<button class="sun" type="button" data-buy="month">Monthly, $9.99</button><button class="ghost" type="button" data-buy="year">Yearly, $79</button>')];
  const chooser = `<div class="welcome"><h3>Welcome to Owlmark!</h3><p>Three quick steps and your child is practicing. Start with a plan. You can upgrade or cancel at any time.</p>${steps(0)}
    ${homeCards.every(Boolean) ? `<div class="pcgrid" style="margin-top:28px">${homeCards.join('')}</div>` : `<div class="plans pick">
      <div class="plan"><h3>Free</h3><div class="price">$0</div><ul><li>3 quick samples a day in each subject, per child, K to 8</li><li>Score report with answer explanations</li><li>Up to 3 child profiles</li></ul><button class="sun" type="button" data-a="free">Start free</button></div>
      <div class="plan"><h3>One subject</h3><div class="price">$6.99<small> / month</small></div><ul><li>One subject: math or reading</li><li><b>Science included at no extra cost</b> (grades 3 to 8)</li><li><b>Social studies included</b> in the grades where your state has it</li><li>Weekly plan that follows the school year, in math or reading</li><li>Topic lessons with practice sets for every skill</li><li>Bi-weekly practice tests</li><li>Unlimited full-length practice tests</li><li>Daily 10 minutes and a test-readiness estimate</li><li>Up to 3 children included</li><li style="font-weight:800;font-size:calc(1em + 8pt);color:#e8492e">Or $59 per year (save 30%)</li></ul><div class="row-b two"><button class="sun" type="button" data-buy="math">Math, $6.99/mo</button><button class="ghost" type="button" data-buy="math_year">Math, $59/yr</button><button class="sun" type="button" data-buy="read">Reading, $6.99/mo</button><button class="ghost" type="button" data-buy="read_year">Reading, $59/yr</button></div></div>
      <div class="plan main"><h3>Family</h3><div class="price">$9.99<small> / month</small></div><ul><li><b>Every subject:</b> math, reading, science and social studies, Kindergarten to grade 8</li><li>Weekly plan that follows the school year, in math and reading</li><li>Topic lessons with practice sets for every skill</li><li>Bi-weekly practice tests</li><li>Unlimited full-length practice tests</li><li>Daily 10 minutes and a test-readiness estimate</li><li>Up to 3 children included</li><li style="font-weight:800;font-size:calc(1em + 8pt);color:#e8492e">Or $79 per year (save 34%)</li></ul><div class="row-b"><button class="sun" type="button" data-buy="month">Monthly, $9.99</button><button class="ghost onteal" type="button" data-buy="year">Yearly, $79</button></div></div>
    </div>`}</div>`;
  if (pl.active) setWant(null);
  const want = billing && !pl.active ? wantPlan() : null;
  const wantBanner = want ? `<div class="banner"><span>You picked <b>${esc(want.label || 'a paid plan')}</b> before you signed in. Continue when you are ready${choosing ? ', or choose another plan below' : ''}.</span><span><button class="sun" type="button" data-buy="${want.plan}">Continue to checkout</button> <button class="ghost" type="button" data-a="nowant">Not now</button></span></div>` : '';
  const pwBanner = !fam.hasPw && !choosing ? `<div class="banner"><span><b>Add a password</b> so you can sign in on any device, like your child's tablet, without opening your email.</span><a class="btn sun small" href="#account-pw">Set a password</a></div>` : '';
  if (famDone){
    const d = famDone, std = d.state === 'FL' ? 'Florida\'s B.E.S.T. Standards (Benchmarks for Excellent Student Thinking), the skills Florida schools teach in each grade' : ownMath(d.state) ? 'your state\'s own standards, the skills its schools teach in each grade' : 'the Common Core State Standards, the grade-by-grade skills most US states share';
    famEl.innerHTML = d.step === 1
      ? `<div class="panel wiz" style="max-width:560px"><div class="wbar" aria-hidden="true"><i style="width:85%"></i></div><h3 class="wq" style="margin-top:14px">${esc(d.nick)}'s login is ready!</h3>
        <p>${esc(d.nick)} can sign in on any device with this username and password. We also emailed it to you.</p>${loginCard(d.nick, d.login, d.password)}
        <div class="row-b" style="margin-top:14px"><button class="sun" type="button" id="dnext">Continue</button><button class="ghost" type="button" id="dprint">Print login card</button></div></div>`
      : `<div class="panel wiz" style="max-width:560px"><div class="wbar" aria-hidden="true"><i style="width:100%"></i></div><h3 class="wq" style="margin-top:14px">As ${esc(d.nick)} practices, you'll see what's working</h3>
        <ul class="perks"><li>${esc(d.nick)} practices ${hasSubj('sci', d.state, (kidById(d.id) || {}).grade) ? 'math, science and reading' : 'math and reading'} skills built on ${std}, and questions adjust to ${esc(d.nick)}'s level.</li><li>A daily 10 minutes mixes a quick review, a skill to fix and something new, with a streak to keep going.</li><li>Every answer comes with a kid-friendly explanation, and ${esc(d.nick)} earns stickers along the way.</li><li>You get a clear picture of the skills ${esc(d.nick)} has mastered and what to practice next, plus a weekly email with progress toward ${esc(d.nick)}'s weekly goals.</li></ul>
        <div class="row-b"><button class="sun" type="button" id="dnext">Go to ${esc(d.nick)}'s page</button></div></div>`;
    document.getElementById('dnext').onclick = () => { if (d.step === 1){ d.step = 2; } else { famDone = null; const h = '#child/' + d.id; if (location.hash !== h){ location.hash = h; window.scrollTo(0, 0); return; } } renderFamily(); window.scrollTo(0, 0); };
    const pr = document.getElementById('dprint'); if (pr) pr.onclick = () => printCard(d.nick, d.login, d.password);
    return;
  }
  const pick = () => { let id = null; try { id = localStorage.getItem('owl.child'); } catch(e){} return kidById(id) ? id : st.kid && kidById(st.kid) ? st.kid : fam.kids[0] && fam.kids[0].id; };
  const ck = famEdit !== 'new' && fam.kids.length && (!billing || fam.plan && fam.plan.active || planPicked || fam.kids.length) ? kidById(famChild || (fam.kids.length === 1 ? pick() : '')) : null; // two or more children: #family is the overview, each child has a page
  if (ck){ try { localStorage.setItem('owl.child', ck.id); } catch(e){} }
  if (ck){
    const top = `${wipGone ? '<p class="infonote" role="status" style="margin:0 0 12px">This practice was finished or discarded on another device, so it was closed here.</p>' : ''}${famNote ? `<p class="err" role="alert" style="margin:0 0 12px">${esc(famNote)}</p>` : ''}${paidBox()}${!fam.hasPw && !fam.kidMode ? `<div class="banner"><span><b>Add a password</b> so you can sign in on any device without opening your email.</span><a class="btn sun small" href="#account-pw">Set a password</a></div>` : ''}${todoCard()}`;
    wipBack(ck.id);
    famEl.innerHTML = top + childPage(ck) + '<button type="button" id="skgo" data-do="topic" hidden></button>'; // pressed by the skill card
    document.getElementById('famh').hidden = true;
    famEl.querySelectorAll('[data-subj]').forEach(a => a.onclick = e => { e.preventDefault(); famSubj = a.dataset.subj;
      // Keep the open practice in step with the tab: start the same section in the new subject,
      // or, if a test is in progress, close it (the "Keep going" button brings it back).
      const open = document.getElementById('practice') && document.getElementById('practice').classList.contains('on'), k = kidById(st.kid);
      if (open && st.subject !== famSubj){
        if (st.started && !st.done) practiceOn(false);
        else if (k){ const g = BANK[SUBJ[famSubj].pre + k.grade] ? k.grade : nearG(famSubj, k.grade); st = fresh(g, k.id, famSubj); save(); render(); }
      }
      renderFamily(); });
    famEl.querySelectorAll('[data-skc]').forEach(b => b.onclick = () => skillCard(b, kidById(b.dataset.id), famEl));
    famEl.querySelectorAll('[data-do]').forEach(b => b.onclick = e => {
      const id = b.dataset.id, k = kidById(id);
      if (b.dataset.do === 'edit'){ e.preventDefault(); famEdit = id; acctTab = 'kids'; location.hash = 'account'; return; }
      if (b.dataset.do === 'addkid'){ famEdit = 'new'; renderFamily(); const kn = document.getElementById('kn'); if (kn) kn.focus(); return; }
      if (b.dataset.do === 'who'){ whoSet(id, b.dataset.w); renderFamily(); return; }
      if (['daily', 'pday', 'pathtest', 'recheck', 'practice', 'topics', 'test', 'topic'].includes(b.dataset.do) && whoAsk(k, () => b.click())) return;
      if (b.dataset.do === 'discard'){ const n = Object.keys(st.ans || {}).length; if (n && !askOk){ askYes('Discard this practice?', `${n} answer${n === 1 ? '' : 's'} will be erased.`, 'Yes, discard it', 'Keep it', () => b.click()); return; } st = fresh(st.grade, st.kid, st.subject); save(); renderFamily(); return; }
      // Starting something new replaces unfinished practice: ask first, so work is never lost by surprise.
      if (['daily', 'pday', 'pathtest', 'recheck', 'practice', 'topics', 'test', 'topic'].includes(b.dataset.do) && st.started && !st.done && !st.pre && st.kid === (k ? k.id : st.kid) && Object.keys(st.ans || {}).length && !askOk){ askYes('Start something new?', `You have unfinished practice with ${Object.keys(st.ans).length} answer${Object.keys(st.ans).length === 1 ? '' : 's'} saved. Starting something new erases it.`, 'Yes, start something new', 'Keep my unfinished practice', () => b.click()); return; }
      if (b.dataset.do === 'daily'){ startDaily(id, b.dataset.s); return; }
      if (b.dataset.do === 'pday'){ pane = 'plan'; planWeek = null; st = fresh(nearG(b.dataset.s, k.grade), k.id, b.dataset.s); save(); setup(st.grade); practiceOn(true); render(); goPractice();
        const go = document.querySelector(`#app [data-pday="${b.dataset.day}"]`); if (go) go.click(); return; }
      if (b.dataset.do === 'recheck'){ startRecheck(k.id, +b.dataset.t); return; }
      if (b.dataset.do === 'pathtest'){ pane = 'test'; st = fresh(nearG(b.dataset.s, k.grade), k.id, b.dataset.s); save(); setup(st.grade); practiceOn(true); startTest('full'); return; }
      if (b.dataset.do === 'seerep'){ practiceOn(true); render(); renderFamily(); goPractice(); return; }
      if (b.dataset.do === 'resume'){ famSubj = st.subject || famSubj; practiceOn(true); renderFamily(); goPractice(); return; }
      if (['practice', 'topics', 'test'].includes(b.dataset.do)){ pane = { practice: 'plan', topics: 'topic', test: 'test' }[b.dataset.do];   // yellow follows the open section
        b.parentElement.querySelectorAll('[data-do=practice],[data-do=topics],[data-do=test]').forEach(x => { const on = x === b; x.classList.toggle('sun', on); x.classList.toggle('ghost', !on); }); }
      if (b.dataset.do === 'practice' || b.dataset.do === 'topics'){ st = fresh(nearG(b.dataset.s, k.grade), k.id, b.dataset.s); save(); render(); goPractice(); return; }
      if (b.dataset.do === 'test'){ st = fresh(nearG(b.dataset.s, k.grade), k.id, b.dataset.s); save(); render(); goPractice('testsec'); return; }
      if (b.dataset.do === 'topic'){ pane = 'plan'; st = fresh(b.dataset.g, id, b.dataset.s); if (!family(b.dataset.s)) { save(); render(); goPractice(); return; } setup(st.grade); practiceOn(true); const tid = b.dataset.t; if (lessonOf(tid)){ const go = () => startTopic(tid); go.n = TOPIC_N; showLesson(tid, go); goPractice(); } else startTopic(tid); }
    });
    bindActions(famEl, renderFamily);
    return;
  }
  document.getElementById('famh').hidden = false;
  const adding = famEdit === 'new' || !fam.kids.length;
  famEl.innerHTML = `${famNote ? `<p class="err" role="alert" style="margin:0 0 12px">${esc(famNote)}</p>` : ''}${paidBox()}${pwBanner}${wantBanner}
    ${choosing ? chooser : adding && !fam.verified ? `${steps(1)}<div class="panel" style="max-width:600px"><h3>Confirm your email</h3><p>We sent a link to <b id="vmail"></b>. Open it on any device to confirm your email, then come back here to add your child. Not there? Check spam.</p><p class="err" id="verr" role="alert"></p><div class="row-b"><button class="ghost" type="button" id="vagain">Send the link again</button><button class="ghost" type="button" id="vdone">I confirmed it</button></div></div>`
    : adding ? `${!fam.kids.length ? steps(1) : ''}<div class="panel" style="max-width:600px"><h3>${fam.kids.length ? 'Add a child' : 'Add your first child'}</h3>${kidForm(null)}</div>`
    : `${!pl.active && billing ? planLine() : ''}${fam.kids.length === 1 && !(fam.hist[fam.kids[0].id] || []).length ? `${steps(2)}<p class="note" style="margin:0 0 14px">Last step: press <b>Practice</b> on ${esc(fam.kids[0].nick)}'s card to start a test. Results are saved here automatically.</p>` : ''}${todoCard()}<div class="kids">${fam.kids.map(card).join('')}</div>${fam.kids.length >= 3 ? `<p class="note" style="margin-top:18px">${KID_CAP}</p>` : '<button class="ghost" type="button" id="kadd" style="margin-top:18px">Add another child</button>'}${fbStrip()}`}`;
  bindKidForm(renderFamily);
  const vm = document.getElementById('vmail'); if (vm) vm.textContent = fam.email;
  const va = document.getElementById('vagain'); if (va) va.onclick = async () => { busy(va, true, 'Sending...'); try { await apiCall('/api/account/verify', 'POST', {}); va.textContent = 'Sent. Check your email'; } catch(x){ document.getElementById('verr').textContent = x.message; busy(va, false, 'Send the link again'); } };
  const vd = document.getElementById('vdone'); if (vd) vd.onclick = async () => { busy(vd, true); await loadFam(); if (!fam.verified){ const e = document.getElementById('verr'); if (e) e.textContent = 'Not confirmed yet. Open the link in the email we sent, then try again.'; } };
  const add = document.getElementById('kadd'); if (add) add.onclick = () => { famEdit = 'new'; renderFamily(); document.getElementById('kn').focus(); };
  famEl.querySelectorAll('[data-do]').forEach(b => b.onclick = async () => {
    const id = b.dataset.id, k = kidById(id);
    // Practice opens on the child's own page, whose buttons ask who is practicing and protect unfinished work.
    if (b.dataset.do === 'practice' || b.dataset.do === 'resume'){ toChild(id); const x = famEl.querySelector(b.dataset.do === 'resume' ? '[data-do=resume]' : '[data-do=practice], [data-do=test]'); if (x) x.click(); return; }
    if (b.dataset.do === 'topic' && whoAsk(k, () => b.click())) return;
    if (b.dataset.do === 'topic') toChild(id);
    switch (b.dataset.do){
      case 'topic': { if (!family(b.dataset.s)) { st = fresh(b.dataset.g, id || null, b.dataset.s); save(); render(); goPractice(); return; }
        st = fresh(b.dataset.g, id || null, b.dataset.s); setup(st.grade); practiceOn(true); const tid = b.dataset.t;
        if (lessonOf(tid)){ const go = () => startTopic(tid); go.n = TOPIC_N; showLesson(tid, go); goPractice(); } else startTopic(tid); return; }
      case 'view': famView = famView === id ? null : id; break;
      case 'edit': famEdit = id; location.hash = 'account'; return;
    }
    renderFamily();
  });
  bindActions(famEl, renderFamily);
}

/* Account: sign-in details, plan and billing, children, privacy and data. */
function renderAccount(){
  const el = document.getElementById('acctapp'); if (!el) return;
  if (curView() !== 'account'){ el.innerHTML = ''; return; }
  if (fam.state === 'offline'){ el.innerHTML = offlinePanel; return; }
  if (fam.state !== 'in'){ el.innerHTML = fam.state === 'loading' ? '<p class="note">Loading...</p>' : ''; return; }
  const fresh = fam.viaLink, needCur = fam.hasPw && !fresh, showForm = !fam.hasPw || pwOpen;
  const pwSec = `<div class="asec" id="pwsec"><h3>Sign-in</h3><p>Email: <b id="acemail"></b></p>
    ${pwDone ? '<p class="note" role="status"><b>Password saved.</b> Use it with your email to sign in on any device.</p>' : ''}
    ${!showForm ? `<p>Password: set. <button class="linkbtn" type="button" data-a="pwopen">Change password</button></p>`
    : `${!fam.hasPw ? '<p>Add a password so you can sign in with your email and password on any device, without opening your email.</p>' : ''}
      <form id="pwf" novalidate style="max-width:420px">${needCur ? `<div><label for="pwcur">Current password</label>${pwIn('pwcur', 'current-password')}<small><a href="#forgot">Forgot it?</a></small></div>` : ''}
        <div><label for="pwnew">${fam.hasPw ? 'New password' : 'Password'}</label>${pwIn('pwnew', 'new-password')}<small>At least 8 characters.${fam.hasPw ? ' Saving it signs you out on your other devices.' : ''}</small></div>
        <p class="err" id="pwerr" role="alert"></p>
        <div class="row-b"><button class="sun" type="submit" id="pwbtn">${fam.hasPw ? 'Save new password' : 'Set password'}</button>${fam.hasPw ? '<button class="ghost" type="button" data-a="pwclose">Cancel</button>' : ''}</div></form>`}
    </div>`;
  const editing = famEdit && famEdit !== 'new' ? kidById(famEdit) : null;
  const kline = k => { const av = avatar(k); return famDel === k.id
    ? `<div class="kline"><span class="av" style="background:${avBg(k.c)}" role="img" aria-label="${av[1]} picture">${av[0]}</span><span class="grow"><b>${esc(k.nick)}</b><br><small>${gname(k.grade)} · still here, nothing is deleted yet</small></span></div><div class="kline"><div class="confirm grow">${famDelStep < 2 ? `<p><b>Step 1 of 2.</b> Remove ${esc(k.nick)} and delete all of their results? This cannot be undone.</p><div class="row-b"><button class="sun" type="button" data-do="del1" data-id="${esc(k.id)}">Yes, continue</button><button class="ghost" type="button" data-do="nodel">Keep ${esc(k.nick)}</button></div>` : `<p><b>Last check (step 2 of 2).</b> ${esc(k.nick)}'s profile, results, stickers and kid sign-in will be deleted for good. To confirm, type the name <b>${esc(k.nick)}</b> in the box.</p><label class="sr" for="delname">Type ${esc(k.nick)} to confirm</label><input id="delname" type="text" autocomplete="off" spellcheck="false" placeholder="Type ${esc(k.nick)}" style="max-width:240px"><p class="err" role="alert"></p><div class="row-b"><button class="sun" type="button" data-do="del" data-id="${esc(k.id)}">Delete ${esc(k.nick)} for good</button><button class="ghost" type="button" data-do="nodel">Keep ${esc(k.nick)}</button></div>`}</div></div>`
    : `<div class="kline"><span class="av" style="background:${avBg(k.c)}" role="img" aria-label="${av[1]} picture">${av[0]}</span><span class="grow"><b>${esc(k.nick)}</b><br><small>${gname(k.grade)}${k.state ? ' · ' + esc(kidWhere(k)) : ''}${k.goal ? ` · goal ${k.goal} a week` : ''}<br>${k.login ? `Kid username: <b>${esc(k.login.replace(/^[a-z]/, c => c.toUpperCase()))}</b>` : 'No kid login yet'}</small></span><button class="ghost" type="button" data-do="klogin" data-id="${esc(k.id)}">${k.login ? 'New kid password' : 'Make kid login'}</button><button class="ghost" type="button" data-do="edit" data-id="${esc(k.id)}">Edit</button><button class="ghost" type="button" data-do="askdel" data-id="${esc(k.id)}">Remove</button></div>${kidCred && kidCred.id === k.id ? `<div class="kcred">${loginCard(k.nick, kidCred.login, kidCred.password)}<p class="note" style="margin:8px 0 4px">${kidCred.emailed ? '📧 We also emailed this login to you.' : 'Write this down or print it. We could not email it to you this time.'}</p><button class="linkbtn" type="button" data-do="kprint" data-id="${esc(k.id)}">Print login card</button></div>` : ''}`; };
  const kidsSec = `<div class="asec" id="kidsec"><h3>Children</h3>${savedNote && !famEdit ? `<p class="infonote" role="status" style="margin:0 0 12px">✓ ${esc(savedNote)}</p>` : ''}
    ${famEdit ? `<h4>${editing ? 'Edit ' + esc(editing.nick) : 'Add a child'}</h4>${kidForm(editing)}`
      : `${fam.kids.length ? fam.kids.map(kline).join('') : '<p class="note">No children yet.</p>'}<p class="note">Up to 3 children on every plan. Each child gets their own username and a simple password for Kid sign in, which can only practice: kids can't see this Account page or billing. Kids never need an email.</p>${fam.kids.length >= 3 ? '<p class="note"><b>3 of 3 child profiles used.</b> To add a different child, remove one first. Removing a child deletes their results.</p>' : '<button class="ghost" type="button" data-do="add">Add a child</button>'}`}</div>`;
  const rp = fam.report || { on: true, recipients: [] };
  const repSec = `<div class="asec" id="repsec"><h3>Weekly progress email</h3>
    <label class="check"><input type="checkbox" id="repon" ${rp.on ? 'checked' : ''}> <span>Email me a progress report every Sunday at about 9 AM Eastern Time, one email per child: days practiced, scores with charts for each subject, skills going well, and what to practice next.</span></label>
    <div class="row-b" style="margin:8px 0 4px"><button class="ghost" type="button" id="reppv">Preview the email here</button><button class="ghost" type="button" id="repnow">Send me this week's report now</button></div><p class="note" style="margin:0 0 4px">Both show the week so far. The preview stays on this page and sends nothing. Sending it now does not replace Sunday's email.</p><div id="repview"></div><p class="note" id="repmsg" role="status"></p>
    <h4>Also send it to</h4>
    ${rp.recipients.length ? rp.recipients.map(r => `<div class="kline"><span class="grow">${esc(r.email)}<br><small>${r.confirmed ? 'Gets the report' : 'Waiting for them to confirm by email'}</small></span><button class="ghost" type="button" data-rr="${esc(r.id)}">Remove</button></div>`).join('') : '<p class="note">Add your child\'s other parent, a guardian or another adult you trust. They confirm by email before they get anything.</p>'}
    ${rp.recipients.length < 2 ? `<form id="rrf" novalidate style="max-width:420px"><div><label for="rre">Their email</label><input id="rre" type="email" autocomplete="off" maxlength="254"></div>
      <label class="check"><input type="checkbox" id="rradult"> <span>This person is an adult, such as my child's other parent or guardian, and I want them to see my children's progress.</span></label>
      <p class="err" id="rrerr" role="alert"></p><div><button class="ghost" type="submit" id="rrbtn">Send invitation</button></div></form>` : ''}
  </div>`;
  const planSec = billing ? `<div class="asec"><h3>Plan and billing</h3>${planLine()}<p class="note">${planNote()}</p></div>` : '';
  const privSec = `<div class="asec"><h3>Privacy and data</h3><p class="note">See our <a href="/privacy" target="_blank" rel="noopener">privacy notice</a>. Questions: privacy@owlmarkapp.com.</p>
    <ul class="note" style="margin:8px 0 12px;padding-left:20px"><li><b>Download my data</b> saves a file with your account details, your children's profiles and their results. Nothing changes.</li><li><b>Withdraw consent</b> deletes every child profile and all practice results. Your account stays, and a paid plan keeps renewing until you cancel it.</li><li><b>Delete account</b> deletes your account, children and results for good and ends any paid plan. It cannot be undone.</li></ul><p class="note"><small>Each of the last two asks you to confirm twice before anything is deleted.</small></p>
    <div class="row-b"><a class="btn ghost small" href="/api/export">Download my data</a>${fam.consent ? '<button class="ghost" type="button" data-a="revoke">Withdraw consent</button>' : ''}<button class="ghost" type="button" data-a="account">Delete account</button></div>${askBox()}</div>`;
  if (famEdit || (kidCred && !kidCred.seen)) acctTab = 'kids';
  if (location.hash === '#account-pw') acctTab = 'signin';
  const TABS = [['signin', 'Sign-in', pwSec], ['kids', 'Children', kidsSec], ['email', 'Weekly email', repSec], ...(billing ? [['plan', 'Plan and billing', planSec]] : []), ['privacy', 'Privacy and data', privSec + '<p><button class="ghost" type="button" data-a="logout">Sign out</button></p>']];
  if (!TABS.some(t => t[0] === acctTab)) acctTab = 'signin';
  el.innerHTML = `${famNote ? `<p class="err" role="alert" style="margin:0 0 12px">${esc(famNote)}</p>` : ''}<div class="tabs2" role="tablist" aria-label="Account sections">${TABS.map(t => `<a href="#account" role="tab" data-atab="${t[0]}" aria-selected="${t[0] === acctTab}"${t[0] === acctTab ? ' aria-current="page"' : ''}>${t[1]}</a>`).join('')}</div>${fbStrip(true)}${TABS.find(t => t[0] === acctTab)[2]}${fbStrip()}`;
  el.querySelectorAll('[data-atab]').forEach(a => a.onclick = e => { e.preventDefault(); acctTab = a.dataset.atab; famNote = '';
    if (acctTab !== 'kids'){ famEdit = null; if (kidCred) kidCred.seen = true; } renderAccount(); }); // an open edit form or a new login card used to hold the page on Children (2026-12-30)
  const ace = el.querySelector('#acemail'); if (ace) ace.textContent = fam.email;
  bindShow(el); bindKidForm(renderAccount); bindActions(el, renderAccount);
  const repon = document.getElementById('repon'), repmsg = document.getElementById('repmsg');
  if (repon) repon.onchange = async () => { try { await apiCall('/api/account/report', 'POST', { on: repon.checked }); fam.report = { ...rp, on: repon.checked }; repmsg.textContent = repon.checked ? 'Weekly report on.' : 'Weekly report off. Invited people stop getting it too.'; } catch(x){ repon.checked = !repon.checked; repmsg.textContent = x.message; } };
  const reppv = document.getElementById('reppv'), repview = document.getElementById('repview');
  if (reppv) reppv.onclick = async () => {
    if (repview.innerHTML){ repview.innerHTML = ''; reppv.textContent = 'Preview the email here'; return; }
    busy(reppv, true, 'Loading...'); repmsg.textContent = '';
    try {
      const { emails } = await apiCall('/api/account/report/preview');
      if (!emails.length){ repmsg.textContent = 'Add a child first. Then the preview shows their week.'; busy(reppv, false, 'Preview the email here'); return; }
      const show = i => { const e = emails[i];
        repview.innerHTML = `<div class="repv"><p class="note"><b>Preview only. Nothing was sent.</b></p>${emails.length > 1 ? `<div class="grades" role="group" aria-label="Child">${emails.map((x, j) => `<button type="button" class="${j === i ? 'sun' : 'ghost'}" data-pv="${j}" aria-pressed="${j === i}">${esc(x.nick)}</button>`).join('')}</div>` : ''}<p><b>Subject:</b> ${esc(e.subject)}</p><iframe sandbox="" title="Weekly email preview for ${esc(e.nick)}"></iframe></div>`;
        repview.querySelector('iframe').srcdoc = e.html;
        repview.querySelectorAll('[data-pv]').forEach(b => b.onclick = () => show(+b.dataset.pv)); };
      show(0); busy(reppv, false, 'Hide the preview');
    } catch(x){ repmsg.textContent = x.message; busy(reppv, false, 'Preview the email here'); }
  };
  const repnow = document.getElementById('repnow');
  if (repnow) repnow.onclick = async () => { busy(repnow, true, 'Sending...'); try { await apiCall('/api/account/report/send', 'POST', {}); repmsg.textContent = `Sent to ${fam.email}${fam.kids.length > 1 ? ', one email per child' : ''}. It can take a minute to arrive.`; busy(repnow, false, 'Send me this week\'s report now'); } catch(x){ repmsg.textContent = x.message; busy(repnow, false, 'Send me this week\'s report now'); } };
  el.querySelectorAll('[data-rr]').forEach(b => b.onclick = async () => { busy(b, true); try { await apiCall('/api/account/recipients/' + b.dataset.rr, 'DELETE'); await loadFam(); } catch(x){ busy(b, false); } });
  const rrf = document.getElementById('rrf');
  if (rrf) rrf.onsubmit = async e => {
    e.preventDefault();
    const email = document.getElementById('rre').value.trim(), adult = document.getElementById('rradult').checked, er = document.getElementById('rrerr'), btn = document.getElementById('rrbtn');
    er.textContent = !emailOk(email) ? 'Please enter a valid email address.' : !adult ? 'Please confirm this person is an adult you trust with your child\'s progress.' : '';
    if (er.textContent) return;
    busy(btn, true, 'Sending...');
    try { await apiCall('/api/account/recipients', 'POST', { email, adult }); await loadFam(); const m = document.getElementById('repmsg'); if (m) m.textContent = `Invitation sent to ${email}. They'll get the report after they confirm.`; }
    catch(x){ er.textContent = x.message; busy(btn, false, 'Send invitation'); }
  };
  const pf = document.getElementById('pwf');
  if (pf){
    if (location.hash === '#account-pw') setTimeout(() => { const c = document.getElementById('pwnew'); if (c) { c.scrollIntoView({ block: 'center' }); c.focus(); } }, 0);
    pf.onsubmit = async e => {
      e.preventDefault();
      const cur = document.getElementById('pwcur'), password = document.getElementById('pwnew').value, er = document.getElementById('pwerr'), btn = document.getElementById('pwbtn'), label = btn.textContent;
      er.textContent = cur && !cur.value ? 'Please enter your current password.' : password.length < 8 ? 'Please use a password of at least 8 characters.' : '';
      if (er.textContent) return;
      busy(btn, true, 'Saving...');
      try { await apiCall('/api/account/password', 'POST', { password, current: cur ? cur.value : undefined }); pwOpen = false; pwDone = true; if (location.hash === '#account-pw') history.replaceState(null, '', '#account'); await loadFam(); }
      catch(x){ er.textContent = x.message; busy(btn, false, label); }
    };
  }
  el.querySelectorAll('[data-do]').forEach(b => b.onclick = async () => {
    const id = b.dataset.id;
    switch (b.dataset.do){
      case 'add': famEdit = 'new'; break;
      case 'edit': famEdit = id; break;
      case 'askdel': famDel = id; famDelStep = 1; break;
      case 'del1': famDelStep = 2; renderAccount(); { const c = document.getElementById('delname'); if (c) c.focus(); } return;
      case 'klogin': busy(b, true); try { const r = await apiCall('/api/kids/' + id + '/login', 'POST', {}); kidCred = { id, login: r.login, password: r.password, emailed: !!r.emailed }; await loadFam(); } catch(x){ busy(b, false); famNote = x.message; renderAccount(); } return;
      case 'kprint': { const k = kidById(id); if (k && kidCred) printCard(k.nick, kidCred.login, kidCred.password); return; }
      case 'nodel': famDel = null; break;
      case 'del': { const nk = (kidById(id) || {}).nick || 'The child'; const dn = document.getElementById('delname'), bx = b.closest('.confirm');
        if (!dn || dn.value.trim().toLowerCase() !== nk.trim().toLowerCase()){ const e = bx && bx.querySelector('.err'); if (e) e.textContent = `Nothing was deleted. Type the name ${nk} in the box to confirm.`; if (dn) dn.focus(); return; }
        const lbl = b.textContent; busy(b, true, 'Deleting…'); try { await apiCall('/api/kids/' + id, 'DELETE'); kidGone(id); famDel = null; savedNote = `${nk} and their results were deleted.`; setTimeout(() => { savedNote = ''; }, 20000); await loadFam(); } catch(x){ busy(b, false, lbl); const c = b.closest('.confirm'); if (c && !c.querySelector('.err')) c.insertAdjacentHTML('beforeend', '<p class="err" role="alert"></p>'); if (c) c.querySelector('.err').textContent = x.message; } return; }
    }
    renderAccount(); const kn = document.getElementById('kn'); if (kn) kn.focus();
  });
}
let priceMode = 'monthly';
// One-time note after a full page reload (for example after deleting the account).
(() => { let m = ''; try { m = sessionStorage.getItem('owl.flash') || ''; sessionStorage.removeItem('owl.flash'); } catch(e){} if (!m) return;
  const d = document.createElement('div'); d.setAttribute('role', 'status'); d.className = 'flashbar'; d.innerHTML = `<span>✓ ${esc(m)}</span><button type="button" aria-label="Close this note">✕</button>`;
  const put = () => { document.body.insertBefore(d, document.body.firstChild); d.querySelector('button').onclick = () => d.remove(); };
  document.body ? put() : document.addEventListener('DOMContentLoaded', put); })();
function syncPricing(){
  const on = billing || !billingKnown;   // until the server has answered, keep the plan buttons (no flash of "Get notified")
  const box = document.getElementById('planbtns'); if (!box) return;
  const pl = fam.plan || {}, yr = priceMode === 'annual';
  box.innerHTML = !on ? '<a class="btn sun" href="#signup">Get notified</a>'
    : pl.active && !pl.subject ? '<a class="btn ghost" href="#account">✓ You have the Family plan</a>'
    : pl.active ? `<button class="sun" type="button" data-buy="${yr ? 'year' : 'month'}">Switch to Family, ${yr ? '$79/yr' : '$9.99/mo'}</button>`
    : `<button class="sun" type="button" data-buy="${yr ? 'year' : 'month'}">Start Family, ${yr ? '$79/yr' : '$9.99/mo'}</button>`;
  const one = document.getElementById('planbtns1');
  if (one) one.innerHTML = !on ? '<a class="btn ghost" href="#signup">Get notified</a>'
    : pl.active ? `<a class="btn ghost" href="#account">${pl.subject ? '✓ You have the ' + planName(pl) : 'Included in Family'}</a>`
    : `<button class="ghost" type="button" data-buy="${yr ? 'math_year' : 'math'}">Math, ${yr ? '$59/yr' : '$6.99/mo'}</button><button class="ghost" type="button" data-buy="${yr ? 'read_year' : 'read'}">Reading, ${yr ? '$59/yr' : '$6.99/mo'}</button>`;
  if (one) one.classList.toggle('two', on && !pl.active);
  document.documentElement.classList.remove('paidhint');
}
document.addEventListener('click', e => { const b = e.target.closest('.pctog button'); if (!b) return;
  priceMode = b.dataset.billing; document.querySelectorAll('.pctog button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
  document.querySelectorAll('#pricing [data-monthly]').forEach(el => { el.textContent = el.getAttribute('data-' + priceMode); }); syncPricing(); });
if (/[?&]billing=done/.test(location.search)){
  paidNote = true; history.replaceState(null, '', location.pathname + '#family');
  // The payment confirmation can reach our server a few seconds after the redirect.
  let tries = 0; const poll = async () => { await loadFam(); if (family('any')) return; if (++tries < 8) setTimeout(poll, 2500); else { paidLate = true; renderFamily(); } }; setTimeout(poll, 2500);
}
// Homepage state picker: guests practice with that state's named test (saved on this device).
(() => { const f = document.getElementById('spick'); if (!f) return;
  const sel = document.getElementById('spst'), gsel = document.getElementById('spgr');
  sel.innerHTML = '<option value="">Choose a state</option>' + STATES.filter(x => x[0] !== 'XX').map(([c, n]) => `<option value="${c}">${esc(n)}${STATE && STATE.tests[c] ? ' · ' + esc(STATE.tests[c].name) : c === 'FL' ? ' · FAST' : ''}</option>`).join('');
  sel.value = gState();
  // State test pages link here with ?state=TX&grade=4&subject=read: preselect that state's practice for a guest.
  const q = new URLSearchParams(location.search), qc = (q.get('state') || '').toUpperCase(), qg = q.get('grade') || '', qs1 = q.get('subject'), qs0 = qs1 === 'soc' ? subjList(qc, qg).find(s => /^soc/.test(s)) || qs1 : qs1, qs = SUBJ[qs0] && hasSubj(qs0, qc || curState(), qg) ? qs0 : '';
  const qok = STATES.some(x => x[0] === qc), qonly = !qc && /^[K1-8]$/.test(qg); // a link with only a grade (the home page's Kindergarten to Grade 2 section) keeps the visitor's own state
  if ((qok || qonly) && !fam.kids.length){
    if (qok){ try { localStorage.setItem('owl.gstate', qc); } catch(x){}
      sel.value = qc; STD = stdOfState(qc) || STD; }
    if (qg) gsel.value = qg;
    st = fresh(/^[K1-8]$/.test(qg) ? qg : st.grade, null, qs || undefined); save();
    history.replaceState(null, '', location.pathname + '#practice');
  }
  f.onsubmit = e => { e.preventDefault(); const c = sel.value, g = gsel.value || st.grade;
    if (!c){ sel.focus(); return; }
    try { localStorage.setItem('owl.gstate', c); } catch(x){}
    STD = stdOfState(c) || STD; st = fresh(BANK[bkey(g)] ? g : st.grade, null); save();
    location.hash = '#practice'; render(); };
})();
route();
loadFam();
window.OWL_DEBUG = () => ({ items, byId, st, stepHint, hintTip, topicsFor, topicsCore, topicsAlso, lessonOf, render, figs, fam, showLesson, topicPool, mistakeKind, fingerCard, skillStatus, diagnose, colWork, boardHtml, credit, prof, TL, subjOfResult, readiness, progressOf, seenGet, pick: (s, g, kid) => { st = fresh(g, kid || null, s); setup(g); } });
document.getElementById('restart').onclick = reset;

render();
{ const y = document.getElementById('fyear'), n = new Date().getFullYear(); if (y && n > 2026) y.textContent = n; }

/* waitlist: parents only. Posts to the Worker at /api/waitlist; nothing about the child is sent. */
const sf = document.getElementById('sf'), err = document.getElementById('serr'), sbtn = document.getElementById('sbtn');
sf.addEventListener('submit', async e => {
  e.preventDefault();
  const email = document.getElementById('pemail').value.trim();
  const adult = document.getElementById('adult').checked, consent = document.getElementById('consent').checked;
  const msg = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'Please enter a valid email address.'
    : !adult ? 'Only a parent or guardian 18 or older can join.'
    : !consent ? 'Please agree to the privacy notice to continue.' : '';
  err.textContent = msg;
  if (msg) return;
  const grades = [...sf.querySelectorAll('input[name=g]:checked')].map(x => x.value);
  sbtn.disabled = true; sbtn.textContent = 'Joining...';
  try {
    const r = await fetch('/api/waitlist', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, grades, adult, consent, website: document.getElementById('website').value }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) throw new Error(d.error || 'Something went wrong. Please try again later.');
    const box = document.getElementById('signbox');
    box.innerHTML = '<div class="done"><h2>You\'re on the list</h2><p></p><p>We just sent you a short welcome email. We\'ll write again when we add new tests and features. No spam, and every email has an unsubscribe link.</p></div>';
    box.querySelector('p').textContent = `Thanks! We saved ${email}.`;
  } catch (x) {
    err.textContent = x.message && !/fetch|network|JSON|load failed/i.test(x.message) ? x.message : 'We could not reach the server. Please try again in a minute.';
    sbtn.disabled = false; sbtn.textContent = 'Get updates';
  }
});
}

/* Contact form */
{
document.addEventListener('click', e => { const a = e.target.closest('[data-topic-pick]'); if (a){ const sel = document.getElementById('ctopic'); if (sel) sel.value = a.dataset.topicPick; setTimeout(() => { const m = document.getElementById('cmsg'); if (m) m.focus({ preventScroll: true }); }, 300); } });
const cf = document.getElementById('cf'), cerr = document.getElementById('cerr'), cbtn = document.getElementById('cbtn');
if (cf) cf.addEventListener('submit', async e => {
  e.preventDefault();
  const email = document.getElementById('cemail').value.trim(), message = document.getElementById('cmsg').value.trim(), adult = document.getElementById('cadult').checked;
  const msg = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'Please enter a valid email address.' : message.length < 5 ? 'Please write a short message.' : !adult ? 'This form is for adults 18 or older. Kids, please ask a grown-up to write to us.' : '';
  cerr.textContent = msg; if (msg) return;
  cbtn.disabled = true; cbtn.textContent = 'Sending...';
  try {
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, message, adult, name: document.getElementById('cname').value, topic: document.getElementById('ctopic').value, website: document.getElementById('cweb').value }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) throw new Error(d.error || 'Something went wrong. Please try again later.');
    cf.innerHTML = '<div class="done"><h3>Thanks, your message is on its way</h3><p></p></div>';
    cf.querySelector('p').textContent = `We'll reply to ${email}, usually within two business days.`;
  } catch (x) {
    cerr.textContent = x.message && !/fetch|network|JSON|load failed/i.test(x.message) ? x.message : 'We could not reach the server. Please email admin@owlmarkapp.com instead.';
    cbtn.disabled = false; cbtn.textContent = 'Send message';
  }
});
}
