/* Science practice tests by state. Loaded after state-tests.js and the science banks (s5.js).
   TEXAS, grade 5: TEA's STAAR Grade 5 Science blueprint (in use from 2025-26) gives 24-26 questions and 30 points:
   Matter and Energy 3-5 questions, Force, Motion, and Energy 4-6, Earth and Space 10-12, Organisms and
   Environments 4-6; 18-22 one-point questions and 4-6 two-point questions. The spring 2026 released form has
   26 questions (4 / 6 / 11 / 5): 20 multiple choice, 2 multipart, 2 drag and drop, 1 table match and 1 short
   constructed response. Owlmark's questions are original; the state's questions are used only as a model for
   skill, format and level. */
{
const ST = window.OWL_STATE;
const sciTX = {
  short: 'STAAR Science', test: 'STAAR Science practice', minutes: 0, nonMC: .23, scoring: 'staar',
  timeNote: 'no time limit, like test day',
  cats: { me: 'Matter and Energy', fme: 'Force, Motion, and Energy', es: 'Earth and Space', oe: 'Organisms and Environments' },
  grades: { 5: { len: 26, mix: { me: 4, fme: 6, es: 11, oe: 5 } } },
  cap: [{ n: 1, test: it => it.type === 'write' }, { n: 2, test: it => it.type === 'ebsr' }, { n: 2, test: it => it.type === 'drag' }, { n: 0, test: it => it.type === 'hot' || it.type === 'drop' || it.type === 'multi' }, { n: 1, test: it => it.type === 'match' }], // exactly the released form's mix; click-the-picture, drop-down and select-all questions stay in topic practice
  cat: it => it.cat,
  onTest: it => !it.nat, // national topics that are not on the Texas assessed list stay off the STAAR practice test
  // The spring 2026 released form: 20 multiple choice, 2 two-part, 2 drag and drop, 1 table match and 1 short written answer.
  // The full test follows that mix exactly. Click-the-picture (hot spot), drop-down and select-all questions, which are also on TEA's list of types, are used in topic practice.
  quota: [
    { cat: 'es', n: 1, from: 5, force: true, test: it => it.type === 'ebsr' },
    { cat: 'es', n: 1, from: 9, force: true, test: it => it.type === 'drag' },
    { cat: 'es', n: 1, from: 13, force: true, test: it => it.type === 'match' },
    { cat: 'es', n: 2, from: 16, force: true, test: it => it.type === 'ebsr' },
    { cat: 'es', n: 2, from: 19, force: true, test: it => it.type === 'drag' },
    { cat: 'es', n: 1, from: 22, force: true, test: it => it.type === 'write' }
  ],
  about(g){ return `Built like the Texas STAAR Grade ${g} science test: 26 questions in the four STAAR reporting categories. Earth and space has the most questions, followed by force, motion and energy. Most questions are multiple choice about an investigation, a diagram, a model or a data table. Each test also has two-part questions, drag-and-drop questions, a matching table and one short written answer, like the STAAR question types. The test covers the grade 5 skills and the grade 3 and grade 4 skills that Texas also tests in grade 5.`; },
  tips: {
    me: 'In the kitchen, sort things by what they do: Does it float? Does a magnet pick it up? Does it dissolve in water? Ask where the sugar went when it dissolved.',
    fme: 'Roll a toy car down a ramp and change one thing at a time, such as the height. Ask "What did we change? What did we keep the same?"',
    es: 'Watch a shadow at breakfast, lunch and dinner and talk about why it moves. Look at the Moon on a few nights in a row and draw its shape.',
    oe: 'On a walk, pick one animal or plant and ask "What does it eat? What eats it? What body parts help it live here?"'
  },
  note: 'Practice scores show strengths and next steps. They are not official STAAR scores and do not predict a STAAR result. Owlmark is not affiliated with the Texas Education Agency.'
};
if (ST && ST.tests.TX) ST.tests.TX.sci = sciTX;

/* Every other state (Nick 2026-12-23: science topics and Owl Notes for grades 3 and up in every state, state-named tests
   only where the state has one): a general science practice test. It names no state test and makes no test-day claims. */
const sciGen = {
  short: 'Science', test: 'Science practice', minutes: 0, timeNote: 'no time limit', general: true,
  cats: sciTX.cats, cat: it => it.cat, tips: sciTX.tips,
  grades: { 5: { len: 20, mix: { me: 4, fme: 5, es: 6, oe: 5 } },
    // Grades 6-8 are organized as life, Earth and space, and physical science (NGSS middle school). The mix follows how many topics each area has in that grade.
    6: { len: 20, mix: { ls: 8, es: 8, ps: 4 }, cats: { ls: 'Life science', es: 'Earth and space science', ps: 'Physical science' },
      about(g){ return `A mixed science practice test for Grade ${g}: 20 questions across life science, Earth and space science, and physical science. Many questions are built on an investigation, a model or a data table. This is general science practice. It is not built to match one state's science test.`; },
      tips: {
        ls: 'Compare two living things at home, such as a houseplant and a pet. Ask "What does each need to grow? Which needs come from its surroundings, and which traits came from its parents?"',
        es: 'Check the forecast together for a week and write down temperature, wind and sky each day. When the weather changes sharply, ask "Did a new air mass arrive?"',
        ps: 'Hold a warm mug and a cold glass and ask "Which way is the energy moving?" Roll a ball into another ball and ask "Where did the energy go?"' } } },
  cap: [{ n: 1, test: it => it.type === 'write' }, { n: 5, test: it => it.type !== 'mc' }],
  about(g){ return `A mixed science practice test for Grade ${g}: 20 questions across matter and energy; force, motion and energy; Earth and space; and organisms and environments. Most questions are built on an investigation, a diagram, a model or a data table. This is general science practice. It is not built to match one state's science test.`; },
  note: 'Practice scores show strengths and next steps. This is general science practice: it is not built to match a state science test and does not predict a state test result.'
};
if (ST) { const base = ST.profile;
  ST.profile = (state, subject, grade) => base(state, subject, grade) || (subject === 'sci' && sciGen.grades[grade] && window.OWL_BANK && window.OWL_BANK['S' + grade]
    ? { key: 'SCI', name: 'Science', grade, ...sciGen, ...sciGen.grades[grade], extra: [], grades: undefined } : null); }
}
