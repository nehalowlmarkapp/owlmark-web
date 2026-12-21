/* ===== Nebraska: NSCAS General Summative Mathematics and English Language Arts, grades 3-8 =====
   Checked 2026-12-21 against the Nebraska Department of Education's NSCAS Mathematics and ELA pages
   (education.ne.gov/assessment): Tables of Specifications (v5 math, revised 8/14/23 ELA), draft 2025 item
   specifications, the grade 4-8 reference sheets, the calculator policy, and the 2025 NSCAS Growth Technical Report.
   Design: computer adaptive, untimed, students cannot go back to earlier questions. Spring online test = 45 questions
   in every grade and subject: 38 that count and 7 being tried out for future tests.
   Math, percent of the test by strand:
     G3 Number 35-45, Algebra 15-20, Geometry 20-30, Data 15-20;  G4 and G5 Number 35-45, Algebra 20-30, Geometry 15-25,
     Data 10-20;  G6 Number 20-30, Ratios and Proportions 15-25, Algebra 20-30, Geometry 10-20, Data 10-20;
     G7 Number 15-25, Ratios and Proportions 5-15, Algebra 20-30, Geometry 15-25, Data 20-30;
     G8 Number 20-30, Algebra 25-35, Geometry 25-35, Data 10-20.
   Nebraska files measurement, area, perimeter and time under Geometry, and graphs under Data. In grade 8, exponents,
   roots and scientific notation are Number, and functions are Algebra.
   Calculator: none in grades 3-5; four-function in grade 6 and scientific in grades 7-8, in Part 1 of the test only.
   Reference sheet: grades 4-8 (none in grade 3).
   Item types: multiple choice, multi-select, hot text, text entry, two-part composite, gap match (1-2 points).
   ELA, percent by strand: Reading Prose and Poetry 28-33 (25-30 in G8), Reading Informational Text 28-33 (30-35 in G8),
   Vocabulary 15-20, Writing 23-28. Writing is tested with questions (grammar, and narrative, opinion/argument,
   informative and research skills), not an essay. No listening.
   Spring 2025 technical report (Nick's upload, 2026-12-21): scored questions per strand (of the 27-32 that set the
   reported score): G3 Number 10-12, Algebra 4-5, Geometry 6-8, Data 4-5; G4-5 10-12 / 6-8 / 4-6 / 4-5;
   G6 Number 6-8, Ratios 4-6, Algebra 6-8, Geometry 4-5, Data 4-5; G7 4-6 / 4 / 6-8 / 4-6 / 6-8; G8 Number 6-8,
   Algebra 7-9, Geometry 7-9, Data 4-5. ELA: Prose and Poetry 7-9 (7-8 in G7-8), Informational 7-9 (8-9 in G7-8),
   Vocabulary 4-5, Writing 6-7. Median testing time in minutes, grades 3-8: math 55, 64, 70, 71, 67, 63; ELA 65, 69,
   70, 70, 65, 64.
   Our mix is the middle of each range on 45 questions. Nothing is copied. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.NE) {
const ST = window.OWL_STATE, AG = 'the Nebraska Department of Education';
const CN = { n: 'Number', r: 'Ratios and Proportions', a: 'Algebra', g: 'Geometry', d: 'Data' };
const gr = (mix, of) => ({ len: 45, cats: Object.fromEntries(Object.keys(mix).map(k => [k, CN[k]])), mix, of });
const E = { NBT: 'n', NF: 'n', OA: 'a', MD: 'g', G: 'g' }, M = { NS: 'n', RP: 'r', EE: 'a', G: 'g', SP: 'd' };
const ccOf = (it, g) => {
  if (it.align && it.align.CCSS) return String(it.align.CCSS).split(',')[0].trim();
  const T = window.OWL_TOPICS, C = window.OWL_CCSS; if (!T || !C || !T[g] || !C[g]) return '';
  const t = T[g].find(x => T.match(x, it)), e = t && C[g][t.id]; return (e && e.cc[0]) || '';
};
const MEMO = {};
// Grades 3-5: graph and line plot questions are Data. Grade 8: exponents, roots and scientific notation are Number.
const neCat = (it, g) => { const k = g + ':' + it.id; if (k in MEMO) return MEMO[k];
  const m = /^\d\.([A-Z]+)\.([A-Z])/.exec(ccOf(it, String(g)));
  return MEMO[k] = !m ? null : +g <= 5 && m[1] === 'MD' && m[2] === 'B' ? 'd' : +g === 8 && m[1] === 'EE' && m[2] === 'A' ? 'n' : null; };
const MED = { math: { 3: 55, 4: 64, 5: 70, 6: 71, 7: 67, 8: 63 }, read: { 3: 65, 4: 69, 5: 70, 6: 70, 7: 65, 8: 64 } }; // median minutes, spring 2025
const math = ST.mathCC({ nm: 'NSCAS', agency: AG, short: 'NSCAS Math', test: 'Nebraska NSCAS Mathematics practice', nonMC: .3, catFn: neCat,
  timeNote: 'untimed practice (NSCAS is not timed)',
  grades: { 3: gr({ n: 18, a: 8, g: 11, d: 8 }, E), 4: gr({ n: 18, a: 11, g: 9, d: 7 }, E), 5: gr({ n: 18, a: 11, g: 9, d: 7 }, E),
    6: gr({ n: 11, r: 9, a: 11, g: 7, d: 7 }, M), 7: gr({ n: 8, r: 6, a: 11, g: 9, d: 11 }, M),
    8: gr({ n: 11, a: 14, g: 13, d: 7 }, { NS: 'n', EE: 'a', F: 'a', G: 'g', SP: 'd' }) },
  tips: { n: 'Practice place value, fractions and quick mental math with prices and recipes.', a: 'Practice facts and "missing number" puzzles, and turn a sentence into an equation.',
    g: 'Measure things at home, find area and perimeter of rooms, and tell time together.', d: 'Read graphs and tables in the news or on a cereal box, and make your own from a family survey.',
    r: 'Compare unit prices at the store and double or halve recipes.' },
  about: (g, p) => `Built like the Nebraska NSCAS Grade ${g} math test: ${p.len} questions, the number a student sees in the spring (38 count toward the score and 7 are being tried out), in the strand balance of Nebraska's Table of Specifications. ${+g <= 5 ? 'There is no calculator in this grade, as on test day.' : `On test day the ${+g === 6 ? 'four-function' : 'scientific'} calculator is allowed only in Part 1; here it stays available, so try the second half without it.`}${+g >= 4 ? ' The reference sheet has the same formulas and conversions as Nebraska\'s.' : ''} The real test is adaptive and untimed, and students cannot go back to a question; in spring 2025 a typical Nebraska student took about ${MED.math[+g]} minutes. This practice is untimed too.` });
math.calc = { 6: 'basic', 7: 'sci', 8: 'sci' };
const LEN = ['Length', [['1 foot', '12 inches'], ['1 yard', '3 feet = 36 inches'], ['1 mile', '1,760 yards = 5,280 feet'], ['1 centimeter', '10 millimeters'], ['1 meter', '100 centimeters = 1,000 millimeters'], ['1 kilometer', '1,000 meters']]];
const VOL = ['Liquid volume', [['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 liter', '1,000 milliliters = 1,000 cubic centimeters']]];
const WT = ['Weight and mass', [['1 pound', '16 ounces'], ['1 ton', '2,000 pounds'], ['1 gram', '1,000 milligrams'], ['1 kilogram', '1,000 grams']]];
const R45 = [['Rectangle', 'A = l × w and P = 2l + 2w'], ['Square', 'A = s × s and P = s + s + s + s']];
const A6 = [['Triangle', 'A = ½bh'], ['Rectangle', 'A = l × w and P = 2l + 2w'], ['Square', 'A = s × s'], ['Trapezoid', 'A = ½h(b₁ + b₂)'], ['Parallelogram', 'A = bh']];
const V6 = [['Rectangular prism', 'V = lwh or V = Bh'], ['Triangular prism', 'V = Bl (B = area of the triangle base)'], ['Surface area', 'add the areas of all the faces']];
math.ref = g => +g === 4 ? [['Area and perimeter', R45], LEN, VOL, WT] : +g === 5 ? [['Area and perimeter', R45], ['Volume', [['Rectangular prism', 'V = lwh or V = Bh']]], LEN, VOL, WT]
  : +g === 6 ? [['Area and perimeter', A6], ['Volume and surface area', V6], LEN, VOL, WT]
  : +g >= 7 ? [['Area and perimeter', [['Circle', 'A = πr² and C = πd = 2πr (use 3.14 for π)'], ...A6]], ['Volume and surface area', [...V6, ['Cylinder', 'V = πr²h'], ['Cone', 'V = ⅓πr²h'], ['Sphere', 'V = 4⁄3πr³']]],
      ['Other', [['Percent change', 'difference in amounts ÷ original amount'], ['Pythagorean theorem', 'c² = a² + b²']]], LEN, VOL, WT] : [];
math.refNote = 'the Nebraska NSCAS reference sheet for this grade';

const isLang = it => it.cat === 'lang' && it.type !== 'write';
const rg = g => { const mix = g === 8 ? { lit: 12, inf: 14, voc: 8, lang: 11 } : { lit: 13, inf: 13, voc: 8, lang: 11 }; // passages carry their own vocabulary questions, so vocabulary runs a little high in grades 3-5
  return { len: 45, mix, quota: [{ cat: 'lang', n: 5, from: 14, force: true, test: isLang }, { cat: 'lang', n: 11, from: 30, force: true, test: isLang }] }; };
const read = ST.readCC({ nm: 'NSCAS', agency: AG, short: 'NSCAS ELA', test: 'Nebraska NSCAS English Language Arts practice',
  cats: ['lit', 'inf', 'voc', 'lang'], names: { lit: 'Reading Prose and Poetry', inf: 'Reading Informational Text', voc: 'Vocabulary', lang: 'Writing' },
  lang: true, timeNote: 'untimed practice (NSCAS is not timed)',
  grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, rg(g)])),
  tips: { lang: 'Read a short draft together and fix one thing at a time: a run-on sentence, a missing comma, a weak word.' },
  about: (g, p) => `Built like the Nebraska NSCAS Grade ${g} English language arts test: about ${p.len} questions, the number a student sees in the spring (38 count toward the score and 7 are being tried out), in the strand balance of Nebraska's Table of Specifications. That is about ${p.mix.lit} questions on stories and poems, ${p.mix.inf} on articles, ${p.mix.voc} on vocabulary and ${p.mix.lang} on writing. Nebraska tests writing with questions about grammar and improving writing, not an essay. The real test is adaptive and untimed, and students cannot go back to a question; in spring 2025 a typical Nebraska student took about ${MED.read[+g]} minutes. This practice is untimed too.` });
for (const g of [3, 4, 5, 6, 7, 8]) read.grades[g].cap = [{ test: it => it.type === 'write', n: 0 }, { test: isLang, n: 11 }];
read.slack = 1; read.nonMC = .3;
ST.tests.NE = { ...ST.tests.NE, math, read };
}
