/* ===== Colorado: CMAS Mathematics, grades 3-8 =====
   Checked 2026-12-17 against the CDE "CMAS Grade N Mathematics Frameworks" (Summative Assessment Framework, FINAL),
   the CMAS Mathematics Evidence Statements (based on PARCC) and the CMAS Paper Practice Resources, shared by Nick.
   Reporting categories by score points (about 50-51 points per test):
     Subclaim A Major Content: G3 22 pts (43-44%), G4 24 (47-48%), G5 23 (45-46%), G6 20 (39-40%), G7 23 (45-46%), G8 24 (47-48%)
     Subclaim B Supporting Content: G3 9 (18%), G4 7 (14%), G5 8 (16%), G6 11 (22%), G7 8 (16%), G8 7 (13-14%)
     Subclaim C Expressing Mathematical Reasoning: 10-11 pts (20-22%) every grade
     Subclaim D Modeling and Application: 9 pts (18%) every grade
   Major clusters (Subclaim A) per the frameworks: G3 NF.A, OA.A-D, MD.A, MD.C; G4 NBT.A-B, NF.A-C, OA.A; G5 NBT.A-B,
   NF.A-B; G6 RP.A, NS.A, NS.C, EE.A-C; G7 RP.A, NS.A, EE.A-B; G8 EE.A-C, F.A-B, G.A-B. Every other cluster is Supporting.
   Item types (practice resources): multiple choice, multi-part (Part A/B/C), constructed response, and online
   technology-enhanced items (tables, fill in the blank, number lines, graphs, shading fractions). G6-8 sections have a
   non-calculator part then a calculator part; G3-5 no calculator. The frameworks give points, not item counts or times,
   so lengths come from the 2024-25 CMAS Technical Report (CDE/Pearson, shared by Nick 2026-12-20): Table 2.7 says
   29-33 items, 50-51 points; Appendix K lists the spring 2025 operational items (G3 33, G4 30, G5 30, G6 29, G7 29,
   G8 28; each form has 5 hand-scored reasoning/modeling items worth 3, 4 or 6 points). Our reasoning and modeling
   questions are 1 point each, so we keep the point balance with more, shorter questions inside the same total.
   Time: 3 units x 65 min = 195 through spring 2026; CDE news release 2026-11-02: from spring 2027 math is two
   sessions and total testing drops 45 minutes in grades 3, 4, 6, 7 (7.75 h to 7.0 h), so math = 150 minutes. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.tests.CO) {
const ST = window.OWL_STATE;
const MAJOR = { 3: ['NF.A', 'OA.A', 'OA.B', 'OA.C', 'OA.D', 'MD.A', 'MD.C'], 4: ['NBT.A', 'NBT.B', 'NF.A', 'NF.B', 'NF.C', 'OA.A'], 5: ['NBT.A', 'NBT.B', 'NF.A', 'NF.B'],
  6: ['RP.A', 'NS.A', 'NS.C', 'EE.A', 'EE.B', 'EE.C'], 7: ['RP.A', 'NS.A', 'EE.A', 'EE.B'], 8: ['EE.A', 'EE.B', 'EE.C', 'F.A', 'F.B', 'G.A', 'G.B'] };
// Domain fallback when an item has no cluster code: the domain that is mostly major content in that grade.
const MAJOR_D = { 3: ['NF', 'OA'], 4: ['NBT', 'NF', 'OA'], 5: ['NBT', 'NF'], 6: ['RP', 'NS', 'EE'], 7: ['RP', 'NS', 'EE'], 8: ['EE', 'F'] };
const CC = { a: 'Major Content', b: 'Supporting Content', c: 'Expressing Mathematical Reasoning', d: 'Modeling and Application' };
const REASON = /\b(which statement|is (he|she|they) (correct|right)|true\?|explain|reason|mistake|error|agree|which (is|are) true|always|never|prove|justif|why does|how do you know|which sentence|compare)/i;
const MODEL = /(\$|store|bought|buy|cost|recipe|miles|team|class|students|game|garden|party|trip|survey|has \d|had \d|altogether|in all|how many more|left|each)/i;
// Cluster code of a question: from its topic's Common Core code (items/ccss.js), else its own CCSS tag.
const ccOf = (it, g) => {
  if (it.align && it.align.CCSS) return String(it.align.CCSS).split(',')[0].trim();
  const T = window.OWL_TOPICS, C = window.OWL_CCSS; if (!T || !C || !T[g] || !C[g]) return '';
  const t = T[g].find(x => T.match(x, it)), e = t && C[g][t.id]; return (e && e.cc[0]) || '';
};
const MEMO = {};
function coCat(it, g){
  g = +g;
  if (/^g\d[kd]-/.test(it.id || '') && it.type === 'ebsr') return 'd'; // two-part story tasks (items/m-tasks.js) and table-and-graph tasks (items/m-data.js) are modeling, not reasoning
  if (it.reason || it.type === 'ebsr' || REASON.test(it.stem || '')) return 'c';
  const key = g + ':' + it.id; if (MEMO[key]) return MEMO[key];
  const code = ccOf(it, String(g)), m = /^\d\.([A-Z]+)\.([A-Z])/.exec(code), d = /^\d\.([A-Z]+)/.exec(code);
  let k = m ? (MAJOR[g].includes(m[1] + '.' + m[2]) ? 'a' : 'b') : d ? (MAJOR_D[g].includes(d[1]) ? 'a' : 'b') : 'a';
  // Modeling: real-world story problems (several steps or a table or graph to read) about major or supporting content.
  if (MODEL.test(it.stem || '') && ((it.stem || '').length > 90 || it.fig)) k = 'd';
  return MEMO[key] = k;
}
const ALL = { OA: 'a', NBT: 'a', NF: 'a', MD: 'b', G: 'b', RP: 'a', NS: 'a', EE: 'a', F: 'a', SP: 'b' };
const gr = mix => ({ len: mix.a + mix.b + mix.c + mix.d, minutes: 150, cats: CC, mix, of: ALL });
const math = ST.mathCC({ nm: 'CMAS', agency: 'the Colorado Department of Education', short: 'CMAS Math', test: 'Colorado CMAS Mathematics practice', pools: ['MR'],
  nonMC: .45, catFn: coCat,
  grades: { 3: gr({ a: 14, b: 6, c: 7, d: 6 }), 4: gr({ a: 14, b: 4, c: 7, d: 5 }), 5: gr({ a: 14, b: 5, c: 6, d: 5 }),
    6: gr({ a: 12, b: 6, c: 6, d: 5 }), 7: gr({ a: 13, b: 5, c: 6, d: 5 }), 8: gr({ a: 14, b: 4, c: 6, d: 5 }) },
  quota: [{ cat: 'c', n: 3, test: it => !!it.reason }],
  tips: { a: 'Practice the big skills of the grade a few minutes a day (in grades 3-5 multiplication, division and fractions; in grades 6-8 ratios, equations and functions).',
    b: 'Measure, graph and look at shapes together: data, geometry and measurement questions support the big skills.',
    c: 'Make a mistake on purpose ("Is 3/4 smaller than 1/2?") and ask your child to prove whether you are right. Explaining is scored on this test.',
    d: 'Turn everyday moments (shopping, cooking, sports) into word problems and ask your child to plan the steps before solving.' },
  about: (g, p) => `Built like the Colorado CMAS Grade ${g} math test: ${p.len} questions (the real test has 29 to 33) in the four reporting categories of the CDE CMAS Mathematics Framework (Major Content, Supporting Content, Expressing Mathematical Reasoning, and Modeling and Application), in the same balance as the framework's score points. Like the real test, many questions are not plain multiple choice: some have Part A and Part B, need a typed answer, or use tables and graphs. ${+g >= 6 ? 'On test day each section starts with a part without a calculator, then a part with one. ' : 'Calculators are not used in this grade. '}On the real test, reasoning and modeling are a few longer questions worth 3 to 6 points each; here they are more, shorter questions with the same weight. The timer is ${p.minutes} minutes, the total for the two math sessions planned for spring 2027.` });
math.calc = { 6: 'basic', 7: 'basic', 8: 'sci' };  // CDE Spring 2026 test administrator manual: G6-7 five-function, G8 scientific
/* CMAS Math Reference Sheets (CDE, 2026; shared by Nick 2026-12-17): grades 5-8 only, built here as text. */
const M = [['1 inch', '2.54 centimeters'], ['1 meter', '39.37 inches'], ['1 mile', '5280 feet'], ['1 mile', '1760 yards'], ['1 mile', '1.609 kilometers'], ['1 kilometer', '0.62 mile']];
const W = [['1 pound', '16 ounces'], ['1 pound', '0.454 kilograms'], ['1 kilogram', '2.2 pounds'], ['1 ton', '2000 pounds']];
const V = [['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 gallon', '3.785 liters'], ['1 liter', '0.264 gallons'], ['1 liter', '1000 cubic centimeters']];
const UNITS = [['Length', M], ['Weight and mass', W], ['Capacity', V]];
const AR7 = [['Triangle', 'A = ½bh'], ['Parallelogram', 'A = bh'], ['Circle', 'A = πr²']];
const coRef = g => ({
  5: [['Conversions', [['1 mile', '5280 feet'], ['1 mile', '1760 yards'], ['1 pound', '16 ounces'], ['1 ton', '2000 pounds']]], ['Capacity', [['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 liter', '1000 cubic centimeters']]],
    ['Volume', [['Right rectangular prism', 'V = B × h or V = l × w × h']]]],
  6: UNITS.concat([['Area', [['Triangle', 'A = ½bh']]], ['Volume', [['Right rectangular prism', 'V = Bh or V = lwh']]]]),
  7: UNITS.concat([['Area', AR7], ['Circumference', [['Circle', 'C = πd or C = 2πr']]], ['Volume', [['General prisms', 'V = Bh']]]]),
  8: UNITS.concat([['Area', AR7], ['Circumference', [['Circle', 'C = πd or C = 2πr']]], ['Volume', [['General prisms', 'V = Bh'], ['Cylinder', 'V = πr²h'], ['Sphere', 'V = 4⁄3πr³'], ['Cone', 'V = ⅓πr²h']]], ['Pythagorean theorem', [['Right triangle with legs a, b and hypotenuse c', 'a² + b² = c²']]]])
})[+g] || [];
math.ref = coRef; math.refNote = 'the CMAS math reference sheet for this grade';
math.grades = Object.fromEntries(Object.entries(math.grades).map(([g, v]) => [g, { ...v, kinds: { mc: .45, entry: .3, tei: .25 } }]));
ST.tests.CO.math = math;

/* ===== Colorado: CMAS English Language Arts (Reading and Writing), grades 3-8 =====
   Checked 2026-12-17 against the CDE CMAS ELA Paper Practice Resources, Answer Keys with Scoring Rubrics and the
   CO26 Prose Constructed Response rubrics with sample responses, grades 3-8, shared by Nick. Reporting categories
   (subclaims): 1 Reading: Literary Text, 2 Reading: Informational Text, 3 Reading: Vocabulary, 4 Writing: Written
   Expression, 5 Writing: Knowledge and Use of Language Conventions. Each unit is a passage set ending in a prose
   constructed response: Research Simulation Task (RST, informational texts), Literary Analysis Task (LAT) and Narrative
   Task (NT); RST/LAT rubric = Reading Comprehension and Written Expression 0-3 plus Conventions 0-3. Item types:
   multiple choice, multiple select, fill in the blank, drag and drop, inline choice (editing), hot spot, match table.
   2024-25 CMAS Technical Report (shared by Nick 2026-12-20): Table 2.6 says 21-25 items, 65-80 points; Appendix K
   spring 2025 forms have 19-23 two-point reading items plus 2 prose constructed responses (two trait scores each):
   G3 21, G4 23, G5 22, G6 24, G7 25, G8 25. Language conventions points come only from the written responses; we keep
   2 short language questions because the app cannot score writing. Blueprint reading shares (Table A.3/A.4) set the mix.
   Time: 3 units x 90 min = 270, grades 3-8 from spring 2026 (2025 report still had 110-min units in grades 6-8). */
const RN = { lit: 'Reading: Literary Text', inf: 'Reading: Informational Text', voc: 'Reading: Vocabulary', resp: 'Writing: Written Expression', lang: 'Writing: Language Conventions' };
const isEssay = it => it.type === 'write' && (!!it.essay || !it.solo);
/* Pool 'NT' (narrative task): one story-writing prompt for each literature passage in the bank, like the CMAS
   Narrative Task (continue the story, or retell an event from another character's point of view). Not scored by the app. */
ST.lazy.NT = gk => {
  const b = window.OWL_BANK[gk]; if (!b || !b.passages) return [];
  const g = gk.slice(1), out = [], seen = new Set(), uses = {};
  for (const x of b.items) if (!x.practice && typeof x.psg === 'string'){ const u = uses[x.psg] = uses[x.psg] || { lit: 0, inf: 0 }; if (x.cat === 'lit' || x.cat === 'inf') u[x.cat]++; }
  let k = 0;
  for (const [pid, u] of Object.entries(uses)){
    const p = b.passages[pid]; if (!p || p.poem || u.lit < u.inf || seen.has(pid)) continue; seen.add(pid);
    const T = `"${p.title}"`, stem = (k++ % 2 === 0)
      ? `Write a story that continues ${T}. Tell what happens next to the main character. Use what you learned about the characters and setting in the story.`
      : `Retell an important event from ${T} from the point of view of a different character. Use details from the story to describe what that character sees, thinks and feels.`;
    out.push({ id: `nt-${gk.toLowerCase()}-${pid}`, cat: 'resp', type: 'write', solo: true, essay: true, narrative: true, diff: Math.min(3, (p.diff || 2) + 1), psg: pid,
      align: { CCSS: `RL.${g}.3, W.${g}.3` }, stem,
      plan: ['Start by telling who is in the story and where it happens.', 'Tell events in an order that makes sense, using words like first, then and later.', 'Use dialogue and describe thoughts and feelings.', 'End with a conclusion that wraps up the events.'],
      len: 'Write 3 to 5 paragraphs.',
      rubric: ['Stays true to the characters and setting from the text', 'Events are in a clear order with transition words', 'Uses dialogue and description to show feelings', 'Has a clear ending', 'Uses correct capitals, punctuation and spelling'] });
  }
  return out;
};
const isText = it => isEssay(it) && !it.narrative, isLang = it => it.cat === 'lang' && it.type !== 'write';
const rg = (lit, inf, voc) => { const len = lit + inf + voc + 4; return { len, mix: { lit, inf, voc, lang: 2, resp: 2 }, resp: 2,
  quota: [{ cat: 'lang', n: 1, from: 4, force: true, test: isLang }, { cat: 'resp', n: 1, from: Math.round(len * .35), force: true, test: isText },
    { cat: 'lang', n: 2, from: Math.round(len * .5), force: true, test: isLang }, { cat: 'resp', n: 1, from: Math.round(len * .6), force: true, test: it => !!it.narrative }] }; };
const read = ST.readCC({ nm: 'CMAS', agency: 'the Colorado Department of Education', short: 'CMAS ELA', test: 'Colorado CMAS English Language Arts practice',
  cats: ['lit', 'inf', 'voc', 'lang', 'resp'], names: RN, essay: true, lang: true, voc: true,
  grades: { 3: rg(7, 6, 4), 4: rg(8, 7, 4), 5: rg(7, 7, 4), 6: rg(7, 9, 4), 7: rg(8, 9, 4), 8: rg(8, 9, 4) },
  writeNote: 'On CMAS, trained readers score each written response with the CDE rubric: reading comprehension and written expression (0-3) and knowledge of language and conventions (0-3). Read it together and check each line.',
  tips: { resp: 'After reading, have your child write a paragraph that answers a question and uses two details from the text, then tell a short story from a character\'s point of view.' },
  about: (g, p) => `Built like the Colorado CMAS Grade ${g} English language arts test: ${p.len} questions (the real test has 21 to 25) in the five CDE reporting categories (reading literary text, reading informational text, vocabulary, written expression, and language conventions). Like the real test, it has two written responses: one about the texts (a research task or a literary analysis) and one narrative, scored on test day with the CDE rubric. Written answers are not scored by the app; you will see them on the report with a checklist. On the real test, language conventions are scored from the writing; here two short language questions stand in for that.${p.minutes ? ` The timer is ${p.minutes} minutes, the same as the three 90-minute units on test day.` : ''}` });
const old = ST.tests.CO.read;
for (const g of Object.keys(read.grades)) read.grades[g].minutes = 270;  // CDE Spring 2026 manual: 3 units x 90 min, grades 3-8
read.pools = read.pools.concat(['NT']);
read.cap = [{ test: isText, n: 1 }, { test: it => !!it.narrative, n: 1 }, { test: isLang, n: 2 }];  // spring 2025 forms: two written responses
read.slack = 1;  // short test: stay within a question or two of the real length
read.nonMC = .35;  // practice sets: about a third multiple select, drag and drop, inline choice or hot spot
ST.tests.CO.read = read;
}
