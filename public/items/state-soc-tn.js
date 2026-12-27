/* Tennessee social studies tests (TCAP), grades 6 to 8. Loaded after state-core.js, the state test files and the ht*.js banks.
   This file holds test rules only, no questions.

   SOURCES (read 2026-12-27): Tennessee Department of Education, TCAP social studies blueprints for grades 6, 7 and 8 (June 2026) and
   the grades 6-8 assessment overview (June 2023). Each grade has 41 to 46 questions that count, in two subparts of 50 minutes.
   The state also adds field test questions (54 in all). Multiple choice is worth 1 point, multiple select and technology questions
   2 points. No written answers. Share of each part:
   - Grade 6: Mesopotamia 15 to 20%, Egypt and Israel 18 to 23%, India and China 20 to 25%, Greece 15 to 20%, Rome 15 to 20%.
   - Grade 7: East Asia and Byzantium 15 to 20%, Islam and West Africa 18 to 23%, Middle Ages 18 to 23%, early modern Europe
     18 to 23%, the Americas and exploration 13 to 18%.
   - Grade 8: colonies and Revolution 20 to 25%, new nation 18 to 23%, sections and Jackson 18 to 23%, expansion 15 to 20%, Civil War
     and Reconstruction 13 to 18%.
   Our test has 44 questions. The state does not publish how many of each kind of question there are, so that mix is our choice.
   These are the 2017 standards, tested through spring 2027. Revised standards with new numbers start in 2027-28. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK;
if (ST && ST.tests.TN){
  const rich = it => it.type !== 'mc', pic = it => !rich(it) && !!it.fig;
  // A visitor without a plan gets a small sample. Then more questions of other kinds are allowed, so that the test is still full.
  const small = () => ['HT6', 'HT7', 'HT8'].some(k => { const n = ((BK[k] || {}).items || []).length; return n > 0 && n < 230; });
  // The blueprint gives each standard 0 to 4 points, so no standard gets more than three questions.
  const CODES = Object.entries({ 6: 62, 7: 65, 8: 75 }).flatMap(([g, n]) => Array.from({ length: n }, (_, i) => `${g}.${String(i + 1).padStart(2, '0')}`));
  const G = {
    6: { mix: { m: 8, e: 9, a: 10, g: 9, r: 8 }, names: { m: 'First people and Mesopotamia', e: 'Egypt and Israel', a: 'India and China', g: 'Greece', r: 'Rome' }, course: 'the ancient world, from the first people to the fall of Rome',
      tips: { m: 'Look at your kitchen together. Ask "Which of these foods could people have only after they learned to farm?"', e: 'Find the Nile on a map. Ask "Why do almost all of the people of Egypt live near this line?"', a: 'Look for paper, silk or number signs in your home. Ask "Where did this idea begin?"', g: 'When your family makes a choice, try a vote. Ask "What is good and what is hard about deciding this way?"', r: 'Look for arches on a walk or in photos. Ask "What does the shape do with the weight?"' } },
    7: { mix: { a: 8, i: 9, m: 10, e: 10, x: 7 }, names: { a: 'East Asia and Byzantium', i: 'Islam and West Africa', m: 'The Middle Ages in Europe', e: 'Early modern Europe', x: 'The Americas and exploration' }, course: 'world history from the fall of Rome to the exploration of the Americas',
      tips: { a: 'Look at a map of Japan and China. Ask "What could cross this sea easily, and what could not?"', i: 'Ask an older relative for a family story. Then ask "How do we know that it is true, and why do we tell it?"', m: 'Read about a castle together. Ask "Who worked here, and what did each person get in return?"', e: 'Copy one page of a book by hand together. Ask "How would life be different if every book were made this way?"', x: 'At dinner, ask which foods came from the Americas and which came from Europe, Asia or Africa.' } },
    8: { mix: { c: 10, n: 10, s: 9, x: 8, w: 7 }, names: { c: 'Colonies and Revolution', n: 'The new nation', s: 'Sections, reform and Jackson', x: 'Expansion and division', w: 'Civil War and Reconstruction' }, course: 'United States history from Jamestown to 1877, with Tennessee\'s part in it',
      tips: { c: 'Read a page about the Revolution together. Ask "What did each side want?"', n: 'Pick one right in the Bill of Rights. Ask "When did our family use this right last?"', s: 'Visit the Hermitage or the Tennessee State Museum, in person or online. Ask "Whose story is told here, and whose is missing?"', x: 'Look at a map of the states. Ask "Which of these was added by a war, and which by a purchase?"', w: 'Visit Shiloh, Fort Donelson or another battlefield, in person or online. Ask "Why did the armies fight at this place?"' } }
  };
  const grades = {};
  for (const g of Object.keys(G)) if (BK['HT' + g]) grades[g] = { len: 44, mix: G[g].mix, cats: G[g].names, tips: G[g].tips,
    about: () => `Practice for Tennessee's grade ${g} TCAP social studies test. It covers ${G[g].course}. The state test has 41 to 46 questions that count, in two parts of 50 minutes each. Ours has 44 questions, and each part of the course gets a share inside the state's range: ${Object.keys(G[g].mix).map(k => `${G[g].mix[k]} on ${G[g].names[k].replace(/^The /, 'the ')}`).join(', ')}. Tennessee does not publish how many of each kind of question there are, so that mix is our choice.` };
  ST.tests.TN.soctn = {
    short: 'TCAP Social Studies', test: 'TCAP Social Studies practice', minutes: 100, slack: 0,
    grades, cat: it => it.cat, onTest: () => true,
    cap: [{ get n(){ return small() ? 26 : 10; }, test: rich }, ...CODES.map(c => ({ get n(){ return small() ? 44 : 3; }, test: it => it.align.TEKS === c }))],
    quota: [...[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => ({ n, from: [2, 7, 12, 17, 23, 28, 33, 38][i], force: true, inMix: true, test: rich })),
      ...[1, 2, 3, 4, 5, 6].map((n, i) => ({ n, from: [1, 8, 15, 22, 29, 36][i], force: true, inMix: true, test: pic }))],
    note: 'Practice scores show strengths and next steps. They are not official TCAP scores and do not predict a TCAP result. Owlmark is not affiliated with the Tennessee Department of Education.'
  };
}
}
