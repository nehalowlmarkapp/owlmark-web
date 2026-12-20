/* ===== Utah: RISE Mathematics and English Language Arts, grades 3-8 =====
   Checked 2026-12-20 against files Nick downloaded from utahrise.org/resources (Utah State Board of Education):
   "Utah RISE Mathematics Blueprint", "Utah RISE English Language Arts Grades 3-5 / 6-8 Blueprints", the RISE Test
   Administration Manual 2026-2027, the RISE Calculator Manual 2026-2027 and the RISE writing rubrics.
   Math: 45 operational items in grade 3, 50 in grades 4-8 (adaptive). Domain shares (min-max):
     G3 OA 29-38, NBT 18-22, NF 27-31, MD/G 18-22;  G4 OA 18-22, NBT 28-32, NF 28-32, MD/G 16-22;
     G5 OA 16-20, NBT 30-36, NF 28-34, MD/G 18-22;  G6 RP 28-32, NS 18-22, EE 28-34, G/SP 16-20;
     G7 RP 22-26, EE 16-20, NS 18-22, G 18-22, SP 18-22;  G8 F 20-24, EE 20-24, G/NS 34-40, SP 16-20.
   Calculators: none in grades 3-5; grade 6 an onscreen four-function calculator in the second segment only;
   grades 7-8 a scientific calculator on all items.
   ELA (design since 2025): reading only. Three reading passages with 20-24 standalone items plus one "cluster"
   (a passage with multi-part interactions, 12-15 scoring assertions); literature and informational text (each 6-17
   items in grades 3-5; informational 7-18 and literature 5-16 in grades 6-8). Speaking and listening and the editing
   (conventions) tasks are no longer on the test. Writing is a separate RISE test in grades 5 and 8 only: one on-demand
   argument or informative essay, scored 1-6 (4 = meeting the grade-level standard) plus conventions 1-3 (2 = meeting).
   RISE is not timed. Our questions are original; nothing is copied from RISE training tests or benchmark modules. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.UT) {
const ST = window.OWL_STATE;
const N = { OA: 'Operations and Algebraic Thinking', NBT: 'Number and Operations in Base Ten', NF: 'Number and Operations: Fractions', MDG: 'Measurement, Data and Geometry',
  RP: 'Ratios and Proportional Relationships', NS: 'The Number System', EE: 'Expressions and Equations', GSP: 'Geometry, Statistics and Probability',
  G: 'Geometry', SP: 'Statistics and Probability', F: 'Functions', GNS: 'Geometry and The Number System' };
const gr = (mix, of) => ({ len: Object.values(mix).reduce((a, b) => a + b, 0), cats: Object.fromEntries(Object.keys(mix).map(k => [k, N[k]])), of, mix });
const E = { OA: 'OA', NBT: 'NBT', NF: 'NF', MD: 'MDG', G: 'MDG' };
const math = ST.mathCC({ nm: 'RISE', agency: 'the Utah State Board of Education', short: 'RISE Math', test: 'Utah RISE Mathematics practice', nonMC: .3,
  timeNote: 'untimed practice (RISE is not timed)',
  grades: { 3: gr({ OA: 15, NBT: 9, NF: 13, MDG: 8 }, E), 4: gr({ OA: 10, NBT: 15, NF: 15, MDG: 10 }, E), 5: gr({ OA: 9, NBT: 16, NF: 15, MDG: 10 }, E),
    6: gr({ RP: 15, NS: 10, EE: 16, GSP: 9 }, { RP: 'RP', NS: 'NS', EE: 'EE', G: 'GSP', SP: 'GSP' }),
    7: gr({ RP: 12, EE: 9, NS: 10, G: 10, SP: 9 }, { RP: 'RP', EE: 'EE', NS: 'NS', G: 'G', SP: 'SP' }),
    8: gr({ F: 11, EE: 11, GNS: 19, SP: 9 }, { F: 'F', EE: 'EE', G: 'GNS', NS: 'GNS', SP: 'SP' }) },
  tips: { MDG: 'Measure things at home, tell time, read graphs and look for shapes and angles together.', GSP: 'Find the area of rooms and boxes, and collect data (heights, game scores) to find the mean and median.',
    GNS: 'Use the Pythagorean theorem on real right triangles (a ladder against a wall) and estimate square roots.' },
  about: (g, p) => `Built like the Utah RISE Grade ${g} math test: ${p.len} questions in the same reporting domains and balance as the official RISE Mathematics Blueprint. ${+g <= 5 ? 'Calculators are not allowed in this grade.' : +g === 6 ? 'On test day a basic calculator is offered only in the second part of the test, so practice some questions without it.' : 'A scientific calculator is allowed, as on test day.'} RISE is adaptive and not timed, so this practice is untimed too.` });
math.calc = { 6: 'basic', 7: 'sci', 8: 'sci' };

const isEssay = it => it.type === 'write' && (!!it.essay || !it.solo);
const rg = (g, lit, inf) => { const es = g === 5 || g === 8 ? 1 : 0, len = lit + inf + es;
  return { len, mix: { lit, inf, ...(es ? { resp: 1 } : {}) }, ...(es ? { resp: 1, quota: [{ cat: 'resp', n: 1, from: len - 2, force: true, test: isEssay }] } : {}) }; };
const read = ST.readCC({ nm: 'RISE', agency: 'the Utah State Board of Education', short: 'RISE ELA', test: 'Utah RISE English Language Arts practice',
  cats: ['lit', 'inf', 'resp'], names: { lit: 'Reading: Literature', inf: 'Reading: Informational Text', resp: 'Writing' },
  essay: g => +g === 5 || +g === 8, timeNote: 'untimed practice (RISE is not timed)',
  grades: { 3: rg(3, 14, 14), 4: rg(4, 14, 14), 5: rg(5, 14, 14), 6: rg(6, 13, 15), 7: rg(7, 13, 15), 8: rg(8, 13, 15) },
  writeNote: 'On the RISE writing test, trained readers score the essay from 1 to 6 for its claim or main idea, organization, evidence and explanation (4 means meeting the grade-level standard), and from 1 to 3 for conventions (2 means meeting the standard). Read it together and check each line.',
  about: (g, p) => `Built like the Utah RISE Grade ${g} English language arts test, which has been a reading test since 2025: stories and articles with about ${p.len - (p.mix.resp || 0)} questions. On the real test that is three passages with 20 to 24 questions, plus one passage with multi-part tasks; here every passage has regular and two-part questions. Editing and listening tasks are no longer on RISE, so they are not here.${p.mix.resp ? ` Grade ${g} also takes a separate RISE writing test, so this practice ends with one essay. The app does not score it; you will see it on the report with a checklist.` : ''} RISE is not timed, so this practice is untimed too.` });
read.nonMC = .3;
ST.tests.UT = { ...ST.tests.UT, math, read };
}
