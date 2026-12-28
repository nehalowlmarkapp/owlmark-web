/* Florida grade 7 Civics End-of-Course (EOC) practice test. Loaded after state-core.js, state-sci.js and the hf7*.js bank files.
   This file holds test rules only, no questions.

   SOURCES (read 2026-12-28): Florida Department of Education, Civics EOC Assessment Test Design Summary (October 2023) and Test Item
   Specifications (November 2023); the Civics EOC Spring 2024 released test. The test is taken on a computer in one 160-minute
   session. It has about 48 to 54 questions, counting tryout questions that do not count. Every question is multiple choice with four
   choices, and any question may have a source such as a quotation, a chart or a diagram. Reporting categories: Origins and Purposes
   of Law and Government 25 to 30%, Roles, Rights, and Responsibilities of Citizens 15 to 20%, Government Policies and Political
   Processes 20 to 25%, Organization and Function of Government 20 to 25%. On the released test, 28 of 48 questions had a source.
   OURS: 48 questions (14, 10, 12 and 12), 160 minutes, at least 26 and at most 30 with a source, at most three from one benchmark. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK;
if (ST){
  const pic = it => !!it.fig;
  // A visitor without a plan gets a small sample of the bank. Then the limits are loosened, so that the test is still full.
  const small = () => { const n = ((BK.HF7 || {}).items || []).length; return n > 0 && n < 200; };
  const JIT = Array.from({ length: 26 }, () => Math.floor(Math.random() * 5) - 2);
  const CODES = [...Object.entries({ 1: 11, 2: 10, 3: 15, 4: 3 }).flatMap(([s, n]) => Array.from({ length: n }, (_, i) => `SS.7.CG.${s}.${i + 1}`))];
  const socFL = {
    short: 'Civics EOC', test: 'Civics EOC practice', minutes: 160, timeNote: '160 minutes, like test day',
    lenNote: 'The real test has about 48 to 54 questions, and some of them are tryout questions that do not count. This practice test takes a while.',
    grades: { 7: { len: 48, mix: { o: 14, c: 10, p: 12, g: 12 } } },
    cats: { o: 'Origins and purposes of law and government', c: 'Roles, rights and responsibilities of citizens', p: 'Government policies and political processes', g: 'Organization and function of government' },
    cat: it => it.cat, onTest: it => it.type === 'mc' && !it.psg,
    cap: [{ get n(){ return small() ? 48 : 30; }, test: pic }, ...CODES.map(c => ({ get n(){ return small() ? 48 : 3; }, test: it => it.align.TEKS === c }))],
    // Questions with a source are spread through the whole test: about one by question 2, two by question 4, and so on up to 26.
    // JIT moves each of these points by up to two places, so that the pattern is not the same on every test.
    quota: Array.from({ length: 26 }, (_, i) => ({ n: i + 1, from: Math.max(0, Math.round(i * 46 / 26) + JIT[i]), force: true, inMix: true, test: pic })),
    about: () => 'Built like Florida\'s Civics End-of-Course Assessment, which most students take at the end of grade 7 Civics. Every question is multiple choice with four choices, in the state\'s four reporting categories, and more than half of the questions come with a source to read: a quotation, a chart or a diagram. The real test has about 48 to 54 questions in one 160-minute session, and some of them are tryout questions that do not count. This practice test has 48 questions and the same time. Some schools teach Civics in grade 6 or grade 8. Ask your school when your child will take the test.',
    tips: {
      o: 'Read the first two paragraphs of the Declaration of Independence together. Ask "Which words here would a king have disliked most, and why?"',
      c: 'Pick a news story about a court case. Ask "Which right is this about, and where does that right have a limit?"',
      p: 'Look at a campaign mailer or an online ad together. Ask "Is this a fact or an opinion? What does the ad leave out?"',
      g: 'Look up who represents your family in Tallahassee and in Washington, D.C. Ask "Who would we call about a pothole, a driver license or a passport?"' },
    note: 'Practice scores show strengths and next steps. They are not official Civics EOC scores and do not predict an EOC result or an achievement level. Owlmark is not affiliated with the Florida Department of Education.'
  };
  const base0 = ST.profile;
  ST.profile = (state, subject, grade) => subject === 'socfl' && state === 'FL' && socFL.grades[grade] && window.OWL_BANK && window.OWL_BANK['HF' + grade]
    ? { key: 'FL', name: 'Florida', grade, ...socFL, ...socFL.grades[grade], extra: [], grades: undefined } : base0(state, subject, grade);
}
}
