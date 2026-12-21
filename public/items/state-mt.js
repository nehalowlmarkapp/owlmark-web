/* ===== Montana: MAST (Montana Aligned to Standards Through-Year) Mathematics and English Language Arts, grades 3-8 =====
   Checked 2026-12-21 against the Montana Office of Public Instruction's MAST documents (opi.mt.gov MAST FAQ and the
   documents it links, plus Nick's uploads): MAST Administration Manual 2026-2027 (May 2026, revised 12/2/2026),
   MasteryGuide Mathematics and ELA Assessment Specifications and Blueprints, MAST Edition 2026-2027, the Standards
   Blueprints, the math and ELA estimated testing times, the 2026-27 Testing Time Recommendations and the grade 5-8
   reference sheets.
   Design: there is no single spring test. Students take short "testlets" in three windows (2026-27: Oct 19 - Dec 11,
   Jan 11 - Mar 5, Mar 29 - May 21) on the Kite Student Portal. Untimed; most students finish a testlet in 15-30
   minutes; within a testlet they can skip, go back and review.
   Math: 12 testlets per grade, one per strand, 9-14 machine-scored one-point questions each (10-12 typical), 3-5
   testlets per window in the order of the district's curriculum. About 40% multiple choice or multi-select, 40%
   typed numbers, 20% technology-enhanced. No anchor test is planned for 2026-27. Calculator: only in grades 6-8,
   inside Kite: four-function in grades 6 and 7, scientific in grade 8, and not on these testlets: G6 Divide
   Fractions, Computational Fluency; G7 Add and Subtract Rational Numbers, Multiply and Divide Rational Numbers;
   G8 Understand and Use Irrational Numbers, Exponent Rules and Scientific Notation. Reference sheet: grades 5-8.
   ELA: 6 reading testlets of 18 questions (a literary and an informational one in each window; 108 questions over
   the year) plus one performance task in window 2 (5 reading questions that do not count, then one hand-scored
   writing prompt worth 8 points: written expression 6, conventions 2). Beginning-of-year testlets: 6 vocabulary,
   6 syntax, 6 passage questions. Middle and end of year: 4 vocabulary, 4 syntax, 10 passage questions. Vocabulary
   and syntax questions stand alone (a sentence or short paragraph inside the question).
   Our full practice is a whole-year review in one sitting: 4 math questions for each strand we cover, and for ELA an
   end-of-year literary testlet, an end-of-year informational testlet and the performance task. Each of our math
   topics is filed under the Montana testlet it matches; where one of our topics spans two testlets they are shown
   as one area with double weight. Topics that are not in Montana's blueprint for the grade are left off. Nothing is
   copied. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.MT) {
const ST = window.OWL_STATE, AG = 'the Montana Office of Public Instruction';
/* Per grade: [testlet name(s), our topic ids, weight in testlets (2 = two Montana testlets in one area)]. */
const TL = {
  3: [['Concepts of Multiplication and Division, and Multiplication and Division Equations', ['mult', 'div'], 2],
    ['Multiply and Divide Within 100', ['props', 'facts']], ['Time, Liquid Volume, and Mass', ['time', 'liquid', 'mass']],
    ['Real-World Problems and Patterns', ['multi', 'est', 'pat', 'round']], ['Place Value and Operations in Base Ten', ['pv', 'addsub', 'x10']],
    ['Understand Fractions as Numbers', ['unit', 'nline', 'equal']], ['Compare and Find Equivalent Fractions', ['equiv', 'cmpf', 'whole']],
    ['Unit Squares and Square Units, and Solve Area Problems', ['area'], 2], ['Data and Graphing', ['graphs', 'lineplot']],
    ['Two-Dimensional Geometric Figures', ['perim', 'quad']]],
  4: [['Place Value in the Base Ten System', ['pv', 'round']], ['Extend Concepts of Multiplication', ['eq', 'factors']],
    ['Multi-Digit Multiplication', ['mult']], ['Multi-Digit Division', ['div']], ['Real-World Problems and Patterns', ['multi', 'est', 'pat']],
    ['Compare and Find Equivalent Fractions', ['equiv', 'cmpf']], ['Add and Subtract Fractions', ['addf', 'data']], ['Multiply Fractions', ['multf']],
    ['Decimal Fractions', ['dec']], ['Solve Measurement Problems', ['conv', 'timemoney', 'area']], ['Angles and Geometry', ['angles']]],
  5: [['Numerical Expressions', ['ooo']], ['Place Value and Powers of Ten', ['pv']], ['Represent and Compare Decimals', ['round']],
    ['Multiply and Divide Whole Numbers', ['mult', 'div', 'multi', 'conv']], ['Operations with Decimals', ['decas', 'decmd', 'money']],
    ['Add and Subtract Fractions', ['addf', 'data']], ['Multiply Fractions', ['multf', 'area']], ['Division with Fractions', ['fdiv1', 'divf']],
    ['Unit Cubes and Cubic Units, and Solve Volume Problems', ['vol'], 2], ['Understand the First Quadrant', ['coord', 'pat']],
    ['Attributes of Geometric Figures', ['shapes']]],
  6: [['Concepts of Ratios and Unit Rates', ['ratio', 'rate']], ['Percents and Measurement Conversions', ['pct', 'fdp']], ['Divide Fractions', ['frmd', 'multi']],
    ['Computational Fluency', ['decmd']], ['Rational Numbers and Absolute Value', ['rat', 'abs']], ['Algebraic Expressions and Exponents', ['exp', 'expr']],
    ['Equivalent Expressions', ['equiv', 'gcf']], ['Variables in Expressions and Equations', ['eq']], ['Write and Interpret Inequalities', ['ineq']],
    ['Solve Problems with Area and Volume', ['area', 'vol']], ['The Coordinate Plane', ['coord']], ['Concepts of Statistics', ['stats', 'plots']]],
  7: [['Ratios and Proportional Relationships', ['propr', 'prop']], ['Solve Problems with Ratio and Proportion', ['propw', 'pct', 'scale', 'units']],
    ['Add and Subtract Rational Numbers, and Multiply and Divide Rational Numbers', ['ops', 'conv'], 2], ['Expressions with Rational Numbers', ['expr']],
    ['Solving Equations', ['eq']], ['Solving Inequalities', ['ineq']], ['Solve Problems with Rational Numbers', ['word']],
    ['Solve Problems with Geometric Figures', ['area', 'circle', 'cyl']], ['Measures of Center and Variability', ['stats', 'sample', 'graphs']], ['Probability', ['prob']]],
  8: [['Understand and Use Irrational Numbers', ['irr', 'roots', 'ooo']], ['Exponent Rules and Scientific Notation', ['exp', 'sci', 'poly']],
    ['Understand Functions, and Compare and Interpret Functions', ['func'], 2], ['Construct Functions', ['lineq']], ['Linear Equations in One Variable', ['eq']],
    ['Proportional Relationships and Lines', ['slope']], ['Systems of Equations', ['sys']], ['Pythagorean Theorem', ['pyth']],
    ['Geometric Transformations', ['trans']], ['Similarity and Congruence', ['sim', 'angles']], ['Bivariate Data', ['scatter']]]
};
/* Montana testlets we have no questions for yet, and our topics that are not in Montana's blueprint for the grade. */
const MISSING = { 4: ['Addition and Subtraction Algorithms'], 7: ['Angle Relationships and Triangles'] };
const NOCALC = { 6: 'Divide Fractions and Computational Fluency', 7: 'Add and Subtract Rational Numbers and Multiply and Divide Rational Numbers', 8: 'Understand and Use Irrational Numbers and Exponent Rules and Scientific Notation' };
const PER = 4, key = i => 't' + (i + 1);
const BY = {}; // grade -> topic id -> category key
for (const [g, rows] of Object.entries(TL)){ BY[g] = {}; rows.forEach((r, i) => r[1].forEach(t => { BY[g][t] = key(i); })); }
const MEMO = {};
const topicOf = (it, g) => { const T = window.OWL_TOPICS; if (!T || !T[g]) return null; const t = T[g].find(x => T.match(x, it)); return t ? t.id : null; };
/* 'x' = one of our topics that Montana does not test in this grade; null = no topic found (falls in the first area). */
const mtKey = (it, g) => { const k = g + ':' + it.id; if (k in MEMO) return MEMO[k]; const t = topicOf(it, String(g)); return MEMO[k] = !t ? null : (BY[g] && BY[g][t]) || 'x'; };
const gr = g => { const rows = TL[g], cats = {}, mix = {}; rows.forEach((r, i) => { cats[key(i)] = r[0]; mix[key(i)] = PER * (r[2] || 1); });
  return { len: Object.values(mix).reduce((a, b) => a + b, 0), cats, mix, of: {} }; };
const math = ST.mathCC({ nm: 'MAST', agency: AG, short: 'MAST Math', test: 'Montana MAST Mathematics practice (whole-year review)', nonMC: .45,
  catFn: (it, g) => { const k = mtKey(it, g); return k === 'x' ? null : k; }, timeNote: 'untimed practice (MAST testlets are not timed)',
  grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, gr(g)])),
  about: (g, p) => { const n = 12 - (MISSING[g] || []).length;
    return `Montana does not give one long spring math test. In Grade ${g}, students take 12 short MAST testlets across the year, one for each strand of the grade, with about 10 to 12 questions each. This practice is a whole-year review: ${p.len} questions, ${PER} for each ${n === 12 ? 'of the 12 Montana testlets' : `of ${n} of the 12 Montana testlets`}, so the report shows which testlet topics are strong and which need work.${MISSING[g] ? ` Owlmark does not have questions yet for the testlet "${MISSING[g].join('" or "')}".` : ''} About half of the questions need a typed answer, as on MAST. ${+g <= 5 ? 'There is no calculator in this grade, as on test day.' : `On test day the ${+g === 8 ? 'scientific' : 'four-function'} calculator is offered on most Grade ${g} testlets but not on ${NOCALC[g]}; here it stays available, so try those questions without it.`}${+g >= 5 ? ' The reference sheet has the same formulas and conversions as Montana\'s.' : ''} MAST testlets are untimed and most students finish one in 15 to 30 minutes. This practice is untimed too.`; } });
const on0 = math.onTest;
math.onTest = function(it, g){ return on0.call(this, it, g) && mtKey(it, g) !== 'x'; };
math.calc = { 6: 'basic', 7: 'basic', 8: 'sci' };
const C5 = [['Length', [['1 mile', '5,280 feet = 1,760 yards']]], ['Weight', [['1 pound', '16 ounces'], ['1 ton', '2,000 pounds']]],
  ['Liquid volume', [['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 liter', '1,000 cubic centimeters']]]];
const C6 = [['Length', [['1 inch', '2.54 centimeters'], ['1 meter', '39.37 inches'], ['1 mile', '5,280 feet = 1,760 yards'], ['1 mile', '1.609 kilometers'], ['1 kilometer', '0.62 mile']]],
  ['Weight and mass', [['1 pound', '16 ounces'], ['1 pound', '0.454 kilograms'], ['1 kilogram', '2.2 pounds'], ['1 ton', '2,000 pounds']]],
  ['Liquid volume', [['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 gallon', '3.785 liters'], ['1 liter', '0.264 gallons'], ['1 liter', '1,000 cubic centimeters']]]];
const F78 = [['Triangle', 'A = ½bh'], ['Parallelogram', 'A = bh'], ['Circle', 'A = πr² and C = πd or C = 2πr'], ['General prisms', 'V = Bh']];
math.ref = g => +g === 5 ? [['Volume', [['Right rectangular prism', 'V = B × h or V = l × w × h']]], ...C5]
  : +g === 6 ? [['Area and volume', [['Triangle', 'A = ½bh'], ['Right rectangular prism', 'V = Bh or V = lwh']]], ...C6]
  : +g === 7 ? [['Area and volume', F78], ...C6]
  : +g === 8 ? [['Area and volume', [...F78, ['Cylinder', 'V = πr²h'], ['Sphere', 'V = 4⁄3πr³'], ['Cone', 'V = ⅓πr²h']]], ['Other', [['Pythagorean theorem', 'a² + b² = c²']]], ...C6] : [];
math.refNote = 'the Montana MAST reference sheet for this grade';

const isLang = it => it.cat === 'lang' && it.type !== 'write', isEssay = it => it.type === 'write';
const MIX = { lit: 10, inf: 15, voc: 8, lang: 8, resp: 1 };
const rg = () => ({ len: 42, mix: { ...MIX }, resp: 1,
  quota: [{ cat: 'lang', n: 4, from: 12, force: true, test: isLang }, { cat: 'lang', n: 8, from: 26, force: true, test: isLang }, { cat: 'resp', n: 1, from: 32, force: true, test: isEssay }] });
const read = ST.readCC({ nm: 'MAST', agency: AG, short: 'MAST ELA', test: 'Montana MAST English Language Arts practice',
  cats: ['lit', 'inf', 'voc', 'lang', 'resp'], names: { lit: 'Reading: Literary Comprehension', inf: 'Reading: Informational Comprehension', voc: 'Reading: Vocabulary', lang: 'Reading: Syntax (sentences and language)', resp: 'Writing performance task' },
  essay: () => 1, lang: true, timeNote: 'untimed practice (MAST testlets are not timed)',
  grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, rg()])),
  tips: { lang: 'Read one sentence at a time and ask "What does this sentence mean? Could it be said more clearly?"' },
  writeNote: 'On MAST, the performance task writing is scored by trained readers for 8 points: 6 for written expression (organization, purpose and development with evidence from the passage) and 2 for language and conventions. Read the answer together and check each line.',
  about: (g, p) => `Montana does not give one long spring reading test. In Grade ${g}, students take six short MAST reading testlets across the year (a literary one and an informational one in the fall, winter and spring, 18 questions each) and one writing performance task in the winter. This practice puts an end-of-year literary testlet, an end-of-year informational testlet and the performance task in one sitting: about ${p.len} questions, with about ${p.mix.lit} on stories and poems, ${p.mix.inf} on articles, ${p.mix.voc} on vocabulary, ${p.mix.lang} on sentences and language, and one writing prompt near the end. On MAST the writing prompt is worth 8 points and is scored by trained readers; the app does not score it, and you will see it on the report with a checklist. MAST's sentence questions ask what a sentence means; ours also include grammar and editing. MAST testlets are untimed and most students finish one in 15 to 30 minutes. This practice is untimed too.` });
for (const g of [3, 4, 5, 6, 7, 8]) read.grades[g].cap = [{ test: isEssay, n: 1 }, { test: isLang, n: 8 }];
read.slack = 1; read.nonMC = .25;
ST.tests.MT = { ...ST.tests.MT, math, read };
}
