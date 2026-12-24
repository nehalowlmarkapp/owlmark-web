/* ===== Read aloud on full-length practice tests, by state (grades 3-8) =====
   Which questions a state's own test can read aloud, checked state by state in December 2026. The source page, the limits
   and how sure we are of each state are in the "Read-aloud on tests" tab of the state coverage sheet.
   One letter per subject, in this order: math, reading questions, science, social studies (and civics).
     A  any student can turn it on: the button is always there.
     S  the school decides, or
     P  only with a plan or accommodation: the button is there when a parent turned it on for the child.
     N  not offered on that test to anyone: no button.
     -  no such state test, or its rule was not found: handled like S, for our own practice tests in that subject.
   Reading passages are left out on purpose. No state reads them to every student, so our tests never read them. */
if (window.OWL_STATE) {
const ST = window.OWL_STATE;
const T = 'AL PPP- AK PPP- AZ ANA- AR PNP- CA SSS- CO SNSS CT SSS- DE SSAA DC SPS- FL PPPP GA PPPP HI SSS- ID SSS- IL SPA- IN SPSS '
  + 'IA SSS- KS APA- KY PPPP LA SPS- ME SS-- MD SPSS MA PPPP MI SSSS MN APA- MS PPP- MO PPP- MT SSS- NE APA- NV SSS- NH SNS- '
  + 'NJ SPS- NM SNA- NY PPP- NC PNP- ND APA- OH APA- OK PPP- OR SSS- PA SNS- RI PPP- SC PPP- SD SSS- TN PPPP TX SSSS UT ANA- '
  + 'VT SPS- VA PPPP WA SSS- WV PPP- WI AAAA WY ASA-';
const RULE = {}, w = T.split(' '); for (let i = 0; i < w.length; i += 2) RULE[w[i]] = w[i + 1];
// Grades where a state that reads reading questions aloud does not: Iowa and Kansas only from grade 6, Mississippi and
// South Carolina never in grade 3.
const NO_READ = { IA: '345', KS: '345', MS: '3', SC: '3' };
const AT = { math: 0, read: 1, sci: 2, soc: 3, civ: 3 };
/* tts('OH', 'math', '5') -> 'on' (always there), 'ask' (a parent turns it on) or '' (never). */
ST.tts = (code, subj, g) => {
  if (!RULE[code] || !(subj in AT) || !/^[3-8]$/.test(String(g))) return '';
  if (subj === 'read' && (NO_READ[code] || '').includes(String(g))) return '';
  const r = RULE[code][AT[subj]]; return r === 'A' ? 'on' : r === 'N' ? '' : 'ask';
};
}
