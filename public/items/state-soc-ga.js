/* Georgia Milestones grade 8 social studies test. Loaded after state-core.js, the state test files and the hg8*.js banks.
   This file holds test rules only, no questions.
   SOURCE: Georgia Milestones Grade 8 Social Studies blueprint (Georgia Department of Education, July 2025).
   - 42 questions, 4 of them field-test questions that do not count: 38 scored questions, 46 points.
   - 30 one-point questions (0 to 5 of them technology-enhanced) and 8 two-point technology-enhanced questions.
   - Points: History 23 (50%), Geography 7 (15%), Government/Civics 9 (20%), Economics 7 (15%). No written answers.
   Question counts below give 23 / 7 / 9 / 7 points when the two-point questions fall 4 / 1 / 2 / 1. All of our choose-two, two-part,
   drag and drop-down questions carry 2 points, so the 30 one-point questions are multiple choice. */
{
const ST = window.OWL_STATE;
if (ST && ST.tests.GA){
  const two = it => it.type !== 'mc', of = c => it => it.cat === c && it.type !== 'mc';
  const ORDER = ['h', 'c', 'h', 'g', 'h', 'e', 'c', 'h'], FROM = [4, 8, 12, 17, 21, 25, 29, 33];
  ST.tests.GA.socga = {
    short: 'Georgia Milestones Social Studies', test: 'Georgia Milestones Social Studies practice', minutes: 70, slack: 0, timeNote: 'two sections of up to 35 minutes on test day; most students need 15 to 25 minutes for each', // Student Assessment Handbook 2026-2027, page 105
    lenNote: 'The real test has 42 questions, and 4 of them are tryout questions that do not count. This practice test has the 38 that count.',
    grades: { 8: { len: 38, mix: { h: 19, g: 6, c: 7, e: 6 }, cats: { h: 'History', g: 'Geography', c: 'Government and Civics', e: 'Economics' },
      tips: { h: 'Visit a local historic site or museum, or look one up. Ask "Who lived here, what changed, and whose story is missing?"', g: 'On a drive across Georgia, ask "Which region are we in now? What do you see that tells you?"',
        c: 'When a local vote or a new law is in the news, ask "Which level of government decided this: city, county, state or national?"', e: 'Plan a small budget together, such as a birthday or a week of lunches. Ask "What do we have, what do we need, and what is left?"' },
      about: () => 'Built like the Georgia Milestones Grade 8 social studies test, which covers Georgia Studies. History is half of the points, and Geography, Government and Civics, and Economics share the rest. The test has 30 multiple-choice questions and 8 two-point questions, such as two-part, choose-two, drag-and-drop and drop-down questions. The real test has 42 questions, and 4 of them are tryout questions that do not count. This practice test has 38. Our questions follow Georgia\'s standards and test blueprint. They were not compared with Georgia\'s own sample questions.' } },
    cat: it => it.cat, onTest: () => true, cap: [{ n: 8, test: two }],
    quota: ORDER.map((c, j) => ({ n: ORDER.slice(0, j + 1).filter(x => x === c).length, from: FROM[j], force: true, inMix: true, test: of(c) })),
    note: 'Practice scores show strengths and next steps. They are not official Georgia Milestones scores and do not predict a Georgia Milestones result. Owlmark is not affiliated with the Georgia Department of Education.'
  };
}
}
