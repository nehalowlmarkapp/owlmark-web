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
  cap: [{ n: 1, test: it => it.type === 'write' }, { n: 7, test: it => it.type !== 'mc' }], // one short written answer; 4-6 two-point questions on the blueprint, 6 non-multiple-choice on the released form
  cat: it => it.cat,
  about(g){ return `Built like the Texas STAAR Grade ${g} science test: 26 questions in the four STAAR reporting categories. Earth and space has the most questions, followed by force, motion and energy. Most questions are multiple choice about an investigation, a model or a data table, with a few two-part and matching questions and one short written answer, like the STAAR question types. The test covers the grade 5 skills and the grade 3 and grade 4 skills that Texas also tests in grade 5.`; },
  tips: {
    me: 'In the kitchen, sort things by what they do: Does it float? Does a magnet pick it up? Does it dissolve in water? Ask where the sugar went when it dissolved.',
    fme: 'Roll a toy car down a ramp and change one thing at a time, such as the height. Ask "What did we change? What did we keep the same?"',
    es: 'Watch a shadow at breakfast, lunch and dinner and talk about why it moves. Look at the Moon on a few nights in a row and draw its shape.',
    oe: 'On a walk, pick one animal or plant and ask "What does it eat? What eats it? What body parts help it live here?"'
  },
  note: 'Practice scores show strengths and next steps. They are not official STAAR scores and do not predict a STAAR result. Owlmark is not affiliated with the Texas Education Agency.'
};
if (ST && ST.tests.TX) ST.tests.TX.sci = sciTX;
}
