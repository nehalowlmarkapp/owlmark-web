/* Louisiana social studies tests (LEAP), grades 3 to 8. Loaded after state-core.js, the state test files and the hl*.js banks.
   This file holds test rules only, no questions.

   SOURCES (Louisiana Department of Education, read 2026-12-27): LEAP Assessment Guide for Social Studies, grades 3-4 (December
   2026) and grades 5-8 (August 2026).
   - Grades 3 and 4: two sessions of 80 minutes; about 4 to 6 item sets and 16 to 22 single questions; one written answer.
   - Grades 5 to 8: three sessions of 65 minutes; about 5 to 7 sets and tasks and 12 to 16 single questions; a constructed
     response and an extended response.
   - Points: 1 for multiple choice and choose-several, 2 for two-part, up to 3 for technology questions, 4 for written answers.
   - From 2027-28 the state tests social studies only in grades 3, 5 and 8. Grades 4, 6 and 7 are tested through spring 2027.
   The guides do not give an exact number of questions or a share for each part of the course, so our 40 questions and our mix are
   our choice. Our tests have four source sets: two end in a written answer in grades 5 to 8, and one in grades 3 and 4. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK;
if (ST && ST.tests.LA){
  // Which source sets end in a written answer. Looked up when a test is built, because on the live site the questions arrive
  // after this file has run.
  const SET = {}, bank = it => BK['HL' + it.id[2]], writes = it => SET[it.id] ?? (SET[it.id] = bank(it).items.some(x => x.psg === it.psg && x.type === 'write'));
  const setA = it => !!it.psg && writes(it), setB = it => !!it.psg && !writes(it), rich = it => !it.psg && it.type !== 'mc', pic = it => !it.psg && it.type === 'mc' && !!it.fig;
  // A visitor without a plan gets a small sample of the bank, so more single questions of other kinds are allowed there.
  const small = g => { const n = ((BK['HL' + g] || {}).items || []).length; return n > 0 && n < 100; };
  const LAST = 'Louisiana plans to give this test for the last time in spring 2027. From 2027-28 it tests social studies in grades 3, 5 and 8.';
  const G = {
    3: { mix: { r: 18, i: 9, g: 7, s: 6 }, course: 'the people, symbols and events of the United States, government, money, maps and the land',
      tips: { r: 'On a holiday, ask your child "What do we remember today, and why?"', g: 'On a car trip, follow the route on a map. Ask which way you are going and what is on each side.', i: 'At the store, let your child choose between two things that cost the same. Ask "What did you give up?"', s: 'Look at an old family photo together. Ask "Who made this, when, and what does it tell us?"' } },
    4: { last: 1, mix: { n: 11, e: 10, c: 16, s: 3 }, course: 'the first people and the ancient world, from the Fertile Crescent to Rome and China, with Louisiana\'s own mounds',
      tips: { n: 'At dinner, pick one food and ask "Who first grew this, and where?"', e: 'Visit Poverty Point or the mounds in Baton Rouge, in person or online. Ask "How did people build this without machines?"', c: 'Look for arches, columns and Roman numerals in your town.', s: 'Ask "Were they there?" about anything your child reads about the past.' } },
    5: { mix: { e: 13, a: 10, r: 13, s: 4 }, course: 'Europe, West Africa and the Americas from the Middle Ages to the start of colonies',
      tips: { e: 'Talk about a rule that even a leader must follow. That idea is as old as Magna Carta.', a: 'Find Mexico City, Cusco and Cahokia on a map. Ask "Why did people build a city here?"', r: 'List the foods in one meal. Look up which ones crossed the ocean after 1492.', s: 'Read a short news story together. Ask "Who wrote it, and what do they leave out?"' } },
    6: { last: 1, mix: { c: 17, r: 10, u: 10, s: 3 }, course: 'colonial America and colonial Louisiana, the Revolution and the Constitution',
      tips: { c: 'Look for French, Spanish and Native place names near you. Ask who named them.', r: 'Ask "What would have made you stay loyal to the king? What would have made you leave?"', u: 'Read the Preamble together and put each goal in your own words.', s: 'When you hear a claim, ask "How could we check that?"' } },
    7: { last: 1, mix: { f: 12, g: 11, w: 13, s: 4 }, course: 'the United States and Louisiana from 1791 to 1877',
      tips: { f: 'Visit Chalmette, Fort Jackson or the Cabildo, in person or online. Ask what happened there and why it mattered.', g: 'Trace the Mississippi, the Red River and the Oregon Trail on a map. Ask who gained and who lost.', w: 'Visit Port Hudson or the Whitney Plantation, in person or online, and talk about what you learn.', s: 'Pick two events and ask "Did one help cause the other?" Saying "because of" out loud helps.' } },
    8: { mix: { i: 11, d: 10, m: 15, s: 4 }, course: 'the United States and Louisiana from 1877 to 2008',
      tips: { i: 'Ask "Who made our clothes, and what are their hours?" Compare the answer with 1911.', d: 'Ask an older relative what the family remembers about the 1927 flood, Huey Long or the Depression.', m: 'Visit the National WWII Museum or a civil rights site, in person or online. Ask what changed and who changed it.', s: 'Look at an advertisement together. Ask "Who made this, and what do they want us to think?"' } }
  };
  // Limits count questions, not sets. A set with a written answer has 6 questions and any other set has 5, so the k-th set is in
  // the test once its first question is.
  const upTo = (k, size) => (k - 1) * size + 1;
  // The part of the course that most of a set's questions belong to, so one test does not take most of its sets from one part.
  const PART = {}, part = it => PART[it.id] ?? (PART[it.id] = (() => { const n = {}; bank(it).items.forEach(x => { if (x.psg === it.psg) n[x.cat] = (n[x.cat] || 0) + 1; }); return Object.keys(n).sort((a, b) => n[b] - n[a])[0]; })());
  const FROM = { 2: [4, 25], 1: [16] }, grades = {};
  for (const g of Object.keys(G)) if (BK['HL' + g]){
    const young = +g < 5, a = young ? 1 : 2, b = 4 - a, d = G[g];
    grades[g] = { len: 40, mix: d.mix, cats: { ...BK['HL' + g].cats }, tips: d.tips, minutes: young ? 160 : 195,
      about: () => `Practice for Louisiana's grade ${g} LEAP social studies test. It covers ${d.course}. The real test has ${young ? 'two parts of 80 minutes' : 'three parts of 65 minutes'}, with sets of questions about sources, single questions and written answers. This practice has 40 questions: four sets about sources and ${young ? 19 : 18} single questions. Louisiana does not publish one exact length, so ours is a choice that fits its guide. A parent scores the ${young ? 'written answer' : 'two written answers'} with a checklist.${d.last ? ' ' + LAST : ''}`,
      cap: [{ n: upTo(a, 6), test: setA }, { n: upTo(b, 5), test: setB },
        ...Object.keys(d.mix).map(c => ({ n: upTo(d.mix[c] >= 18 ? 3 : d.mix[c] < 7 ? 1 : 2, 6), test: it => !!it.psg && part(it) === c })), { get n(){ return small(g) ? 9 : 6; }, test: rich }],
      quota: [...FROM[a].map((from, i) => ({ n: upTo(i + 1, 6), from, force: true, test: setA })), ...(young ? [3, 24, 32] : [14, 33]).map((from, i) => ({ n: upTo(i + 1, 5), from, force: true, test: setB })),
        ...[1, 11, 13, 22, 23].map((from, i) => ({ n: i + 1, from, force: true, inMix: true, test: rich })), ...[2, 12, 21].map((from, i) => ({ n: i + 1, from, force: true, inMix: true, test: pic }))] };
  }
  ST.tests.LA.socla = {
    short: 'LEAP Social Studies', test: 'LEAP Social Studies practice', minutes: 195, slack: 0,
    grades, cat: it => it.cat, onTest: () => true,
    note: 'Practice scores show strengths and next steps. They are not official LEAP scores and do not predict a LEAP result. Owlmark is not affiliated with the Louisiana Department of Education.'
  };
}
}
