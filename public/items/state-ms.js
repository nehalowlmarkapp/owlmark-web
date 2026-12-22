/* ===== Mississippi: MAAP (Mississippi Academic Assessment Program) Mathematics and English Language Arts, grades 3-8 =====
   Checked 2026-12-21 against the Mississippi Department of Education documents in Nick's folder (97 files): MAAP
   Mathematics Blueprints (August 2026), MAAP ELA Blueprints (October 2026), the Calculator, Ruler, and Protractor
   Policy, the grade 5-8 Mathematics Reference Sheets (August 2026) and the grades 3-5 and 6-EOC writing rubrics.
   Math: one session, 180 minutes. Grades 3-5: 49 questions that count (plus 9 being tried out), 52 points.
   Grades 6-8: 61 that count (plus 10), 65 points. About 75-80% single-answer multiple choice; the rest multi-select,
   two-part and technology-enhanced. Percent of points by reporting category:
     G3 OA 37-46, NBT 12-17, NF 13-19, MD 21-29, G 4-12;   G4 OA 17-25, NBT 21-29, NF 21-29, MD 15-23, G 6-12;
     G5 OA 13-17, NBT 25-33, NF 25-33, MD 13-17, G 12-17;  G6 RP 12-17, NS 26-34, EE 31-38, G 9-14, SP 11-14;
     G7 RP 12-17, NS 15-18, EE 17-23, G 18-25, SP 22-31;   G8 NS 9-14, EE 26-34, F 17-23, G 26-34, SP 9-14.
   Calculator: none in grades 3-5; on ALL questions in grades 6-8: four-function (with square root and percent) in
   grades 6 and 7, scientific in grade 8 (embedded Desmos on DRC INSIGHT, or a handheld of the same kind).
   Ruler: grades 3-8. Protractor: grades 4-8 (required 4-7). Reference sheet: grades 5-8.
   ELA: Session 1 reading, 180 minutes: 40 questions that count (plus 9), 48 points in grades 3-5; 50 that count,
   60 points in grades 6-8. Percent of points: G3-5 Reading Literature 38-46, Reading Informational Texts 38-46,
   Language (vocabulary: word meaning, figurative language, academic words) 15-19; G6-8 Literature 33-40,
   Informational 47-53, Language 12-15. Session 2 writing, 90 minutes: two short writing prompts, 45 minutes and 6
   points each (4 for purpose, organization and evidence, 2 for conventions); opinion/argument, informative or
   narrative, from source texts. No grammar or editing questions; conventions are scored in the writing.
   Our mix is the middle of each range. Nothing is copied. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.MS) {
const ST = window.OWL_STATE, AG = 'the Mississippi Department of Education';
const DN = { OA: 'Operations and Algebraic Thinking', NBT: 'Number and Operations in Base Ten', NF: 'Number and Operations: Fractions', MD: 'Measurement and Data', G: 'Geometry',
  RP: 'Ratios and Proportional Relationships', NS: 'The Number System', EE: 'Expressions and Equations', SP: 'Statistics and Probability', F: 'Functions' };
const gr = mix => { const ks = Object.keys(mix); return { len: Object.values(mix).reduce((a, b) => a + b, 0), minutes: 180,
  cats: Object.fromEntries(ks.map(k => [k, DN[k]])), mix, of: Object.fromEntries(ks.map(k => [k, k])) }; };
const math = ST.mathCC({ nm: 'MAAP', agency: AG, short: 'MAAP Math', test: 'Mississippi MAAP Mathematics practice', nonMC: .22,
  grades: { 3: gr({ OA: 19, NBT: 7, NF: 8, MD: 12, G: 3 }), 4: gr({ OA: 10, NBT: 12, NF: 13, MD: 10, G: 4 }), 5: gr({ OA: 7, NBT: 14, NF: 14, MD: 8, G: 6 }),
    6: gr({ RP: 10, NS: 18, EE: 20, G: 6, SP: 7 }), 7: gr({ RP: 9, NS: 10, EE: 13, G: 14, SP: 15 }), 8: gr({ NS: 6, EE: 18, F: 13, G: 18, SP: 6 }) },
  about: (g, p) => `Built like the Mississippi MAAP Grade ${g} math test: ${p.len} questions, the number that count on test day (the real test adds ${+g <= 5 ? 9 : 10} more that are being tried out), in the balance of the state blueprint. About one question in five needs more than one choice or a typed answer, as on MAAP. ${+g <= 5 ? 'There is no calculator in this grade, as on test day.' : `The ${+g === 8 ? 'scientific' : 'four-function'} calculator is available on every question, as on test day.`}${+g >= 5 ? ' The reference sheet has the same formulas and conversions as Mississippi\'s.' : ''} The timer is set to ${p.minutes} minutes, like test day.` });
math.calc = { 6: 'basic', 7: 'basic', 8: 'sci' };
const C5 = [['Length', [['1 mile', '5,280 feet = 1,760 yards']]], ['Weight', [['1 pound', '16 ounces'], ['1 ton', '2,000 pounds']]],
  ['Liquid volume', [['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 liter', '1,000 cubic centimeters']]]];
const C6 = [['Length', [['1 inch', '2.54 centimeters'], ['1 meter', '39.37 inches'], ['1 mile', '5,280 feet = 1,760 yards'], ['1 mile', '1.609 kilometers'], ['1 kilometer', '0.62 miles']]],
  ['Weight and mass', [['1 pound', '16 ounces'], ['1 pound', '0.454 kilograms'], ['1 kilogram', '2.2 pounds'], ['1 ton', '2,000 pounds']]],
  ['Liquid volume', [['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts'], ['1 gallon', '3.785 liters'], ['1 liter', '0.264 gallons'], ['1 liter', '1,000 cubic centimeters']]]];
const A78 = ['Area and circumference', [['Triangle', 'A = ½bh'], ['Parallelogram', 'A = bh'], ['Circle', 'A = πr² and C = πd or C = 2πr']]];
math.ref = g => +g === 5 ? [['Volume', [['Right rectangular prism', 'V = l × w × h or V = B × h']]], ...C5]
  : +g === 6 ? [['Area', [['Triangle', 'A = ½bh']]], ['Volume', [['Right rectangular prism', 'V = lwh or V = Bh']]], ...C6]
  : +g === 7 ? [A78, ['Volume', [['General prism', 'V = Bh'], ['General pyramid', 'V = ⅓Bh']]], ...C6]
  : +g === 8 ? [A78, ['Volume', [['General prism', 'V = Bh'], ['Cylinder', 'V = πr²h'], ['Sphere', 'V = 4⁄3πr³'], ['Cone', 'V = ⅓πr²h'], ['General pyramid', 'V = ⅓Bh']]], ['General formulas', [['Pythagorean theorem', 'a² + b² = c²']]], ...C6] : [];
math.refNote = 'the Mississippi MAAP reference sheet for this grade';

const isEssay = it => it.type === 'write', isLang = it => it.cat === 'lang' && it.type !== 'write';
const rg = g => { const mix = g <= 5 ? { lit: 17, inf: 16, voc: 7, resp: 2 } : { lit: 18, inf: 25, voc: 7, resp: 2 }, len = g <= 5 ? 42 : 52;
  return { len, minutes: 270, mix, resp: 2, quota: [{ cat: 'resp', n: 1, from: len - 15, force: true, test: isEssay }, { cat: 'resp', n: 2, from: len - 8, force: true, test: isEssay }] }; };
const read = ST.readCC({ nm: 'MAAP', agency: AG, short: 'MAAP ELA', test: 'Mississippi MAAP English Language Arts practice',
  cats: ['lit', 'inf', 'voc', 'resp'], names: { lit: 'Reading Literature', inf: 'Reading Informational Texts', voc: 'Language (vocabulary)', resp: 'Writing' },
  essay: () => 2, grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, rg(g)])),
  writeNote: 'On MAAP, each short writing response is scored by trained readers for 6 points: 4 for purpose, organization and evidence from the texts, and 2 for conventions (grammar, capitals, punctuation and spelling). Read the answer together and check each line.',
  about: (g, p) => `Built like the Mississippi MAAP Grade ${g} English language arts test: ${p.len} questions in all. ${p.len - 2} are reading questions, the number that count on test day, in the balance of the state blueprint (stories and poems, articles, and vocabulary; our passages carry a few more vocabulary questions than MAAP does), and 2 are short writing prompts. On test day the writing is a separate session of 90 minutes, 45 for each prompt, and each response is worth 6 points. The app does not score the writing; you will see it on the report with a checklist. MAAP has no separate grammar questions: grammar and spelling are scored inside the writing. The timer is set to ${p.minutes} minutes, like test day: 180 for reading and 90 for writing.` });
for (const g of [3, 4, 5, 6, 7, 8]) read.grades[g].cap = [{ test: isEssay, n: 2 }, { test: isLang, n: 0 }];
read.slack = 1; read.nonMC = .22;
ST.tests.MS = { ...ST.tests.MS, math, read };
}
