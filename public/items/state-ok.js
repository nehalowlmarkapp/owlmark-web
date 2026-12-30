/* ===== Oklahoma: OSTP (Oklahoma School Testing Program) Mathematics, grades 3-8 =====
   Checked 2026-12-17 against the OSDE "Test Blueprint Mathematics" for grades 3-8 (revised 23-24), shared by Nick:
   50 operational items in every grade, multiple choice (some sharing a stimulus) plus some technology-enhanced items.
   Strands (ideal % of items): G3 Number and Operations 44-48, Algebraic Reasoning and Algebra 12-18, Geometry and
   Measurement 22-26, Data and Probability 12-18; G4 42-46 / 12-18 / 24-28 / 12-18; G5 42-46 / 14-20 / 22-26 / 12-18;
   G6 38-42 / 20-24 / 22-26 / 12-16; G7 16-20 / 26-30 / 30-36 / 18-24; G8 (Pre-Algebra) 16-20 / 44-48 / 18-22 / 14-18.
   Counts below are inside each range and add to 50. In Oklahoma, money is Number (3.N.4, 4.N.4) and grade 6 ratios
   are Number (6.N.3); grade 7 proportional relationships are Algebra (7.A.1-7.A.2). OSTP was still given in spring 2026
   (OSDE testing calendar 2025-26: grades 3-8 ELA and math online April 13 - May 13). Our questions are original. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC) {
const ST = window.OWL_STATE;
const parts = it => { const m = /^MA\.\w+\.([A-Z]+)\.(\d+)\.(\d+)/.exec((it.align && it.align['FL-BEST']) || ''); return m ? { d: m[1], c: +m[2], b: +m[3] } : null; };
const CM = { n: 'Number and Operations', a: 'Algebraic Reasoning and Algebra', gm: 'Geometry and Measurement', d: 'Data and Probability' };
const ALL = { OA: 'a', NBT: 'n', NF: 'n', MD: 'gm', G: 'gm', RP: 'a', NS: 'n', EE: 'a', F: 'a', SP: 'd' };
const gr = (mix, of) => ({ len: 50, cats: CM, mix, of: { ...ALL, ...(of || {}) } });
// Florida B.E.S.T. strand -> Oklahoma strand.
function okCat(it, g){
  if (it.align && it.align.OAS) return it.cat;                      // written for Oklahoma (items/ok-math7.js)
  const p = parts(it); if (!p) return null; g = +g;
  if (p.d === 'NSO' || p.d === 'FR') return 'n';
  if (p.d === 'AR') return g === 6 && p.c === 3 ? 'n' : 'a';        // grade 6 ratios and rates are 6.N.3
  if (p.d === 'F') return 'a';
  if (p.d === 'DP') return 'd';
  if (p.d === 'FL') return 'n';                                      // financial literacy (money)
  return 'gm';                                                       // M, GR
}
const math = ST.mathCC({ nm: 'OSTP', agency: 'the Oklahoma State Department of Education', short: 'OSTP Math', test: 'Oklahoma OSTP Mathematics practice',
  nonMC: .2, timeNote: 'untimed practice', catFn: okCat,
  grades: { 3: gr({ n: 23, a: 7, gm: 12, d: 8 }), 4: gr({ n: 22, a: 7, gm: 13, d: 8 }), 5: gr({ n: 22, a: 8, gm: 12, d: 8 }),
    6: gr({ n: 20, a: 11, gm: 12, d: 7 }, { RP: 'n' }), 7: gr({ n: 9, a: 14, gm: 16, d: 11 }), 8: gr({ n: 9, a: 23, gm: 10, d: 8 }) },
  tips: { n: 'Read, compare and round numbers, fractions and money amounts you see on receipts and signs.', a: 'Look for patterns and turn word sentences into equations ("5 more than a number is 12").',
    gm: 'Measure, time and find area and perimeter of things at home together.', d: 'Make a quick tally chart or graph of something you count together, then ask questions about it.' },
  about: (g, p) => `Built like the Oklahoma OSTP Grade ${g} math test: ${p.len} questions in the four strands of the Oklahoma Academic Standards (Number and Operations; Algebraic Reasoning and Algebra; Geometry and Measurement; Data and Probability), in the same balance as the OSDE test blueprint. Most questions are multiple choice with four answer choices, and some are interactive, like the technology-enhanced questions on the real test. ${+g <= 5 ? 'Calculators are not used in this grade. ' : `On test day students may use a ${+g === 8 ? 'scientific' : 'four-function'} calculator and the OSTP formula sheet; both are in the toolbar here. `}The real test is given in two sections of about 40 minutes each with extra time allowed, so this practice is untimed.` });
/* Tools (OSTP Calculator Policy, updated SY 25-26; 2026 OSTP formula sheets; Spring 2026 Parent, Student and Teacher
   Guides; all shared by Nick 2026-12-17): G3-5 no calculator (only as an IEP/504 accommodation) and no reference sheet;
   G6-7 four-function calculator (Desmos in the test); G8 scientific. Formula sheets G6-8 only, built below as text. */
const CONV = [['1 foot', '12 inches'], ['1 yard', '3 feet'], ['1 mile', '5280 feet'], ['1 mile', '1760 yards'], ['1 centimeter', '10 millimeters'], ['1 meter', '1000 millimeters'], ['1 meter', '100 centimeters'], ['1 kilometer', '1000 meters']];
const CONV2 = CONV.concat([['1 pound', '16 ounces'], ['1 ton', '2000 pounds'], ['1 kilogram', '1000 grams'], ['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 liter', '1000 milliliters']]);
const AREA6 = [['Square', 'A = s²'], ['Rectangle', 'A = lw'], ['Triangle', 'A = ½bh or A = bh/2'], ['Parallelogram', 'A = bh']];
const AREA7 = AREA6.concat([['Circle', 'A = πr²'], ['Trapezoid', 'A = ½(b₁ + b₂)h or A = (b₁ + b₂)h/2']]);
const okRef = g => ({
  6: [['Unit conversions', CONV], ['Area', AREA6]],
  7: [['Unit conversions', CONV2], ['Area', AREA7], ['Circumference', [['Circle', 'C = πd or C = 2πr']]], ['Volume', [['Rectangular prism', 'V = lwh or V = Bh']]],
    ['Surface area', [['Rectangular prism', 'S = 2lw + 2lh + 2wh or S = 2(lw + lh + wh)']]], ['Proportional relationships', [['k = constant of proportionality', 'y = kx or k = y/x']]]],
  8: [['Unit conversions', CONV2], ['Area', AREA7], ['Circumference', [['Circle', 'C = πd or C = 2πr']]], ['Volume', [['Rectangular prism', 'V = lwh or V = Bh'], ['Right cylinder', 'V = πr²h or V = Bh']]],
    ['Surface area', [['Rectangular prism', 'S = 2lw + 2lh + 2wh or S = 2(lw + lh + wh)'], ['Cylinder', 'S = 2πrh + 2πr²']]],
    ['Proportional relationships', [['Slope-intercept', 'y = mx + b'], ['k = constant of proportionality', 'y = kx or k = y/x']]], ['Pythagorean theorem', [['Right triangle with legs a, b and hypotenuse c', 'a² + b² = c²']]]]
})[+g] || [];
math.ref = okRef; math.refNote = 'the OSTP formula sheet for this grade';
math.calc = { 3: null, 4: null, 5: null, 6: 'basic', 7: 'basic', 8: 'sci' };
// Blueprint: multiple choice plus "some" technology-enhanced items.
math.grades = Object.fromEntries(Object.entries(math.grades).map(([g, v]) => [g, { ...v, kinds: { mc: .78, entry: .07, tei: .15 } }]));
/* Grade 7 (2026-12-23, OSDE grade 7 item specifications). OK7 = the objective a question fits. The quotas give each geometry
   standard an equal part and touch every data standard; they are asked in order, each skill once before any skill twice.
   Left out: cylinders (grade 8 in Oklahoma) and conversions between measurement systems (7.GM.3.1 stays inside one system). */
const FL7 = { 'GR.1.1': '7.GM.2.1', 'GR.1.2': '7.GM.2.2', 'GR.1.3': '7.GM.3.3', 'GR.1.4': '7.GM.3.3', 'GR.1.5': '7.GM.4.2' };
const OK7 = it => { if (it.align && it.align.OAS) return it.align.OAS; const p = parts(it); return !p ? '' : p.d === 'DP' ? `7.D.${p.c}` : FL7[`${p.d}.${p.c}.${p.b}`] || ''; };
const q7 = (cat, n, re) => ({ cat, n, test: it => re.test(OK7(it)) });
Object.assign(math.grades[7], { kinds: { mc: .8, entry: .04, tei: .16 }, quota: [
  q7('gm', 1, /GM\.1/), q7('gm', 1, /GM\.3\.1/), q7('gm', 1, /GM\.4\.3/), q7('gm', 1, /GM\.2\.2/), q7('gm', 1, /GM\.3\.[23]/), q7('gm', 1, /GM\.4\.[12]/), q7('gm', 1, /GM\.2\.1/),
  q7('gm', 2, /GM\.1\.1/), q7('gm', 2, /GM\.3\.1/), q7('gm', 2, /GM\.4\.3/), q7('gm', 2, /GM\.3\.[23]/), q7('gm', 2, /GM\.4\.[12]/), q7('gm', 4, /GM\.1/), q7('gm', 4, /GM\.2/),
  q7('d', 1, /D\.1\.2/), q7('d', 1, /D\.2/), q7('d', 1, /D\.1\.1/), q7('d', 3, /D\.2/), q7('d', 2, /D\.1\.2/), q7('d', 5, /D\.2/)] });
math.onTest = (base => function(it, g){ return base.call(this, it, g) && !(+g === 7 && /^MA\.7\.(GR\.2|AR\.3\.3)/.test((it.align && it.align['FL-BEST']) || '')); })(math.onTest);

/* ===== Oklahoma: OSTP English Language Arts, grades 3-8 =====
   Checked 2026-12-17 against the OSDE "Test Blueprint English Language Arts" (revised 26-27) and the 2026-27 Grades 3-8
   ELA Test and Item Specifications (Cognia for OSDE), shared by Nick. 50 operational items (+10 field test) in two
   sections of about 25. Formats: multiple choice (4 choices), technology-enhanced (1 point) and, in G3, 4, 6 and 7,
   short constructed responses (1-3 sentences, scored 0-2). G5 and G8 add a separate writing test: one extended
   constructed response on two passages (G5 narrative/informative/opinion; G8 narrative/informative/argumentative per
   the blueprint), 10% (G5) / 12% (G8) of the score. Reporting categories (ideal % of items):
     2 Reading and Writing Process: G3 38-42, G4 30-34, G5 30-34, G6 34-38, G7 34-38, G8 24-30
     3 Critical Reading and Writing: G3 12-18, G4 18-22, G5 22-26, G6 18-22, G7 18-22, G8 24-30
     4 Vocabulary: G3 22-26, G4 22-26, G5 18-22, G6 18-22, G7 14-20, G8 14-20
     5 Language: 12-18 in every grade
     6 Research: 12-18, G7 14-20
   OAS objectives used to sort our questions: Standard 2 = main idea and details, genre elements, summarizing and
   sequencing, revising and editing drafts; Standard 3 = author's purpose, point of view, literary elements and devices,
   inference, fact and opinion, text structure, written responses; Standard 4 = word relationships, context clues, word
   parts, reference materials; Standard 5 = grammar, usage and mechanics; Standard 6 = research questions, sources,
   relevance and reliability, citing, and (G3-5) text features. Passages: G3-4 200-600 words, G5-6 300-700, G7-8 500-900.
   Testing time about 120-140 minutes in two sessions (G5/G8 about 100 plus a 55-minute writing test), with suggested
   maximums of several hours, so practice is untimed. PLDs (Nick, 2026-12-17) are kept for calibration only. */
const RN = { s2: 'Reading and Writing Process', s3: 'Critical Reading and Writing', s4: 'Vocabulary', s5: 'Language', s6: 'Research', ecr: 'Writing Test (essay)' };
const editLang = it => it.cat === 'lang' && (it.tag === 'punct' || it.tag === 'gram');
const ccs = it => ((it.align && it.align.CCSS) || '').split(',')[0].trim();
const ECR = g => +g === 5 || +g === 8, SCR = g => !ECR(g);
const isEssay = it => it.type === 'write' && (!!it.essay || !it.solo); // EW essays and the W-pool essays; SR answers are solo
const rg = (g, mix) => {
  const len = Object.values(mix).reduce((a, b) => a + b, 0);
  const sr = it => it.type === 'write' && !isEssay(it);
  // One short answer in each section (about 25 questions each); the essay (a separate writing test) comes at the end.
  const quota = ECR(g) ? [{ cat: 'ecr', n: 1, from: len - 6, force: true, test: isEssay }] : [{ cat: 's3', n: 1, from: 14, force: true, test: sr }, { cat: 's3', n: 2, from: 38, force: true, test: sr }];
  return { len, mix, quota, resp: ECR(g) ? 1 : 2 };
};
const read = ST.readCC({ nm: 'OSTP', agency: 'the Oklahoma State Department of Education', short: 'OSTP ELA', test: 'Oklahoma OSTP English Language Arts practice',
  cats: ['s2', 's3', 's4', 's5', 's6'], names: RN, essay: ECR, sr: SCR, drafts: true, lang: true, listen: 'research', timeNote: 'untimed practice',
  grades: { 3: rg(3, { s2: 20, s3: 7, s4: 11, s5: 6, s6: 6 }), 4: rg(4, { s2: 16, s3: 10, s4: 12, s5: 6, s6: 6 }), 5: rg(5, { s2: 16, s3: 12, s4: 10, s5: 6, s6: 6, ecr: 1 }),
    6: rg(6, { s2: 18, s3: 10, s4: 10, s5: 6, s6: 6 }), 7: rg(7, { s2: 18, s3: 10, s4: 9, s5: 6, s6: 7 }), 8: rg(8, { s2: 14, s3: 14, s4: 9, s5: 7, s6: 6, ecr: 1 }) },
  writeNote: 'On test day, trained readers score written answers with the OSDE rubrics. Read the answer together and check each line.',
  tips: { s2: 'After reading, ask "What is the main idea? Tell me the most important events in order."', s3: 'Ask "Why did the author write this? How do you know what the character is feeling?" and point to the words that show it.',
    s4: 'When you meet a new word, guess its meaning from the sentence or its word parts, then check a dictionary together.', s5: 'Proofread a short note together: capitals, end marks, commas and verbs that match.',
    s6: 'When your child looks something up, ask "Which source is best? Is it trustworthy? How will you give credit?"', ecr: 'Read two short articles on one topic and write a paragraph that uses a detail from each.' },
  about: (g, p) => `Built like the Oklahoma OSTP Grade ${g} English language arts test: ${ECR(g) ? `${p.len - 1} reading and language questions plus the writing test essay` : `${p.len} questions`}, in the five OSDE reporting categories and the same balance as the test blueprint: reading and writing process, critical reading and writing, vocabulary, language, and research. ${ECR(g) ? 'On test day the essay is a separate writing test about two passages; here it comes at the end and is about a passage. ' : 'Like the real test, there are short written answers (1 to 3 sentences). '}Written answers are not scored by the app; you will see them on the report with a checklist. The real test has no strict time limit, so this practice is untimed.` });
for (const g of [3, 4, 5, 6, 7, 8]){ const v = read.grades[g]; if (ECR(g)) v.cats = { ...read.cats, ecr: RN.ecr }; v.cap = ECR(g) ? [{ n: 1, test: isEssay }, { n: 0, test: it => it.type === 'write' && !isEssay(it) }] : [{ n: 2, test: it => it.type === 'write' && !isEssay(it) }, { n: 0, test: isEssay }]; }
read.pools = read.pools.concat(['RX']);  // more research sets (items/research-x.js); LR adds the grade 3-5 research sets
read.nonMC = .1;                        // OSDE sample items are almost all multiple choice; a few technology-enhanced
read.onTest = (base => function(it, g){ if (it.cat === 'listen') return false; if (it.cat === 'research') return true; return base.call(this, it, g); })(read.onTest);
read.cat = function(it, g){
  if (it.type === 'write') return isEssay(it) ? 'ecr' : 's3';
  if (it.cat === 'research') return 's6';
  if (it.cat === 'write') return 's2';                              // revising and editing drafts (2.W)
  if (editLang(it)) return 's5';
  if (ST.notVoc(it)) return /R\.3\.2$/.test(it.align['FL-BEST']) ? 's2' : 's3'; // summaries (2.R); comparing texts and rhetoric (3.R)
  if (it.cat === 'voc') return 's4';
  const c = ccs(it);
  if (/^R[LI]\.\d+\.2$/.test(c) || /^RL\.\d+\.5$/.test(c)) return 's2'; // main idea, summary, theme; genre elements
  return 's3';                                                      // characters, point of view, purpose, structure, claims
};
ST.tests.OK = { name: 'OSTP', state: 'Oklahoma', math, read };
}
