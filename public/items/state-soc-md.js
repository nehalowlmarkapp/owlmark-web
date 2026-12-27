/* Maryland social studies test (MCAP), grade 8. Loaded after state-core.js, the state test files and the hm*.js bank.
   This file holds test rules only, no questions.

   SOURCES (Maryland State Department of Education, read 2026-12-27): MCAP Social Studies 8 Blueprint (April 2024), grade 8 FAQ
   and the Middle School United States History Framework.
   - Four sections of 40 minutes, 160 minutes in all.
   - Two Evidence Based Argument Sets. Each has sources, selected questions, a 2-point written answer about a source and a
     4-point argument. Content written answers that stand alone are worth 4 points.
   - Each of the five units, from the Revolution to the end of Reconstruction, is 20% of the test.
   - Civics, peoples, geography, economics and history are 13% to 22% each; skills and processes are 18%.
   - MSTAR replaces MCAP in steps from 2026-27. Reading and math change first (spring 2027), and grade 8 social studies later. We
     could not read the year in a state document, so check it before each school year.
   The state does not publish the number of questions, so our 40 is our choice: two argument sets of five, two content written
   answers and 28 single questions, eight from each unit. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK;
if (ST && ST.tests.MD && BK.HM8){
  // Argument sets were written for this test. Source sets shared with other states are for topic practice only.
  const set = it => !!it.psg, long = it => !it.psg && it.type === 'write', rich = it => !it.psg && it.type !== 'mc' && it.type !== 'write', pic = it => !it.psg && it.type === 'mc' && !!it.fig;
  const std = s => it => !it.psg && it.align.TEKS.endsWith('.' + s);
  // A visitor without a plan gets a small sample of the bank, so the limits are looser there. Looked up when a test is built,
  // because on the live site the questions arrive after this file has run.
  const small = () => { const n = BK.HM8.items.length; return n > 0 && n < 100; };
  ST.tests.MD.socmd = {
    short: 'MCAP Social Studies', test: 'MCAP Social Studies practice', minutes: 160, slack: 0,
    grades: { 8: { len: 40, mix: { a: 8, g: 8, n: 8, x: 8, c: 8 }, cats: { ...BK.HM8.cats },
      tips: { a: 'Visit the Maryland State House in Annapolis, in person or online. Ask "What happened here at the end of the Revolution?"', g: 'Read the Preamble together and put each goal in your own words.', n: 'Visit Fort McHenry, in person or online. Ask "Why did the flag matter so much to people?"', x: 'Read a page of Frederick Douglass\'s Narrative together. Ask "What did he want his readers to feel and do?"', c: 'Visit Antietam or the Harriet Tubman visitor center in Church Creek, in person or online, and talk about what you learn.' },
      about: () => 'Practice for Maryland\'s grade 8 MCAP social studies test. It covers United States history from 1763 to the end of the 1800s, with Maryland\'s own part in it. The real test has four sections of 40 minutes, with two argument sets about sources, single questions and written answers. This practice has 40 questions, eight from each of the five units. Maryland does not publish the number of questions, so ours is a choice that fits its plan. Maryland is replacing MCAP with a new test, MSTAR, step by step, and grade 8 social studies changes in a later year than reading and math. A parent scores the six written answers with a checklist.' } },
    cat: it => it.cat, onTest: it => !it.psg || it.psg.startsWith('hm'),
    // Limits count questions. An argument set has five, so the second set is in the test once its first question (the sixth) is.
    cap: [{ n: 6, test: set }, ...Object.keys(BK.HM8.cats).map(c => ({ n: 1, test: it => set(it) && it.cat === c })), { get n(){ return small() ? 4 : 2; }, test: long }, { get n(){ return small() ? 12 : 8; }, test: rich },
      ...['C', 'P', 'G', 'E', 'H'].map(s => ({ get n(){ return small() ? 20 : 7; }, test: std(s) }))],
    quota: [{ n: 1, from: 6, force: true, test: set }, { n: 6, from: 18, force: true, test: set }, { n: 1, from: 16, force: true, inMix: true, test: long }, { n: 2, from: 36, force: true, inMix: true, test: long },
      ...[1, 11, 13, 18, 22, 32].map((from, i) => ({ n: i + 1, from, force: true, inMix: true, test: rich })), ...[2, 12, 20, 33].map((from, i) => ({ n: i + 1, from, force: true, inMix: true, test: pic }))],
    note: 'Practice scores show strengths and next steps. They are not official MCAP scores and do not predict an MCAP result. Owlmark is not affiliated with the Maryland State Department of Education.'
  };
}
}
