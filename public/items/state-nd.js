/* ===== North Dakota: ND A+ Mathematics and English Language Arts, grades 3-8 =====
   Checked 2026-12-20 against the ND A+ summative resources (ndaplus.mypearsonsupport.com, Pearson for the North Dakota
   Department of Public Instruction): "ND A+ Math Computer Adaptive Blueprints" (updated 11/2026), "ND A+ ELA Grades
   3-8, 10 Blueprints", the 2026 Summative Test Administration Manual and the summative writing rubrics.
   Math: 38 items every grade, adaptive. Reporting categories (share of test):
     G3 Number and Operations 31-32%, Algebraic Reasoning 28-29, Geometry and Measurement 23-24, Data, Probability
     and Statistics 15-16;  G4-5 42-43 / 23-24 / 18-19 / 15-16;  G6 23-24 / 39-40 / 15-16 / 21-22;
     G7 21-22 / 39-40 / 18-19 / 21-22;  G8 18-19 / 39-40 / 23-24 / 18-19.
   Calculators: none in grades 3-5; grades 6-8 none on Number and Operations, allowed elsewhere (grade 6 four- or
   five-function, grade 7 moving to scientific, grade 8 scientific). Formula sheet grades 4-8.
   ELA: 46 points in grades 3-5 (Reading Comprehension 43-44%, Text Analysis 30-31%, Writing 26-27%), 50 points in
   grades 6-8 (32-33% / 40-41% / 27-28%). The blueprint gives points, not question counts. Writing is its own test:
   two passages, each with a short essay scored on an 8-point rubric (Purpose and Organization, Evidence and
   Elaboration, Conventions); genres opinion or argument, informative, narrative.
   The tests are untimed (2025 averages: reading 63-78 minutes, writing 78-98, math 59-78).
   Reading lengths here are our estimate from the points; the about text says "about". Nothing is copied from ND A+. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.ND) {
const ST = window.OWL_STATE;
const CN = { n: 'Number and Operations', a: 'Algebraic Reasoning', g: 'Geometry and Measurement', d: 'Data, Probability and Statistics' };
const gr = (mix, of) => ({ len: 38, cats: CN, mix, of });
const E = { NBT: 'n', NF: 'n', OA: 'a', MD: 'g', G: 'g' };
const ccOf = (it, g) => {
  if (it.align && it.align.CCSS) return String(it.align.CCSS).split(',')[0].trim();
  const T = window.OWL_TOPICS, C = window.OWL_CCSS; if (!T || !C || !T[g] || !C[g]) return '';
  const t = T[g].find(x => T.match(x, it)), e = t && C[g][t.id]; return (e && e.cc[0]) || '';
};
const MEMO = {};
// Grades 3-5: data questions (graphs and line plots) are their own category. Grade 8: exponents and scientific notation count as Number and Operations.
const ndCat = (it, g) => { const k = g + ':' + it.id; if (k in MEMO) return MEMO[k];
  const m = /^\d\.([A-Z]+)\.([A-Z])/.exec(ccOf(it, String(g)));
  return MEMO[k] = !m ? null : +g <= 5 && m[1] === 'MD' && m[2] === 'B' ? 'd' : +g === 8 && m[1] === 'EE' && m[2] === 'A' ? 'n' : null; };
// Average minutes in spring 2025 for grades 3 to 8 (2026 Test Administration Manual, section 3.1); the tests have no time limit.
const AVG = { math: [59, 67, 78, 71, 65, 61], read: [70, 67, 70, 78, 64, 63], write: [93, 98, 90, 95, 79, 78] };
const ndTime = (t, say) => Object.entries(t.grades).forEach(([g, G]) => { G.timeNote = `no time limit, like test day (${say(g - 3)})`; });
const math = ST.mathCC({ nm: 'ND A+', agency: 'the North Dakota Department of Public Instruction', short: 'ND A+ Math', test: 'North Dakota ND A+ Mathematics practice', nonMC: .3, catFn: ndCat,
  timeNote: 'untimed practice (ND A+ is not timed)',
  grades: { 3: gr({ n: 12, a: 11, g: 9, d: 6 }, E), 4: gr({ n: 16, a: 9, g: 7, d: 6 }, E), 5: gr({ n: 16, a: 9, g: 7, d: 6 }, E),
    6: gr({ n: 9, a: 15, g: 6, d: 8 }, { NS: 'n', RP: 'a', EE: 'a', G: 'g', SP: 'd' }), 7: gr({ n: 8, a: 15, g: 7, d: 8 }, { NS: 'n', RP: 'a', EE: 'a', G: 'g', SP: 'd' }),
    8: gr({ n: 7, a: 15, g: 9, d: 7 }, { NS: 'n', EE: 'a', F: 'a', G: 'g', SP: 'd' }) },
  tips: { n: 'Read and compare big numbers, fractions and decimals, and practice facts a few minutes a day.', a: 'Turn everyday moments into "missing number" problems and, in middle school, into equations.',
    g: 'Measure things at home and find the perimeter, area or volume of rooms and boxes.', d: 'Read graphs in the news together and collect your own data (heights, game scores).' },
  about: (g, p) => `Built like the North Dakota ND A+ Grade ${g} math test: ${p.len} questions in the four reporting categories of the official ND A+ blueprint, in the same balance. ${+g <= 5 ? 'Calculators are not used in this grade.' : 'On test day the number and operations questions do not allow a calculator and the rest do, so practice some without one.'} ND A+ is adaptive and not timed; most students take about an hour. Our questions are matched to the North Dakota categories by skill.` });
math.calc = { 6: 'basic', 7: 'sci', 8: 'sci' };

const isEssay = it => it.type === 'write' && (!!it.essay || !it.solo);
const num = it => { const m = /R[LI]\.\d+\.(\d+)/.exec((it.align && it.align.CCSS) || ''); return m ? +m[1] : 0; };
const rg = (rc, ta) => { const len = rc + ta + 2; return { len, mix: { rc, ta, resp: 2 }, resp: 2,
  quota: [{ cat: 'resp', n: 1, from: Math.round(len * .45), force: true, test: isEssay }, { cat: 'resp', n: 2, from: len - 9, force: true, test: isEssay }] }; };
const read = ST.readCC({ nm: 'ND A+', agency: 'the North Dakota Department of Public Instruction', short: 'ND A+ ELA', test: 'North Dakota ND A+ English Language Arts practice',
  cats: ['rc', 'ta', 'resp'], names: { rc: 'Reading Comprehension', ta: 'Text Analysis', resp: 'Writing' }, essay: true,
  timeNote: 'untimed practice (ND A+ is not timed)',
  grades: { 3: rg(17, 12), 4: rg(17, 12), 5: rg(17, 12), 6: rg(14, 17), 7: rg(14, 17), 8: rg(14, 17) },
  writeNote: 'On ND A+, each short essay is scored on an 8-point rubric: purpose and organization, evidence and elaboration, and conventions. Read it together and check each line.',
  tips: { rc: 'After reading, ask "What happened, and why? What is the main idea? Which sentence proves it?"', ta: 'Talk about why the author chose a word, a heading or a point of view, and compare two texts on the same topic.' },
  about: (g, p) => `Built like the North Dakota ND A+ Grade ${g} English language arts test: about ${p.len - 2} reading questions in the two reading categories of the official blueprint (reading comprehension and text analysis), in the same balance, plus two short essays about texts, as on the ND A+ writing test. The state publishes points, not question counts, so the reading length is approximate. The app does not score the essays; you will see them on the report with a checklist. ND A+ is not timed.` });
read.cat = it => it.type === 'write' ? 'resp' : num(it) >= 4 ? 'ta' : 'rc';
read.slack = 1;
ndTime(math, i => `the average in 2025 was ${AVG.math[i]} minutes`); ndTime(read, i => `the averages in 2025 were ${AVG.read[i]} minutes for reading and ${AVG.write[i]} for writing`);
ST.tests.ND = { ...ST.tests.ND, math, read };
}
