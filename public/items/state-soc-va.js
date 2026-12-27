/* Virginia social studies tests (SOL): Virginia Studies (grade 4 here) and Civics and Economics (grade 7 here). Loaded after
   state-core.js, the state test files and the hv*.js banks. This file holds test rules only, no questions.

   SOURCES (read 2026-12-27): Virginia Department of Education, Standards of Learning test blueprints for Virginia Studies and for Civics
   and Economics (2023 standards, updated July 2026). Each test has 40 questions that count and 10 field test questions. They are multiple
   choice, with up to 15% technology questions, and nothing is written. SOL tests have no time limit. Questions that count in each part:
   - Virginia Studies: geography and Indigenous Peoples 6 to 8, 1607 to the mid-1800s 14 to 16, Civil War and postwar eras 10 to 12,
     1900 to the present 6 to 8.
   - Civics and Economics: American constitutional government 13 to 15, citizenship and the political process 11 to 13, economic
     decisions 13 to 15.
   School divisions may give a local assessment in place of these two tests, and may teach the courses in other grades. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK;
if (ST && ST.tests.VA){
  const rich = it => it.type !== 'mc', pic = it => !rich(it) && !!it.fig;
  // A visitor without a plan gets a small sample. Then more questions of other kinds are allowed, so that the test is still full.
  const small = () => ['HV4', 'HV7'].some(k => { const n = ((BK[k] || {}).items || []).length; return n > 0 && n < 200; });
  // No standard gets more than three questions in one test.
  const CODES = [...Object.entries({ 1: 3, 2: 5, 3: 7, 4: 6, 5: 4, 6: 5, 7: 7, 8: 6, 9: 2, 10: 2, 11: 2, 13: 2 }).flatMap(([s, n]) => [...'abcdefg'.slice(0, n)].map(x => `VS.${s}${x}`)), 'VS.12',
    ...Object.entries({ 1: 6, 2: 5, 3: 5, 4: 3, 5: 4, 6: 6, 8: 5, 9: 6, 10: 3, 11: 3, 12: 7, 13: 7, 14: 8 }).flatMap(([s, n]) => [...'abcdefgh'.slice(0, n)].map(x => `CE.${s}${x}`)), 'CE.7'];
  const G = {
    4: { mix: { g: 7, c: 15, w: 11, t: 7 }, names: { g: 'Geography and Indigenous Peoples', c: 'From 1607 to the mid-1800s', w: 'The Civil War and after', t: '1900 to the present' }, test: 'Virginia Studies',
      range: '6 to 8 on geography and Indigenous Peoples, 14 to 16 on 1607 to the mid-1800s, 10 to 12 on the Civil War and the years after it, and 6 to 8 on 1900 to the present',
      tips: { g: 'Find your home on a map of Virginia. Ask "Which of the five regions do we live in, and which river is closest?"', c: 'Visit Jamestown, Williamsburg or Yorktown, in person or online. Ask "Who lived here, and who had no say?"', w: 'Look for a historical marker near you. Read it together and ask "Whose story does it tell?"', t: 'Ask an older relative or neighbor about school when they were young. Ask "What was different?"' } },
    7: { mix: { c: 14, p: 12, e: 14 }, names: { c: 'American constitutional government', p: 'Citizenship and politics', e: 'Economic decisions' }, test: 'Civics and Economics',
      range: '13 to 15 on American constitutional government, 11 to 13 on citizenship and the political process, and 13 to 15 on economic decisions',
      tips: { c: 'Pick a news story about a law or a court. Ask "Which branch is acting here, and who can check it?"', p: 'Look up your board of supervisors or city council. Ask "What did they vote on this month?"', e: 'Compare two prices or two loans together. Ask "What do we give up with each choice?"' } }
  };
  const grades = {};
  for (const g of Object.keys(G)) if (BK['HV' + g]) grades[g] = { len: 40, mix: G[g].mix, cats: G[g].names, tips: G[g].tips,
    about: () => `Practice for Virginia's SOL test in ${G[g].test}. The state test has 40 questions that count: ${G[g].range}. Ours has 40 questions in the same balance. Most are multiple choice, and five or six are of other kinds, such as drag and drop. The state test has no time limit, so ours has none. Some school divisions teach this course in another grade or give a local test instead. Ask your school which one your child will take.` };
  ST.tests.VA.socva = {
    short: 'SOL Social Studies', test: 'SOL Social Studies practice', minutes: 0, slack: 0,
    grades, cat: it => it.cat, onTest: () => true,
    cap: [{ get n(){ return small() ? 24 : 6; }, test: rich }, ...CODES.map(c => ({ get n(){ return small() ? 40 : 3; }, test: it => it.align.TEKS === c }))],
    quota: [...[1, 2, 3, 4, 5].map((n, i) => ({ n, from: [4, 11, 19, 27, 35][i], force: true, inMix: true, test: rich })),
      ...[1, 2, 3, 4, 5].map((n, i) => ({ n, from: [1, 8, 15, 23, 31][i], force: true, inMix: true, test: pic }))],
    note: 'Practice scores show strengths and next steps. They are not official SOL scores and do not predict an SOL result. Owlmark is not affiliated with the Virginia Department of Education.'
  };
}
}
