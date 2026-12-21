/* ===== Indiana: ILEARN Mathematics, grades 3-8 =====
   Checked 2026-12-17 against the IDOE "Indiana Assessment Framework: Mathematics" (test blueprint from 2025-26) and the
   2026-27 ILEARN online practice test scripts, both shared by Nick. ILEARN checkpoints and the summative are adaptive.
   Summative: 30-35 items in grades 3-5, 32-37 in grades 6-8. Reporting categories (items):
   G3 Number Sense 7-8, Computation and Algebraic Thinking 10-11, Geometry, Measurement and Data Analysis 11-12;
   G4 8-9 / 10-11 / 10-11; G5 3-4 / 15-16 / 10-11; G6 Number Sense 8-9, Ratios and Proportional Reasoning 6-7,
   Algebra and Functions 8-9, Geometry, Measurement, Data Analysis and Statistics 7-8; G7 Number Sense 7-8, Algebra and
   Functions with Ratios 12-13, Geometry, Measurement, Data and Probability 11-13; G8 7-8 / Algebra and Functions 9-11 /
   11-12. Mathematical Processes (4-6 open-ended items, scale score only) sit inside the content items here.
   Tools: Mathematics Reference Sheet in every grade; G6-8 have a no-calculator segment then a calculator segment
   (G6 four-function, G7-8 scientific); no calculator in G3-5. Released items (IDOE released items directory) are mostly
   typed numbers ("or any equivalent value"), drag-and-drop, tables and multiselect; only about a quarter are plain
   multiple choice. Our questions are original; nothing is copied from released items. Lengths: middle of each range. */
if (window.OWL_STATE && window.OWL_STATE.mathCC) {
const ST = window.OWL_STATE;
const parts = it => { const m = /^MA\.\w+\.([A-Z]+)\.(\d+)\.(\d+)/.exec((it.align && it.align['FL-BEST']) || ''); return m ? { d: m[1], c: +m[2], b: +m[3] } : null; };
const C35 = { ns: 'Number Sense', ca: 'Computation and Algebraic Thinking', gmd: 'Geometry, Measurement, and Data Analysis' };
const C6 = { ns: 'Number Sense', rp: 'Ratios and Proportional Reasoning', af: 'Algebra and Functions', gmd: 'Geometry, Measurement, Data Analysis, and Statistics' };
const C7 = { ns: 'Number Sense', af: 'Algebra and Functions, Ratios and Proportional Reasoning', gmd: 'Geometry, Measurement, Data Analysis, Statistics, and Probability' };
const C8 = { ns: 'Number Sense', af: 'Algebra and Functions', gmd: 'Geometry, Measurement, Data Analysis, Statistics, and Probability' };
// Every Common Core domain stays on the test; catFn below sorts each question into an Indiana category.
const ALL = { OA: 'ca', NBT: 'ca', NF: 'ca', MD: 'gmd', G: 'gmd', RP: 'af', NS: 'ns', EE: 'af', F: 'af', SP: 'gmd' };
const gr = (len, cats, mix) => ({ len, cats, mix, of: ALL });
// Florida B.E.S.T. strand -> Indiana reporting category. Place value, rounding and fraction meaning are Number Sense in
// Indiana grades 3-5; whole-number and fraction computation and patterns are Computation and Algebraic Thinking.
function inCat(it, g){
  const p = parts(it); if (!p) return null; g = +g;
  if (g <= 5){
    if (p.d === 'NSO') return p.c === 1 ? 'ns' : 'ca';
    if (p.d === 'FR') return p.c === 1 ? 'ns' : 'ca';
    if (p.d === 'AR') return 'ca';
    return 'gmd';                                                    // M, GR, DP
  }
  if (p.d === 'NSO') return 'ns';
  if (p.d === 'AR' || p.d === 'F') return g === 6 && p.c === 3 ? 'rp' : 'af';
  return 'gmd';                                                      // GR, DP
}
const math = ST.mathCC({ nm: 'ILEARN', agency: 'the Indiana Department of Education', short: 'ILEARN Math', test: 'Indiana ILEARN Mathematics practice',
  nonMC: .7, timeNote: 'untimed practice', catFn: inCat,
  grades: { 3: gr(33, C35, { ns: 8, ca: 12, gmd: 13 }), 4: gr(33, C35, { ns: 10, ca: 12, gmd: 11 }), 5: gr(33, C35, { ns: 4, ca: 17, gmd: 12 }),
    6: gr(35, C6, { ns: 10, rp: 7, af: 10, gmd: 8 }), 7: gr(35, C7, { ns: 8, af: 14, gmd: 13 }), 8: gr(35, C8, { ns: 9, af: 12, gmd: 14 }) },
  tips: { ns: 'Read and compare big numbers, decimals and fractions you see on signs and receipts.', ca: 'Practice facts and multi-step story problems: "What do we know? What do we need?"',
    gmd: 'Measure, time and graph things at home together.', rp: 'Compare unit prices at the store and double or halve recipes.', af: 'Turn a sentence into an equation ("5 more than a number is 12") and solve it.' },
  about: (g, p) => `Built like the Indiana ILEARN Grade ${g} math test: ${p.len} questions in the same reporting categories and balance as the IDOE test blueprint. Like the real test, most questions are not plain multiple choice: many need a typed number, and others use tables, drag-and-drop or choosing more than one answer. ${+g >= 6 ? `On test day the first part has no calculator and the second part has a ${+g === 6 ? 'four-function' : 'scientific'} calculator. ` : 'Calculators are not used in this grade. '}The real test is not timed, so this practice is untimed.` });
/* ILEARN Mathematics Reference Sheets (2023 Indiana Academic Standards, used from 2024-25; shared by Nick 2026-12-17):
   grades 4-8 only. G4 customary/metric length, capacity, weight and time; G5 adds miles, millimeters, milligrams and area
   of triangle, parallelogram, trapezoid; G6 customary-metric approximations and the same area formulas; G7 circle and
   cylinder; G8 cone, sphere, pyramid, sphere surface area and the Pythagorean theorem. */
const LEN4 = [['1 yard (yd)', '3 feet (ft)'], ['1 foot (ft)', '12 inches (in)'], ['1 kilometer (km)', '1,000 meters (m)'], ['1 meter (m)', '100 centimeters (cm)']];
const CAP = [['1 gallon (gal)', '4 quarts (qt)'], ['1 quart (qt)', '2 pints (pt)'], ['1 pint (pt)', '2 cups (c)'], ['1 cup (c)', '8 ounces (oz)'], ['1 liter (L)', '1,000 milliliters (mL)']];
const TIME = [['1 year', '12 months'], ['1 year', '52 weeks'], ['1 week', '7 days'], ['1 day', '24 hours'], ['1 hour', '60 minutes'], ['1 minute', '60 seconds']];
const AREA = [['Area of a triangle', 'A = ½bh'], ['Area of a parallelogram', 'A = bh'], ['Area of a trapezoid', 'A = ½h(b₁ + b₂)']];
const inRef = g => ({
  4: [['Length', LEN4], ['Volume and capacity', CAP], ['Weight and mass', [['1 pound (lb)', '16 ounces (oz)'], ['1 kilogram (kg)', '1,000 grams (g)']]], ['Time', TIME]],
  5: [['Length', LEN4.concat([['1 mile (mi)', '5,280 feet (ft)'], ['1 meter (m)', '1,000 millimeters (mm)']])], ['Volume and capacity', CAP],
    ['Weight and mass', [['1 pound (lb)', '16 ounces (oz)'], ['1 kilogram (kg)', '1,000 grams (g)'], ['1 gram (g)', '1,000 milligrams (mg)']]], ['Time', TIME], ['Area', AREA]],
  6: [['Length (about)', [['1 kilometer (km)', '0.62 mile (mi)'], ['1 mile (mi)', '1.61 kilometers (km)'], ['1 meter (m)', '3.28 feet (ft)'], ['1 foot (ft)', '0.30 meter (m)'], ['1 meter (m)', '1.09 yards (yd)'], ['1 yard (yd)', '0.91 meter (m)'], ['1 meter (m)', '39.37 inches (in)'], ['1 inch (in)', '2.54 centimeters (cm)'], ['1 centimeter (cm)', '0.39 inch (in)']]],
    ['Volume (about)', [['1 liter (L)', '1.06 quarts'], ['1 quart (qt)', '0.95 liter (L)'], ['1 liter (L)', '0.26 gallon'], ['1 fluid ounce', '29.57 milliliters (mL)'], ['1 gallon (gal)', '3.79 liters (L)']]],
    ['Mass (about)', [['1 kilogram (kg)', '2.20 pounds (lb)'], ['1 pound (lb)', '0.45 kilogram (kg)'], ['1 gram (g)', '0.04 ounce (oz)'], ['1 ounce (oz)', '28.35 grams (g)']]], ['Area', AREA]],
  7: [['Volume', [['Volume of a cylinder', 'V = πr²h']]], ['Area', [['Area of a circle', 'A = πr²']]], ['Circumference', [['Circumference of a circle', 'C = πd or C = 2πr']]]],
  8: [['Volume', [['Volume of a cone', 'V = ⅓πr²h'], ['Volume of a sphere', 'V = 4⁄3πr³'], ['Volume of a pyramid', 'V = ⅓Bh']]], ['Surface area', [['Surface area of a sphere', 'SA = 4πr²']]], ['Pythagorean theorem', [['Right triangle with legs a, b and hypotenuse c', 'a² + b² = c²']]]]
})[+g] || [];
math.ref = inRef; math.refNote = 'the ILEARN reference sheet for this grade';
math.calc = { 6: 'basic', 7: 'sci', 8: 'sci' }; // four-function in G6, scientific in G7-8 (calculator segment only)
// ILEARN released items: about 25-30% multiple choice, 35% typed answers, the rest technology-enhanced.
math.grades = Object.fromEntries(Object.entries(math.grades).map(([g, v]) => [g, { ...v, kinds: +g <= 5 ? { mc: .32, entry: .38, tei: .30 } : { mc: .30, entry: .36, tei: .34 } }]));

/* ===== Indiana: ILEARN English/Language Arts, grades 3-8 =====
   Checked 2026-12-17 against the IDOE "Indiana Assessment Framework: English/Language Arts" (blueprint from 2025-26) and
   the 2026-27 performance task practice script. Summative = an adaptive segment of 30-35 items plus a performance task on
   a separate day: a passage set, one research question about it, and one essay (informative, narrative, persuasive in
   G3-5 / argumentative in G6-8, or research writing). Reporting categories (items): G3 Reading Foundations 4-6 (syllable
   patterns, multisyllabic words with roots and affixes), Reading Comprehension 13-17, Writing, Communication and
   Collaboration 12-13; G4-5 Reading Comprehension 18-20 / WCC 12-13; G6 17-20 / 13-14; G7 16-20 / 14-15; G8 15-16 / 15-16.
   WCC in the adaptive segment = grammar and usage, capitalization/punctuation/spelling, and media or speaker items (CC);
   the essay and research question are its performance task part. Item types: multiple choice, multiple select, hot text,
   constructed response, table match, essay. Lengths: middle of each range; the essay and research question count in WCC. */
const isRF = it => it.practice && it.tag === 'root';   // G3 word-analysis practice questions (prefixes, suffixes, roots)
const editLang = it => it.cat === 'lang' && (it.tag === 'punct' || it.tag === 'gram');
const RD = { rf: 'Reading Foundations', rc: 'Reading Comprehension', wcc: 'Writing, Communication, and Collaboration' };
const pt = from => [{ cat: 'wcc', n: 1, from, test: it => it.type === 'write' && !!it.essay }, { cat: 'wcc', n: 1, from: from - 2, test: it => it.type === 'write' && !it.essay }];
const rg = (len, mix, listen) => ({ len, mix, resp: 2, quota: [...pt(len - 2), ...(listen ? [{ cat: 'wcc', n: 2, from: 10, test: it => it.cat === 'listen' }] : [])] });
const read = ST.readCC({ nm: 'ILEARN', agency: 'the Indiana Department of Education', short: 'ILEARN ELA', test: 'Indiana ILEARN English/Language Arts practice',
  cats: ['rc', 'wcc'], names: RD, essay: true, sr: true, lang: true, listen: true, timeNote: 'untimed practice',
  grades: { 3: rg(33, { rf: 5, rc: 15, wcc: 13 }, 1), 4: rg(32, { rc: 19, wcc: 13 }, 1), 5: rg(32, { rc: 19, wcc: 13 }, 1),
    6: rg(33, { rc: 19, wcc: 14 }, 1), 7: rg(33, { rc: 18, wcc: 15 }, 1), 8: rg(32, { rc: 16, wcc: 16 }, 1) },
  writeNote: 'On test day the essay and the research question are scored by trained readers with the IDOE rubrics. Read the answer together and check each line.',
  tips: { rf: 'Break long words into syllables and find the root, prefix and suffix together.', rc: 'After reading, ask "What is the main idea? Which sentence proves it?"',
    wcc: 'Proofread a short note together: capitals, end marks, commas and verbs that match. Then talk about who made an ad or video and why.' },
  about: (g, p) => `Built like the Indiana ILEARN Grade ${g} English/language arts test: ${p.len} questions in the IDOE reporting categories, in the same balance as the test blueprint. ${+g === 3 ? 'Reading foundations (word parts and syllables), ' : ''}reading comprehension of stories and articles, and writing, communication and collaboration: grammar, capitals and punctuation, listening (your child presses Play), plus the performance task, a research question and an essay about a passage. Written answers are not scored by the app; you will see them on the report with a checklist. The real test is not timed, so this practice is untimed.` });
read.grades[3].cats = { rf: RD.rf, rc: RD.rc, wcc: RD.wcc };
for (const v of Object.values(read.grades)) v.cap = [{ n: 1, test: it => it.type === 'write' && !!it.essay }, { n: 1, test: it => it.type === 'write' && !it.essay }]; // one research question, one essay
read.nonMC = .35; // ILEARN released ELA items: about 45% are not plain multiple choice
const base = read.onTest;
read.onTest = function(it, g){ if (+g === 3 && isRF(it)) return true; return base.call(this, it, g); };
read.cat = function(it, g){
  if (it.type === 'write' || editLang(it) || it.cat === 'listen' || it.cat === 'research' || it.cat === 'write') return 'wcc';
  if (+g === 3 && isRF(it)) return 'rf';
  return 'rc';
};
/* ===== IREAD (Indiana Reading Evaluation and Determination), grade 2. Added 2026-12-21. =====
   IDOE IREAD page (read 2026-12-21) and the IREAD Test Blueprint (beginning 2023-24): taken each spring by grade 2 students
   (and by grade 3 to 6 students who have not passed). It measures foundational reading through the GRADE 3 standards, and the
   blueprint is the same for grades 2 and 3. Online, untimed, three segments, multiple choice only: segment 1 = phonics and
   early vocabulary questions with no passages; segments 2 and 3 = nonfiction and literary passages. 36-40 questions:
   Reading Foundations 10-14, Nonfiction 12-16, Literature 12-16.
   So the full practice test for an Indiana second grader uses our grade 3 passages and vocabulary questions (pool IREAD,
   copied from the grade 3 bank under their own passage keys) plus the printed phonics questions in items/al-r2.js (pool IN-R2).
   Everyday practice for the child stays at grade 2 level. */
ST.lazy.IREAD = gk => {
  const b = window.OWL_BANK.R3; if (gk !== 'R2' || !b) return [];
  const gen = {}; for (const x of b.items) if (typeof x.psg === 'string' && (x.cat === 'lit' || x.cat === 'inf')){ const c = gen[x.psg] = gen[x.psg] || { lit: 0, inf: 0 }; c[x.cat]++; }
  const out = [];
  for (const x of b.items){
    const word = x.practice && x.cat === 'voc' && x.psg == null && ['ctx', 'root', 'wrd'].includes(x.tag); // one-sentence vocabulary questions: context clues, word parts, word relationships
    if ((x.practice && !word) || (x.type || 'mc') !== 'mc' || !['lit', 'inf', 'voc'].includes(x.cat)) continue;
    if (x.psg != null && (typeof x.psg !== 'string' || !b.passages[x.psg])) continue;
    const it = { ...x, choices: x.choices.slice(), iread: true, fixed: true };
    if (x.psg){ ST.passages['ir3-' + x.psg] = b.passages[x.psg]; it.psg = 'ir3-' + x.psg; it.ircat = x.cat === 'voc' ? (gen[x.psg] && gen[x.psg].lit >= gen[x.psg].inf ? 'lit' : 'inf') : x.cat; }
    else it.ircat = x.cat === 'voc' ? 'found' : x.cat;
    out.push(it);
  }
  return out;
};
read.pools = read.pools.concat(['IREAD']);
const isPh = it => /^al2-phon-/.test(it.id), isIRF = it => isPh(it) || it.ircat === 'found'; // by id: the app rewrites it.cat to the profile's category
read.grades[2] = { name: 'IREAD', short: 'IREAD', test: 'Indiana IREAD practice', len: 38, minutes: 0, timeNote: 'untimed, like test day', nonMC: 0,
  cats: { found: 'Reading: Foundations', inf: 'Reading: Nonfiction', lit: 'Reading: Literature' }, mix: { found: 12, inf: 13, lit: 13 },
  quota: [{ cat: 'found', n: 4, force: true, test: isPh }, { cat: 'found', n: 12, force: true, test: isIRF }],
  cap: [{ n: 0, test: it => it.type === 'write' }, { n: 4, test: isPh }], // blueprint: 2-4 phonics questions, 6-9 vocabulary
  onTest: it => !!it.iread || isPh(it),
  cat: it => isIRF(it) ? 'found' : it.ircat === 'lit' ? 'lit' : 'inf',
  tips: { found: 'Read word lists with the same pattern (rain, play, cake) and talk about what a new word means from the sentence around it.',
    inf: 'After reading an article, ask "What is the main idea? Which two details prove it?"', lit: 'After reading a story together, ask "What problem does the character have? How is it solved?"' },
  about(){ return `Built like the Indiana IREAD: ${this.len} multiple-choice questions with no time limit. First come phonics and vocabulary questions with no passage, then nonfiction articles and stories with questions, in the same balance as the IDOE blueprint. IREAD measures foundational reading through the grade 3 standards, and second graders take the same test design as third graders, so this full practice test uses grade 3 level passages. Your child's everyday practice stays at grade 2 level.`; },
  note: 'Practice scores show strengths and next steps. They are not official IREAD scores and do not predict an IREAD result. Owlmark is not affiliated with the Indiana Department of Education.' };

if (ST.tests.IN){ ST.tests.IN.math = math; ST.tests.IN.read = read; } else ST.tests.IN = { name: 'ILEARN', state: 'Indiana', math, read };
}
