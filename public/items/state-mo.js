/* ===== Missouri: MAP Grade-Level Mathematics and English Language Arts, grades 3-8 =====
   Checked 2026-12-21 against DESE's "MAP Grade-Level Assessment Blueprints", "Grade-Level Timing Guidelines",
   "Grade-Level Universal Tools and Accommodations" and the Spring 2025 Guide to Interpreting Results (dese.mo.gov).
   The blueprints give POINTS, not question counts.
   Math: 48 points in grades 3-5 (a 6-point performance event included), 54 in grades 6-8 (8-point performance event).
   Points by reporting category:
     G3 Number Sense and Operations in Base Ten 8-10, Fractions 8-10, Relationships and Algebraic Thinking 8-18,
        Geometry and Measurement with Data and Statistics 7-16;  G4 9-11 / 8-14 / 5-11 / 10-18;  G5 7-9 / 11-15 / 5-11 / 8-18;
     G6 Ratios and Proportional Relationships 7-9, Number Sense and Operations 9-14, Expressions, Equations and
        Inequalities 12-18, Geometry and Measurement with Data Analysis, Statistics and Probability 10-15;
     G7 10-12 / 8-10 / 11-15 / 9-18;  G8 Number Sense with Expressions, Equations and Inequalities 17-25,
        Geometry and Measurement with Data 12-20, Functions 7-11.
   Three sessions; the third is the performance event. No calculator in grades 3-5; calculators allowed in every
   session in grades 6-8 (type not stated, so basic in grade 6 and scientific in 7-8 is our choice).
   Suggested session times, not limits: math about 75-140 minutes (G3-4), 85-150 (G5), 90-140 (G6-8).
   ELA: 56 points (52 in grade 7). Reading literary 12-15, Reading informational 12-15, Research 7-9, Writing 7-9,
   Language 4-7 (grades 3-5 only), Speaking/Listening 7-9. A writing prompt in grades 4 and 8 only.
   UPDATE 2026-12-21 from DESE's released practice forms and scoring guides (format and counts only; nothing copied):
   the practice forms carry the blueprint's points, so their question counts are the real lengths.
   Math: sessions 1 and 2 have 21 one-point questions each in grades 3-5 (23 each in 6-8); session 3 has two
   performance events worth 3 points each (4 each in 6-8). So 44 questions / 48 points and 48 questions / 54 points.
   About 60% multiple choice, the rest short answer, multi-select and technology-enhanced.
   ELA practice forms: 38 / 35 / 40 / 40 / 39 / 35 questions in grades 3-8 (56 points; about 4 in 10 questions are
   worth two points), 7-8 listening questions in EVERY grade, research in every grade, writing prompt in 4 and 8.
   The on-screen calculator in grades 6-8 is "Basic or Scientific" (which one per grade is not stated).
   We have listening clips and research sets for grades 3-5 only. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.MO) {
const ST = window.OWL_STATE, AG = 'the Missouri Department of Elementary and Secondary Education';
const N = { NBT: 'Number Sense and Operations in Base Ten', NF: 'Number Sense and Operations in Fractions', RA: 'Relationships and Algebraic Thinking', GM: 'Geometry, Measurement, Data and Statistics',
  RP: 'Ratios and Proportional Relationships', NS: 'Number Sense and Operations', EEI: 'Expressions, Equations and Inequalities', GD: 'Geometry, Measurement, Data, Statistics and Probability',
  NE: 'Number Sense, Expressions, Equations and Inequalities', F: 'Functions' };
const gr = (len, mix, of) => ({ len, cats: Object.fromEntries(Object.keys(mix).map(k => [k, N[k]])), of, mix });
const E = { NBT: 'NBT', NF: 'NF', OA: 'RA', MD: 'GM', G: 'GM' }, M = { RP: 'RP', NS: 'NS', EE: 'EEI', G: 'GD', SP: 'GD' };
const math = ST.mathCC({ nm: 'MAP', agency: AG, short: 'MAP Math', test: 'Missouri MAP Grade-Level Mathematics practice', nonMC: .25,
  timeNote: 'untimed practice (Missouri suggests session times but does not cut students off)',
  grades: { 3: gr(44, { NBT: 10, NF: 9, RA: 12, GM: 11 }, E), 4: gr(44, { NBT: 10, NF: 12, RA: 8, GM: 12 }, E), 5: gr(44, { NBT: 8, NF: 13, RA: 8, GM: 13 }, E),
    6: gr(48, { RP: 8, NS: 11, EEI: 15, GD: 12 }, M), 7: gr(48, { RP: 11, NS: 9, EEI: 13, GD: 13 }, M),
    8: gr(48, { NE: 21, GD: 16, F: 9 }, { NS: 'NE', EE: 'NE', F: 'F', G: 'GD', SP: 'GD' }) },
  tips: { RA: 'Practice multiplication and division facts, and solve two-step story problems together.', GM: 'Measure things at home, tell time, read graphs and look for shapes and angles together.',
    GD: 'Find the area of rooms and boxes, and collect data (heights, game scores) to find the mean and median.', EEI: 'Turn a sentence into an equation or inequality and solve it together.',
    NE: 'Work with exponents, square roots and equations with a letter on both sides.' },
  about: (g, p) => `Built like the Missouri MAP Grade ${g} math test: ${p.len} questions, the same count as Missouri's released practice form, in the balance of the official blueprint. Two of them are written "explain your work" questions, like the two performance events on test day; the app does not score those, so read them together with the model answer. ${+g <= 5 ? 'There is no calculator in this grade, as on test day.' : 'A calculator is allowed in every session, as on test day.'} The real test has three sessions with suggested times of about ${+g <= 4 ? '75 to 140' : +g === 5 ? '85 to 150' : '90 to 140'} minutes in all; this practice is untimed.` });
math.explain = 2;
/* Reference sheets from the 2025-26 Examiner's Manual, Appendix D (grades 3-5 and 6-8; formulas are marked by grade). */
const U = [['Length', [['1 yard', '3 feet = 36 inches'], ['1 mile', '1,760 yards = 5,280 feet'], ['1 centimeter', '10 millimeters'], ['1 meter', '100 centimeters'], ['1 kilometer', '1,000 meters']]],
  ['Liquid volume', [['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 liter', '1,000 milliliters = 1,000 cubic centimeters']]],
  ['Weight and mass', [['1 pound', '16 ounces'], ['1 ton', '2,000 pounds'], ['1 gram', '1,000 milligrams'], ['1 kilogram', '1,000 grams']]]];
const TIME = ['Time', [['1 minute', '60 seconds'], ['1 hour', '60 minutes'], ['1 day', '24 hours']]];
math.ref = g => { g = +g;
  if (g <= 5) return [['Area', [['Rectangle', 'A = l × w'], ['Square', 'A = s × s']]], ...(g === 5 ? [['Volume', [['Rectangular prism', 'V = B × h (B = area of the base)']]]] : []), ...U, TIME];
  const area = [['Triangle', 'A = ½bh'], ['Rectangle', 'A = lw'], ['Parallelogram', 'A = bh'], ['Square', 'A = s²'], ...(g >= 7 ? [['Circle', 'A = πr²'], ['Trapezoid', 'A = ½h(b₁ + b₂)']] : [])];
  const vol = [['Prism and cylinder', 'V = Bh (B = area of the base)'], ...(g >= 7 ? [['Cone and pyramid', 'V = ⅓Bh']] : []), ...(g === 8 ? [['Sphere', 'V = 4⁄3πr³']] : [])];
  const more = g >= 7 ? [['More formulas', [['Circumference of a circle', 'C = πd'], ...(g === 8 ? [['Pythagorean theorem', 'c² = a² + b²'], ['Slope-intercept form', 'y = mx + b'], ['Standard form', 'Ax + By = C']] : [])]]] : [];
  return [['Area', area], ['Volume', vol], ...more, ...U]; };
math.refNote = 'the Missouri MAP mathematics reference sheet for this grade';
math.calc = { 6: 'basic', 7: 'sci', 8: 'sci' };

const isEssay = it => it.type === 'write' && (!!it.essay || !it.solo), isLang = it => it.cat === 'lang' && it.type !== 'write';
const wr = g => +g === 4 || +g === 8;
const LEN = { 3: 38, 4: 35, 5: 40, 6: 40, 7: 39, 8: 35 };
const MIX = { 3: { lit: 8, inf: 8, research: 5, lang: 10, listen: 7 }, 4: { lit: 9, inf: 9, research: 4, lang: 6, listen: 6 }, 5: { lit: 8, inf: 8, research: 7, lang: 9, listen: 8 },
  6: { lit: 16, inf: 16, lang: 8 }, 7: { lit: 16, inf: 15, lang: 8 }, 8: { lit: 14, inf: 12, lang: 8 } };
const rg = g => { const es = wr(g) ? 1 : 0, len = LEN[g], mix = { ...MIX[g] };
  if (es) mix.resp = 1;
  const q = [{ cat: 'lang', n: Math.floor(mix.lang / 2), from: 10, force: true, test: isLang }, { cat: 'lang', n: mix.lang, from: 22, force: true, test: isLang }];
  if (es) q.push({ cat: 'resp', n: 1, from: 4, force: true, test: isEssay });
  return { len, mix, resp: es, quota: q }; };
const read = ST.readCC({ nm: 'MAP', agency: AG, short: 'MAP ELA', test: 'Missouri MAP Grade-Level English Language Arts practice',
  cats: ['lit', 'inf', 'research', 'lang', 'listen', 'resp'], names: { lit: 'Reading: literary text', inf: 'Reading: informational text', research: 'Research', lang: 'Writing and Language', listen: 'Listening', resp: 'Writing prompt' },
  essay: wr, lang: true, listen: true, timeNote: 'untimed practice (Missouri suggests session times but does not cut students off)',
  grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, rg(g)])),
  writeNote: 'On the Missouri MAP, the writing prompt in grades 4 and 8 is scored by trained readers for organization and purpose, evidence and elaboration, and conventions. Read the answer together and check each line.',
  about: (g, p) => `Built like the Missouri MAP Grade ${g} English language arts test: about ${p.len} questions, close to the count on Missouri's released practice form, in the balance of the official blueprint. That is about ${p.mix.lit} questions on stories and poems, about ${p.mix.inf} on articles, ${p.mix.research ? `${p.mix.research} research questions, ${p.mix.listen} listening questions (your child presses Play), ` : ''}${p.mix.lang} writing and language questions${p.mix.resp ? ', and one writing prompt near the start, which Missouri gives in the first session in grades 4 and 8. The writing prompt is not scored by the app; you will see it on the report with a checklist' : ''}.${+g >= 6 ? ' The real Missouri MAP ELA test reports four areas: Reading, Writing, Research and Listening. Owlmark\'s practice for this grade covers Reading and Writing and does not include Listening or Research questions yet.' : ''} This practice is untimed.` });
for (const g of [3, 4, 5, 6, 7, 8]){ const G = read.grades[g]; G.cap = [{ test: it => it.type === 'write', n: G.resp }, { test: isLang, n: G.mix.lang }, { test: it => it.cat === 'listen', n: G.mix.listen || 0 }]; }
read.slack = 1; read.nonMC = .3;
ST.tests.MO = { ...ST.tests.MO, math, read };
}
