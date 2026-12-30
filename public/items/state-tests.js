/* Named state tests. Each entry: how a full-length practice test for that state is built.
   Category rules sort existing Owlmark questions (tagged with Florida B.E.S.T. codes, which line up with the
   Common Core skills taught in most states) into the state's reporting categories. Practice only: not
   affiliated with or endorsed by any state education agency or test vendor; never copies released items. */
{
const ST = window.OWL_STATE;
// Code helpers: 'MA.4.NSO.2.3' -> domain 'NSO', cluster 2, benchmark 3.
const parts = it => { const m = /^MA\.\w+\.([A-Z]+)\.(\d+)\.(\d+)/.exec((it.align && it.align['FL-BEST']) || ''); return m ? { d: m[1], c: +m[2], b: +m[3] } : null; };
const own = (it, cats) => it.align && !it.align['FL-BEST'] && cats[it.cat] ? it.cat : null; // state-only questions already carry the state's category

/* ===== Texas: STAAR =====
   Checked 2026-12-16 against TEA STAAR blueprints (effective 2022-23; spring 2027 is the last STAAR before the
   HB 8 through-year tests start in 2027-28) and the TEA calculator policy and assessment FAQ.
   Math, 4 reporting categories (questions per category, midpoint of TEA's range):
     G3 30 Qs: 7-9 / 11-13 / 5-7 / 3-5   G4 32: 7-9 / 10-12 / 8-10 / 3-5   G5 34: 5-7 / 15-17 / 7-9 / 3-5
     G6 36: 8-10 / 13-15 / 5-7 / 6-8     G7 38: 4-6 / 14-16 / 11-13 / 5-7  G8 40: 2-4 / 15-17 / 14-16 / 5-7
   About 1 in 4 questions are 2-point non-multiple-choice (typed answers, select-all, etc.).
   No strict time limit: most students finish in about 3 hours; sessions run 3-4 hours, extra time to end of day.
   Calculators: not allowed in grades 3-7; graphing calculator required in grade 8. */
const TXM = { num: 'Numerical Representations and Relationships', comp: 'Computations and Algebraic Relationships',
  geo: 'Geometry and Measurement', data: 'Data Analysis and Personal Financial Literacy' };
// Which TEKS reporting category a Florida-coded question belongs to, by grade. Notes say which TEKS strand it matches.
const TX_CAT = {
  3: p => p.d === 'NSO' && p.c === 1 || p.d === 'FR' ? 'num'            // 3.2 place value, 3.3 fractions
    : p.d === 'NSO' || p.d === 'AR' ? 'comp'                            // 3.4 computation, 3.5 algebraic reasoning
    : p.d === 'DP' ? 'data' : 'geo',                                    // 3.8 data; 3.6-3.7 geometry and measurement (area too)
  4: p => p.d === 'NSO' && p.c === 1 || p.d === 'FR' && p.c === 1 ? 'num' // 4.2 place value and decimals, 4.3A-D fractions
    : p.d === 'NSO' || p.d === 'FR' || p.d === 'AR' ? 'comp'            // 4.3E, 4.4, 4.5
    : p.d === 'GR' && p.c === 2 ? 'comp'                                // 4.5D perimeter and area formulas sit in category 2
    : p.d === 'DP' ? 'data' : 'geo',
  5: p => p.d === 'NSO' && p.c === 1 ? 'num'                            // 5.2 decimal place value, compare, round
    : p.d === 'NSO' || p.d === 'FR' || p.d === 'AR' ? 'comp'            // 5.3 computation, 5.4 algebraic reasoning
    : p.d === 'DP' ? 'data' : 'geo',                                    // 5.5-5.8 geometry, volume, conversions, coordinate plane
  6: p => p.d === 'NSO' && p.c === 1 || p.d === 'AR' && p.c === 3 ? 'num' // 6.2 number sets, 6.4-6.5 ratios, rates, percents
    : p.d === 'NSO' || p.d === 'AR' ? 'comp'                            // 6.3 operations, 6.6-6.10 expressions and equations
    : p.d === 'DP' ? 'data' : 'geo',                                    // 6.8 area/volume, 6.11 coordinate plane
  7: p => p.d === 'NSO' && p.c === 1 || p.d === 'DP' && p.c === 2 ? 'num' // 7.2 number sets, 7.6 probability (category 1 in grade 7)
    : p.d === 'NSO' || p.d === 'AR' ? 'comp'                            // 7.3 operations, 7.4 proportionality, 7.7-7.11
    : p.d === 'DP' ? 'data' : 'geo',                                    // 7.12 data; 7.5, 7.8-7.9 geometry
  8: p => p.d === 'NSO' && p.b <= 2 ? 'num'                             // 8.2 real numbers, approximating irrationals
    : p.d === 'NSO' && p.b >= 6 ? 'num'                                 // 8.2C-D scientific notation, ordering real numbers
    : p.d === 'NSO' || p.d === 'AR' || p.d === 'F' ? 'comp'             // 8.4-8.5 slope and functions, 8.8 equations
    : p.d === 'DP' ? 'data' : 'geo'                                     // 8.11 data; 8.3, 8.6-8.10 geometry
};
/* Texas reference materials (TEA STAAR Grade 3-8 Mathematics Reference Materials, shared by Nick 2026-12-17; facts
   only, Owlmark's own layout, no STAAR logo). Grades 3-7 list unit conversions (time only in Grades 3-4); Grade 8 has
   formulas only. Grade 3 has conversions but no formulas. */
const TX_CONV = g => [
  ['Length', [['1 mile (mi)', '1,760 yards (yd)'], ['1 yard (yd)', '3 feet (ft)'], ['1 foot (ft)', '12 inches (in.)'], ['1 kilometer (km)', '1,000 meters (m)'], ['1 meter (m)', '100 centimeters (cm)'], ['1 centimeter (cm)', '10 millimeters (mm)']]],
  ['Volume and capacity', [['1 gallon (gal)', '4 quarts (qt)'], ['1 quart (qt)', '2 pints (pt)'], ['1 pint (pt)', '2 cups (c)'], ['1 cup (c)', '8 fluid ounces (fl oz)'], ['1 liter (L)', '1,000 milliliters (mL)']]],
  ['Weight and mass', [['1 ton (T)', '2,000 pounds (lb)'], ['1 pound (lb)', '16 ounces (oz)'], ['1 kilogram (kg)', '1,000 grams (g)'], ['1 gram (g)', '1,000 milligrams (mg)']]]
].concat(g <= 4 ? [['Time', [['1 year', '12 months'], ['1 year', '52 weeks'], ['1 week', '7 days'], ['1 day', '24 hours'], ['1 hour', '60 minutes'], ['1 minute', '60 seconds']]]] : []);
const TX_AREA = [['Triangle', 'A = ½bh'], ['Rectangle or parallelogram', 'A = bh'], ['Trapezoid', 'A = ½(b₁ + b₂)h']];
const TX_FORM = {
  3: [],
  4: [['Perimeter', [['Square', 'P = 4s'], ['Rectangle', 'P = l + w + l + w or P = 2l + 2w']]], ['Area', [['Square', 'A = s × s'], ['Rectangle', 'A = l × w']]]],
  5: [['Perimeter', [['Square', 'P = 4s'], ['Rectangle', 'P = 2l + 2w']]], ['Area', [['Square', 'A = s × s'], ['Rectangle', 'A = l × w or A = bh']]], ['Volume', [['Cube', 'V = s × s × s'], ['Rectangular prism', 'V = l × w × h or V = Bh']]]],
  6: [['Area', TX_AREA], ['Volume', [['Rectangular prism', 'V = Bh']]]],
  7: [['Linear equations', [['Slope-intercept form', 'y = mx + b'], ['Constant of proportionality', 'k = y/x']]], ['Circumference', [['Circle', 'C = 2πr or C = πd']]], ['Area', TX_AREA.concat([['Circle', 'A = πr²']])],
    ['Volume', [['Prism', 'V = Bh'], ['Pyramid', 'V = ⅓Bh']]], ['Additional information', [['Pi', 'π ≈ 3.14 or π ≈ 22/7'], ['Distance', 'd = rt'], ['Simple interest', 'I = Prt'], ['Compound interest', 'A = P(1 + r)ᵗ']]]],
  8: [['Linear equations', [['Slope-intercept form', 'y = mx + b'], ['Direct variation', 'y = kx'], ['Slope of a line', 'm = (y₂ − y₁)/(x₂ − x₁)']]], ['Circumference', [['Circle', 'C = 2πr or C = πd']]], ['Area', TX_AREA.concat([['Circle', 'A = πr²']])],
    ['Surface area', [['Prism, lateral', 'S = Ph'], ['Prism, total', 'S = Ph + 2B'], ['Cylinder, lateral', 'S = 2πrh'], ['Cylinder, total', 'S = 2πrh + 2πr²']]],
    ['Volume', [['Prism or cylinder', 'V = Bh'], ['Pyramid or cone', 'V = ⅓Bh'], ['Sphere', 'V = (4/3)πr³']]], ['Additional information', [['Pythagorean theorem', 'a² + b² = c²'], ['Simple interest', 'I = Prt'], ['Compound interest', 'A = P(1 + r)ᵗ']]]]
};
const txRef = g => (TX_FORM[+g] || []).concat(+g <= 7 ? TX_CONV(+g) : []);

/* Question kinds (STAAR Spring 2026 released answer keys, shared by Nick 2026-12-17): multiple choice G3 17/30,
   G4 20/32, G6 24/36, G7 28/38, G8 29/40; the rest are mostly drag and drop, multiselect, inline choice (drop-down),
   hot spot, match table, graph or number line; only 1-2 typed equations per test. 7-8 two-point items per test. */
/* Grade 7 (released form, spring 2026): the 12 geometry questions were similar shapes and scale drawings 2, volume of prisms
   and pyramids 2, circles 2, composite area 2, and one each on unit conversions, angle equations and similarity, plus one
   surface-area or π question in other years; category 4 had 2 on reading graphs, 3 on comparing groups and samples, 2 on
   money. Quotas are asked in order, each skill once before any skill twice. TX7 = the TEKS a grade 7 question fits. */
const TX7 = it => { const t = it.align && it.align.TEKS; if (t) return t.replace(/[()]/g, ''); const p = parts(it), k = p ? `${p.d}.${p.c}.${p.b}` : '';
  return { 'GR.1.5': '7.5C', 'GR.1.3': '7.9B', 'GR.1.4': '7.9B', 'GR.1.1': '7.9C', 'GR.1.2': '7.9C', 'DP.1.4': '7.6G', 'DP.1.2': '7.12A', 'DP.1.3': '7.12B' }[k] || ''; };
const q7 = (cat, n, re) => ({ cat, n, test: it => re.test(TX7(it)) });
const TX7_QUOTA = [q7('geo', 1, /7\.9A/), q7('geo', 1, /7\.5C/), q7('geo', 1, /7\.9C/), q7('geo', 1, /7\.9B/), q7('geo', 1, /7\.11C/), q7('geo', 1, /7\.4E/), q7('geo', 1, /7\.5[AB]/), q7('geo', 1, /7\.9D/),
  q7('geo', 2, /7\.9A/), q7('geo', 2, /7\.5C/), q7('geo', 2, /7\.9C/), q7('geo', 2, /7\.9B/),
  q7('data', 1, /7\.13/), q7('data', 1, /7\.12A/), q7('data', 1, /7\.6G/), q7('data', 2, /7\.13/), q7('data', 1, /7\.12[BC]/)];
const mathTX = {
  short: 'STAAR Math', test: 'STAAR Mathematics practice', minutes: 0, nonMC: .23, scoring: 'staar', // 2-point items with partial credit (credit() in app.js)
  timeNote: 'no time limit, like test day', calc: { 8: 'graphing' }, ref: txRef, tools: ['ruler', 'draw'], refNote: 'the reference materials Texas students get on STAAR',
  quota: [{ cat: 'data', n: 2, test: it => !!(it.align && it.align.TEKS) }], // about half of category 4 is personal financial literacy
  cats: TXM,
  grades: {
    3: { len: 30, mix: { num: 8, comp: 12, geo: 6, data: 4 }, kinds: { mc: .57, entry: .07, tei: .36 } },
    4: { len: 32, mix: { num: 8, comp: 11, geo: 9, data: 4 }, kinds: { mc: .62, entry: .03, tei: .35 } },
    5: { len: 34, mix: { num: 6, comp: 16, geo: 8, data: 4 }, kinds: { mc: .64, entry: .03, tei: .33 } },
    6: { len: 36, mix: { num: 9, comp: 14, geo: 6, data: 7 }, kinds: { mc: .67, entry: .03, tei: .30 } },
    7: { len: 38, mix: { num: 5, comp: 15, geo: 12, data: 6 }, kinds: { mc: .74, entry: .03, tei: .23 }, quota: TX7_QUOTA },
    8: { len: 40, mix: { num: 3, comp: 16, geo: 15, data: 6 }, kinds: { mc: .72, entry: .03, tei: .25 } }
  },
  // Cylinders are grade 8 in Texas (TEKS 8.7), so grade 7 tests leave them out; items/tx-math7.js has the prisms and pyramids.
  onTest(it, g){ return !it.practice && !(+g === 7 && /^MA\.7\.GR\.2/.test((it.align && it.align['FL-BEST']) || '')); },
  cat(it, g){ const o = own(it, TXM); if (o) return o; const p = parts(it); return p ? TX_CAT[g](p) : 'comp'; },
  about(g){ return `Built like the Texas STAAR Grade ${g} math test: ${this.len} questions across the four STAAR reporting categories, including money and personal financial literacy, mostly multiple choice, with select-all, drop-down, table, graphing and a few typed-answer questions mixed in like the STAAR non-multiple-choice items. ${g === '8' ? 'Grade 8 students may use a graphing calculator on STAAR, so keep one handy.' : 'Calculators are not allowed on STAAR in this grade, so use scratch paper.'} STAAR has no strict time limit (most students finish in about 3 hours), so this practice is untimed too.`; },
  tips: {
    num: 'Read big numbers, decimals and fractions out loud together, and compare prices at the store ("Which is more, 0.6 or 0.58?").',
    comp: 'Turn chores and recipes into problems: "3 bags of 12 apples, how many?" Ask your child to explain each step out loud.',
    geo: 'Measure things at home (a table, a box, a room) and find perimeter, area or volume together.',
    data: 'Make a simple budget together: income, saving, spending and sharing. Read a graph in the news or a sports page and ask questions about it.'
  },
  note: 'Practice scores show strengths and next steps. They are not official STAAR scores and do not predict a STAAR result. Owlmark is not affiliated with the Texas Education Agency.'
};

/* STAAR Reading Language Arts, grades 3-5 (TEA blueprint effective 2022-23, checked 2026-12-16):
   41 questions: Reading 24-26 questions (2 single passages + 1 paired set), Writing 15-17 (2 revising passages,
   2 editing passages, 1 extended constructed response essay based on a source text). 38 one-point items,
   2 two-point items, 1 essay worth 10 points. Genres: fiction, poetry, drama, literary nonfiction, informational,
   argumentative, correspondence, persuasive. No strict time limit.
   Grades 6-8 (same blueprint family, checked 2026-12-17 with TEA's 6-8 blueprints and assessed curriculum): 45
   questions, Reading 26-28 and Writing 17-19 (42 one-point + 2 two-point + a 10-point essay, 56 points). Writing
   drafts for 6-8 are in w6/w7/w8.js; one-sentence editing items come from the R6-R8 practice grammar items. */
const TXR = { read: 'Reading', write: 'Writing' };
const editLang = it => it.cat === 'lang' && (it.tag === 'punct' || it.tag === 'gram'); // capitals, punctuation and grammar items work as one-sentence editing questions
const txSCR = it => it.type === 'write' && !!it.solo && !it.essay; // pool SR: a short written answer about one passage
const readTX = {
  short: 'STAAR Reading', test: 'STAAR Reading Language Arts practice', minutes: 0, pools: ['W', 'WS', 'EW', 'SR'], tools: ['dict'], nonMC: .16, scoring: 'staar', // TEA caps multiple choice at 75% of POINTS; the spring 2026 released forms (Nick's TX STAAR folder, 2026-12-22) are 84-87% multiple choice by question, with a 2-point reading short constructed response and a 1-point writing one in every grade
  timeNote: 'no time limit, like test day', cats: TXR,
  grades: { 3: { len: 41, mix: { read: 25, write: 16 } }, 4: { len: 41, mix: { read: 25, write: 16 } }, 5: { len: 41, mix: { read: 25, write: 16 } },
    6: { len: 45, mix: { read: 27, write: 18 } }, 7: { len: 45, mix: { read: 27, write: 18 } }, 8: { len: 45, mix: { read: 27, write: 18 } } },
  // TEA RLA blueprint schematics (read 2026-12-22): reading = two single passages + one paired passage; maximum reading load of the
  // base test, reading and writing passages together: about 2,740 / 3,040 / 3,190 / 3,400 / 3,650 / 3,800 words for grades 3-8.
  shape: { cat: 'read', singles: 2, pairs: 1, max: { 3: 2740, 4: 3040, 5: 3190, 6: 3400, 7: 3650, 8: 3800 }, read: { 3: 25, 4: 25, 5: 25, 6: 27, 7: 27, 8: 27 } },
  onTest: it => !it.practice || editLang(it),
  cap: [{ n: 1, test: it => it.type === 'write' && !txSCR(it) && !it.scr }, { n: 1, test: it => txSCR(it) }, { n: 1, test: it => !!it.scr }], // one essay, one short written answer about a passage, one sentence-writing answer (w-scr.js)
  cat: it => it.cat === 'write' || editLang(it) ? 'write' : 'read',
  quota: [
    { cat: 'read', n: 1, from: 8, test: it => /^d\d-/.test(it.id) },                         // one dictionary-entry question (r-dict.js), like released STAAR
    { cat: 'read', n: 1, from: 10, force: true, test: it => txSCR(it) }, // one short constructed response about a reading passage (pool SR), as on the 2026 released forms
    { cat: 'write', n: 1, from: 30, force: true, test: it => it.type === 'write' && !txSCR(it) && !it.scr && (/-ecr-/.test(it.id) || /-pair$/.test(it.id)) },
    { cat: 'write', n: 1, from: 22, force: true, test: it => !!it.scr },             // one typed sentence (combine or fix), 1 point on the released forms   // the essay comes near the end
    { cat: 'write', n: 10, test: it => it.type !== 'write' && /^w\d-/.test(it.id) } // revising and editing drafts before one-sentence items (test sees re-sorted categories, so match by id)
  ],
  about(g){ const m = +g >= 6; return `Built like the Texas STAAR Grade ${g} reading language arts test: ${m ? 45 : 41} questions. About ${m ? 27 : 25} are reading questions about stories, poems and articles. About ${m ? 18 : 16} are writing questions: fixing and improving student drafts (revising and editing), plus one essay about a short article. One reading question asks for a short written answer, and one writing question asks your child to type a better sentence. Written answers are not scored by the app; you will see them on the report with a checklist. STAAR has no strict time limit, so this practice is untimed too.`; },
  writeNote: 'On STAAR, trained readers score this essay with TEA\'s rubric in two parts: development and organization of ideas (clear central idea or claim, organized with an introduction and conclusion, explained evidence from the text, clear word choice; up to 3 points) and conventions (sentences, punctuation, capitals, grammar and spelling; up to 2 points). From Grade 8, the essay should also name and answer the other side of an argument. Read it together and check each line.',
  tips: {
    read: 'Read together every day and ask "What is this mostly about?" and "How do you know?" Point to the sentence in the text that proves the answer.',
    write: 'When your child writes, read it aloud together. Ask: Does every sentence fit? Can two short sentences be joined? Are capitals and end marks right?'
  },
  note: 'Practice scores show strengths and next steps. They are not official STAAR scores and do not predict a STAAR result. Owlmark is not affiliated with the Texas Education Agency.'
};

ST.tests.TX = { name: 'STAAR', state: 'Texas', math: mathTX, read: readTX };

/* ===== Smarter Balanced (California CAASPP and other member states) =====
   Checked 2026-12-16 against the Smarter Balanced Mathematics Summative Assessment Blueprint (in use since the
   2018-19 administration, as posted for CAASPP): each test is a computer-adaptive part (CAT) plus a performance
   task (PT), reported by claim.
     Grades 3-5: Claim 1 Concepts and Procedures 17-20 items; Claims 2 and 4 Problem Solving / Modeling and Data
     Analysis 8-10; Claim 3 Communicating Reasoning 8-10 (Claims 2-4 together 18-20 per test).
     Grades 6-8: Claim 1 16-20; Claims 2/4 8-10; Claim 3 8-10.
   Not timed. Item types: multiple choice, multiple select, typed numbers and equations, tables, short written
   explanations. Calculators only on some grade 6-8 items. Oregon (OSAS) gives a shortened version and Michigan and
   Vermont use their own tests, so they are not listed here. */
const PERF = ST.PERF = 'Like the real test, it has two parts: first separate questions that adapt to your child, then a performance task, which is 5 connected questions about one real-life situation. Two or three of those ask your child to explain in writing. The app does not score them; you can score them on the report with a short checklist and a sample answer.';
const SBM = { c1: 'Concepts and Procedures', c24: 'Problem Solving, Modeling and Data Analysis', c3: 'Communicating Reasoning' };
const C3 = /\b(which statement|is (he|she|they) (correct|right)|true\?|explain|reason|mistake|error|agree|which (is|are) true|always|never|prove|justif|why does|how do you know|which sentence|compare)/i;
const C24 = /(\$|store|bought|buy|cost|graph|table|plot|chart|data|recipe|miles|feet|team|class|students|game|garden|party|trip|map|survey|has \d|had \d|each|altogether|in all|how many more|left)/i;
const mathSB = {
  minutes: 0, nonMC: .6, pools: ['MR', 'PT'], perf: 5, timeNote: 'no time limit, like test day', cats: SBM, // nonMC .6: the consortium practice tests are about a quarter plain multiple choice (scoring guides, 2026-12-21)
  grades: { 3: { len: 38, mix: { c1: 19, c24: 9, c3: 10 } }, 4: { len: 38, mix: { c1: 19, c24: 9, c3: 10 } }, 5: { len: 38, mix: { c1: 19, c24: 9, c3: 10 } },
    6: { len: 37, mix: { c1: 18, c24: 9, c3: 10 } }, 7: { len: 37, mix: { c1: 18, c24: 9, c3: 10 } }, 8: { len: 37, mix: { c1: 18, c24: 9, c3: 10 } } },
  cat: it => it.pt ? it.pt : it.reason || C3.test(it.stem || '') ? 'c3' : C24.test(it.stem || '') || it.fig ? 'c24' : 'c1',
  quota: [{ cat: 'c3', n: 6, test: it => !!it.reason }],
  tips: {
    c1: 'Practice the basic skills a few minutes a day: facts, place value, fractions. Ask your child to show the steps on paper.',
    c24: 'Turn everyday moments into word problems (shopping, cooking, sports scores) and ask your child to explain which operation to use and why.',
    c3: 'Make a mistake on purpose ("Is 3/4 smaller than 1/2?") and ask your child to prove whether you are right. Explaining is a skill this test scores.'
  }
};

/* ELA (same consortium blueprint, as of 2018-19): Claim 1 Reading 14-16 items in grades 3-5 (2 literary + 2 informational
   passages) and 14-17 in 6-8; Claim 2 Writing 6 CAT items + a full essay in the performance task; Claim 3 Listening
   8-9 items about 3-4 audio clips; Claim 4 Research 8 CAT items + performance task. */
const SB_NAME = { CA: ['California', 'CAASPP'], CT: ['Connecticut', 'Smarter Balanced'], DE: ['Delaware', 'DeSSA'], HI: ['Hawaii', 'Smarter Balanced'], ID: ['Idaho', 'ISAT'],
  NV: ['Nevada', 'SBAC'], SD: ['South Dakota', 'Smarter Balanced'], WA: ['Washington', 'Smarter Balanced'], DC: ['District of Columbia', 'DC CAPE Next'] };
const SBR = { read: 'Reading', write: 'Writing', listen: 'Listening', research: 'Research' };
const readSB = {
  minutes: 0, pools: ['W', 'EW', 'LR', 'RX'], timeNote: 'no time limit, like test day', cats: SBR, // LR = listening (all grades) and research 3-5; RX = more research sets, the only ones for grades 6-8
  grades: { 3: { len: 41, mix: { read: 15, write: 9, listen: 8, research: 9 } }, 4: { len: 41, mix: { read: 15, write: 9, listen: 8, research: 9 } }, 5: { len: 41, mix: { read: 15, write: 9, listen: 8, research: 9 } },
    // Grades 6-8 (added 2026-12-21): Reading 14-17 items, mostly informational (10-12 of them); the other claims as in grades 3-5.
    6: { len: 41, mix: { read: 16, write: 9, listen: 8, research: 8 } }, 7: { len: 41, mix: { read: 16, write: 9, listen: 8, research: 8 } }, 8: { len: 41, mix: { read: 16, write: 9, listen: 8, research: 8 } } },
  alt: true, // richer listening and research questions (choose two, two-part) in place of their plain twins: items/rich-lr.js
  onTest: it => !it.practice || editLang(it),
  cap: [{ n: 1, test: it => it.type === 'write' }], // one essay (the performance task)
  cat: it => it.cat === 'write' || editLang(it) ? 'write' : it.cat === 'listen' || it.cat === 'research' ? it.cat : 'read',
  quota: [{ cat: 'write', n: 1, from: 30, force: true, test: it => it.type === 'write' }, { cat: 'write', n: 4, test: it => it.type !== 'write' && /^w\d-/.test(it.id) }],
  writeNote: 'On the real test, this essay is the performance task. Trained readers score it for organization and purpose, evidence and elaboration, and conventions. Read it together and check each line.',
  tips: {
    read: 'Read together every day and ask "What is the main idea?" and "Which sentence proves it?"',
    write: 'Have your child reread their writing out loud and fix one thing: a missing capital, a run-on, or a better word.',
    listen: 'Listen to a short podcast, audiobook or news story together, then ask two questions about it without replaying.',
    research: 'When your child looks something up, ask "Who wrote this? Is it a fact or an opinion? Which part answers your question?"'
  }
};
for (const [code, [state, nm]] of Object.entries(SB_NAME)){
  const full = nm === 'Smarter Balanced' || nm === 'SBAC' ? nm : `${nm} (Smarter Balanced)`;
  ST.tests[code] = { name: nm, state, math: { ...mathSB, short: `${nm} Math`, test: `${full} Mathematics practice`,
    about(g){ return `Built like the ${state} ${full} Grade ${g} math test: ${this.len} questions in the three areas the test reports: concepts and procedures, problem solving and modeling, and communicating reasoning (deciding whether an answer is right and why). ${PERF} As on the consortium's practice test, most questions need a typed answer, a table or more than one choice, and only about one in three is plain multiple choice. ${+g >= 6 ? 'A calculator is allowed on some grade ' + g + ' questions.' : 'Calculators are not used in this grade.'} It is not timed.`; },
    note: `Practice scores show strengths and next steps. They are not official ${nm} scores and do not predict a ${nm} result. Owlmark is not affiliated with Smarter Balanced or the ${state} education department.` },
    read: { ...readSB, short: `${nm} ELA`, test: `${full} English Language Arts practice`,
    about(g){ return `Built like the ${state} ${full} Grade ${g} English language arts test: ${this.len} questions in the four areas the test reports. Reading: stories and articles. Writing: fixing and improving drafts, plus an essay about a short article. Listening: your child presses Play to hear a short talk or story, then answers. Research: choosing good sources and details. The essay is not scored by the app; you will see it on the report with a checklist and a sample answer. It is not timed.`; },
    note: `Practice scores show strengths and next steps. They are not official ${nm} scores and do not predict a ${nm} result. Owlmark is not affiliated with Smarter Balanced or the ${state} education department.` } };
}
/* Seven of these states use the consortium's shorter "adjusted" form, about half as long as the full form above. Checked
   2026-12-23:
     California: CDE's Smarter Balanced summative page, "currently using the adjusted form blueprints" (since 2020-21).
     District of Columbia: DC CAPE Next, first given in spring 2027 (OSSE "Content and Test Design Changes"; four levels).
     Washington: OSPI "Summative Scoring of ELA and Math" (Oct 2025), adjusted form since spring 2022.
     Nevada: NDE slides "SBAC Blueprint and NWEA Pilot" (Sept 4, 2024), adjusted form with unchanged performance tasks.
     Idaho: ISAT technical report 2024-25, adjusted form again since 2023-24.
     Delaware: consortium technical report 2023-24, table 6.2, listed under the adjusted form (newest source found).
     Hawaii: own "shortened" blueprint since 2020-21, "nearly identical" to the adjusted form but with NO math
     performance task (Hawaii technical reports 2021-22 and 2022-23).
   Still on the full form: South Dakota (full blueprints on the DOE's assessment page; full in table 6.2) and Connecticut
   (own blueprints, below). Counts from the consortium's "Mathematics Adjusted Form" and "ELA/Literacy Adjusted Form"
   summative blueprints:
     Math, grades 3-8: adaptive part 17 (Claim 1 10, or 9-10 in grade 6; Claims 2/4 3; Claim 3 4) + performance task 4-6
     (2-4 in Claims 2/4, 0-2 in Claim 3). Our tasks have 5 questions, 4 and 1.
     ELA: Reading 8 in grades 3-5 (literary 4, informational 4) or 10 in grades 6-8 (4 and 6); Writing 4 + one full
     essay (the blueprint counts its three scores as 3 items); Listening 4; Research 5. */
for (const code of ['CA', 'DC', 'WA', 'NV', 'ID', 'DE', 'HI']){
  const c = ST.tests[code], each = (gs, v) => Object.fromEntries(gs.map(g => [g, v]));
  c.math.grades = each([3, 4, 5, 6, 7, 8], { len: 22, mix: { c1: 10, c24: 7, c3: 5 } });
  c.math.quota = [{ cat: 'c3', n: 3, test: it => !!it.reason }];
  c.read.grades = { ...each([3, 4, 5], { len: 22, mix: { read: 8, write: 5, listen: 4, research: 5 } }), ...each([6, 7, 8], { len: 24, mix: { read: 10, write: 5, listen: 4, research: 5 } }) };
  c.read.quota = [{ cat: 'write', n: 1, from: 15, force: true, test: it => it.type === 'write' }];
  // Which sets, and how many questions about each (app.js extend()). Writing: 3 questions about improving a draft, 1 editing
  // sentence, then the essay.
  const rest = { write: [{ n: 3 }, { n: 1 }], listen: [{ n: 2 }, { n: 2 }], research: [{ n: 3 }, { n: 2 }] };
  c.read.slots = { ...each([3, 4, 5], { read: [{ n: 4, kind: 'lit' }, { n: 4, kind: 'inf' }], ...rest }), ...each([6, 7, 8], { read: [{ n: 4, kind: 'lit' }, { n: 3, kind: 'inf' }, { n: 3, kind: 'inf' }], ...rest }) };
  for (const t of [c.math, c.read]){ const about = t.about; t.about = function(g){ return about.call(this, g) + ` ${code === 'DC' ? 'The ' : ''}${c.state} uses a shorter form of the Smarter Balanced tests, and this practice matches its length.`; }; }
}
// Hawaii math has no performance task, so only the 17 adaptive questions are left.
{
  const m = ST.tests.HI.math, g17 = { len: 17, mix: { c1: 10, c24: 3, c3: 4 } }, about = m.about;
  m.grades = { 3: g17, 4: g17, 5: g17, 6: g17, 7: g17, 8: g17 }; m.pools = ['MR']; delete m.perf;
  m.about = function(g){ return about.call(this, g).replace(PERF, 'Hawaii does not give the math performance task, so all the questions are separate.'); };
}
/* Connecticut (CSDE "Connecticut ELA Blueprint", 6/21/18, updated 10/25/18; read 2026-12-21): Connecticut gives NO
   English performance task, so there is no full essay. Adaptive test only: Reading 14-16 (grades 3-5) or 14-17
   (grades 6-8; literary 4-7, informational 10-12), Writing about 10 (brief writing and revising 3, language and
   vocabulary 2, editing 5), Listening 8-9, Research 6. The math test still ends with a performance task. */
{
  const r = ST.tests.CT.read, g35 = { len: 39, mix: { read: 15, write: 10, listen: 8, research: 6 } }, g68 = { len: 40, mix: { read: 16, write: 10, listen: 8, research: 6 } };
  r.grades = { 3: g35, 4: g35, 5: g35, 6: g68, 7: g68, 8: g68 };
  r.onTest = it => it.type !== 'write' && (!it.practice || editLang(it));
  r.cap = [{ n: 0, test: it => it.type === 'write' }];
  r.quota = [{ cat: 'write', n: 5, test: it => /^w\d-/.test(it.id) }];
  delete r.writeNote;
  r.about = function(g){ return `Built like the Connecticut Smarter Balanced Grade ${g} English language arts test: ${this.len} questions in the areas the test covers. Reading: stories and articles${+g >= 6 ? ', with more articles than stories' : ''}. Writing: fixing and improving drafts. Listening: your child presses Play to hear a short talk or story, then answers. Research: choosing good sources and details. Connecticut does not give the English performance task, so there is no long essay on this test. It is not timed.`; };
}
}

/* ===== Shared: Common Core math domain of a Florida-coded question (New York, Pennsylvania and others report
   by these domains). Grades 3-5: OA, NBT, NF, MD, G. Grades 6-7: RP, NS, EE, G, SP. Grade 8: NS, EE, F, G, SP. */
{
const ST = window.OWL_STATE;
const parts = it => { const m = /^MA\.\w+\.([A-Z]+)\.(\d+)\.(\d+)/.exec((it.align && it.align['FL-BEST']) || ''); return m ? { d: m[1], c: +m[2], b: +m[3] } : null; };
// Written "explain your reasoning" questions (items/m-explain.js) carry no standard code, only their bank category, so
// they are placed in the domain most questions of that category belong to. Without this they had no domain and
// showed "undefined" as their category on New York grade 3-5 tests (found 2026-12-22).
const XDOM = { 3: { mult: 'OA', frac: 'NF', geo: 'MD', add: 'NBT' }, 4: { fd: 'NF', whole: 'NBT', geo: 'MD' }, 5: { fd: 'NF', geo: 'MD', alg: 'OA' },
  6: { ar: 'EE', nso: 'NS', gdp: 'G' }, 7: { prop: 'RP', nsa: 'NS', geo: 'G', dp: 'SP' }, 8: { lin: 'EE', geo: 'G', nsp: 'EE', alg: 'EE' } };
const ccDomain = (it, g) => {
  const p = parts(it); if (!p) return it.explain ? (XDOM[g] || {})[it.cat] || null : null; g = g === 'K' ? 0 : +g;
  if (g <= 5){
    if (p.d === 'FR') return 'NF';
    if (p.d === 'AR') return g === 4 && it.cat === 'fd' ? 'NF' : 'OA';
    if (p.d === 'NSO') return g === 3 && p.c === 2 && p.b === 4 ? 'OA' : g === 4 && (it.cat === 'fd') ? 'NF' : 'NBT';
    if (p.d === 'GR') return (g === 3 || g === 4) && p.c === 2 ? 'MD' : g === 5 && p.c === 3 ? 'MD' : 'G';
    return 'MD';                                                       // M and DP
  }
  if (p.d === 'NSO') return g === 8 && p.b > 2 ? 'EE' : 'NS';
  if (p.d === 'AR') return g < 8 && (p.c === 3 || (g === 7 && p.c === 4)) ? 'RP' : 'EE';
  if (p.d === 'F') return 'F';
  if (p.d === 'GR') return 'G';
  return 'SP';
};
ST.ccDomain = ccDomain;
const editLang = it => it.cat === 'lang' && (it.tag === 'punct' || it.tag === 'gram');
const disclaim = (nm, agency) => `Practice scores show strengths and next steps. They are not official ${nm} scores and do not predict a ${nm} result. Owlmark is not affiliated with ${agency}.`;

/* ===== New York: NYSTP Grades 3-8 =====
   Checked 2026-12-16 against the NYSED Educator Guides to the Grades 3-8 Mathematics and ELA tests (updated 2025).
   Math: 2 sessions, no time limit. Questions: G3 38 (30 MC + 8 constructed response), G4-5 44, G6 46, G7-8 48.
   Domain ranges: G3 OA 31-43%, NBT 7-14, NF 18-29, MD 21-32, G 2-8. G4 OA 15-25, NBT 20-30, NF 20-30, MD 9-14, G 13-23.
   G5 NBT 25-35, NF 34-44, MD 22-32, G 2-7 (OA is post-test). G6 RP 21-30, NS 17-26, EE 25-43, G 14-24 (SP post-test).
   G7 RP 24-33, NS 16-25, EE 26-39, G 2-7, SP 12-21. G8 NS 2-9, EE 28-41, F 16-25, G 28-41, SP 4-11.
   Calculators: none in grades 3-5; grade 6 session 2 only; grades 7-8 scientific calculator.
   ELA: 2 sessions, no time limit. G3: 29 MC + 5 short responses (6 passages). G4: 29 MC + 5 short + 1 extended.
   G5-6: 33 MC + 5 short + 1 extended. G7-8: 40 MC + 5 short + 1 extended. Reading and language by multiple choice;
   2-credit short responses; 4-credit "writing from sources" essay from grade 4. */
const NYD = { OA: 'Operations and Algebraic Thinking', NBT: 'Number and Operations in Base Ten', NF: 'Number and Operations: Fractions', MD: 'Measurement and Data', G: 'Geometry',
  RP: 'Ratios and Proportional Relationships', NS: 'The Number System', EE: 'Expressions, Equations and Inequalities', F: 'Functions', SP: 'Statistics and Probability' };
const pickCats = keys => Object.fromEntries(keys.map(k => [k, NYD[k]]));
const nyMath = {
  short: 'NY State Math', test: 'New York State Mathematics Test practice', minutes: 0, nonMC: .2, timeNote: 'no time limit, like test day',
  grades: {
    3: { len: 38, cats: pickCats(['OA', 'NBT', 'NF', 'MD', 'G']), mix: { OA: 13, NBT: 4, NF: 9, MD: 10, G: 2 } },
    4: { len: 44, cats: pickCats(['OA', 'NBT', 'NF', 'MD', 'G']), mix: { OA: 9, NBT: 11, NF: 11, MD: 5, G: 8 } },
    5: { len: 44, cats: pickCats(['NBT', 'NF', 'MD', 'G']), mix: { NBT: 13, NF: 17, MD: 12, G: 2 }, skip: ['OA'] },
    6: { len: 46, cats: pickCats(['RP', 'NS', 'EE', 'G']), mix: { RP: 12, NS: 10, EE: 16, G: 8 }, skip: ['SP'] },
    7: { len: 48, cats: pickCats(['RP', 'NS', 'EE', 'G', 'SP']), mix: { RP: 14, NS: 10, EE: 14, G: 2, SP: 8 } },
    8: { len: 48, cats: pickCats(['NS', 'EE', 'F', 'G', 'SP']), mix: { NS: 3, EE: 16, F: 10, G: 16, SP: 3 } }
  },
  // 2026-12-21, Nick's NY NYSTP folder (NYSED question sampler answer documents, grades 3-8, 4 samplers each): math samplers hold only
  // one-answer multiple choice (21 of 30 questions per grade), 1-point typed answers, and 2- and 3-point constructed responses.
  // No choose-two, matching tables, drop-downs or graph-building, so those formats are kept off the New York tests.
  onTest(it, g){ return !it.practice && ['mc', 'entry', 'ebsr', 'write'].includes(it.type || 'mc') && !(this.skip || []).includes(ccDomain(it, g)); },
  cat(it, g){ const d = ccDomain(it, g); return d && this.cats[d] ? d : Object.keys(this.cats)[0]; }, // never a category this grade does not report
  about(g){ return `Built like the New York State Grade ${g} Mathematics Test: ${this.len} questions across the same math domains, in the same balance. Most are multiple choice; typed-answer questions stand in for the short constructed-response questions where students show their work. ${+g <= 5 ? 'Calculators are not allowed in this grade.' : +g === 6 ? 'A calculator is allowed only in Session 2 in grade 6.' : 'A scientific calculator is allowed in grade ' + g + '.'} The real test has no time limit, so this practice is untimed too.`; },
  tips: { OA: 'Practice times tables and "missing number" puzzles (3 × ? = 24).', NBT: 'Round prices at the store and add them in your head.', NF: 'Cut food into equal parts and name the fractions.',
    MD: 'Measure things at home and read graphs together.', G: 'Find shapes, angles and lines of symmetry around the house.', RP: 'Compare unit prices at the store.', NS: 'Use a thermometer or a bank balance to talk about negative numbers.',
    EE: 'Turn a sentence into an equation ("5 more than a number is 12") and solve it.', F: 'Make a table for a weekly allowance and graph it.', SP: 'Collect data (like heights or game scores) and find the mean and median.' },
  note: disclaim('New York State test', 'the New York State Education Department')
};
const nyRead = {
  short: 'NY State ELA', test: 'New York State English Language Arts Test practice', minutes: 0, pools: ['SR', 'W'], timeNote: 'no time limit, like test day',
  cats: { read: 'Reading and language', resp: 'Written responses' },
  grades: { 3: { len: 34, mix: { read: 29, resp: 5 } }, 4: { len: 35, mix: { read: 29, resp: 6 } }, 5: { len: 39, mix: { read: 33, resp: 6 } },
    6: { len: 39, mix: { read: 33, resp: 6 } }, 7: { len: 46, mix: { read: 40, resp: 6 } }, 8: { len: 46, mix: { read: 40, resp: 6 } } }, // grades 6-8 added 2026-12-21 (same Educator Guide, updated November 2025)
  // NY tests language through reading questions, not editing drafts; the essay starts in grade 4.
  // 2026-12-21, same folder: ELA samplers hold only one-answer multiple choice, 2-credit short responses and the 4-credit essay,
  // so two-part, choose-two, table and click-a-sentence questions are kept off the New York tests.
  onTest: (it, g) => it.type === 'write' ? (it.solo || +g >= 4) : !it.practice && it.cat !== 'write' && (it.type || 'mc') === 'mc',
  cat: it => it.type === 'write' ? 'resp' : 'read',
  quota: [{ cat: 'resp', n: 1, from: 28, test: it => it.type === 'write' && !it.solo }],
  about(g){ return `Built like the New York State Grade ${g} English Language Arts Test: ${this.len} questions. Multiple-choice questions about stories, poems and articles, plus short written responses (2-credit questions) where your child answers in a few sentences using details from the text${+g >= 4 ? ', and one longer essay that uses information from a text (like the 4-credit "writing from sources" question)' : ''}. Written answers are not scored by the app; you will see them on the report with a checklist. The real test has no time limit.`; },
  writeNote: 'On the New York test, teachers score written answers with a rubric. Read each answer together and check each line.',
  tips: { read: 'After reading together, ask "What is the central idea? Which two details prove it?"', resp: 'Practice short answers: answer the question in the first sentence, then give two details from the text.' },
  note: disclaim('New York State test', 'the New York State Education Department')
};
// Profiles are spread per grade, so grade-level cats win over the subject-level ones.
ST.tests.NY = { name: 'New York State Tests', state: 'New York', math: nyMath, read: nyRead };

/* ===== Pennsylvania: PSSA =====
   Checked 2026-12-16 against the PDE PSSA Mathematics Test Design (2025) and PSSA ELA Test Design (updated Feb 2025).
   Math, grades 3-8: 40 multiple-choice/technology-enhanced + 3 open-ended (4 points each) core items, 2 sections of about
   78 minutes each. Reporting categories (percent of core): G3 A-T 14-17, A-F 14-17, B-O 26-32, C-G 14-17, D-M 26-32.
   G4 A-T 18-22, A-F 20-25, B-O 24-28, C-G 14-17, D-M 17-21. G5 A-T 24-28, A-F 26-30, B-O 14-17, C-G 14-17, D-M 17-21.
   G6 A-N 18-22, A-R 17-21, B-E 26-30, C-G 14-17, D-S 18-22. G7 A-N 14-17, A-R 24-28, B-E 24-28, C-G 18-22, D-S 14-17.
   G8 A-N 14-17, B-E 30-35, B-F 20-25, C-G 17-21, D-S 14-17. No calculator in grade 3; part of grades 4-8 is non-calculator.
   ELA: G3 33-35 core items: passage-based questions on 4 passages (literature and informational), 9 stand-alone
   conventions questions, 2 short answers; G4-8 38-42 items: passages, 9 conventions questions and 1 text-dependent
   analysis essay (TDA). Three sections.
   Re-checked 2026-12-21 from the PDE PSSA page Nick sent: both test designs unchanged (math 2025; ELA Feb 2025: grade 3
   45 points, grades 4-8 63 points with the TDA weighted to 16; sections about 70-80, 70 and 70-80 minutes in grades 4-8).
   2027 windows: ELA April 26-30, math and science May 3-7, optional and make-ups May 10-14. Calculator policy (Oct 2023)
   names no calculator types; the Desmos list could not be read per grade. */
const PAC = { 'A-T': 'Numbers and Operations in Base Ten', 'A-F': 'Fractions', 'B-O': 'Operations and Algebraic Thinking', 'C-G': 'Geometry', 'D-M': 'Measurement and Data',
  'A-N': 'The Number System', 'A-R': 'Ratios and Proportional Relationships', 'B-E': 'Expressions and Equations', 'B-F': 'Functions', 'D-S': 'Statistics and Probability' };
const PA_OF = { NBT: 'A-T', NF: 'A-F', OA: 'B-O', MD: 'D-M', NS: 'A-N', RP: 'A-R', EE: 'B-E', F: 'B-F', SP: 'D-S', G: 'C-G' };
const paCats = keys => Object.fromEntries(keys.map(k => [k, PAC[k]]));
const paMath = {
  short: 'PSSA Math', test: 'PSSA Mathematics practice', minutes: 0, nonMC: .12, timeNote: 'about 2 sections of 78 minutes, untimed here',
  grades: {
    3: { len: 43, cats: paCats(['A-T', 'A-F', 'B-O', 'C-G', 'D-M']), mix: { 'A-T': 7, 'A-F': 7, 'B-O': 12, 'C-G': 6, 'D-M': 11 } },
    4: { len: 43, cats: paCats(['A-T', 'A-F', 'B-O', 'C-G', 'D-M']), mix: { 'A-T': 8, 'A-F': 10, 'B-O': 11, 'C-G': 6, 'D-M': 8 } },
    5: { len: 43, cats: paCats(['A-T', 'A-F', 'B-O', 'C-G', 'D-M']), mix: { 'A-T': 11, 'A-F': 12, 'B-O': 6, 'C-G': 6, 'D-M': 8 } },
    6: { len: 43, cats: paCats(['A-N', 'A-R', 'B-E', 'C-G', 'D-S']), mix: { 'A-N': 8, 'A-R': 8, 'B-E': 12, 'C-G': 7, 'D-S': 8 } },
    7: { len: 43, cats: paCats(['A-N', 'A-R', 'B-E', 'C-G', 'D-S']), mix: { 'A-N': 7, 'A-R': 11, 'B-E': 11, 'C-G': 7, 'D-S': 7 } },
    8: { len: 43, cats: paCats(['A-N', 'B-E', 'B-F', 'C-G', 'D-S']), mix: { 'A-N': 7, 'B-E': 13, 'B-F': 10, 'C-G': 7, 'D-S': 6 } }
  },
  cat: (it, g) => { const d = ccDomain(it, g); let k = PA_OF[d] || (+g <= 5 ? 'B-O' : 'B-E'); if (+g <= 5 && k === 'A-N') k = 'A-T'; if (+g >= 6 && k === 'D-M') k = 'D-S'; if (+g < 8 && k === 'B-F') k = 'B-E'; if (+g === 8 && k === 'A-R') k = 'B-E'; return k; },
  about(g){ return `Built like the Pennsylvania PSSA Grade ${g} math test: ${this.len} questions (40 multiple-choice and 3 that need a worked answer on test day) across the five PSSA reporting categories, in the same balance. ${+g === 3 ? 'Calculators are not allowed in grade 3.' : 'Part of the grade ' + g + ' test does not allow a calculator, so practice without one.'} The real test has two sections of about 78 minutes; this practice is untimed.`; },
  tips: { 'A-T': 'Practice place value with prices and big numbers.', 'A-F': 'Share food in equal parts and compare fractions.', 'B-O': 'Practice facts and solve "missing number" puzzles.', 'C-G': 'Find shapes and angles around you.',
    'D-M': 'Measure, tell time and read graphs together.', 'A-N': 'Use money and temperature to talk about decimals and negatives.', 'A-R': 'Compare unit prices and use recipes to practice ratios.', 'B-E': 'Write and solve equations from everyday sentences.',
    'B-F': 'Graph how money grows each week and describe the pattern.', 'D-S': 'Collect data and find the mean, median and range.' },
  note: disclaim('PSSA', 'the Pennsylvania Department of Education')
};
const paRead = {
  short: 'PSSA ELA', test: 'PSSA English Language Arts practice', minutes: 0, pools: ['SR', 'W'], timeNote: 'about 3 sections, untimed here',
  cats: { read: 'Literature and informational text', conv: 'Conventions of Standard English', resp: 'Written responses' },
  grades: { 3: { len: 34, mix: { read: 23, conv: 9, resp: 2 } }, 4: { len: 38, mix: { read: 28, conv: 9, resp: 1 } }, 5: { len: 38, mix: { read: 28, conv: 9, resp: 1 } },
    6: { len: 38, mix: { read: 28, conv: 9, resp: 1 } }, 7: { len: 38, mix: { read: 28, conv: 9, resp: 1 } }, 8: { len: 38, mix: { read: 28, conv: 9, resp: 1 } } }, // grades 6-8 added 2026-12-21: the ELA test design (Feb 2025) is the same for grades 4-8
  onTest: (it, g) => editLang(it) ? true : it.type === 'write' ? (+g === 3 ? !!it.solo : !it.solo) : !it.practice && it.cat !== 'write', // grade 3: short answers; grades 4+: one essay
  cat: it => editLang(it) ? 'conv' : it.type === 'write' ? 'resp' : 'read',
  quota: [{ cat: 'resp', n: 1, from: 20, test: it => it.type === 'write' }],
  about(g){ return `Built like the Pennsylvania PSSA Grade ${g} English language arts test: ${this.len} questions. Questions about stories and articles, 9 stand-alone grammar, capitalization and punctuation questions, and ${+g === 3 ? 'two short written answers about a passage' : 'one essay that analyzes a text (like the PSSA text-dependent analysis)'}. Written answers are not scored by the app; you will see them on the report with a checklist. The real test has three sections of about ${+g === 3 ? '50 to 60, 35 and 50 to 60' : '70 to 80'} minutes each; this practice is untimed.`; },
  writeNote: 'On the PSSA, written answers are scored by trained readers with a rubric. Read the answer together and check each line.',
  tips: { read: 'Ask "What is this mostly about? What does the author want you to learn?" after reading together.', conv: 'Proofread a short note together: capitals, end marks, commas in lists, and verbs that match.', resp: 'Practice writing an answer that states an idea, gives evidence from the text, and explains it.' },
  note: disclaim('PSSA', 'the Pennsylvania Department of Education')
};
ST.tests.PA = { name: 'PSSA', state: 'Pennsylvania', math: paMath, read: paRead };

/* ===== Georgia: Milestones End-of-Grade (math) =====
   Checked 2026-12-16 and again 2026-12-30 against the GaDOE Georgia Milestones Mathematics Blueprints (July 2025, for the
   Georgia K-12 Mathematics Standards; points for each standard are in GAT below). Times and calculators: 2026-2027 Student
   Assessment Handbook (GaDOE, July 2026), pages 69, 70 and 105. Lengths: grades 3-8 each have 50 scored items (42 one-point selected-response or
   technology-enhanced + 8 two-point technology-enhanced; 58 points) plus 5 field-test items. Approximate points by
   reporting category: G3 Numerical 14, Patterning & Algebraic 20, Measurement & Data 10, Geometric & Spatial 14.
   G4 30/7/8/13. G5 38/6/7/7. G6 Numerical 29, Patterning & Algebraic 22, Geometric & Spatial 7. G7 Numerical 12,
   Patterning & Algebraic 28, Geometric & Spatial 9, Probability 9. G8 Numerical 11, Patterning & Algebraic 16,
   Functional & Graphical 23, Geometric & Spatial 8. ELA is not built yet: the current ELA blueprint (new Georgia ELA
   standards, 2025-26) could not be checked from here. */
const GAC = { NR: 'Numerical Reasoning', PAR: 'Patterning and Algebraic Reasoning', MDR: 'Measurement and Data Reasoning', GSR: 'Geometric and Spatial Reasoning', PR: 'Probability Reasoning', FGR: 'Functional and Graphical Reasoning' };
const gaCats = keys => Object.fromEntries(keys.map(k => [k, GAC[k]]));
// Georgia's own place for each practice topic: [area, big idea]. GAN = questions for each big idea, from its points in the blueprint (50 questions for 58 points).
const GAT = {
  3: { pv: 'NR 1', round: 'NR 1', unit: 'NR 4', cmpf: 'NR 4', equiv: 'NR 4', nline: 'NR 4', whole: 'NR 4', addsub: 'PAR 2', est: 'PAR 2', mult: 'PAR 3', multi: 'PAR 3', props: 'PAR 3', x10: 'PAR 3', div: 'PAR 3', unk: 'PAR 3', pat: 'PAR 3', facts: 'PAR 3',
    graphs: 'MDR 5', time: 'MDR 5', liquid: 'MDR 5', mass: 'MDR 5', lineplot: 'MDR 5', quad: 'GSR 6', lines: 'GSR 6', area: 'GSR 7', perim: 'GSR 7' },
  4: { pv: 'NR 1', round: 'NR 1', addsub: 'NR 2', est: 'NR 2', mult: 'NR 2', div: 'NR 2', multi: 'NR 2', eq: 'NR 2', equiv: 'NR 4', cmpf: 'NR 4', addf: 'NR 4', dec: 'NR 5', factors: 'PAR 3', pat: 'PAR 3', timemoney: 'MDR 6', conv: 'MDR 6', data: 'MDR 6', angles: 'GSR 7', area: 'GSR 8', shapes: 'GSR 8' },
  5: { pv: 'NR 1', round: 'NR 1', decas: 'NR 1', money: 'NR 1', fdiv1: 'NR 3', addf: 'NR 3', multf: 'NR 3', divf: 'NR 3', cmpf: 'NR 3', mult: 'NR 2', div: 'NR 2', multi: 'NR 2', ooo: 'NR 2', pat: 'PAR 6', coord: 'PAR 6', data: 'MDR 7', conv: 'MDR 7', shapes: 'GSR 8', vol: 'GSR 8' },
  6: { decmd: 'NR 1', frmd: 'NR 1', multi: 'NR 1', stats: 'NR 2', plots: 'NR 2', rat: 'NR 3', abs: 'NR 3', ratio: 'NR 4', rate: 'NR 4', pct: 'NR 4', fdp: 'NR 4', gcf: 'PAR 6', exp: 'PAR 6', expr: 'PAR 6', equiv: 'PAR 6', eq: 'PAR 7', ineq: 'PAR 7', coord: 'PAR 8', area: 'GSR 5', vol: 'GSR 5' },
  7: { ops: 'NR 1', word: 'NR 1', conv: 'NR 1', expr: 'PAR 2', eq: 'PAR 2', ineq: 'PAR 2', pct: 'PAR 4', prop: 'PAR 4', propr: 'PAR 4', propw: 'PAR 4', urate: 'PAR 4', slope: 'PAR 4', scale: 'PAR 4', stats: 'PAR 4', sample: 'PAR 4', area: 'GSR 5', circle: 'GSR 5', cyl: 'GSR 5', prism: 'GSR 5', angles: 'GSR 5', prob: 'PR 6' },
  8: { irr: 'NR 1', sci: 'NR 1', exp: 'NR 1', roots: 'NR 1', eq: 'PAR 3', ineq: 'PAR 3', slope: 'PAR 4', func: 'FGR 5', lineq: 'FGR 5', compf: 'FGR 5', scatter: 'FGR 6', sys: 'FGR 7', pyth: 'GSR 8', volcs: 'GSR 8' } };
const GAN = { 3: { 'NR 1': 5, 'NR 4': 7, 'PAR 2': 5, 'PAR 3': 12, 'GSR 6': 5, 'GSR 7': 7 }, 4: { 'NR 1': 6, 'NR 2': 7, 'NR 4': 7, 'NR 5': 6, 'GSR 7': 5, 'GSR 8': 6 }, 5: { 'NR 1': 12, 'NR 3': 12, 'NR 2': 9 },
  6: { 'NR 1': 5, 'NR 2': 7, 'NR 3': 6, 'NR 4': 7, 'PAR 6': 7, 'PAR 7': 6, 'PAR 8': 6 }, 7: { 'PAR 2': 10, 'PAR 4': 14 }, 8: { 'PAR 3': 9, 'PAR 4': 5, 'FGR 5': 9, 'FGR 6': 5, 'FGR 7': 6 } };
const gaSeen = {}; // question id -> its place, so each question is matched to a topic only once
const gaAt = (it, g) => { const T = window.OWL_TOPICS, l = T && T[g]; if (!l || !GAT[g] || !l.length) return '';
  const k = g + it.id; if (k in gaSeen) return gaSeen[k];
  const t = it.ownTp || (l.find(t => T.match(t, it)) || {}).id; return gaSeen[k] = GAT[g][t] || ''; }; // ownTp: a state-only question, labelled by std-own.js
const gaQ = g => Object.entries(GAN[g]).map(([k, n]) => ({ cat: k.split(' ')[0], n, test: it => gaAt(it, g) === k }));
// Formula sheets are for grades 6 to 8 only. Same facts as the state's Mathematics Formula Sheets (GaDOE, copyright 2024, sent by Nehal 2026-12-30), in our own words and layout.
const gaData = ['Data', [['Mean', 'add all the values, then divide by how many there are'], ['Mean absolute deviation', 'find how far each value is from the mean, add those distances, then divide by how many values there are'], ['Interquartile range (IQR)', 'Q3 − Q1, the distance from the first quartile to the third']]];
const gaSA = ['Surface area', [['Any solid', 'add the areas of all its flat and curved faces']]];
const gaRef = g => +g === 6 ? [['Area', [['Triangle', 'A = ½ × b × h or A = (b × h) ÷ 2'], ['Parallelogram', 'A = b × h']]], ['Volume', [['Right prism', 'V = B × h (B = area of the base)']]], gaSA, gaData]
  : +g === 7 ? [['Circles (π ≈ 3.14)', [['Circumference', 'C = π × d or C = 2 × π × r'], ['Area', 'A = π × r²']]], ['Area', [['Triangle', 'A = ½ × b × h or A = (b × h) ÷ 2'], ['Parallelogram', 'A = b × h']]],
    ['Volume', [['Right prism or cylinder', 'V = B × h (B = area of the base)']]], gaSA, gaData]
  : +g === 8 ? [['Slope', [['Slope', 'm = (y₂ − y₁) ÷ (x₂ − x₁)'], ['In words', 'the change in y divided by the change in x, for two points on the graph']]], ['Lines', [['Slope-intercept form', 'y = mx + b'], ['Point-slope form', 'y − y₁ = m(x − x₁)'], ['Standard form', 'Ax + By = C']]],
    ['Right triangles', [['Pythagorean theorem', 'a² + b² = c²']]], ['Volume (π ≈ 3.14)', [['Cylinder', 'V = π × r² × h'], ['Cone', 'V = ⅓ × π × r² × h'], ['Sphere', 'V = 4⁄3 × π × r³']]]] : [];
const gaMath = {
  ref: gaRef, refNote: 'Georgia’s Mathematics Formula Sheet for this grade',
  short: 'Georgia Milestones Math', test: 'Georgia Milestones Mathematics practice', minutes: 130, timeNote: 'two sections of up to 65 minutes on test day; most students need 30 to 50 minutes for each', // handbook, page 105
  kinds: { mc: .76, entry: .08, tei: .16 }, two: .16, // blueprint: 8 two-point questions and up to 5 other technology-enhanced ones among the 50 that count
  calc: { 6: 'sci', 7: 'sci', 8: 'sci' }, // handbook, page 69: none in grades 3 to 5; basic or scientific in grades 6 and 7; scientific or graphing in grade 8
  grades: {
    3: { len: 50, quota: gaQ(3), cats: gaCats(['NR', 'PAR', 'MDR', 'GSR']), mix: { NR: 12, PAR: 17, MDR: 9, GSR: 12 } },
    4: { len: 50, quota: gaQ(4), cats: gaCats(['NR', 'PAR', 'MDR', 'GSR']), mix: { NR: 26, PAR: 6, MDR: 7, GSR: 11 } },
    5: { len: 50, quota: gaQ(5), cats: gaCats(['NR', 'PAR', 'MDR', 'GSR']), mix: { NR: 33, PAR: 5, MDR: 6, GSR: 6 } },
    6: { len: 50, quota: gaQ(6), cats: gaCats(['NR', 'PAR', 'GSR']), mix: { NR: 25, PAR: 19, GSR: 6 } },
    7: { len: 50, quota: gaQ(7), cats: gaCats(['NR', 'PAR', 'GSR', 'PR']), mix: { NR: 10, PAR: 24, GSR: 8, PR: 8 } },
    8: { len: 50, quota: gaQ(8), cats: gaCats(['NR', 'PAR', 'FGR', 'GSR']), mix: { NR: 9, PAR: 14, FGR: 20, GSR: 7 } }
  },
  cat(it, g){ const own = gaAt(it, g); if (own) return own.split(' ')[0]; const p = parts(it); g = +g; if (!p) return 'NR';
    if (g === 3 && p.d === 'NSO' && p.c === 2 && p.b >= 3) return 'PAR'; // grade 3 multiplication and division
    if (p.d === 'NSO' || p.d === 'FR') return 'NR';
    if (p.d === 'AR') return g === 8 && p.c >= 3 ? 'FGR' : g === 4 && it.cat === 'fd' ? 'NR' : 'PAR';
    if (p.d === 'F') return 'FGR';
    if (p.d === 'GR') return 'GSR';
    if (p.d === 'DP') return g === 7 && p.c === 2 ? 'PR' : g === 8 ? (p.c === 1 ? 'FGR' : 'NR') : g === 6 ? 'NR' : g === 7 ? 'PAR' : 'MDR';
    return g >= 6 ? 'GSR' : 'MDR'; },
  about(g){ return `Built like the Georgia Milestones Grade ${g} math test: ${this.len} questions across the Georgia reporting categories, in the same balance as the state blueprint. About 1 in 4 questions take a typed, multi-part or drag-and-drop answer. ${+g < 6 ? 'Calculators are not allowed on this test, and there is no formula sheet.' : +g < 8 ? 'A basic or scientific calculator is allowed, and a formula sheet opens on the screen.' : 'A scientific or graphing calculator is allowed (the one here is scientific), and a formula sheet opens on the screen.'} The real test has two sections. Most students need 30 to 50 minutes for each, and 65 minutes is the most, so the timer here is set to 130 minutes.`; },
  tips: { NR: 'Practice place value, fractions and operations with money and recipes.', PAR: 'Look for patterns and write "missing number" equations together.', MDR: 'Measure, tell time and read graphs together.',
    GSR: 'Find shapes, angles and areas around the house.', PR: 'Flip coins or roll dice and talk about how likely each result is.', FGR: 'Graph a weekly savings plan and describe the slope.' },
  note: disclaim('Georgia Milestones', 'the Georgia Department of Education')
};
/* ELA (redesigned from 2025-26; from the GaDOE EOG Assessment Guide on DRC INSIGHT, shared by Nick 2026-12-16;
   peer revision in grades 4, 6, 7 also confirmed by publisher summaries). Three sections: Section 1 is an integrated
   task on 2-3 sources (grades 3-4) or 3-4 (grade 5+): 3 items plus an 8-point extended writing task (opinion) in
   grades 3, 5, 8, or a selected-response peer revision task in grades 4, 6, 7 (45 questions that count there: 27 and 18; blueprints of August 2025); 90 min max (50 in grades 4, 6, 7).
   Sections 2 and 3: 23-24 reading and language items each on 3-4 single or paired passages, 75 min max each.
   Grades 3/5/8 points: Interpreting Texts 34 (20 one-point + 7 two-point items), Constructing Texts 26 (8 one-point
   + 5 two-point + writing task). About 50-52 items in all with unscored field-test items; we give the 41 or 45 that count. Times: 2026-2027 Student Assessment
   Handbook, page 105 (most time 90 + 75 + 75 minutes, or 50 + 75 + 75 in grades 4, 6 and 7). */
const gaRead = {
  short: 'Georgia Milestones ELA', test: 'Georgia Milestones End-of-Grade English Language Arts practice', pools: ['W', 'EW', 'LR'], nonMC: .33, // 12 to 15 two-point questions and up to 5 others are technology-enhanced
  cats: { it: 'Interpreting Texts', ct: 'Constructing Texts' },
  grades: {
    3: { len: 41, minutes: 240, mix: { it: 27, ct: 14 }, cap: [{ n: 1, test: it => it.type === 'write' }],
      quota: [{ cat: 'ct', n: 1, from: 3, test: it => it.type === 'write' }, { cat: 'ct', n: 4, test: it => it.type !== 'write' && /^w\d-/.test(it.id) }] },
    4: { len: 45, minutes: 200, mix: { it: 27, ct: 18 }, cap: [{ n: 0, test: it => it.type === 'write' }],
      quota: [{ cat: 'ct', n: 10, test: it => it.type !== 'write' && /^w\d-/.test(it.id) }] },
    5: { len: 41, minutes: 240, mix: { it: 27, ct: 14 }, cap: [{ n: 1, test: it => it.type === 'write' }],
      quota: [{ cat: 'ct', n: 1, from: 3, test: it => it.type === 'write' }, { cat: 'ct', n: 4, test: it => it.type !== 'write' && /^w\d-/.test(it.id) }] },
    6: { len: 45, minutes: 200, mix: { it: 27, ct: 18 }, cap: [{ n: 0, test: it => it.type === 'write' }],
      quota: [{ cat: 'ct', n: 10, test: it => it.type !== 'write' && /^w\d-/.test(it.id) }] },
    7: { len: 45, minutes: 200, mix: { it: 27, ct: 18 }, cap: [{ n: 0, test: it => it.type === 'write' }],
      quota: [{ cat: 'ct', n: 10, test: it => it.type !== 'write' && /^w\d-/.test(it.id) }] },
    8: { len: 41, minutes: 240, mix: { it: 27, ct: 14 }, cap: [{ n: 1, test: it => it.type === 'write' }],
      quota: [{ cat: 'ct', n: 1, from: 3, test: it => it.type === 'write' }, { cat: 'ct', n: 8, test: it => it.type !== 'write' && /^w\d-/.test(it.id) }] }
  },
  onTest(it, g){
    if (it.type === 'write') return [3, 5, 8].includes(+g) && (!!it.essay || /^w\d-/.test(it.id)); // essays only; grades 4, 6, 7 do peer revision instead
    if (it.cat === 'listen') return +g === 5;                                                     // grade 5 sources can include a short audio clip
    return !it.practice || editLang(it);
  },
  cat: it => it.type === 'write' || it.cat === 'write' || editLang(it) || it.cat === 'research' || it.cat === 'listen' ? 'ct' : 'it',
  about(g){ return [4, 6, 7].includes(+g)
    ? `Built like the Georgia Milestones Grade ${g} English language arts test: ${this.len} questions in the two areas the test reports. Interpreting Texts: stories, poems and articles, some in pairs. Constructing Texts: using sources and a peer revision task, where your child improves a classmate's draft by fixing sentences, word choice and grammar. The real test has three sections. Most students need 80 to 130 minutes in all, and 200 minutes is the most; take breaks between parts if needed.`
    : `Built like the Georgia Milestones Grade ${g} English language arts test: ${this.len} questions in the two areas the test reports. Interpreting Texts: stories, poems and articles, some in pairs. Constructing Texts: using sources, fixing drafts and grammar, and ${+g === 8 ? 'an argument essay' : 'an opinion essay'} based on what your child read (8 of the 60 points on test day). The essay is not scored by the app; you will see it on the report with a checklist and a sample answer. The real test has three sections. Most students need 100 to 160 minutes in all, and 240 minutes is the most; take breaks between parts if needed.`; },
  writeNote: 'On test day, the essay is scored for purpose and organization (3 points), evidence and elaboration (3) and language usage and conventions (2): a clear opinion or claim, reasons backed by details from the texts, linking words, a conclusion, and complete sentences. Read it together and check each line.',
  tips: { it: 'After reading together, ask "What is this mostly about?" and "Which sentence proves it?" Try two short texts on the same topic and compare them.',
    ct: 'Have your child write a short opinion with two reasons from something you read together, then reread it aloud and fix one thing.' },
  note: disclaim('Georgia Milestones', 'the Georgia Department of Education')
};
ST.tests.GA = { name: 'Georgia Milestones', state: 'Georgia', math: gaMath, read: gaRead };
}
