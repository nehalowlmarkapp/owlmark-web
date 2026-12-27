/* Wisconsin social studies tests (Forward Exam), grades 4 and 8. Loaded after state-core.js, the state test files and the hw*.js
   banks. This file holds test rules only, no questions.

   SOURCES (Wisconsin Department of Public Instruction, read 2026-12-27): Social Studies Forward Exam blueprint, Test Designs 2026, the
   2026-27 family sheet and the Users' Guide with the points used in spring 2026.
   - 48 questions in two sessions of 24. 40 count, one point each, and 8 are field test questions. About 70 minutes in all.
   - Multiple choice, selected response and technology questions. The number of each kind is not published, so our share is our choice.
   - Points in both grades: behavioral sciences 6 to 8, economics 6 to 8, geography 8 to 12, history 8 to 12, political science 6 to 8.
     Spring 2026 used 6, 8, 11, 9, 6 in grade 4 and 6, 6, 11, 11, 6 in grade 8. We use the same numbers.
   - Grade 4 covers the standards of grades 3 to 5, and grade 8 covers grades 6 to 8. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK;
if (ST && ST.tests.WI){
  const rich = it => it.type !== 'mc', pic = it => !rich(it) && !!it.fig;
  // A visitor without a plan gets a small sample. Then more questions of other kinds are allowed, so that the test is still full.
  const small = () => ['HW4', 'HW8'].some(k => { const n = ((BK[k] || {}).items || []).length; return n > 0 && n < 200; });
  // No standard gets more than three questions in one test.
  const CODES = Object.entries({ BH1: 2, BH2: 2, BH3: 1, BH4: 1, Econ1: 2, Econ2: 3, Econ3: 3, Econ4: 4, Econ5: 1, Geog1: 3, Geog2: 4, Geog3: 2, Geog4: 1, Geog5: 2, Hist1: 2, Hist2: 3, Hist3: 3, Hist4: 4, PS1: 2, PS2: 3, PS3: 4, PS4: 2 })
    .flatMap(([s, n]) => [...'abcd'.slice(0, n)].map(x => `${s}.${x}`));
  const names = { b: 'Behavioral sciences', e: 'Economics', g: 'Geography', h: 'History', p: 'Political science' };
  const G = {
    4: { mix: { b: 6, e: 8, g: 11, h: 9, p: 6 }, years: '3 to 5',
      tips: { b: 'Talk about a time when a friend changed what your child did. Ask "What made you act that way?"', e: 'At the store, let your child choose between two treats. Ask "What do you give up?"', g: 'Look at a map of Wisconsin together. Ask "Which region do we live in, and what is north, south, east and west of us?"', h: 'Ask an older relative about school long ago. Ask "What changed, and what stayed the same?"', p: 'Point out a park, a school and a fire truck. Ask "Who pays for this, and who decides?"' } },
    8: { mix: { b: 6, e: 6, g: 11, h: 11, p: 6 }, years: '6 to 8',
      tips: { b: 'Look at an ad or a post together. Ask "How does this want us to feel about ourselves?"', e: 'Find a news story on prices or jobs. Ask "Who gains and who loses?"', g: 'Pick a country in the news and find it on a map. Ask "Why do people live where they do there?"', h: 'Visit a local museum or marker. Ask "Whose story is told here, and whose is missing?"', p: 'Read about one vote of your city council or the state Legislature. Ask "What would a fair compromise be?"' } }
  };
  const grades = {};
  for (const g of Object.keys(G)) if (BK['HW' + g]) grades[g] = { len: 40, mix: G[g].mix, cats: names, tips: G[g].tips,
    about: () => `Practice for Wisconsin's Forward Exam in grade ${g} social studies, which covers what students learn in grades ${G[g].years}. The state test has 48 questions, and 40 of them count: 6 to 8 on behavioral sciences (people, groups and cultures), 6 to 8 on economics, 8 to 12 on geography, 8 to 12 on history and 6 to 8 on political science. Ours has 40 questions in the same balance and about 70 minutes, the state's own estimate. Most are multiple choice, and about eight are of other kinds, such as drag and drop.` };
  ST.tests.WI.socwi = {
    short: 'Forward Social Studies', test: 'Forward Social Studies practice', minutes: 70, slack: 0,
    grades, cat: it => it.cat, onTest: () => true,
    cap: [{ get n(){ return small() ? 24 : 9; }, test: rich }, ...CODES.map(c => ({ get n(){ return small() ? 40 : 3; }, test: it => it.align.TEKS === c }))],
    quota: [...[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => ({ n, from: [3, 8, 13, 17, 22, 27, 32, 36][i], force: true, inMix: true, test: rich })),
      ...[1, 2, 3, 4, 5].map((n, i) => ({ n, from: [1, 10, 15, 24, 30][i], force: true, inMix: true, test: pic }))],
    note: 'Practice scores show strengths and next steps. They are not official Forward Exam scores and do not predict a Forward result. Owlmark is not affiliated with the Wisconsin Department of Public Instruction.'
  };
}
}
