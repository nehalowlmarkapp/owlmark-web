/* Michigan social studies tests (M-STEP), grades 5 and 8. Loaded after state-core.js, the state test files and the hn*.js banks.
   This file holds test rules only, no questions.

   SOURCE (read 2026-12-27): Michigan Department of Education, M-STEP social studies test blueprint (updated August 2024) and
   Guide to State Assessments (spring 2027). One session of about 60 minutes, online.
   - Grade 5 (standards of grades 3 to 5): U.S. history 10 to 12 questions, Michigan history 9 to 11, civics 9 to 11, geography
     9 to 11, economics 8 to 10.
   - Grade 8 (standards of grades 6 to 8): U.S. history 15 to 17, geography 13 to 15, world history 11 to 13, civics 5 or 6,
     economics 5 or 6.
   Our test uses the middle of each range: 50 questions in grade 5 and 53 in grade 8. The state does not publish how many of each
   kind of question there are, so that mix is our choice. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK;
if (ST && ST.tests.MI){
  const rich = it => it.type !== 'mc', pic = it => !rich(it) && !!it.fig;
  // A visitor without a plan gets a small sample. Then more questions of other kinds are allowed, so that the test is still full.
  const small = () => ['HN5', 'HN8'].some(k => { const n = ((BK[k] || {}).items || []).length; return n > 0 && n < 250; });
  const names = { u: 'United States history', m: 'Michigan history', w: 'World history', g: 'Geography', c: 'Civics', e: 'Economics' };
  const G = {
    5: { len: 50, mix: { u: 11, m: 10, c: 10, g: 10, e: 9 }, course: 'the standards of grades 3 to 5: Michigan\'s story, geography, government and economy, and early United States history to the Bill of Rights',
      parts: '11 from U.S. history, 10 each from Michigan history, civics and geography, and 9 from economics',
      tips: { u: 'Read a page about the American Revolution together. Ask "What did each side want?"', m: 'Visit Fort Mackinac, Greenfield Village or the Michigan History Museum, in person or online. Ask "Who lived or worked here, and why?"', c: 'When your family makes a rule, ask your child what it is for and if it is fair to everyone.', g: 'On a car trip, follow the route on a paper map of Michigan. Ask which way you are going and which lake is closest.', e: 'At the store, let your child choose between two things that cost the same. Ask "What did you give up?"' } },
    8: { len: 53, mix: { u: 16, g: 14, w: 12, c: 6, e: 5 }, course: 'the standards of grades 6 to 8: world geography, world history to 1500 and United States history from the 1780s to 1898',
      parts: '16 from U.S. history, 14 from geography, 12 from world history, 6 from civics and 5 from economics',
      tips: { u: 'Pick an event such as the Compromise of 1850. Ask "Who gained, who lost, and what happened next?"', w: 'Look at a picture of an old building or road. Ask "What did people need in order to build this?"', c: 'Read a news story about two countries together. Ask "Do they work together on this, and why?"', g: 'Find a city on a map. Ask "What river, coast or road helped it grow?"', e: 'Look at the label on a shirt. Ask how many countries may have helped to make it and get it to the store.' } }
  };
  const grades = {};
  for (const g of Object.keys(G)) if (BK['HN' + g]) grades[g] = { len: G[g].len, mix: G[g].mix, cats: Object.fromEntries(Object.keys(G[g].mix).map(k => [k, names[k]])), tips: G[g].tips,
    about: () => `Practice for Michigan's grade ${g} M-STEP social studies test. It covers ${G[g].course}. The state gives a range for each subject, and we use the middle of each one: ${G[g].parts}. That makes ${G[g].len} questions in one session of about 60 minutes. Michigan does not publish how many of each kind of question there are, so that mix is our choice.` };
  ST.tests.MI.socmi = {
    short: 'M-STEP Social Studies', test: 'M-STEP Social Studies practice', minutes: 60, slack: 0,
    grades, cat: it => it.cat, onTest: () => true,
    cap: [{ get n(){ return small() ? 30 : 12; }, test: rich }],
    quota: [...[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => ({ n, from: [2, 8, 14, 20, 26, 32, 38, 44][i], force: true, inMix: true, test: rich })),
      ...[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => ({ n, from: [1, 5, 11, 17, 23, 29, 35, 41][i], force: true, inMix: true, test: pic }))],
    note: 'Practice scores show strengths and next steps. They are not official M-STEP scores and do not predict an M-STEP result. Owlmark is not affiliated with the Michigan Department of Education.'
  };
}
}
