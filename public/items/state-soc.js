/* State social studies tests. Loaded after the social studies banks (items/h8.js, h8b.js, h8c.js) and state-core.js.
   Social studies shows only for the states listed in SUBJ.soc.states in app.js (Nick 2026-12-23: Texas only at first).

   TEXAS, GRADE 8 (STAAR Social Studies). Source: TEA "STAAR Grade 8 Social Studies Blueprint" (effective 2022-23) and
   TEA "Grade 8 Social Studies Assessed Curriculum" (revised August 2024), both read 2026-12-23.
   - 40 questions, 49 points: 31 one-point multiple choice and 9 two-point questions of other types.
   - Reporting categories: History 15 to 17 questions; Geography and Culture 8 to 10; Government and Citizenship
     8 to 10; Economics, Science, Technology, and Society 5 to 7.
   Owlmark's practice test: 40 questions, mix 16 / 9 / 9 / 6. Each test has two source sets (a reading with a table,
   three multiple choice, one two-part, one choose-two and one short written answer) and three drag-and-drop questions,
   so 31 questions are multiple choice and 9 are two-point questions, as on the blueprint. The written answers are
   scored by a parent with a checklist. The spring 2026 released form was used only as a model of level and style. */
{
const ST = window.OWL_STATE, B = window.OWL_BANK.H8;
if (ST && ST.tests.TX && B){
  // A source set is named by the category of its first question (the app builds one unit per reading).
  // Looked up when a test is built: on the live site the questions arrive after this file has run.
  const FIRST = window.OWL_MEMO(), first = p => FIRST[p] || (FIRST[p] = (window.OWL_BANK.H8.items.find(x => x.psg === p) || {}).cat);
  // Set A: a History or Government set. Set B: a Geography and Culture or an Economics set (those two categories have
  // the fewest stand-alone questions, so their set comes first and the rest of the category is filled around it).
  const isA = c => c === 'h' || c === 'c', setA = it => !!it.psg && isA(first(it.psg)), setB = it => !!it.psg && !isA(first(it.psg));
  const rich = it => !it.psg && it.type !== 'mc' && it.cat !== 'e'; // an Economics drag-and-drop on top of an Economics set would pass the blueprint's 7
  ST.tests.TX.soc = {
    short: 'STAAR Social Studies', test: 'STAAR Social Studies practice', minutes: 0, scoring: 'staar', slack: 0,
    timeNote: 'no timer on this practice test',
    cats: { h: 'History', g: 'Geography and Culture', c: 'Government and Citizenship', e: 'Economics, Science, Technology, and Society' },
    grades: { 8: { len: 40, mix: { h: 16, g: 9, c: 9, e: 6 } } },
    cat: it => it.cat,
    onTest: () => true,
    // Exactly two source sets and three drag-and-drop questions.
    cap: [{ n: 1, test: setA }, { n: 1, test: setB }, { n: 3, test: rich }, { n: 0, test: it => !it.psg && it.type !== 'mc' && it.cat === 'e' }],
    quota: [
      { n: 1, from: 2, force: true, test: setB },
      { n: 1, from: 10, force: true, test: rich },
      { n: 1, from: 14, force: true, test: setA },
      { n: 2, from: 25, force: true, test: rich },
      { n: 3, from: 33, force: true, test: rich }
    ],
    about(g){ return `Built like the Texas STAAR Grade ${g} social studies test: 40 questions in the four STAAR reporting categories, on United States history from the first colonies through Reconstruction. History has the most questions. 31 questions are multiple choice, and 9 are two-point questions (two-part, choose-two, drag-and-drop and short written answers), the same counts as the state blueprint. Each test has two source sets, where a short reading and a table are used to answer several questions. A parent scores the two written answers with a checklist.`; },
    tips: {
      h: 'Pick one event, such as the Boston Tea Party, and ask "What caused it? What happened because of it?" Putting three or four events in order on a timeline helps a lot.',
      g: 'Open a map of the United States and find the Appalachian Mountains, the Mississippi River and New Orleans. Ask "How would this mountain or river change the way people traveled or traded?"',
      c: 'Read one amendment from the Bill of Rights together and ask "What does this protect? What could happen without it?" When the news mentions a court, Congress or the president, name the branch.',
      e: 'Talk about one invention, such as the telegraph or the railroad, and ask "What got faster or cheaper? Who gained from it, and who did not?"' },
    note: 'Practice scores show strengths and next steps. They are not official STAAR scores and do not predict a STAAR result. Owlmark is not affiliated with the Texas Education Agency.'
  };
}
}
