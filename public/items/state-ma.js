/* ===== Massachusetts: MCAS English Language Arts, grades 3-8, new design from spring 2027 =====
   Checked 2026-12-17 against DESE/Cognia "MCAS 2027 Test Design Changes for Grades 3-8 ELA" (first operational
   year spring 2027, field-tested spring 2026). Two untimed sessions, 50 points. Reporting categories: Reading,
   Language, Writing (percentages not published).
   Grades 3-5: long set (12 SR + 1 extended response), medium set (9 SR + 1 ER), two short sets (5 SR each),
     9 stand-alone language questions = 40 one-point selected-response items + 2 extended responses (5 pts each). No essay.
   Grades 6-8: long set (12 SR + 1 essay, 8 pts), medium set (9 SR + 1 ER), two short sets (5 SR each), 6 stand-alone
     language questions = 37 SR + 1 extended response + 1 essay.
   Extended response: 5 pts (writing 3, language 2), explanatory or opinion (G3-5) / explanatory or argument (G6-8),
   1-2 paragraphs. Essay (G6-8): 5 pts idea development + 3 language, explanatory or argument, 4-5 paragraphs.
   Narrative writing and two-point selected-response items are gone. Stand-alone questions assess grammar, usage and
   mechanics. SR formats: multiple choice, multi-select, technology-enhanced. Rhode Island RICAS adopts the same design for 2027 (see the end of this file). */
(function(){
const ST = window.OWL_STATE; if (!ST || !ST.tests || !ST.tests.MA || !ST.readCC) return;
const editLang = it => it.cat === 'lang' && (it.tag === 'punct' || it.tag === 'gram');
const isER = it => it.type === 'write' && it.solo && !it.essay;               // pool SR: a written answer about one passage
const isEssay = it => it.type === 'write' && !!it.essay && !it.narrative;      // pool EW: explanatory or argument essay
const young = g => +g <= 5;
const gr = g => young(g)
  ? { len: 42, resp: 2, mix: { read: 31, lang: 9, resp: 2 }, quota: [{ cat: 'resp', n: 1, from: 12, force: true, test: isER }, { cat: 'resp', n: 2, from: 26, force: true, test: isER }] }
  : { len: 39, resp: 2, mix: { read: 31, lang: 6, resp: 2 }, cap: [{ n: 1, test: isER }], quota: [{ cat: 'resp', n: 1, from: 12, force: true, test: isER }, { cat: 'resp', n: 1, from: 26, force: true, test: isEssay }] };
const mk = (nm, st, agency) => { const read = ST.readCC({ nm, agency, short: `${nm} ELA`, test: `${nm} English Language Arts practice`,
  cats: ['read', 'lang', 'resp'], names: { read: 'Reading', lang: 'Language (grammar, usage and mechanics)', resp: 'Writing (extended response and essay)' },
  lang: true, essay: g => !young(g), sr: true,
  grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, gr(g)])),
  writeNote: 'On ' + nm + ', trained readers score written answers. An extended response is worth 5 points (3 for writing, 2 for language); a Grade 6-8 essay is worth 8 (5 for developing ideas with evidence, 3 for language). Read the answer together and check each line.',
  tips: { lang: 'Proofread a short paragraph together: capitals, commas, verb tenses and words that are often mixed up.', resp: 'Practice answers that state a clear idea, back it with two details from the text, and explain how the details support it.' },
  about: (g, p) => `Built like the new ${st} ${nm} Grade ${g} English language arts test (from spring 2027): ${p.len} questions. Passage sets about stories, poems and articles, stand-alone grammar and usage questions, and ${young(g) ? 'two extended written responses' : 'one extended written response and one essay (explanatory or argument)'}. Narrative writing is no longer on ${nm}. Written answers are not scored by the app; you will see them on the report with a checklist. ${nm} is untimed, so this practice is too.` });
read.cat = it => it.type === 'write' ? 'resp' : editLang(it) ? 'lang' : 'read';
read.nonMC = .25;   // multi-select and technology-enhanced items
read.xl = true;     // DESE test design for 2027 and beyond: one long passage set with 12 selected-response questions (app.js extend)
return read; };
ST.tests.MA.read = mk('MCAS', 'Massachusetts', 'the Massachusetts Department of Elementary and Secondary Education');
// Rhode Island: RIDE's 2027 RICAS ELA test design (updated 11.04.2026, read 2026-12-21) is the same new design: two sessions, 50 points;
// grades 3-5 40 one-point items + 2 extended responses (Reading 58%, Language 30%, Writing 12%); grades 6-8 37 items + 1 extended response + 1 essay (58 / 26 / 16).
if (ST.tests.RI) ST.tests.RI.read = mk('RICAS', 'Rhode Island', 'the Rhode Island Department of Education');
})();
