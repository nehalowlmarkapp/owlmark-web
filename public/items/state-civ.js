/* State civics tests. Loaded after the Civics bank (items/v8.js to v8d.js) and after state-tests2.js and state-ma.js, which define ST.tests.MA. Civics shows only for the
   states listed in SUBJ.civ.states in app.js.

   MASSACHUSETTS, GRADE 8 (MCAS Civics). Source: Massachusetts DESE, "MCAS Civics Test Design"
   (doe.mass.edu/mcas/tdd/civics-testdesign.html, read 2026-12-23) and the "Grade 8 Civics Expectations and
   Clarification Document for Assessment" (Fall 2026).
   - Two parts, 50 points. (1) A state-level performance task on ONE of the seven topics: 14 points = seven one-point
     selected-response questions, three written answers worth 1 point and one written answer worth 4 points.
     (2) An end-of-course test: 36 points, all machine scored (multiple choice, multiple select, technology enhanced).
   - Reporting categories, by points: Foundations (Topics 1 and 2) about 30% (14 points); institutions and structure of
     U.S. and Massachusetts government (Topics 3 and 6) about 33% (17 points); rights and responsibilities, the
     Constitution, and news and media literacy (Topics 4, 5 and 7) about 37% (19 points); each plus or minus 5%.
   Owlmark's practice test: 47 questions, 50 points. It opens with one task set (11 questions, 14 points) and goes on
   with 36 one-point questions. The mix by QUESTIONS is 13 / 16 / 18. Because the task's 11 questions carry 14 points,
   the points come to 16 / 16 / 18, 13 / 19 / 18 or 13 / 16 / 21 depending on the task's category, all inside the
   state's plus-or-minus-5% bands (12.5 to 17.5, 14.5 to 19.5 and 16.5 to 21.5 points). The state gives the second part
   in points only; ours uses 36 questions worth one point each. The four written answers are scored by a parent with a
   checklist (one line per point). No timer: the state allows 45 to 50 and 50 to 60 minutes but the test is untimed
   in practice here. The released questions of 2024 to 2026 were used only as a model of level and style. */
{
const ST = window.OWL_STATE, B = window.OWL_BANK.V8;
if (ST && ST.tests.MA && B){
  const task = it => !!it.psg; // the seven task sets are the only questions with a shared source
  ST.tests.MA.civ = {
    short: 'MCAS Civics', test: 'MCAS Civics practice', minutes: 0, slack: 0,
    timeNote: 'no timer on this practice test',
    lenNote: 'It has two parts, like the real test: a task of 11 questions about one source, then 36 more questions. It is fine to do the two parts in two sittings.',
    cats: { f: 'Foundations of government', s: 'Institutions and structure of U.S. and Massachusetts government', r: 'Rights and responsibilities, the Constitution, and news and media literacy' },
    grades: { 8: { len: 47, mix: { f: 13, s: 16, r: 18 } } },
    cat: it => it.cat,
    onTest: () => true,
    fullOnly: task,                                    // a quick sample or a weekly set uses the stand-alone questions
    cap: [{ n: 1, test: task }],                       // exactly one task set
    quota: [{ n: 1, from: 0, force: true, test: task }], // and it opens the test, like the first session of the real one
    about(g){ return `Built like the Grade ${g} MCAS Civics test design: 50 points in two parts. Part 1 is a task on one of the seven civics topics, with a source, seven one-point questions, three short written answers and one longer written answer worth 4 points. Part 2 has 36 one-point questions that the computer scores (multiple choice, choose-two, two-part and drag-and-drop). Questions come from the state's three reporting categories in about the same shares as the real test. A parent scores the four written answers with a checklist.`; },
    writeNote: 'On the real test, trained readers score the written answers: three are worth 1 point and one is worth up to 4 points. Read each answer together and check it against the checklist. Each line is one point.',
    tips: {
      f: 'Pick one idea, such as “consent of the governed” or separation of powers, and ask “Where did this idea come from, and where do we see it in our government today?”',
      s: 'When the news mentions Congress, the president, a court, the Governor or your own town meeting or city council, ask “Which branch is this, and which level of government?”',
      r: 'Read one news story and one opinion piece on the same subject together. Ask “Which one reports facts, which one argues, and what evidence does each give?”' },
    note: 'Practice scores show strengths and next steps. They are not official MCAS scores and do not predict an achievement level. Owlmark is not affiliated with the Massachusetts Department of Elementary and Secondary Education.'
  };
}
}
