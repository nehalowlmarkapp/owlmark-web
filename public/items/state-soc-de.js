/* Delaware social studies tests (DeSSA Social Studies). Loaded after state-core.js, the state test files and the hd*.js
   banks. This file holds test rules only, no questions.

   SOURCES (read 2026-12-27): Delaware Department of Education: family guide to the grade 8 test (2023), through-year
   assessment overview, assessment summary 2018-24, DeSSA manual (August 2025) and calendar 2026-27; course for each grade
   from the department's March 2021 curriculum meeting slides; the 2015 request for proposals for the older test.
   - Grades 4, 6 and 8 take three short tests during the year; grades 5 and 7 take two. Untimed, about one class period.
   - Single questions and groups of questions about one source.
   - The state does not publish the number of questions, the points or the share of each standard.
   Owlmark's practice test (our choice): 30 questions on the whole year: two source sets of six (one short written answer in
   each, scored by a parent) and 18 single questions, 6 of them drag and drop, choose two, tables or menus. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK;
if (ST && ST.tests.DE){
  // A source set is known by the category of its first question. Each test has one set from each half of the course (A and B).
  // Looked up when a test is built: on the live site the questions arrive after this file has run.
  const FIRST = window.OWL_MEMO(), first = it => FIRST[it.id] || (FIRST[it.id] = (BK['HD' + it.id[2]].items.find(x => x.psg === it.psg) || it).cat);
  const A = { 4: ['c'], 5: ['e'], 6: ['g1', 'g2'], 7: ['c'], 8: ['h2', 'h3'] }, half = it => A[it.id[2]].includes(first(it)), setA = it => !!it.psg && half(it), setB = it => !!it.psg && !half(it);
  const rich = it => !it.psg && it.type !== 'mc', LEN = 30, N = 6;
  const G = {
    4: { cats: { c: 'Civics', h: 'History' }, mix: { c: 15, h: 15 }, course: 'civics and early history, from the first people of Delaware to the end of the American Revolution', times: 'three', std: 'the civics and history standards',
      tips: { c: 'When your family makes a rule, ask your child what it is for and if it is fair to everyone.', h: 'Look at an old family photo or object together. Ask "Who made this, when, and what does it tell us?"' } },
    5: { cats: { e: 'Economics', g: 'Geography' }, mix: { e: 15, g: 15 }, course: 'economics and the geography of Delaware and the United States', times: 'two', std: 'the economics and geography standards',
      tips: { e: 'At the store, let your child choose between two things that cost the same. Ask "What did you give up?"', g: 'On a car trip, follow the route on a paper map. Ask which way you are going and what is on each side.' } },
    6: { cats: { g1: 'Maps', g2: 'Environment', g3: 'Places', g4: 'Regions' }, mix: { g1: 8, g2: 7, g3: 7, g4: 8 }, course: 'world geography', times: 'three', std: 'the four geography standards',
      tips: { g1: 'Keep a world map or globe near the table. When a country comes up in the news, find it together.', g2: 'On a walk, ask "What did people change here, and what did they leave as it was?"', g3: 'Pick a food your family likes and find out where it first came from and how it got here.', g4: 'Read the labels on clothes and fruit. Ask "Why was this made or grown there?"' } },
    7: { cats: { c: 'Civics', e: 'Economics' }, mix: { c: 16, e: 14 }, course: 'civics and economics', times: 'two', std: 'the civics and economics standards',
      tips: { c: 'Read a news story about a new law together. Ask "Which government made it, who gains, and whose rights does it touch?"', e: 'At the store, pick one price that changed. Ask "Did more people want it, or was there less of it to sell?"' } },
    8: { cats: { h1: 'Chronology, cause and effect', h2: 'Analyzing sources', h3: 'Comparing historians', h4: 'Historical content' }, mix: { h1: 9, h2: 6, h3: 4, h4: 11 }, course: 'United States history from 1783 to 1877, with Delaware\'s part in it', times: 'three', std: 'the four history standards',
      tips: { h1: 'Pick two events from the 1800s and ask "Which came first? Did one help cause the other?" Saying "because of" out loud helps.', h2: 'Look at an advertisement or a news story together. Ask "Who made this, and what do they want us to think?"', h3: 'After a game or a family trip, have two people tell the story. Ask why the two stories are not the same.', h4: 'Visit New Castle, Dover or Fort Delaware, in person or online, and ask what happened there and why it mattered.' } }
  };
  const grades = {}, on = Object.keys(G).filter(g => BK['HD' + g]);
  for (const g of on) grades[g] = { len: LEN, mix: G[g].mix, cats: G[g].cats, tips: G[g].tips,
    about: () => `Practice for Delaware's grade ${g} DeSSA social studies test. It covers ${G[g].course}. The real test comes in ${G[g].times} short parts during the school year. This practice covers the whole year in one test: 30 questions, with two sets of questions about a source and 18 single questions. Delaware does not publish how many questions its test has, so the length is our choice. A parent scores the two short written answers with a checklist.` };
  ST.tests.DE.socde = {
    short: 'DeSSA Social Studies', test: 'DeSSA Social Studies practice', minutes: 0, slack: 0, timeNote: 'no timer; the state test is untimed',
    grades, cat: it => it.cat, onTest: () => true,
    cap: [{ n: 1, test: setA }, { n: 1, test: setB }, { n: N, test: rich }],
    quota: [{ n: 1, from: 4, force: true, test: setB }, { n: 1, from: 17, force: true, test: setA },
      ...Array.from({ length: N }, (_, i) => ({ n: i + 1, from: [1, 12, 14, 24, 26, 28][i], force: true, inMix: true, test: rich }))],
    note: 'Practice scores show strengths and next steps. They are not official DeSSA scores and do not predict a DeSSA result. Owlmark is not affiliated with the Delaware Department of Education.'
  };
}
}
