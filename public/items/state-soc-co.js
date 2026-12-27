/* Colorado grade 7 social studies test (CMAS Social Studies). Loaded after state-co.js, which creates ST.tests.CO, and
   after the grade 7 bank (items/h7.js to h7e.js). This file holds test rules only, no questions.

   SOURCES (read 2026-12-27): Colorado Measures of Academic Success 2024-25 Technical Report, tables 2.9 and A.9; the CMAS
   Social Studies assessment framework (2024); the CMAS 2025-26 fact sheet (testing time).
   - 36 questions, 36 points. Every question is worth one point and is scored by computer. No written answers.
   - History 10, Geography 9, Economics 4, Civics 9, Personal Financial Literacy 4.
   - One session of 65 minutes.
   Colorado ended the grade 4 social studies test (HB26-1353, 2026), so grade 7 is the only grade tested.
   Owlmark's practice test: the same counts and time. The 2027 practice set has about 6 in 10 multiple-choice questions,
   so each test here has 14 questions of other types (choose two, drag and drop, menus, tap the map, tables). */
{
const ST = window.OWL_STATE, B = window.OWL_BANK.H7;
if (ST && ST.tests.CO && B){
  const rich = it => it.type !== 'mc', N = 14, LEN = 36;
  ST.tests.CO.soc = {
    short: 'CMAS Social Studies', test: 'CMAS Social Studies practice', minutes: 65, slack: 0,
    cats: { h: 'History', g: 'Geography', e: 'Economics', c: 'Civics', p: 'Personal Financial Literacy' },
    grades: { 7: { len: LEN, mix: { h: 10, g: 9, e: 4, c: 9, p: 4 } } },
    cat: it => it.cat,
    onTest: () => true,
    // At least 15 questions have a map, graph, table or short text of their own, however the child is doing.
    cap: [{ n: N, test: rich }, { n: 21, test: it => !it.fig && !it.spot }],
    quota: Array.from({ length: N }, (_, i) => ({ n: i + 1, from: Math.round((i + .5) * (LEN - 2) / N), force: true, inMix: true, test: rich })),
    about(g){ return `Built like Colorado's CMAS Grade ${g} social studies test: 36 questions in 65 minutes, with the state's count for each area (History 10, Geography 9, Civics 9, Economics 4, Personal Financial Literacy 4). It covers the Eastern Hemisphere: Africa, Asia, Europe and Australia. Each question is worth one point, and there are no written answers. 22 questions are multiple choice, and 14 use other formats, such as drag and drop, choose two, menus and tapping a map.`; },
    tips: {
      h: 'Pick one event, such as the opening of the Silk Road, and ask "What caused it? What changed because of it?" Then ask who might tell the story in a different way.',
      g: 'Open a world map together. Find the Nile, the Sahara and the Himalayas, and ask "How would this change the way people live, travel or trade?"',
      e: 'When the price of something at home goes up, ask "Did more people want it, or was there less of it?" That is demand and supply.',
      c: 'When a country is in the news, ask "Who has the power there, and how did they get it? What can its citizens do if they disagree?"',
      p: 'At the store, compare two sizes of the same item. Divide the price by the amount to find the better buy, and ask where the item was made.' },
    note: 'Practice scores show strengths and next steps. They are not official CMAS scores and do not predict a CMAS result. Owlmark is not affiliated with the Colorado Department of Education.'
  };
}
}
