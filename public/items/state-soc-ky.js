/* Kentucky social studies tests (KSA), grades 5 and 8. Loaded after state-core.js, the state test files and the hk*.js banks.
   This file holds test rules only, no questions.

   SOURCES (read 2026-12-27): Kentucky Department of Education, "KSA Testing Items and Times" (2025-26) and the social studies
   test blueprint.
   - Grade 5: 39 or 40 questions; grade 8: 40 to 42. Two parts, 120 minutes in all. About 15 sources on each form.
   - 32 to 39 multiple choice (1 point), 1 to 3 choose-several and 0 to 2 technology questions (2 points), one short answer
     (2 points) and one longer answer (4 points): about 47 to 50 points.
   - Civics, economics, geography and history: 25% each. Grade 5 covers kindergarten to grade 5; grade 8 covers grades 6 to 8.
   Our test: 40 questions, 10 from each discipline, with two source sets of six: one ends in a longer answer and one in a short one. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK;
if (ST && ST.tests.KY){
  // A source set is known by its written answer: 4 points or 2. Looked up when a test is built, because on the live site the
  // questions arrive after this file has run.
  const SET = {}, bank = it => BK['HK' + it.id[2]], big = it => SET[it.id] ?? (SET[it.id] = bank(it).items.some(x => x.psg === it.psg && x.type === 'write' && x.points === 4));
  const setA = it => !!it.psg && big(it), setB = it => !!it.psg && !big(it), rich = it => !it.psg && it.type !== 'mc';
  const plain = it => !it.psg && it.type === 'mc', pic = it => plain(it) && !!it.fig, home = d => it => plain(it) && it.cat === d && ['KGO', 'KE', 'KGE', 'KH'].includes(it.align.TEKS.split('.')[2]);
  // A visitor without a plan gets a small sample, sometimes with only one source set. Then more single questions of other kinds
  // are allowed, so that the test still reaches 40 questions.
  const small = () => ['HK5', 'HK8'].some(k => { const n = ((BK[k] || {}).items || []).length; return n > 0 && n < 100; });
  const cats = { c: 'Civics', e: 'Economics', g: 'Geography', h: 'History' }, mix = { c: 10, e: 10, g: 10, h: 10 };
  const G = {
    5: { course: 'the standards of kindergarten to grade 5, above all the colonies, the American Revolution and the Constitution', n: '39 or 40',
      tips: { c: 'When your family makes a rule, ask your child what it is for and if it is fair to everyone.', e: 'At the store, let your child choose between two things that cost the same. Ask "What did you give up?"', g: 'On a car trip, follow the route on a paper map. Ask which way you are going and what is on each side.', h: 'Visit Boonesborough, Cumberland Gap or the Old State Capitol, in person or online. Ask "Who lived here, and what did they want?"' } },
    8: { course: 'the standards of grades 6 to 8: early civilizations, world cultures and United States history to 1877', n: '40 to 42',
      tips: { c: 'Read a news story about a new law together. Ask "Which branch acted, and who can check it?"', e: 'Pick one price that changed. Ask "Did more people want it, or was there less of it to sell?"', g: 'Find an old city on a map. Ask "What river, coast or road helped it grow?"', h: 'Visit Camp Nelson, Perryville or Ashland, in person or online. Ask what happened there and why it mattered.' } }
  };
  const grades = {};
  for (const g of Object.keys(G)) if (BK['HK' + g]) grades[g] = { len: 40, mix, cats, tips: G[g].tips,
    about: () => `Practice for Kentucky's grade ${g} KSA social studies test. It covers ${G[g].course}, with Kentucky's own history. The real test has ${G[g].n} questions in two parts, 120 minutes in all. This practice has 40 questions, 10 each from civics, economics, geography and history. A parent scores the two written answers with a checklist.` };
  ST.tests.KY.socky = {
    short: 'KSA Social Studies', test: 'KSA Social Studies practice', minutes: 120, slack: 0,
    grades, cat: it => it.cat, onTest: () => true,
    cap: [{ n: 1, test: setA }, { n: 1, test: setB }, { get n(){ return small() ? 5 : 1; }, test: rich }],
    quota: [{ n: 1, from: 5, force: true, test: setA }, { n: 1, from: 24, force: true, test: setB }, { n: 1, from: 18, force: true, inMix: true, test: rich },
      ...['c', 'e', 'g', 'h'].map((d, i) => ({ n: 1, from: [1, 12, 15, 33][i], force: true, inMix: true, test: home(d) })),
      ...[1, 2, 3, 4, 5].map((n, i) => ({ n, from: [2, 13, 20, 31, 36][i], force: true, inMix: true, test: pic }))],
    note: 'Practice scores show strengths and next steps. They are not official KSA scores and do not predict a KSA result. Owlmark is not affiliated with the Kentucky Department of Education.'
  };
}
}
