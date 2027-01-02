/* Builds the public state test pages (public/state-tests/*.html), the index page and public/sitemap.xml
   from the state test profiles in public/items/state-*.js. Run after changing a state profile:
     node tools/mkstate.cjs
   Facts come only from the profiles (length, timing, the "about" text), so pages stay in step with the app. */
// Some test names already begin with the state (Georgia Milestones, Ohio's State Tests): do not say the state twice.
const full = (state, test) => test.startsWith(state) ? test : state + ' ' + test;
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'public'), OUT = path.join(ROOT, 'state-tests'), SITE = 'https://owlmarkapp.com';
global.window = global; global.OWL_BANKS = {};
for (const f of ['state-core.js', 'state-tests.js', 'state-tests2.js', 'state-in.js', 'state-ok.js', 'state-co.js', 'state-ut.js', 'state-ar.js', 'state-nd.js', 'state-nh.js', 'state-ia.js', 'state-mo.js', 'state-ne.js', 'state-mt.js', 'state-ms.js', 'state-ma.js', 'state-calc.js']) eval(fs.readFileSync(path.join(ROOT, 'items', f), 'utf8'));
const T = window.OWL_STATE.tests;
const NAMES = 'AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming'
  .split('|').map(x => [x.slice(0, 2), x.slice(3)]);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = n => n.toLowerCase().replace(/[^a-z]+/g, '-');
const SUBJ = { math: 'Math', read: 'Reading and writing', sci: 'Science' };
// Florida's FAST is "ELA Reading" only (writing is a separate state test), so its column and labels say so.
const SJ = (code, s) => s === 'read' && code === 'FL' ? 'ELA Reading' : SUBJ[s];
// Extra parent questions for a state page, each fact checked against the state's own documents (sources in the comment).
// Florida: FLDOE "2026-27 FAST 3-10 Reading and 3-8 Mathematics Fact Sheet" (fldoe.org/file/20102/2627FASTGrd310FS.pdf) and
// "Florida Statewide Assessment Program 2026-2027 Schedule" (fldoe.org/core/fileparse.php/5663/urlt/2627StatewideAssessmentSched.pdf), read 2026-12-24.
const STATEFAQ = { FL: { src: 'Dates, session times and level rules are from the Florida Department of Education’s 2026–27 FAST fact sheet and statewide assessment schedule. Ask your school for the exact test day.', qa: [
  ['When are FAST PM1, PM2 and PM3 in 2026–27?', 'For grades 3–10 ELA Reading and grades 3–8 Mathematics, PM1 runs August 10 to September 25, 2026, PM2 runs November 30, 2026 to January 22, 2027, and PM3 runs May 3 to May 28, 2027. PM stands for progress monitoring: the same test is given three times a year.'],
  ['Which FAST score counts?', 'PM1 gives a starting score and PM2 a mid-year score, and both are for information only. PM3, in May, is the end-of-year score and the only one used for school accountability.'],
  ['What do FAST Achievement Levels 1 to 5 mean?', 'Scores are reported in five achievement levels, from Level 1 (lowest) to Level 5 (highest). Level 3 means on grade level. To move on to grade 4, a third grader needs Level 2 or higher on the PM3 grade 3 ELA Reading test, unless a good-cause exemption applies. Owlmark shows which skills to practice next; it does not predict an official level.'],
  ['How long is each FAST test?', 'Each test is one session on one day, and it is computer-adaptive, so questions get harder or easier as your child answers. ELA Reading is 90 minutes for PM1 and PM2 and 120 minutes for PM3. Mathematics is 80 minutes in grades 3–5 and 100 minutes in grades 6–8 for PM1 and PM2, and 100 and 120 minutes for PM3.'],
  ['Does FAST include writing?', 'No. FAST ELA Reading has no essay. Florida gives a separate Writing test in grades 4–10 (March 29 to April 9, 2027). Owlmark’s Florida practice covers reading, math and science now; writing practice is coming soon.']] } };
// Kindergarten to grade 2, by state: what the state's own education department (or its law or rules) says, read 2026-12-25;
// the last 18 states (GA HI IL IA MA ME MT NE NV NH NY SD TX VT DE MI MO WY) read 2026-12-26 from: Ga. rule 160-4-2-.40; HRS
// 302A-1165; ISBE KIDS FAQ and 2026-27 assessment dates; Iowa DoE early literacy guidance and House File 784 page; 603 CMR 28.03
// (DESE screening page); 20-A MRS 4710-B and the 2026-27 MECAS guidelines; Montana OPI assessment page and BPE early literacy page;
// Neb. Rev. Stat. 79-2603; Nevada DOE kindergarten page and its 2025-26 Read by Grade 3 guide; RSA 200:59; 8 NYCRR 100.3 (NYSED);
// SD DOE assessment page; TEA key assessment dates 2026-27; 16 V.S.A. 2907; 14 Del. C. 158; MDE Guide to State Assessments
// 2026-27; RSMo 167.645; Wyo. rules 206-56 section 3. Products are not named: Owlmark's
// practice is its own and is not shaped to any vendor's screener.
// K2OWN = states where Owlmark has a practice test shaped to the state's own K-2 or grade 2 test.
const K2OWN = {
  GA: 'practice tests built from the blueprint of the kindergarten to grade 2 check that Georgia offers to its schools: 34 math questions and 36 to 40 reading questions, no timer. Your district chooses whether to use that check.',
  MI: 'practice tests built from the blueprint of Michigan’s own Early Literacy and Mathematics Benchmark, with the same number of questions in each area. The state offers this check in kindergarten to grade 2 in fall, winter and spring, and each district decides whether to use it or another one. There is no timer, and in kindergarten and grade 1 the owl reads the questions aloud.',
  AR: 'practice tests built like the state’s own ATLAS K–2 tests in math and in reading, spelling and word sounds. There is no timer, and the owl reads most questions aloud.',
  AL: 'second graders in Alabama take the ACAP Summative in math and English language arts, and our grade 2 practice tests are built like it. Kindergarten and grade 1 have short questions the owl reads aloud, with no timer.',
  TN: 'districts in Tennessee may choose to give a grade 2 TCAP test, and our grade 2 practice tests in math and reading follow the state’s grade 2 blueprints. Kindergarten and grade 1 have short questions the owl reads aloud, with no timer.',
  IN: 'second graders in Indiana take IREAD each spring, and our grade 2 reading practice test is built like it. IREAD uses the same test design in grades 2 and 3 and measures reading through the grade 3 standards. The other K–2 practice has short questions the owl reads aloud, with no timer.' };
const three = 'at the beginning, middle and end of the year';
const K2 = {
  DE: `Delaware schools screen reading in kindergarten to grade 3 three times a year, and districts choose the tool from a state list.`,
  GA: `Georgia schools screen reading in kindergarten to grade 3 three times a year, and kindergarten teachers do a state readiness check in the first six weeks.`,
  HI: `Hawaii gives a kindergarten entry assessment in a child's first 30 days of kindergarten. The state reading and math tests start in grade 3.`,
  IL: `Illinois kindergarten teachers complete the state's KIDS observation in the first 40 days of school. It is not a sit-down test. The state reading and math tests start in grade 3.`,
  IA: `Iowa schools screen reading in kindergarten to grade 3, and math in kindergarten to grade 6, three times a year.`,
  MA: `Massachusetts schools screen reading at least twice a year from kindergarten to grade 3 with a state-approved tool.`,
  ME: `Maine's state reading and math tests start in grade 3. In kindergarten to grade 2, a child is screened for reading difficulties when a teacher sees signs of one.`,
  MO: `Missouri schools check reading in kindergarten to grade 3 at the beginning and end of each year with a state-approved tool.`,
  MT: `Montana's state reading and math tests start in grade 3. Younger children are checked for the state's early literacy programs only when a parent asks.`,
  NE: `Nebraska schools check reading in kindergarten to grade 3 three times a year with a state-approved tool.`,
  NV: `Nevada schools check reading in kindergarten to grade 3 during the year, and teachers do a state kindergarten entry assessment in the fall.`,
  NH: `New Hampshire schools screen reading at least twice a year from kindergarten to grade 3.`,
  NY: `New York does not allow traditional standardized tests in kindergarten to grade 2. The state reading and math tests start in grade 3. Schools may still use short checks to guide teaching.`,
  SD: `South Dakota's state reading and math tests start in grade 3.`,
  TX: `Texas schools check reading readiness in the first 60 school days of kindergarten, and screen for dyslexia in kindergarten and grade 1. New state-approved reading and math checks for kindergarten to grade 3 start in 2027–28.`,
  VT: `Vermont schools screen reading at least once a year in kindergarten to grade 3.`,
  WY: `Wyoming schools screen reading in kindergarten to grade 3 three times a year with a state-approved tool.`,
  AK: `Alaska schools check early reading skills in kindergarten to grade 3 three times a year.`,
  AZ: 'Arizona schools screen early reading skills, and districts choose the tool.', CA: 'California schools screen for reading difficulties in kindergarten to grade 2, and districts choose the tool from a state list.',
  CO: 'Colorado schools check early reading skills with a state-approved reading check.', CT: 'Connecticut schools check early reading skills three times a year with a state-approved tool.',
  DC: 'DC schools screen for reading difficulties each year in kindergarten to grade 2, and each school system chooses the tool.', ID: 'Idaho gives its own Idaho Reading Indicator (IRI) in kindergarten to grade 3 each fall and spring.',
  KS: 'Kansas schools screen students three times a year.', KY: 'Kentucky schools check early reading skills, and districts choose the tool.', LA: 'Louisiana gives a literacy screener and a numeracy (math) screener in kindergarten to grade 3.',
  MD: 'Maryland checks reading, math and social skills at the start of kindergarten.', MN: 'Minnesota schools screen early reading skills three times a year.', MS: 'Mississippi schools screen early reading in kindergarten to grade 3 three times a year.',
  NC: 'North Carolina uses state-developed math checks in kindergarten to grade 2, or a local version of them.', ND: 'North Dakota schools give reading and math checks at least twice a year, starting in kindergarten.', NJ: 'New Jersey schools screen early reading skills three times a year, and districts choose the tool.',
  NM: 'New Mexico gives reading and math checks in kindergarten to grade 2.', OH: 'Ohio schools give a math check in kindergarten to grade 3 at the start of the school year.', OK: `Oklahoma schools screen reading in kindergarten to grade 3 ${three}.`,
  OR: 'Oregon schools screen early reading skills in kindergarten with a state-approved tool.', PA: 'Pennsylvania schools choose a reading screener for kindergarten to grade 3 from a state list.', RI: 'Rhode Island schools screen reading at least once a year, and districts choose the tool.',
  SC: 'South Carolina gives a Kindergarten Readiness Assessment in the first 45 days of school.', UT: `Utah schools check reading in kindergarten to grade 3 ${three}.`, VA: 'Virginia gives its literacy screener, VALLSS, in fall and spring, and checks math and social skills in kindergarten.',
  WA: 'Washington schools screen early reading skills in kindergarten to grade 2, and districts choose the tool.', WI: 'Wisconsin schools give a state reading check from 4-year-old kindergarten to grade 3.', WV: 'West Virginia schools check early skills three times a year.' };
const span = gs => { const n = gs.map(gn).sort((a, b) => a - b); if (!n.length) return ''; const runs = []; for (const g of n){ const r = runs[runs.length - 1]; if (r && g === r[1] + 1) r[1] = g; else runs.push([g, g]); } const f = x => x === 0 ? 'K' : x; return runs.map(([a, b]) => a === b ? `${f(a)}` : `${f(a)}–${b}`).join(', '); };
const gn = g => g === 'K' ? 0 : +g, GL = g => g === 'K' ? 'Kindergarten' : 'Grade ' + g, GS = g => g === 'K' ? 'kindergarten' : 'grade-' + g;
// "52 questions, including 2 written answers", as in the app's test chooser.
const lenOf = o => `${o.len} questions${o.wr ? `, including ${o.wr} written answer${o.wr === 1 ? '' : 's'}` : ''}`;
const timeSay = t => /^\d/.test(t) ? ` and a time limit of ${t}` : /^no (time limit|timer)/.test(t) ? ` and has ${t}` : /^(untimed|about)/.test(t) ? ` and is ${t}` : `, ${t}`; // "The practice test has 34 questions ..."
const timeOf = o => o.minutes ? `${o.minutes} minutes` : (o.timeNote || 'untimed').replace(/, like test day$/, '').replace(/^untimed practice$/, 'untimed');

// Florida uses the app's built-in FAST banks, not a state profile.
const FL = { name: 'FAST', subj: {
  math: { test: 'FAST Mathematics practice', grades: Object.fromEntries(['3', '4', '5', '6', '7', '8'].map(g => [g, { len: +g <= 5 ? '35–40' : '36–40', minutes: +g <= 5 ? 80 : 100,
    about: `Built like the Florida FAST Grade ${g} math test (B.E.S.T. standards): questions in the same reporting categories and balance as the state's test design summary, mostly multiple choice with some typed answers. The full practice test is timed at ${+g <= 5 ? 80 : 100} minutes, the time allowed in the fall and winter checks.` }])) },
  read: { test: 'FAST ELA Reading practice', grades: Object.fromEntries(['3', '4', '5', '6', '7', '8'].map(g => [g, { len: '36–40', minutes: 90,
    about: `Built like the Florida FAST Grade ${g} ELA Reading test (B.E.S.T. standards): stories, poems and articles with questions on reading prose and poetry, informational text, and vocabulary. The full practice test is timed at 90 minutes, the time allowed in the fall and winter checks.` }])) } } };

// Science (grades 3-8 in every state). The science profiles need the question banks, so their facts are collected from
// the running app by tools/mksamples.cjs (the `facts` of each "<state>-<grade>-sci" entry in tools/state-samples.json).
// `general` marks general science practice that is not shaped to the state's science test: pages must say so.
function withSci(code, d){
  const gs = {};
  for (const g of SCI_GRADES){ const f = (SAMPLES[`${code}-${g}-sci`] || {}).facts; if (f) gs[g] = { len: f.len, wr: 0, minutes: f.minutes, timeNote: f.timeNote, about: f.about, general: !!f.general, short: f.short }; }
  return Object.keys(gs).length ? { ...d, subj: { ...d.subj, sci: { test: 'Science practice', grades: gs } } } : d;
}
const SCI_GRADES = ['3', '4', '5', '6', '7', '8'];
function data(code){ const d = data0(code); return d && Object.keys(d.subj).length ? withSci(code, d) : d; }
function data0(code){
  if (code === 'FL') return FL;
  const t = T[code]; if (!t) return null;
  const out = { name: t.name, subj: {} };
  for (const s of ['math', 'read']){
    const x = t[s]; if (!x) continue; const gs = {};
    for (const [g, gv] of Object.entries(x.grades || {})){ if (!gv) continue; const o = { ...x, ...gv, grade: g };
      gs[g] = { nm: gv.name, len: o.len, wr: (o.mix && o.mix.resp) || 0, minutes: o.minutes, timeNote: o.timeNote, about: typeof o.about === 'function' ? o.about.call(o, g, o) : (o.about || '') }; }
    if (Object.keys(gs).length) out.subj[s] = { test: x.test, grades: gs };
  }
  return out;
}

const { fit, check } = require('./titles.cjs');
const head = (title, desc, url) => `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<script>try{if(localStorage.getItem("owl.theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}</script>
<meta charset="utf-8">
<script>if(location.hostname==="www.owlmarkapp.com")location.replace("https://owlmarkapp.com"+location.pathname+location.search+location.hash)</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/owl-icon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<title>${esc(check(title, url))}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<link href="/fonts/fonts.css" rel="stylesheet">
<link href="/legal.css" rel="stylesheet">
<style>
.gcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin:12px 0 8px}
.gcard{border:2px solid var(--teal2);border-radius:14px;padding:12px 14px}.gcard b{font:600 20px Fredoka,sans-serif;display:block}.gcard span{color:var(--soft);font-size:15px}
.gcard a.go{display:inline-block;margin-top:8px;font-weight:800;font-size:15px}
details{border-top:1px solid var(--teal2);padding:8px 0}details summary{cursor:pointer;font-weight:700}details p{margin:6px 0 4px}
.cta{display:inline-block;background:var(--sun);color:#10262d;font-weight:800;text-decoration:none;border-radius:999px;padding:12px 22px;margin:8px 8px 0 0}
.cta.ghost{background:transparent;border:2px solid currentColor;color:inherit}
.slist{columns:3 200px;padding-left:0;list-style:none}.slist li{break-inside:avoid;margin:0 0 8px}.slist small{color:var(--soft)}
.shero{display:grid;grid-template-columns:1.25fr 1fr;gap:26px;align-items:center;background:var(--teal);color:#fff;border-radius:22px;padding:30px 30px;margin:0 0 22px}
.shero h1{color:#fff;font-size:clamp(26px,3.4vw,36px);margin:0 0 10px;line-height:1.15}.shsub{font-size:18px;font-weight:700;margin:0 0 14px;color:#ffe08a}
.shpts{list-style:none;padding:0;margin:0;display:grid;gap:10px}.shpts li{display:flex;gap:10px;align-items:flex-start;font-size:16px;line-height:1.35}.shpts li>span:first-child{font-size:22px;line-height:1}
.shbox{background:#fff;color:#10262d;border-radius:18px;padding:20px;display:grid;gap:10px;box-shadow:0 12px 30px rgba(0,0,0,.18)}.shbox h2{margin:0;font-size:22px;color:#0f4c5c}
.shbox fieldset{border:0;padding:0;margin:0;display:flex;gap:10px;flex-wrap:wrap}.shbox legend,.shbox>label{font-weight:800;font-size:15px;padding:0;margin-bottom:4px}
.shbox fieldset label{border:2px solid #cfdde0;border-radius:999px;padding:8px 14px;font-weight:700;cursor:pointer}.shbox fieldset label:has(input:checked){border-color:#0f4c5c;background:#e6f2f4}
.shbox select{font:inherit;font-weight:700;padding:10px 12px;border:2px solid #cfdde0;border-radius:12px;background:#fff;color:#10262d}
.shbox .cta{border:0;font:800 18px 'Nunito Sans',sans-serif;cursor:pointer;margin:4px 0 0;text-align:center;min-height:50px}.shbox .note{margin:0;font-size:14px;color:#4a5f66}.shbox .note a{color:#0f4c5c}
@media(max-width:760px){.shero{grid-template-columns:1fr;padding:22px 18px}}@media(min-width:1040px){.shero{margin:0 -150px 22px;padding:36px 40px;grid-template-columns:1.35fr 1fr}}
.gt{width:100%;border-collapse:collapse;margin:12px 0 8px}.gt th,.gt td{border:1px solid var(--teal2);padding:8px 10px;text-align:left;vertical-align:top;font-size:15px;line-height:1.4}
.gt thead th{background:var(--teal);color:#fff;font:600 16px Fredoka,sans-serif}.gt th[scope=row]{white-space:nowrap;font:600 16px Fredoka,sans-serif}
.gt small{display:block;color:var(--soft);font-size:14px}.gt b{display:block;font-size:14px}.gt a{font-weight:800;white-space:nowrap;margin-right:8px}.gt a.sm{font-weight:600}
@media(max-width:700px){.gt thead{display:none}.gt,.gt tbody,.gt tr,.gt th,.gt td{display:block}.gt tr{border:2px solid var(--teal2);border-radius:14px;margin:0 0 10px;padding:8px 12px}.gt th,.gt td{border:0;padding:3px 0}
.gt th[scope=row]{font-size:19px}.gt td{display:grid;grid-template-columns:5.5em 1fr;column-gap:8px}.gt td::before{content:attr(data-l);font-weight:800;grid-row:span 3}.gt td>*{grid-column:2}}
.note{color:var(--soft);font-size:15px}.trust{color:var(--soft);font-size:15px;font-weight:700;margin:10px 0 0}
</style>
</head>
<body>
<nav><a href="/" class="brand"><img src="/logo-owl.svg" width="32" height="32" alt="Owlmark owl logo"> <span class="lgtx">Owlmark<small class="lgtag">Short practice. Calm, confident test days.</small></span></a></nav>
<main>
`;
// The state's own social studies Owl Notes, if it has any (tools/mknotes.cjs lists every page; Texas and Massachusetts use the unnamed sets).
const NURL = fs.existsSync(path.join(__dirname, 'notes-urls.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'notes-urls.json'), 'utf8')) : [];
const socNotes = name => { const at = `/owl-notes/${name.toLowerCase().replace(/[^a-z]+/g, '-')}-grade-`;
  const l = name === 'Texas' ? [['8', '/owl-notes/grade-8-social-studies']] : name === 'Massachusetts' ? [['8', '/owl-notes/grade-8-civics']]
    : NURL.filter(u => u.startsWith(at) && u.split('/').length === 3).map(u => [u.slice(at.length)[0], u]).sort();
  return l.length ? ` ${name === 'Massachusetts' ? 'Civics' : 'Social studies'}: ${l.map(([g, u], i) => `<a href="${u}">${i ? g : 'Grade ' + g}</a>`).join(' · ')}.` : ''; };
const foot = `</main>
<footer><a href="/">Home</a> · <a href="/state-tests/">State test practice</a> · <a href="/how-owlmark-compares">How Owlmark compares</a> · <a href="/owl-notes/">Owl Notes</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms of use</a></footer>
</body>
</html>
`;
const INDEP = 'Owlmark is independent. It is not affiliated with or endorsed by any state education agency or test publisher, and every practice question is original.';

let SEO; // tools/mkseo.cjs: fact strip, questions, grade sections and links; set below, once the samples are loaded
function statePage(code, name, d){
  const url = `${SITE}/state-tests/${slug(name)}`, subs = Object.entries(d.subj);
  const allG = [...new Set(subs.flatMap(([, x]) => Object.keys(x.grades)))];
  // Some test names already start with the state ("New York State Tests"): don't say the state twice.
  // Title and H1 pattern Nick asked for (2026-12-21): "Free ACAP Practice Test & Sample Questions – Alabama State Test".
  const short = d.name.replace(/ Tests$/, ''), h1 = / Tests$/.test(d.name) ? `Free ${short} Test Practice & Sample Questions` : d.name.startsWith(name) ? `Free ${short} Practice Test & Sample Questions` : `Free ${short} Practice Test & Sample Questions – ${code === 'DC' ? 'Washington, DC' : name + ' State'} Test`;
  const title = fit(`${h1} | Owlmark`, h1, h1.replace(/( State)? Test$/, ''));
  const desc = `Free ${d.name} practice for ${name}: ${subs.filter(([s]) => s !== 'sci').map(([s, x]) => `${SUBJ[s].toLowerCase()} grades ${span(Object.keys(x.grades))}`).join(', ')}${d.subj.sci ? `, plus science practice for grades ${span(Object.keys(d.subj.sci.grades))}` : ''}. Original questions with step-by-step explanations, lessons and a parent report.`;
  let h = head(title, desc, url).replace('</style>', SEO.CSS + SEO.STATECSS + '</style>') + SEO.crumb(SEO.stateCrumb(code));
  // Top of the page: our own quick-start box (pick a grade and subject, start with no email or sign-up).
  const gmap = Object.fromEntries(subs.map(([s, x]) => [s, Object.keys(x.grades).sort((a, b) => gn(a) - gn(b))]));
  h += `<section class="shero"><div class="shl"><h1>${esc(h1)}</h1>
<p class="shsub">Try ${esc(full(name, d.name))} style questions in about 10 minutes. No email needed.</p>
${SEO.strip(code, d)}</div>
<form class="shbox" id="shform" action="/" method="get" data-grades="${esc(JSON.stringify(gmap))}"><h2>Start free ${esc(d.name.replace(/ Tests$/, ''))} practice</h2>
<input type="hidden" name="state" value="${code}">
<fieldset><legend>Subject</legend>${subs.map(([s], i) => `<label><input type="radio" name="subject" value="${s}"${i ? '' : ' checked'}> ${SUBW[s]}</label>`).join('')}</fieldset>
<label for="shg">Grade</label><select id="shg" name="grade">${gmap[subs[0][0]].map(g => `<option value="${g}">${GL(g)}</option>`).join('')}</select>
<button class="cta" type="submit">Start free practice</button>
<p class="note">A free practice set of 10 questions. Full-length practice tests are part of the paid plans, which start at $6.99 a month. <a href="/#pricing">See plans</a></p></form></section>
<script>(function(){var f=document.getElementById('shform');if(!f)return;var G=JSON.parse(f.dataset.grades),sel=f.querySelector('select');
function fill(){var s=f.querySelector('input[name=subject]:checked').value,cur=sel.value;sel.innerHTML='';G[s].forEach(function(g){var o=document.createElement('option');o.value=g;o.textContent=g==='K'?'Kindergarten':'Grade '+g;sel.appendChild(o)});if(G[s].indexOf(cur)>=0)sel.value=cur}
f.addEventListener('change',function(e){if(e.target.name==='subject')fill()});
f.addEventListener('submit',function(e){e.preventDefault();location.href='/?state=${code}&grade='+encodeURIComponent(sel.value)+'&subject='+f.querySelector('input[name=subject]:checked').value+'#practice'})})();</script>
${SEO.jump(code)}<ul class="pts"><li><span aria-hidden="true">📝</span><span><b>Same kinds of questions</b> as the ${esc(d.name)}, written fresh by Owlmark</span></li>
<li><span aria-hidden="true">🦉</span><span><b>Every answer explained</b> step by step, with a hint and a second try</span></li>
<li><span aria-hidden="true">📊</span><span><b>A parent report</b> that shows which skills to practice next</span></li>
<li><span aria-hidden="true">🔒</span><span><b>No ads</b>, and children never give an email address</span></li></ul>
${SEO.chgBox(code)}<p class="meta">${subs.map(([s, x]) => `${SJ(code, s)}, grades ${span(Object.keys(x.grades))}`).join(' · ')}</p>
<p>Practice tests built to match the ${esc(full(name, d.name))}: the same number of questions, the same kinds of questions and the same timing (or no time limit), so test day feels familiar. A talking owl teacher opens every skill with a short lesson, every question has a step-by-step explanation, and parents get a plain-English report with a mistake fingerprint that shows which kinds of mistakes keep coming back.</p>
`;
  // One table of grades and subjects (Nick 2026-12-23: shorten the state page). Each cell gives the practice test's
  // length and time, a link to practice and a link to the grade page with sample questions and the longer test facts.
  const cols = ['math', 'read', 'sci'].filter(s => d.subj[s]);
  const rows = [...new Set(['K', '1', '2', ...allG])].sort((a, b) => gn(a) - gn(b));
  const tmin = o => o.minutes ? `${o.minutes} min` : 'untimed';
  const cell = (s, g) => {
    const o = d.subj[s].grades[g], app = `/?state=${code}&amp;grade=${g}&amp;subject=${s}#practice`;
    if (o) return `${s === 'sci' ? `<b>${o.general ? 'General science practice' : esc(o.short)}</b>` : o.nm ? `<b>${esc(o.nm)}</b>` : ''}<small>${o.len} questions${o.wr ? ` (${o.wr} written)` : ''} · ${tmin(o)}</small><span class="ln"><a href="${app}">Practice →</a> <a class="sm" href="${gurl(name, g, s)}">Sample questions</a></span>`;
    if (s === 'sci') return gn(g) < 3 ? '<small>Starts in grade 3</small>' : '<small>Not yet</small>';
    return `<small>${gn(g) < 3 ? (code === 'FL' ? 'Star-style practice' : `Early ${SUBU[s]} skills`) : 'Grade-level practice'}</small><a href="${app}">Practice →</a>`;
  };
  const sg = d.subj.sci ? Object.entries(d.subj.sci.grades) : [], shaped = sg.filter(([, o]) => !o.general), M = SCI[code];
  h += `<h2>${esc(name)} practice by grade and subject</h2>
<table class="gt"><thead><tr><th scope="col">Grade</th>${cols.map(s => `<th scope="col">${SJ(code, s)}</th>`).join('')}</tr></thead>
<tbody>${rows.map(g => `<tr><th scope="row">${GL(g)}</th>${cols.map(s => `<td data-l="${SJ(code, s)}">${cell(s, g)}</td>`).join('')}</tr>`).join('\n')}</tbody></table>
<p class="note">Each line shows the length and timing of the full practice test. “Sample questions” opens a page with test facts, what the test covers and worked examples.</p>
${sg.length ? `<p class="note"><b>Science:</b> ${shaped.length ? `the ${(shaped.length > 1 ? 'grade ' + shaped.slice(0, -1).map(([g]) => g).join(', ') + ' and ' + shaped[shaped.length - 1][0] : 'grade ' + shaped[0][0])} practice test${shaped.length > 1 ? 's are' : ' is'} built like the state science test (${esc(shaped[0][1].short)}). ${shaped.length < sg.length ? 'The other grades have general science practice, which is not shaped to a state test.' : ''}` : `${M && M.confirmed ? `${esc(name)} tests science in ${gradesText(M.grades)} (${esc(M.test)}). ` : ''}Owlmark's science practice for grades 3 to 8 is general practice on grade-level topics, with lessons and Owl Notes. It is not yet shaped to the state science test.`}</p>` : ''}
${EXTRA[code] ? `<p class="note"><b>${EXTRA[code][0]}:</b> ${EXTRA[code][1]} <a href="/?state=${code}&amp;grade=${EXTRA[code][3] || 8}&amp;subject=${EXTRA[code][2]}#practice">Practice →</a></p>
` : ''}<p class="note"><b>Kindergarten to grade 2:</b> ${code === 'FL' ? 'practice built like the Star Early Literacy, Star Reading and Star Math checks that Florida uses three times a year: short questions the owl reads aloud, no timer, 27 questions for early literacy and 34 for reading and math.' : `${K2OWN[code] || 'short questions the owl reads aloud, no timer, and a practice test of 27 to 34 questions.'} ${K2[code] || ''} ${K2OWN[code] ? '' : `Our practice builds the same early skills. It is not a copy of any school check. `}Your child's school can tell you which checks it uses.`.replace(/ +/g, ' ')}</p>
`;
  // Printable study guides for the same grades (Owl Notes), one link per grade and subject.
  const ON = [['math', 'Math'], ['reading', 'Reading'], ['science', 'Science']];
  h += `<p class="note"><b>Printable study guides:</b> <a href="/owl-notes/">Owl Notes</a> are study notes for every skill, Kindergarten to grade 8 (science from grade 3), several free in each grade. ${ON.map(([u, n]) => `${n}: ${(u === 'science' ? [3, 4, 5, 6, 7, 8] : ['K', 1, 2, 3, 4, 5, 6, 7, 8]).map((g, i) => `<a href="/owl-notes/${g === 'K' ? 'kindergarten' : 'grade-' + g}-${u}">${g === 'K' ? 'Kindergarten' : g === (u === 'science' ? 3 : 1) ? 'Grade ' + g : g}</a>`).join(' · ')}`).join('. ')}.${socNotes(name)}</p>
`;
  h += SEO.sections(code, d) + SEO.miss(code);
  const SF = STATEFAQ[code], qa = [...SEO.stateQA(code, d).filter(([q]) => !SF || !/timed|adaptive|writing/.test(q)), ...(SF ? SF.qa : [])];
  h += `<h2>${esc(name)} test questions parents ask</h2>
${qa.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
${SF ? `<p class="note">${esc(SF.src)}</p>\n` : ''}${SEO.cmpLinks(code)}${SEO.stateLd(code, d, qa)}`;
  h += `<h2>How Owlmark helps your child get ready</h2>
<ul>
<li><b>Weekly plan:</b> a 36-week school-year plan, a few short days a week, lighter on holiday weeks.</li>
<li><b>Lessons for every skill:</b> a talking owl teacher walks through each idea, then a worked example and a quick check.</li>
<li><b>Practice by topic:</b> short sets of 10 questions that get harder or easier with your child’s answers, with a hint and a second try.</li>
<li><b>Full-length practice tests</b> with a new mix of questions each time, so your child can take several without repeats.</li>
<li><b>Parent reports:</b> skills mastered and still to practice, a mistake fingerprint and a readiness estimate. No confusing codes.</li>
</ul>
<p>Children in kindergarten through grade 2${d.name === 'FAST' ? ' practice the skills checked in the early-grade Florida tests' : (Object.values(d.subj).some(x => Object.keys(x.grades).some(g => gn(g) < 3)) ? ' practice grade-level skills' : ' practice grade-level skills, since state tests start in grade 3')}.</p>
<p><a class="cta" href="/?state=${code}#practice">Start practicing free</a></p>
<p class="note">${INDEP} Test lengths and timing follow public information from the state; where a state publishes only ranges, the practice says it is approximate.</p>
<p class="note"><a href="/state-tests/">See every state's practice test</a></p>
`;
  return h + foot;
}

// Grade-level pages (/state-tests/<state>/grade-3-math): test facts, what the test covers, a few original sample
// questions with worked answers, and parent FAQs. Samples come from tools/state-samples.json, which tools/mksamples.cjs
// collects from the app itself (so each page shows questions that really are on that state's practice test).
const SAMPLES = fs.existsSync(path.join(__dirname, 'state-samples.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'state-samples.json'), 'utf8')) : {};
const SUBW = { math: 'Math', read: 'Reading', sci: 'Science' }, SUBU = { math: 'math', read: 'reading', sci: 'science' };
// Which grades each state tests in science (tools/state-science.json, from the coverage sheet). Only confirmed rows are stated on pages.
const SCI = JSON.parse(fs.readFileSync(path.join(__dirname, 'state-science.json'), 'utf8')).states;
// One-state subjects that have no grade pages yet: a line under the table (facts from public/items/state-soc.js and state-civ.js).
const EXTRA = { TX: ['Social studies', 'a STAAR Social Studies practice test for grade 8, with 40 questions on U.S. history to 1877.', 'soc'], CO: ['Social studies', 'a CMAS Social Studies practice test for grade 7, with 36 questions on the Eastern Hemisphere in 65 minutes.', 'soc', 7], DE: ['Social studies', 'a DeSSA Social Studies practice test for each grade from 4 to 8, with 30 questions on the course that Delaware tests in that grade.', 'soc', 4], FL: ['Social studies', 'a Civics EOC practice test for grade 7, with 48 multiple-choice questions in 160 minutes, in the four parts of Florida\u2019s Civics End-of-Course Assessment.', 'soc', 7], GA: ['Social studies', 'a Georgia Milestones Social Studies practice test for grade 8, with 38 questions on Georgia\u2019s history, geography, government and economy.', 'soc'], IN: ['Social studies', 'an ILEARN Social Studies practice test for grade 5, with 40 questions on early U.S. history, civics, geography and economics.', 'soc', 5], KY: ['Social studies', 'a KSA Social Studies practice test for grades 5 and 8, with 40 questions in 120 minutes on civics, economics, geography and history, with Kentucky\u2019s own story.', 'soc', 5], LA: ['Social studies', 'a LEAP Social Studies practice test for each grade from 3 to 8, with 40 questions on the course that Louisiana teaches in that grade.', 'soc', 3], MD: ['Social studies', 'an MCAP Social Studies practice test for grade 8, with 40 questions on United States history and two argument sets about sources.', 'soc'], MI: ['Social studies', 'an M-STEP Social Studies practice test for grade 5 (50 questions) and grade 8 (53 questions), on history, geography, civics and economics, with Michigan\u2019s own story in grade 5.', 'soc', 5], TN: ['Social studies', 'TCAP Social Studies practice tests for grades 6, 7 and 8, with 44 questions each: ancient history, world history to the age of exploration, and United States history to 1877 with Tennessee\u2019s part in it.', 'soc', 6], VA: ['Social studies', 'SOL Social Studies practice tests with 40 questions each: Virginia Studies (grade 4 here) and Civics and Economics (grade 7 here). Some Virginia school districts teach these courses in another grade or use a local test instead.', 'soc', 4], WI: ['Social studies', 'Forward Social Studies practice tests for grades 4 and 8, with 40 questions each on people and cultures, economics, geography, history and government, with Wisconsin\u2019s own story.', 'soc', 4], MA: ['Social studies', 'an MCAS Civics practice test for grade 8, with one source task and 36 more questions (47 in all).', 'civ'] };
const gradesText = gs => { const n = [...gs].sort((a, b) => a - b); return n.length > 2 && n[n.length - 1] - n[0] === n.length - 1 ? `grades ${n[0]} to ${n[n.length - 1]}` : n.length === 1 ? `grade ${n[0]}` : `grades ${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`; };
// The honest line for a general science page: what the state tests, and that this practice is not shaped to it.
const sciState = (code, name, g) => { const M = SCI[code];
  if (!M || !M.confirmed) return '';
  return M.grades.includes(+g) ? `${name} tests science in ${gradesText(M.grades)} (${M.test}). This grade ${g} practice covers grade-level science topics. It is general practice and is not yet shaped to that test.`
    : `${name} tests science in ${gradesText(M.grades)} (${M.test}), so there is no state science test in grade ${g}. This practice builds grade ${g} science skills on the way to it.`; };
// Science: the topics this state teaches in this grade (from the app, see mksamples.cjs), each with its Owl Note's first sentence.
const NOTE_AT = fs.existsSync(path.join(__dirname, 'notes-science.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'notes-science.json'), 'utf8')) : {};
const sciTopics = (name, g, sm) => { const T = sm.topics || []; if (!T.length) return '';
  const li = t => { const n = NOTE_AT[`S${g}-${t.id}`] || NOTE_AT[`S${t.ng}-${t.id}`]; return `<li>${n ? `<a href="${n[0]}">${esc(t.name)}</a>: ${esc(n[1])}` : `<b>${esc(t.name)}</b>`}</li>`; };
  return `<h2>Grade ${g} science topics in ${esc(name)}</h2>
<p>${sm.band ? `${esc(name)} sets its science topics for grades 6 to 8 together, and each school chooses the year. Our grade ${g} practice starts with the topics below, and the topics of the other two grades are open, too.` : `These are the topics that ${esc(name)} teaches in grade ${g} science. Schools choose the order.`} Owlmark has a lesson and practice for each one. The links open our study guides, called Owl Notes. Some are free in full, and the others show a free preview.</p>
<ul>${T.map(li).join('\n')}</ul>
`; };
const gurl = (name, g, s) => `/state-tests/${slug(name)}/${GS(g)}-${SUBU[s]}`;
const para = t => esc(t).replace(/\n/g, '<br>');
function gradePage(code, name, d, s, g, o){
  if (o.nm) d = { ...d, name: o.nm }; // a grade with its own test name (Indiana grade 2 reading: IREAD)
  // Science: a state-shaped practice test is named for the state's science test ("Texas STAAR Science"); general
  // science practice names only the state and says plainly that it is not shaped to a state test.
  const sci = s === 'sci', gen = sci && o.general, sciT = sci && !gen ? `${o.short.startsWith(name) ? '' : name + ' '}${o.short}${/science/i.test(o.short) ? '' : ' Science'}` : '';
  const tn = gen ? name : sci ? sciT : `${d.name.startsWith(name) ? '' : name + ' '}${d.name.replace(/ Tests$/, '')}`, url = SITE + gurl(name, g, s), sm = SAMPLES[`${code}-${g}-${s}`] || {};
  const h1 = gen ? `${name} ${GL(g)} science practice` : sci ? `${sciT} ${GL(g)} practice test` : `${tn} ${GL(g)} ${SUBW[s]} practice test`;
  const title = fit(`${h1} and sample questions | Owlmark`, `${h1} and sample questions`, `${h1} & sample questions`, `${h1} | Owlmark`, h1); // Nick 2026-12-21: grade page titles and H1s keep this wording; 2026-12-30: long titles drop words from the end only
  const tname = sci ? (gen ? '' : sciT + ' ') : tn + ' ', real = sci ? o.short : d.name; // names used in sentences
  const desc = gen ? `Free ${GL(g).toLowerCase()} science practice for ${name}. Topics include ${(sm.topics || []).slice(0, 3).map(t => t.name.replace(/:.*/, '')).map(t => /^Earth/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1)).join('; ')}. Sample questions with step-by-step answers.`
    : `Free ${sci ? sciT : tn} ${GL(g).toLowerCase()} ${sci ? '' : SUBU[s] + ' '}practice: ${o.len} questions, ${timeOf(o)}. Original sample questions with step-by-step answers, what the test covers, and tips for parents.`;
  const cats = sm.cats ? Object.entries(sm.cats).filter(([k]) => !sm.mix || sm.mix[k]) : [];
  const app = `/?state=${code}&amp;grade=${g}&amp;subject=${s}#practice`;
  // Say "the length the state publishes" only where the profile does not admit an estimate (main-features review, 2026-12-29).
  const lenEst = /not publish a fixed number|not the number of questions|length is approximate|does not give one long/i.test(o.about), partEst = /size of each part is our estimate/i.test(o.about);
  const faq = [
    gen ? [`How long is the grade ${g} science practice test?`, `The Owlmark practice test has ${o.len} questions and has ${timeOf(o)}. It is general science practice, so its length does not follow a state test.`]
      : [`How long is the ${tname}grade ${g} ${sci ? '' : SUBU[s] + ' '}practice test?`, `The Owlmark practice test has ${o.len} questions${timeSay(timeOf(o))}. ${sci ? `It is built from the test design the state publishes for the grade ${g} science test.` : o.timeNote === 'untimed practice' && gn(g) < 3 ? `It follows the question balance in the state's ${GL(g).toLowerCase()} ${SUBU[s]} blueprint.` : lenEst ? `The state does not give one fixed number of questions for this test, so the length is our choice. The details are above.` : `It follows the length and timing the state publishes for the grade ${g} ${SUBU[s]} test.`}`],
    gen ? [`Is this the ${name} state science test?`, `No. ${sciState(code, name, g) || 'This is general science practice. It is not built to match a state science test.'} Every Owlmark question is original. Owlmark is independent and is not affiliated with or endorsed by any state education agency or test publisher. Practice scores are not official scores.`]
      : [`Are these real ${real} questions?`, `No. Every Owlmark question is original and written to practice the same skills and question types. Owlmark is independent and is not affiliated with or endorsed by any state education agency or test publisher. Practice scores are not official scores.`],
    cats.length ? [gen ? `What does the grade ${g} science practice cover?` : `What does the grade ${g} ${SUBU[s]} test cover?`, `The practice test covers ${cats.map(([, n]) => n).join(', ')}${gen ? '.' : partEst ? `. The state does not publish exactly how its test is split, so the balance is our estimate.` : `, in the same balance as the state's test design.`}`] : null,
    [`Is the practice free?`, `Yes, your child can try practice questions free with no sign-up or credit card. Full-length practice tests, practice by topic, lessons and the weekly plan are part of the paid plans, which start at $6.99 a month.`],
    [`How should my child use the practice test?`, `Start with a short practice set to see the question types. Then take a full practice test, read the step-by-step explanation for each missed question, practice the weakest skills by topic, and take another test. Each full test uses a new mix of questions.`]
  ].filter(Boolean);
  let h = head(title, desc, url).replace('</style>', `.facts{border-collapse:collapse;margin:8px 0 14px}.facts td{border:1px solid var(--teal2);padding:8px 12px}.facts td:first-child{font-weight:700}
.sq{border:2px solid var(--teal2);border-radius:14px;padding:12px 16px;margin:12px 0}.sq ol{list-style:upper-alpha;margin:8px 0 8px 4px}.sq .tag{color:var(--soft);font-size:14px;font-weight:700}
</style>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }).replace(/</g, '\\u003c')}</script>`);
  h += `<p class="note"><a href="/state-tests/">State tests</a> › <a href="/state-tests/${slug(name)}">${esc(name)}</a> › ${GL(g)} ${SUBU[s]}</p>
<h1>${esc(h1)}</h1>
<p>${esc(o.about)}</p>${gen && sciState(code, name, g) ? `\n<p>${esc(sciState(code, name, g))}</p>` : ''}
<table class="facts"><tr><td>Test</td><td>${gen ? `General science practice, ${GL(g).toLowerCase()}` : sci ? `${esc(sciT)}, ${GL(g).toLowerCase()}` : `${esc(full(name, d.name))}, ${GL(g).toLowerCase()} ${SUBU[s]}`}</td></tr><tr><td>Practice test length</td><td>${lenOf(o)}</td></tr><tr><td>Time</td><td>${esc(timeOf(o))}</td></tr></table>
<p><a class="cta" href="${app}">Start grade ${g} ${SUBU[s]} practice free</a><a class="cta ghost" href="/#pricing">See plans</a></p>
<p class="trust">No sign-up or credit card needed to try · No ads · Children never give an email address</p>
`;
  if (code === 'IN' && g === '3' && s === 'read') h += `<p><b>Also in grade 3: IREAD.</b> Indiana third graders who did not pass IREAD in grade 2 take it in the spring of grade 3. It checks reading foundations, nonfiction and stories. The grade 2 <a href="/state-tests/indiana/grade-2-reading">IREAD practice test</a> uses grade 3 level passages, so it works for third graders too.</p>
`;
  if (cats.length) h += `<h2>What the grade ${g} ${gen ? 'science practice' : SUBU[s] + ' test'} covers</h2>
<ul>${cats.map(([k, n]) => `<li><b>${esc(n)}</b>${sm.mix && sm.mix[k] ? (sm.mix[k] === o.len ? `: all ${o.len} questions on the practice test.` : `: about ${sm.mix[k]} of ${o.len} questions on the practice test.`) : '.'}${sm.tips && sm.tips[k] ? ` <span class="note">At home: ${esc(sm.tips[k])}</span>` : ''}</li>`).join('\n')}</ul>
`;
  if (sci) h += sciTopics(name, g, sm);
  if (sm.q && sm.q.length) h += `<h2>${GL(g)} ${SUBU[s]} sample questions</h2>
<p>These are original Owlmark questions from the grade ${g} practice. Try each one, then open the answer to see every step.</p>
${sm.psg ? `<div class="sq psg"><span class="tag">Read the passage, then answer sample questions 1 to ${sm.q.filter(q => q.p).length}.</span><h3>${esc(sm.psg.title)}</h3>${sm.psg.by ? `<p class="note">${esc(sm.psg.by)}</p>` : ''}${sm.psg.paras.map(x => `<p>${para(x)}</p>`).join('')}</div>\n` : ''}${sm.q.map((q, i) => `<div class="sq"><span class="tag">Sample question ${i + 1}${q.cat ? ' · ' + esc(q.cat) : ''}</span><p>${para(q.stem)}</p>${q.choices ? `<ol>${q.choices.map(c => `<li>${esc(c)}</li>`).join('')}</ol>` : '<p class="note">Type your answer.</p>'}
<details><summary>Show the answer and the steps</summary><p><b>Answer: ${esc(q.ans)}</b></p><p>${para(q.why)}</p></details></div>`).join('\n')}
<p><a class="cta" href="${app}">Practice more grade ${g} questions</a></p>
`;
  h += `<h2>Questions parents ask</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
<h2>More ${esc(d.name)} practice for ${esc(name)}</h2>
<ul class="slist">${Object.entries(d.subj).flatMap(([s2, x]) => Object.keys(x.grades).sort((a, b) => gn(a) - gn(b)).filter(g2 => !(s2 === s && g2 === g)).map(g2 => `<li><a href="${gurl(name, g2, s2)}">${GL(g2)} ${SUBU[s2]}</a></li>`)).join('')}</ul>
<p class="note">${INDEP} ${sm.note ? esc(sm.note) : ''}</p>
`;
  return h + foot;
}
if (process.argv.includes('--list')){
  const L = []; for (const [code, name] of NAMES){ const d = data(code); if (!d) continue; for (const [s, x] of Object.entries(d.subj)) if (s !== 'sci') for (const g of Object.keys(x.grades)) L.push([code, g, s]); for (const g of SCI_GRADES) L.push([code, g, 'sci']); }
  console.log(JSON.stringify(L)); process.exit(0);
}
fs.mkdirSync(OUT, { recursive: true });
SEO = require('./mkseo.cjs')({ names: NAMES, data, sci: SCI, samples: SAMPLES, k2: K2, k2own: K2OWN, esc, slug, SITE, INDEP, head, foot });
const pages = [], gpages = [];
for (const [code, name] of NAMES){
  const d = data(code); if (!d || !Object.keys(d.subj).length) continue;
  fs.writeFileSync(path.join(OUT, slug(name) + '.html'), statePage(code, name, d)); pages.push([code, name, d]);
  fs.mkdirSync(path.join(OUT, slug(name)), { recursive: true });
  for (const [s, x] of Object.entries(d.subj)) for (const [g, o] of Object.entries(x.grades)){ fs.writeFileSync(path.join(ROOT, gurl(name, g, s) + '.html'), gradePage(code, name, d, s, g, o)); gpages.push(gurl(name, g, s)); }
}
// The pages of 2026-12-30: ten "what is changing" pages, the state vs. state pages and "How Owlmark compares".
const extra = [];
const page = (u, html) => { fs.mkdirSync(path.dirname(path.join(ROOT, u)), { recursive: true }); fs.writeFileSync(path.join(ROOT, u + '.html'), html); extra.push(u); };
for (const c of Object.keys(SEO.CH)) page(`/state-tests/${slug(Object.fromEntries(NAMES)[c])}/changes`, SEO.changePage(c));
for (const p of SEO.PAIRS) page(`/state-tests/compare/${SEO.pslug(p)}`, SEO.pairPage(p));
page('/how-owlmark-compares', SEO.howPage());
let idx = head('State test practice for all 50 states and DC | Owlmark', 'Practice tests matched to each state\'s grade 3–8 math and ELA reading tests: STAAR, CAASPP, FAST, NYSTP, PSSA, Georgia Milestones and more. Plus early reading and math practice for Kindergarten to grade 2.', `${SITE}/state-tests/`);
idx += `<h1>State test practice</h1>
<p class="meta">All 50 states and DC · grades 3–8 math and ELA reading · science practice for grades 3–8 · early reading and math for Kindergarten to grade 2</p>
<p>Pick your state to see its test and start practicing. Each practice test matches its state test's length, question types and timing.</p>
<p>Social studies is tested in fewer states, so it has a page of its own: <a href="/social-studies">Social Studies practice by state</a>.</p>
<p>Want to see them side by side? <a href="/state-tests/compare">Compare all 50 state tests</a>: questions, time limits, writing and science grades.</p>
<p>Some tests are new this year or next. See what is changing in ${Object.keys(SEO.CH).map(c => { const n = Object.fromEntries(NAMES)[c]; return `<a href="/state-tests/${slug(n)}/changes">${esc(n)}</a>`; }).join(', ')}.</p>
<ul class="slist">${pages.map(([c, n, d]) => `<li><a href="/state-tests/${slug(n)}">${esc(n)}</a><br><small>${esc(d.name)}</small></li>`).join('')}</ul>
<p class="note">${INDEP}</p>
`;
fs.writeFileSync(path.join(OUT, 'index.html'), idx + foot);
fs.writeFileSync(path.join(OUT, 'compare.html'), require('./mkcompare.cjs')({ names: NAMES, data, sci: SCI, head, foot, esc, slug, SITE, INDEP, SEO }));
// The Social Studies page (/social-studies). The list of states lived on the home page until 2026-12-28, when Nehal asked for it
// to be moved ("This doesn't belong on a homepage. Relocate"). The list itself is tools/social-studies-list.html: add a state there.
const socList = fs.readFileSync(path.join(__dirname, 'social-studies-list.html'), 'utf8').trim(), socN = (socList.match(/<li>/g) || []).length;
const socDesc = `Social studies practice for the ${socN} states that give a statewide test before high school: topic lessons, Owl Notes study guides and a practice test for each.`;
fs.writeFileSync(path.join(ROOT, 'social-studies.html'), head(`Social Studies practice in ${socN} states | Owlmark`, socDesc, `${SITE}/social-studies`)
  .replace('</style>', `.soclist{list-style:none;padding:0;margin:18px 0;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}.soclist li{border:2px solid var(--teal2);border-radius:14px;padding:12px 14px;line-height:1.5}.soclist small{color:var(--soft)}\n</style>`)
  + `<h1>Social Studies practice in ${socN} states</h1>
<p class="meta">History, civics and government, geography and economics · in the grades where your state tests it · included with every paid plan</p>
<p>Owlmark has social studies practice for the ${socN} states that give a statewide test before high school. Depending on the state, that covers history, civics and government, geography and economics. Pick your state and grade to try a free set.</p>
${socList}
<h2>What each state gets</h2>
<ul>
<li><b>Topic practice with lessons.</b> Short sets on one topic at a time, with a lesson first and step-by-step explanations after every question.</li>
<li><b>A practice test.</b> Built from that state's own published test design, with the same number of questions, parts and time where the state publishes them.</li>
<li><b>Owl Notes study guides.</b> One for every topic, to read on screen or print. About a quarter of them are free.</li>
</ul>
<p>Social studies is included with every paid plan at no extra cost, the same as science. <a href="/#pricing">See the plans</a>, or start with the free samples.</p>
<p><a class="cta" href="/#practice">Try a free set</a><a class="cta ghost" href="/state-tests/">Math, reading and science by state</a></p>
<p class="note">Most other states do not give a statewide social studies test in Kindergarten to Grade 8, so they are not listed. Owlmark is independent and is not affiliated with or endorsed by any state education agency or test publisher, and every practice question is original.</p>
` + foot.replace('<a href="/owl-notes/">', '<a href="/social-studies">Social Studies</a> · <a href="/owl-notes/">'));
const homeAt = path.join(ROOT, 'index.html');
fs.writeFileSync(homeAt, require('./home-faq.cjs')(fs.readFileSync(homeAt, 'utf8')));
const urls = [`${SITE}/`, `${SITE}/state-tests/`, `${SITE}/state-tests/compare`, ...extra.map(u => SITE + u), `${SITE}/social-studies`, `${SITE}/our-story`, `${SITE}/homeschool`, `${SITE}/homeschool/florida`, ...require('./homeschool-states.cjs').map(s => `${SITE}/homeschool/${s.slug}`), `${SITE}/parents`, ...pages.map(([, n]) => `${SITE}/state-tests/${slug(n)}`), ...gpages.map(u => SITE + u), ...(fs.existsSync(path.join(__dirname, 'notes-urls.json')) ? [`${SITE}/owl-notes/`, ...JSON.parse(fs.readFileSync(path.join(__dirname, 'notes-urls.json'), 'utf8')).filter(u => u !== '/owl-notes/').map(u => SITE + u)] : []), `${SITE}/privacy`, `${SITE}/terms`];
const SM = require('./sitemap.cjs'), smPaths = urls.map(u => u.slice(SITE.length)), smDates = SM.dates(ROOT, smPaths);
SM.save(smDates);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), SM.xml(SITE, smPaths, smDates));
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(pages.length + ' state pages, ' + gpages.length + ' grade pages');
