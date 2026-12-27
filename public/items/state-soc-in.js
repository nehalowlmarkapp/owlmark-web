/* Indiana ILEARN grade 5 social studies test. Loaded after state-core.js, the state test files and the hi5*.js banks.
   This file holds test rules only, no questions.
   SOURCE: ILEARN Social Studies Assessment Framework, grade 5 (Indiana Department of Education, in use from 2026-27).
   - 38 to 40 questions on one fixed form, no time limit, no written answers scored by hand.
   - History 17 to 18 questions (41 to 45%), Civics and Government 9 to 10 (22 to 25%), Geography and Economics 14 to 16 (32 to 35%).
   - Each essential standard has 1 to 3 questions (5.C.2, 5.C.3 and 5.C.5 have 2 to 3), and each other standard has 0 or 1.
   Our choices: 40 questions, 17 / 9 / 14, and 26 multiple choice plus 14 of other types, close to the share in the state's list of
   released questions. The state does not publish points, so every question is worth 1 point. */
{
const ST = window.OWL_STATE;
if (ST && ST.tests.IN){
  const code = it => (it.align.TEKS || '').slice(2);
  // The essential standards in the order that they come up; 5.C.2, 5.C.3 and 5.C.5 come up twice. The history, civics and
  // geography and economics questions are mixed, as on a fixed form.
  const NEED = ['H.1', 'C.2', 'G.1', 'H.2', 'E.1', 'H.3', 'C.3', 'H.5', 'G.2', 'H.9', 'C.5', 'E.2', 'H.10', 'G.5', 'C.2', 'H.11', 'E.4', 'H.14', 'C.3', 'G.8', 'H.15', 'C.5'];
  const is = c => it => code(it) === c, other = it => it.type !== 'mc';
  const REST = ['H.4', 'H.6', 'H.7', 'H.8', 'H.12', 'H.13', 'H.16', 'H.17', 'C.1', 'C.4', 'C.6', 'C.7', 'C.8', 'G.3', 'G.4', 'G.6', 'G.7', 'G.9', 'G.10', 'E.3', 'E.5'];
  // At most n questions of a standard. A visitor without a plan gets a sample of the bank, which is too small for these limits,
  // so there the limit is 4 and the test still reaches 40 questions. (Read when a test is built: the bank arrives after this file.)
  const limit = (n, c) => ({ get n(){ const b = (window.OWL_BANK || {}).HI5; return b && b.items && b.items.length < 100 ? 4 : n; }, test: is(c) });
  ST.tests.IN.socin = {
    short: 'ILEARN Social Studies', test: 'ILEARN Social Studies practice', minutes: 0, slack: 0, timeNote: 'no timer, because the real test is not timed',
    lenNote: 'The real test has 38 to 40 questions. This practice test has 40.',
    grades: { 5: { len: 40, mix: { h: 17, c: 9, g: 14 }, cats: { h: 'History', c: 'Civics and Government', g: 'Geography and Economics' },
      tips: { h: 'Visit a historic site such as Angel Mounds or Vincennes, or look one up. Ask "Who lived here, and what changed?"', c: 'When a local vote or a new rule is in the news, ask "Who decided this, and how could we tell them what we think?"',
        g: 'Find your town on a map and name the nearest river. At the store, ask "Why might this cost more today than last month?"' },
      about: () => 'Built like Indiana\'s ILEARN Social Studies test for Grade 5, which the state updated for 2026-27. It has 40 questions: 17 in History, 9 in Civics and Government, and 14 in Geography and Economics. About two-thirds are multiple choice, and the others are kinds such as choose-two, two-part, drag-and-drop and table questions. There are no written answers and no time limit. Indiana does not publish how many points each question is worth, so here each one is worth 1 point. Our questions follow Indiana\'s standards and test framework. They were not compared with Indiana\'s own practice questions.' } },
    cat: it => it.cat, onTest: it => !it.psg, // the one reading set is for topic practice: three questions on one standard are too many here
    cap: [{ n: 14, test: other }, ...[...new Set(NEED)].map(c => limit(2, c)), ...REST.map(c => limit(1, c))],
    quota: [...NEED.map((c, j) => ({ n: NEED.slice(0, j + 1).filter(x => x === c).length, from: Math.round(j * 1.4) || 0, force: true, inMix: true, test: is(c) })),
      ...Array.from({ length: 14 }, (_, k) => ({ n: k + 1, from: Math.floor((k + 1) * 2.7), force: true, inMix: true, test: other }))],
    note: 'Practice scores show strengths and next steps. They are not official ILEARN scores and do not predict an ILEARN result. Owlmark is not affiliated with the Indiana Department of Education.'
  };
}
}
