/* ===== Arkansas: ATLAS Mathematics and English Language Arts, grades 3-8 =====
   Checked 2026-12-20 against the Arkansas Department of Education "Interim and Summative Blueprint, Arkansas Math
   Standards" (updated July 28, 2025) and "Interim and Summative Blueprint, Arkansas ELA Standards" (updated August 31,
   2026), both linked from the DESE "3-HS ATLAS Content Assessments" page.
   Math: 35 items, estimated 60-70 minutes, every grade. Reporting categories (items min-max):
     G3 Number & Place Value 12-14, Computation & Algebraic Reasoning 11-13, Geometry & Measurement / Data 10-12;
     G4 11-13 / 12-14 / 10-12;  G5 10-12 / 12-14 / 10-12;
     G6 Number Concepts & Computations 12-14 (non-calculator), Proportional Relationships & Algebra 13-15
        (non-calculator), Geometry & Measurement / Statistics & Probability 10 (calculator);
     G7 10-12 / 12-14 / 10-12;  G8 Number Concepts & Computations / Algebra 10-12, Functions 10-12, Geometry &
        Measurement / Statistics & Probability 12-14.
   ELA, every grade 3-8: Reading: Fundamentals & Vocabulary 11, Reading: Literary Text 11, Reading: Informational
   Text 11 (each 27%), Language editing tasks 6-8, and 1 text-based writing item (Writing & Language 19%), scored on
   Production and Style, and Conventions and Structure. Reading & Language 40-42 operational items, estimated 45-50
   minutes; Writing estimated 50-60 minutes. Literary and informational reading each have one single passage and one
   paired passage.
   Our question bank is tagged by Common Core domain, so each Arkansas category takes the domains closest to it (see
   CAT below). The calculator type in grades 7-8 is not stated in the blueprint. Nothing is copied from ATLAS items. */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.readCC && window.OWL_STATE.tests.AR) {
const ST = window.OWL_STATE;
const N35 = { n: 'Number and Place Value', c: 'Computation and Algebraic Reasoning', g: 'Geometry, Measurement and Data' };
const N67 = { n: 'Number Concepts and Computations', p: 'Proportional Relationships and Algebra', g: 'Geometry, Measurement, Statistics and Probability' };
const N8 = { n: 'Number Concepts, Computations and Algebra', f: 'Functions', g: 'Geometry, Measurement, Statistics and Probability' };
const gr = (cats, mix, of) => ({ len: 35, minutes: 70, cats, mix, of });
const EK = { CC: 'n', NBT: 'n', NF: 'n', OA: 'c', MD: 'g', G: 'g' };
const E = { NBT: 'n', NF: 'n', OA: 'c', MD: 'g', G: 'g' }, M = { NS: 'n', RP: 'p', EE: 'p', G: 'g', SP: 'g' };
// Grade 4: place value and comparing fractions and decimals are "Number"; multi-digit and fraction operations are "Computation".
const ccOf = (it, g) => {
  if (it.align && it.align.CCSS) return String(it.align.CCSS).split(',')[0].trim();
  const T = window.OWL_TOPICS, C = window.OWL_CCSS; if (!T || !C || !T[g] || !C[g]) return '';
  const t = T[g].find(x => T.match(x, it)), e = t && C[g][t.id]; return (e && e.cc[0]) || '';
};
const MEMO = {};
const arCat = (it, g) => { if (+g !== 4) return null; const k = it.id; if (k in MEMO) return MEMO[k];
  const m = /^\d\.([A-Z]+)\.([A-Z])/.exec(ccOf(it, String(g))); return MEMO[k] = m && ((m[1] === 'NBT' && m[2] === 'B') || (m[1] === 'NF' && m[2] === 'B')) ? 'c' : null; };
const math = ST.mathCC({ nm: 'ATLAS', agency: 'the Arkansas Department of Education', short: 'ATLAS Math', test: 'Arkansas ATLAS Mathematics practice', nonMC: .3, catFn: arCat,
  // K-2 (added 2026-12-21; ADE "ATLAS K-2 Assessment Blueprints", Arkansas Mathematics Standards 2023, dated Aug 5 2024): the full
  // assessments have 32 items in kindergarten and grade 1 and 35 in grade 2 (the beginning-of-year screener has 20), about 10-12 per
  // reporting category (11-13 for Geometry, Measurement and Data in grade 2). The blueprint gives no testing time.
  grades: { K: { len: 32, cats: N35, mix: { n: 11, c: 10, g: 11 }, of: EK }, 1: { len: 32, cats: N35, mix: { n: 11, c: 10, g: 11 }, of: EK }, 2: { len: 35, cats: N35, mix: { n: 11, c: 12, g: 12 }, of: EK },
    3: gr(N35, { n: 13, c: 12, g: 10 }, E), 4: gr(N35, { n: 11, c: 13, g: 11 }, E), 5: gr(N35, { n: 11, c: 13, g: 11 }, E),
    6: gr(N67, { n: 12, p: 13, g: 10 }, M), 7: gr(N67, { n: 11, p: 13, g: 11 }, M),
    8: gr(N8, { n: 11, f: 11, g: 13 }, { NS: 'n', EE: 'n', F: 'f', G: 'g', SP: 'g' }) },
  tips: { n: 'Read big numbers, fractions and decimals aloud and put them in order on a number line.', c: 'Practice facts a few minutes a day and turn everyday moments into "missing number" problems.',
    p: 'Compare unit prices at the store, double or halve recipes, and turn a sentence into an equation.', f: 'Make a table for a weekly allowance, graph it, and talk about how fast it grows.',
    g: 'Measure, find areas of rooms, read graphs, and collect data (heights, game scores) together.' },
  about: (g, p) => !p.minutes ? `Built like the Arkansas ATLAS ${g === 'K' ? 'Kindergarten' : 'Grade ' + g} math assessment: ${p.len} questions in the three reporting categories of the official Arkansas K-2 blueprint, in the same balance. The owl reads each question aloud. This practice is untimed. Our questions are matched to the Arkansas categories by skill.` : `Built like the Arkansas ATLAS Grade ${g} math test: ${p.len} questions in the three reporting categories of the official Arkansas blueprint, in the same balance. ${+g <= 5 ? '' : +g === 6 ? 'On test day a calculator is offered only in the geometry, measurement and statistics part, so practice the rest without one. ' : ''}The state estimates 60 to 70 minutes for this test, so the timer is set to ${p.minutes} minutes. Our questions are matched to the Arkansas categories by skill.` });
math.calc = { 6: 'basic', 7: 'sci', 8: 'sci' };

const isEssay = it => it.type === 'write' && (!!it.essay || !it.solo);
const isLang = it => it.cat === 'lang' && it.type !== 'write';
const rg = () => ({ len: 41, minutes: 110, mix: { voc: 11, lit: 11, inf: 11, lang: 7, resp: 1 }, resp: 1, quota: [{ cat: 'resp', n: 1, from: 33, force: true, test: isEssay }, { cat: 'lang', n: 3, from: 8, force: true, test: isLang }, { cat: 'lang', n: 5, from: 18, force: true, test: isLang }, { cat: 'lang', n: 7, from: 27, force: true, test: isLang }] });
const read = ST.readCC({ nm: 'ATLAS', agency: 'the Arkansas Department of Education', short: 'ATLAS ELA', test: 'Arkansas ATLAS English Language Arts practice',
  cats: ['voc', 'lit', 'inf', 'lang', 'resp'], names: { voc: 'Reading: Fundamentals and Vocabulary', lit: 'Reading: Literary Text', inf: 'Reading: Informational Text', lang: 'Language: Editing', resp: 'Writing' },
  essay: true, lang: true, voc: true,
  grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, rg()])),
  writeNote: 'On ATLAS, the text-based writing is scored in two areas: Production and Style, and Conventions and Structure. Read it together and check each line.',
  about: (g, p) => `Built like the Arkansas ATLAS Grade ${g} English language arts test: ${p.len} questions in the categories of the official Arkansas blueprint. That is 11 on vocabulary and reading fundamentals, 11 on stories and poems, 11 on articles, 7 editing questions, and one written response to a text at the end. The app does not score the writing; you will see it on the report with a checklist. The state estimates 45 to 50 minutes for reading and language and 50 to 60 minutes for writing, so the timer is set to ${p.minutes} minutes.` });
for (const g of Object.keys(read.grades)) read.grades[g].minutes = 110;

/* ===== ATLAS K-2 literacy (added 2026-12-25) =====
   ADE "ATLAS K-2 Assessment Blueprints", English Language Arts Standards 2023, dated Aug 5 2024. Points on the full assessment:
     K   alphabet knowledge 2, phonemic awareness 10, sound-symbol 1, decoding 10, encoding 10, language comprehension 10 (43)
     G1  phonemic awareness 10, sound-symbol 1, decoding 10, encoding 10, oral reading fluency 1, language comprehension 10 (42)
     G2  decoding 10, encoding 10, oral reading fluency 1, language comprehension 15 (36)
   The one-item parts (letter sounds, reading aloud) and rapid naming are given and scored by a teacher, so they are left out here:
   42, 40 and 35 questions. The blueprint gives no testing time, so practice is untimed.
   Decoding, encoding and most sound questions are the practice-only ones in items/k2-words.js (field wk). Rules below use the
   question's own fields (wk, id, benchmark), because the app rewrites it.cat to the profile's category. */
const K2C = { alf: 'Alphabet Knowledge', pa: 'Phonemic Awareness', dec: 'Decoding: Reading Words', enc: 'Encoding: Spelling Words', lc: 'Language Comprehension' };
const isLC = it => it.psg != null || /\.(R\.\d|V\.1)\.\d$/.test((it.align && it.align['FL-BEST']) || ''); // stories, articles and word meaning
const k2Cat = it => {
  if (it.wk) return { let: 'alf', snd: 'pa', dec: 'dec', enc: 'enc' }[it.wk];
  const c = (it.align && it.align['FL-BEST']) || '';
  if (isLC(it)) return 'lc';
  if (/F\.1\.1$/.test(c)) return 'alf';
  if (/F\.1\.2$/.test(c)) return 'pa';
  return 'dec';
};
// Single sounds only (the blueprint's phonemic awareness): first, last and middle sounds. Rhymes and word parts stay in topic practice.
const oneSound = it => /begins with|ends with|middle sound|same vowel sound/i.test(it.stem);
const readsWord = it => /^(Read this word|Find the word)/i.test(it.stem);
const k2Test = (it, g) => {
  if (it.type === 'write' || it.type && it.type !== 'mc') return false;
  if (it.wk) return true;
  if (it.practice) return false;
  const k = k2Cat(it); return k === 'lc' || k === 'alf' && g === 'K' || k === 'pa' && g !== '2' && oneSound(it) || k === 'dec' && g !== '2' && readsWord(it);
};
const k2g = (len, keys, mix, minDec, vocMax) => ({ len, minutes: 0, timeNote: 'untimed practice', nonMC: 0, exact: true, scoreNote: 'Each question is worth 1 point.', cats: Object.fromEntries(keys.map(k => [k, K2C[k]])), mix,
  // At least half of the word-reading questions are printed words with pictures and sentences, not only "find the word".
  quota: minDec ? [{ cat: 'dec', n: minDec, test: it => it.wk === 'dec' }] : [],
  // Comprehension is mostly about a story or article; single-word meaning questions are the smaller part.
  cap: [{ n: 0, test: it => it.type === 'write' }, { n: vocMax, test: it => k2Cat(it) === 'lc' && it.psg == null }],
  onTest: (it, x) => k2Test(it, String(x)), cat: it => k2Cat(it),
  tips: { alf: 'Point to capital letters on signs and ask your child to draw the small partner.', pa: 'Play sound games in the car: "Say mat. Now say it without the m."',
    dec: 'Have your child read a short, easy book aloud every day. Give time to sound out a word before you help.', enc: 'Say a word, have your child tap out each sound, then write the letters.',
    lc: 'Read aloud together every day. Stop and ask "Who? Where? What happened? Why?"' },
  about(x){ const K = String(x) === 'K', two = String(x) === '2'; return `Built like the Arkansas ATLAS ${K ? 'Kindergarten' : 'Grade ' + x} literacy assessment: ${this.len} questions in the same balance as the official Arkansas K-2 blueprint. That is ${K ? '2 on capital and small letters, and about ' : 'about '}${two ? '' : '10 on the sounds in spoken words, '}10 on reading words, 10 on spelling and ${two ? 15 : 10} on understanding stories, articles and words. ${two ? 'For spelling questions, tap Listen to hear the word.' : 'The owl reads the questions aloud, but not the words your child is asked to read.'} The parts a teacher gives one on one, such as reading aloud and naming things quickly, are not included. This practice is untimed.`; } });
read.grades.K = k2g(42, ['alf', 'pa', 'dec', 'enc', 'lc'], { alf: 2, pa: 10, dec: 10, enc: 10, lc: 10 }, 5, 3);
read.grades[1] = k2g(40, ['pa', 'dec', 'enc', 'lc'], { pa: 10, dec: 10, enc: 10, lc: 10 }, 6, 4);
read.grades[2] = k2g(35, ['dec', 'enc', 'lc'], { dec: 10, enc: 10, lc: 15 }, 0, 5);
read.nonMC = .3;
read.slack = 1;
ST.tests.AR = { ...ST.tests.AR, math, read };
}
