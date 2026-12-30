/* ===== New Hampshire: NH SAS Mathematics and English Language Arts, grades 3-8 =====
   Checked 2026-12-20 against the "NH SAS 2024-2025 Technical Report, Volume 2, Part 1" (Cambium Assessment for the New
   Hampshire Department of Education; tables 16-26 and section 4.1) and the NH SAS Test Administration Manual, both
   shared by Nick. Adaptive tests, not timed (the state's estimate is 120 minutes each for reading, writing and math;
   85% of students finished in 74-98 minutes for reading, 89-117 for writing and 80-95 for math in spring 2025).
   Math: 34 operational items every grade. Reporting categories (share of items):
     G3 Operations and Algebraic Thinking 29-38%, Numbers and Operations (Base Ten and Fractions) 38-47, Measurement
     and Data and Geometry 24-29;  G4 24-32 / 44-53 / 24-29;  G5 24-32 / 41-50 / 26-32;
     G6 Ratios and Proportional Relationships and Number System 38-47, Expressions and Equations 29-38, Geometry and
     Statistics and Probability 24;  G7 RP and NS 24-29, EE 24-29, Geometry 24-29, Statistics and Probability 24-29;
     G8 EE and Number System 29-38, Functions 24-29, Geometry and Statistics and Probability 38-47.
   Grade 6 math has a non-calculator segment, then a calculator segment; an embedded calculator is offered on some
   items in later grades (type not stated in what we read).
   ELA: two literary and two informational passages (14-17 items each), 0-3 listening items, 3-5 language items
   (35-37 operational items), and one text-based writing task scored on Organization/Purpose, Evidence/Elaboration and
   Conventions. Our listening clips carry 3 questions each, so grades 3-5 get one clip (3 items, the top of the range)
   and grades 6-8, where we have no clips, get none. Nothing is copied from NH SAS or ClearSight items. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.NH) {
const ST = window.OWL_STATE;
const N = { OA: 'Operations and Algebraic Thinking', NO: 'Numbers and Operations: Base Ten and Fractions', MG: 'Measurement, Data and Geometry',
  RN: 'Ratios, Proportional Relationships and the Number System', EE: 'Expressions and Equations', GS: 'Geometry, Statistics and Probability',
  G: 'Geometry', SP: 'Statistics and Probability', EN: 'Expressions, Equations and the Number System', F: 'Functions' };
const gr = (mix, of) => ({ len: 34, cats: Object.fromEntries(Object.keys(mix).map(k => [k, N[k]])), of, mix });
const E = { OA: 'OA', NBT: 'NO', NF: 'NO', MD: 'MG', G: 'MG' };
const math = ST.mathCC({ nm: 'NH SAS', agency: 'the New Hampshire Department of Education', short: 'NH SAS Math', test: 'New Hampshire NH SAS Mathematics practice', nonMC: .3,
  timeNote: 'untimed practice (NH SAS is not timed)',
  grades: { 3: gr({ OA: 11, NO: 14, MG: 9 }, E), 4: gr({ OA: 9, NO: 16, MG: 9 }, E), 5: gr({ OA: 8, NO: 16, MG: 10 }, E),
    6: gr({ RN: 14, EE: 12, GS: 8 }, { RP: 'RN', NS: 'RN', EE: 'EE', G: 'GS', SP: 'GS' }),
    7: gr({ RN: 9, EE: 8, G: 8, SP: 9 }, { RP: 'RN', NS: 'RN', EE: 'EE', G: 'G', SP: 'SP' }),
    8: gr({ EN: 11, F: 9, GS: 14 }, { EE: 'EN', NS: 'EN', F: 'F', G: 'GS', SP: 'GS' }) },
  tips: { NO: 'Read and compare big numbers, fractions and decimals, and practice adding, subtracting and multiplying them.', MG: 'Measure things at home, tell time, read graphs and look for shapes and angles together.',
    RN: 'Compare unit prices at the store, double or halve recipes, and talk about negative numbers on a thermometer.', GS: 'Find the area of rooms and boxes, and collect data (heights, game scores) to find the mean and median.',
    EN: 'Turn a sentence into an equation and solve it, and estimate square roots.' },
  about: (g, p) => `Built like the New Hampshire NH SAS Grade ${g} math test: ${p.len} questions in the same reporting categories and balance as the official NH SAS blueprint. ${+g <= 5 ? '' : +g === 6 ? 'On test day the first part has no calculator and the second part does, so practice some questions without one. ' : 'On test day a calculator is offered on some questions. '}NH SAS is adaptive and not timed; the state suggests planning about 2 hours 15 minutes, and students take about 60 to 70 minutes on average.` });
math.calc = { 6: 'basic', 7: 'sci', 8: 'sci' };

const isEssay = it => it.type === 'write' && (!!it.essay || !it.solo), isLang = it => it.cat === 'lang' && it.type !== 'write';
const rg = g => { const li = 1, mix = { lit: li ? 15 : 16, inf: li ? 14 : 16, ...(li ? { listen: 3 } : {}), lang: 4, resp: 1 }, len = 37;
  return { len, mix, resp: 1, quota: [{ cat: 'resp', n: 1, from: 30, force: true, test: isEssay }, { cat: 'lang', n: 2, from: 10, force: true, test: isLang }, { cat: 'lang', n: 4, from: 22, force: true, test: isLang }] }; };
const read = ST.readCC({ nm: 'NH SAS', agency: 'the New Hampshire Department of Education', short: 'NH SAS ELA', test: 'New Hampshire NH SAS English Language Arts practice',
  cats: ['lit', 'inf', 'listen', 'lang', 'resp'], names: { lit: 'Reading Literary Text', inf: 'Reading Informational Text', listen: 'Listening', lang: 'Language', resp: 'Writing' },
  essay: true, lang: true, listen: true, timeNote: 'untimed practice (NH SAS is not timed)',
  grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, rg(g)])),
  writeNote: 'On NH SAS, the writing task (an opinion or argument, an informative piece or a narrative) gets two scores from 1 to 6: one for how purposeful, focused, organized and well supported the writing is, and one for conventions and sentence formation. Read it together and check each line.',
  about: (g, p) => `Built like the New Hampshire NH SAS Grade ${g} English language arts test: ${p.len} questions in the same parts and balance as the official NH SAS blueprint. That is about ${p.mix.lit} questions on stories and poems, about ${p.mix.inf} on articles, ${p.mix.listen ? 'one short listening clip with 3 questions (your child presses Play), ' : ''}4 language questions, and one written response to a text. The app does not score the writing; you will see it on the report with a checklist. NH SAS is not timed; the state suggests planning about 2 hours 15 minutes for reading and 2 hours for writing.` });
read.cap = [{ test: it => it.type === 'write', n: 1 }, { test: isLang, n: 4 }, { test: it => it.cat === 'listen', n: 3 }];
read.slack = 1; read.nonMC = .3;
// The clips of 2026-12-30 have four questions. New Hampshire's blueprint has 0 to 3 listening items, so the fourth one is left out here.
read.onTest = (base => function(it, g){ return !/^lrb-\w+-4$/.test(it.id) && (base ? base.call(this, it, g) : true); })(read.onTest);
ST.tests.NH = { ...ST.tests.NH, math, read };
}
