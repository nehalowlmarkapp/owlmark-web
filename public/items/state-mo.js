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
   Our lengths: with about one two-point task in five, 40 questions carry about 48 points and 45 about 54, so the
   about text says "about". We have listening clips and research sets for grades 3-5 only. Nothing is copied. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.MO) {
const ST = window.OWL_STATE, AG = 'the Missouri Department of Elementary and Secondary Education';
const N = { NBT: 'Number Sense and Operations in Base Ten', NF: 'Number Sense and Operations in Fractions', RA: 'Relationships and Algebraic Thinking', GM: 'Geometry, Measurement, Data and Statistics',
  RP: 'Ratios and Proportional Relationships', NS: 'Number Sense and Operations', EEI: 'Expressions, Equations and Inequalities', GD: 'Geometry, Measurement, Data, Statistics and Probability',
  NE: 'Number Sense, Expressions, Equations and Inequalities', F: 'Functions' };
const gr = (len, mix, of) => ({ len, cats: Object.fromEntries(Object.keys(mix).map(k => [k, N[k]])), of, mix });
const E = { NBT: 'NBT', NF: 'NF', OA: 'RA', MD: 'GM', G: 'GM' }, M = { RP: 'RP', NS: 'NS', EE: 'EEI', G: 'GD', SP: 'GD' };
const math = ST.mathCC({ nm: 'MAP', agency: AG, short: 'MAP Math', test: 'Missouri MAP Grade-Level Mathematics practice', nonMC: .25,
  timeNote: 'untimed practice (Missouri suggests session times but does not cut students off)',
  grades: { 3: gr(40, { NBT: 8, NF: 9, RA: 12, GM: 11 }, E), 4: gr(40, { NBT: 9, NF: 10, RA: 8, GM: 13 }, E), 5: gr(40, { NBT: 8, NF: 12, RA: 8, GM: 12 }, E),
    6: gr(45, { RP: 8, NS: 11, EEI: 14, GD: 12 }, M), 7: gr(45, { RP: 11, NS: 9, EEI: 12, GD: 13 }, M),
    8: gr(45, { NE: 20, GD: 16, F: 9 }, { NS: 'NE', EE: 'NE', F: 'F', G: 'GD', SP: 'GD' }) },
  tips: { RA: 'Practice multiplication and division facts, and solve two-step story problems together.', GM: 'Measure things at home, tell time, read graphs and look for shapes and angles together.',
    GD: 'Find the area of rooms and boxes, and collect data (heights, game scores) to find the mean and median.', EEI: 'Turn a sentence into an equation or inequality and solve it together.',
    NE: 'Work with exponents, square roots and equations with a letter on both sides.' },
  about: (g, p) => `Built like the Missouri MAP Grade ${g} math test: about ${p.len} questions in Missouri's reporting categories, in the balance of the official blueprint. Missouri publishes points (${+g <= 5 ? 48 : 54} in this grade), not a question count, so the length is our best match. Some questions have two parts worth two points, like the performance event on test day. ${+g <= 5 ? 'There is no calculator in this grade, as on test day.' : 'A calculator is allowed in every session, as on test day.'} The real test has three sessions with suggested times of about ${+g <= 4 ? '75 to 140' : +g === 5 ? '85 to 150' : '90 to 140'} minutes in all; this practice is untimed.` });
math.calc = { 6: 'basic', 7: 'sci', 8: 'sci' };

const isEssay = it => it.type === 'write' && (!!it.essay || !it.solo), isLang = it => it.cat === 'lang' && it.type !== 'write';
const wr = g => +g === 4 || +g === 8;
const rg = g => { const lo = g <= 5, es = wr(g) ? 1 : 0, len = g === 7 ? 44 : es ? 45 : 46;
  const mix = lo ? { lit: 12, inf: 12, research: 6, lang: es ? 8 : 10, listen: 6 } : { lit: g === 6 ? 19 : 18, inf: g === 6 ? 19 : 18, lang: 8 };
  if (es) mix.resp = 1;
  const q = [{ cat: 'lang', n: Math.floor(mix.lang / 2), from: 12, force: true, test: isLang }, { cat: 'lang', n: mix.lang, from: 26, force: true, test: isLang }];
  if (es) q.push({ cat: 'resp', n: 1, from: len - 11, force: true, test: isEssay });
  return { len, mix, resp: es, quota: q }; };
const read = ST.readCC({ nm: 'MAP', agency: AG, short: 'MAP ELA', test: 'Missouri MAP Grade-Level English Language Arts practice',
  cats: ['lit', 'inf', 'research', 'lang', 'listen', 'resp'], names: { lit: 'Reading: literary text', inf: 'Reading: informational text', research: 'Research', lang: 'Writing and Language', listen: 'Listening', resp: 'Writing prompt' },
  essay: wr, lang: true, listen: true, timeNote: 'untimed practice (Missouri suggests session times but does not cut students off)',
  grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, rg(g)])),
  writeNote: 'On the Missouri MAP, the writing prompt in grades 4 and 8 is scored by trained readers for organization and purpose, evidence and elaboration, and conventions. Read the answer together and check each line.',
  about: (g, p) => `Built like the Missouri MAP Grade ${g} English language arts test: about ${p.len} questions in the balance of the official blueprint. That is about ${p.mix.lit} questions on stories and poems, about ${p.mix.inf} on articles, ${p.mix.research ? `${p.mix.research} research questions, ${p.mix.listen} listening questions (your child presses Play), ` : ''}${p.mix.lang} writing and language questions${p.mix.resp ? ', and one writing prompt, which Missouri gives in grades 4 and 8. The writing prompt is not scored by the app; you will see it on the report with a checklist' : ''}. Missouri publishes points (${+g === 7 ? 52 : 56} in this grade), not a question count, so the length is our best match.${+g >= 6 ? ' The real test also has research and listening questions, which Owlmark does not have yet for this grade.' : ''} This practice is untimed.` });
for (const g of [3, 4, 5, 6, 7, 8]){ const G = read.grades[g]; G.cap = [{ test: it => it.type === 'write', n: G.resp }, { test: isLang, n: G.mix.lang }, { test: it => it.cat === 'listen', n: 6 }]; }
read.slack = 1; read.nonMC = .3;
ST.tests.MO = { ...ST.tests.MO, math, read };
}
