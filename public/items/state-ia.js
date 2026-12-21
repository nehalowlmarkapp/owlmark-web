/* ===== Iowa: Iowa LEAD Mathematics and English Language Arts, grades 3-8 =====
   Checked 2026-12-21 against files Nick downloaded from the Iowa test-prep site (ia.mypearsonsupport.com/test-prep):
   "Iowa LEAD Mathematics Blueprints (2027)", "Iowa LEAD English Language Arts Blueprints (2027)", the Iowa LEAD 2027
   mathematics formula sheet for grades 6-8, the Iowa LEAD writing checklists and rubrics, and the posted practice tests
   with their alignment tables.
   Math domain shares (min-max %):
     G3 NBT 10-14, NF 14-19, OA 38-43, G 10-12, MD 19-24;   G4 NBT 20-25, NF 27-32, OA 23-27, G 9-14, MD 16-20;
     G5 NBT 30-34, NF 30-34, OA 11-15, G 11-15, MD 15-19;   G6 NS 18-22, RP 20-25, EE 33-37, G 10-14, SP 10-14;
     G7 NS 19-25, RP 21-27, EE 25-29, G 15-19, SP 10-13;    G8 NS 7-11, F 20-24, EE 30-33, G 17-20, SP 7-17.
   ELA: Reading = Key Ideas and Details 40-60, Craft and Structure 30-45, Integration of Knowledge and Ideas 7-20.
   Language/Writing = conventions and knowledge of language 35-50, text types and purposes 20-35, vocabulary 5-15,
   production of writing 5-15, research 5-15; every Language/Writing test includes one extended essay written from
   short source texts with a writing checklist.
   Reading practice tests (grades 3-8): 17-20 questions on about three passages, roughly 80% four-choice, 1-3
   technology questions and 1-2 written answers scored 0-2 (main idea or claim plus details from the passage).
   The practice tests run in two stages (a student must answer each question to move on and cannot go back to an
   earlier stage), offer an online calculator in every grade and a formula sheet in grades 6-8.
   NOT in the files: the number of questions and the testing time of the operational test. Lengths here (40 math,
   38 ELA) stay our estimate and the about text says so. Our questions are original; nothing is copied. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.IA) {
const ST = window.OWL_STATE;
const N = { NBT: 'Number and Operations in Base Ten', NF: 'Number and Operations: Fractions', OA: 'Operations and Algebraic Thinking', G: 'Geometry', MD: 'Measurement and Data',
  NS: 'The Number System', RP: 'Ratios and Proportional Relationships', EE: 'Expressions and Equations', SP: 'Statistics and Probability', F: 'Functions' };
const gr = mix => ({ len: Object.values(mix).reduce((a, b) => a + b, 0), cats: Object.fromEntries(Object.keys(mix).map(k => [k, N[k]])), of: Object.fromEntries(Object.keys(mix).map(k => [k, k])), mix });
const math = ST.mathCC({ nm: 'LEAD', agency: 'the Iowa Department of Education', short: 'LEAD Math', test: 'Iowa LEAD Mathematics practice', nonMC: .2,
  timeNote: 'untimed practice',
  grades: { 3: gr({ NBT: 5, NF: 7, OA: 16, G: 4, MD: 8 }), 4: gr({ NBT: 8, NF: 11, OA: 10, G: 4, MD: 7 }), 5: gr({ NBT: 12, NF: 12, OA: 5, G: 5, MD: 6 }),
    6: gr({ NS: 8, RP: 9, EE: 14, G: 5, SP: 4 }), 7: gr({ NS: 9, RP: 9, EE: 11, G: 7, SP: 4 }), 8: gr({ NS: 4, F: 9, EE: 13, G: 8, SP: 6 }) },
  about: (g, p) => `Built like the Iowa LEAD Grade ${g} math test: about ${p.len} questions in the five domains of the official Iowa LEAD Mathematics Blueprint, in the same balance. Iowa has not published how many questions the new test has or how long it takes, so the length is our estimate and this practice is untimed. The state's practice tests offer an on-screen calculator${+g >= 6 ? ' and a formula sheet, so both are' : ', so one is'} here too. On test day the test comes in two stages, and your child must answer each question before moving on.` });
math.calc = { 3: 'basic', 4: 'basic', 5: 'basic', 6: 'basic', 7: 'sci', 8: 'sci' };
const AREA = [['Triangle', 'A = ½bh'], ['Parallelogram', 'A = bh'], ['Trapezoid', 'A = ½(b₁ + b₂)h'], ['Circle', 'C = 2πr and A = πr²']];
const SHEET = [['Area and circumference', AREA], ['Volume', [['Prism or cylinder', 'V = Bh'], ['Pyramid or cone', 'V = ⅓Bh'], ['Sphere', 'V = 4⁄3πr³']]],
  ['Distance, rate and time', [['Distance', 'd = rt']]], ['Pythagorean theorem', [['Right triangle with sides a, b and c', 'a² + b² = c²']]],
  ['Length', [['1 yard', '3 feet'], ['1 mile', '5,280 feet'], ['1 meter', '100 centimeters'], ['1 meter', '1,000 millimeters'], ['1 kilometer', '1,000 meters']]],
  ['Capacity, weight and mass', [['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 liter', '1,000 milliliters'], ['1 pound', '16 ounces'], ['1 gram', '1,000 milligrams'], ['1 kilogram', '1,000 grams']]]];
math.ref = g => +g >= 6 ? SHEET : []; math.refNote = 'the Iowa LEAD formula sheet for grades 6 to 8';

const isEssay = it => it.type === 'write' && (!!it.essay || !it.solo), isSR = it => it.type === 'write' && !isEssay(it), // short written answers about a passage
  isVoc = it => /\bL\.\d+\.[456]/.test((it.align && it.align.CCSS) || ''),
  isLW = it => it.cat === 'lw' && it.type !== 'write' && !isVoc(it); // draft and grammar questions (vocabulary questions ride with passages)
const num = it => { const m = /R[LI]\.\d+\.(\d+)/.exec((it.align && it.align.CCSS) || ''); return m ? +m[1] : 0; };
const rg = () => { const mix = { kid: 14, cs: 7, iki: 2, lw: 12, resp: 3 }, len = 38; // passages carry mixed questions, so the targets lean to key ideas to land near 50 / 35 / 15
  return { len, mix, resp: 3, quota: [{ cat: 'resp', n: 1, from: 9, force: true, test: isSR }, { cat: 'resp', n: 2, from: 22, force: true, test: isSR }, { cat: 'resp', n: 1, from: len - 11, force: true, test: isEssay }, { cat: 'lw', n: 5, from: 14, force: true, test: isLW }, { cat: 'lw', n: 9, from: 27, force: true, test: isLW }] }; };
const read = ST.readCC({ nm: 'LEAD', agency: 'the Iowa Department of Education', short: 'LEAD ELA', test: 'Iowa LEAD English Language Arts practice',
  cats: ['kid', 'cs', 'iki', 'lw', 'resp'], names: { kid: 'Reading: Key Ideas and Details', cs: 'Reading: Craft and Structure', iki: 'Reading: Integration of Knowledge and Ideas', lw: 'Language and Writing', resp: 'Writing: essay' },
  essay: true, sr: true, lang: true, timeNote: 'untimed practice',
  grades: { 3: rg(), 4: rg(), 5: rg(), 6: rg(), 7: rg(), 8: rg() },
  writeNote: 'On Iowa LEAD, the essay is written from short texts the student is given, and the writing checklist asks for clear main ideas, details from the texts, an opening and a closing, linking words, strong words and a check for mistakes. Read it together and check each line.',
  tips: { kid: 'After reading, ask "What happened, and why? What is the main idea? Which sentence proves it?"', cs: 'Talk about why the author chose a word, a heading or a point of view.',
    iki: 'Compare two texts on the same topic, and ask which reasons and pictures support the author\'s point.', lw: 'Read a short draft together and fix one thing at a time: a run-on sentence, a missing comma, a weak word.' },
  about: (g, p) => `Built like the Iowa LEAD Grade ${g} English language arts tests, which are a Reading test and a Language/Writing test: about ${p.mix.kid + p.mix.cs + p.mix.iki} reading questions in the three reading areas of the official Iowa LEAD blueprint (key ideas and details, craft and structure, integration of knowledge and ideas), about ${p.mix.lw} language and writing questions (grammar, punctuation and word meaning), two short written answers about a passage (worth 2 points each on the state's practice test) and one essay, as on test day. Iowa has not published how many questions the new tests have or how long they take, so the length is our estimate and this practice is untimed. The app does not score the written answers; you will see them on the report with a checklist.` });
const baseCat = read.cat;
read.cat = function(it, g){ if (it.type === 'write') return 'resp'; if (baseCat.call(this, it, g) === 'resp') return 'lw'; // draft and grammar questions
  const n = num(it); // vocabulary questions without a reading standard belong to Language/Writing in the Iowa blueprint (Vocabulary Acquisition and Use)
  return n >= 7 ? 'iki' : n >= 4 ? 'cs' : n >= 1 ? 'kid' : isVoc(it) || it.cat === 'voc' ? 'lw' : 'kid'; };
for (const gr of Object.values(read.grades)) gr.cap = [{ test: it => it.type === 'write', n: 3 }, { test: isSR, n: 2 }, { test: isEssay, n: 1 }, { test: isLW, n: 9 }]; // grade-level caps win over subject-level ones
read.slack = 1;
ST.tests.IA = { ...ST.tests.IA, math, read };
}
