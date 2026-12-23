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
const SUBJ = { math: 'Math', read: 'Reading and writing' };
const span = gs => { const n = gs.map(gn).sort((a, b) => a - b); if (!n.length) return ''; const runs = []; for (const g of n){ const r = runs[runs.length - 1]; if (r && g === r[1] + 1) r[1] = g; else runs.push([g, g]); } const f = x => x === 0 ? 'K' : x; return runs.map(([a, b]) => a === b ? `${f(a)}` : `${f(a)}–${b}`).join(', '); };
const gn = g => g === 'K' ? 0 : +g, GL = g => g === 'K' ? 'Kindergarten' : 'Grade ' + g, GS = g => g === 'K' ? 'kindergarten' : 'grade-' + g;
// "52 questions, including 2 written answers", as in the app's test chooser.
const lenOf = o => `${o.len} questions${o.wr ? `, including ${o.wr} written answer${o.wr === 1 ? '' : 's'}` : ''}`;
const timeOf = o => o.minutes ? `${o.minutes} minutes` : (o.timeNote || 'untimed').replace(/, like test day$/, '').replace(/^untimed practice$/, 'untimed');

// Florida uses the app's built-in FAST banks, not a state profile.
const FL = { name: 'FAST', subj: {
  math: { test: 'FAST Mathematics practice', grades: Object.fromEntries(['3', '4', '5', '6', '7', '8'].map(g => [g, { len: +g <= 5 ? '35–40' : '36–40', minutes: +g <= 5 ? 80 : 100,
    about: `Built like the Florida FAST Grade ${g} math test (B.E.S.T. standards): questions in the same reporting categories and balance as the state's test design summary, mostly multiple choice with some typed answers. The full practice test is timed at ${+g <= 5 ? 80 : 100} minutes, the time allowed in the fall and winter checks.` }])) },
  read: { test: 'FAST ELA Reading practice', grades: Object.fromEntries(['3', '4', '5', '6', '7', '8'].map(g => [g, { len: '36–40', minutes: 90,
    about: `Built like the Florida FAST Grade ${g} ELA Reading test (B.E.S.T. standards): stories, poems and articles with questions on reading prose and poetry, informational text, and vocabulary. The full practice test is timed at 90 minutes, the time allowed in the fall and winter checks.` }])) } } };

function data(code){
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
<title>${esc(title)}</title>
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
.note{color:var(--soft);font-size:15px}.trust{color:var(--soft);font-size:15px;font-weight:700;margin:10px 0 0}
</style>
</head>
<body>
<nav><a href="/" class="brand"><img src="/logo-owl.svg" width="32" height="32" alt=""> <span class="lgtx">Owlmark<small class="lgtag">Short practice. Calm, confident test days.</small></span></a></nav>
<main>
`;
const foot = `</main>
<footer><a href="/">Home</a> · <a href="/state-tests/">State test practice</a> · <a href="/owl-notes/">Owl Notes</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms of use</a></footer>
</body>
</html>
`;
const INDEP = 'Owlmark is independent. It is not affiliated with or endorsed by any state education agency or test publisher, and every practice question is original.';

function statePage(code, name, d){
  const url = `${SITE}/state-tests/${slug(name)}`, subs = Object.entries(d.subj);
  const allG = [...new Set(subs.flatMap(([, x]) => Object.keys(x.grades)))];
  // Some test names already start with the state ("New York State Tests"): don't say the state twice.
  // Title and H1 pattern Nick asked for (2026-12-21): "Free ACAP Practice Test & Sample Questions – Alabama State Test".
  const short = d.name.replace(/ Tests$/, ''), h1 = / Tests$/.test(d.name) ? `Free ${short} Test Practice & Sample Questions` : d.name.startsWith(name) ? `Free ${short} Practice Test & Sample Questions` : `Free ${short} Practice Test & Sample Questions – ${code === 'DC' ? 'Washington, DC' : name + ' State'} Test`;
  const title = `${h1} | Owlmark`;
  const desc = `Free ${d.name} practice for ${name}: ${subs.map(([s, x]) => `${SUBJ[s].toLowerCase()} grades ${span(Object.keys(x.grades))}`).join(', ')}. Original questions with step-by-step explanations, lessons and a parent report.`;
  let h = head(title, desc, url);
  // Top of the page: our own quick-start box (pick a grade and subject, start with no email or sign-up).
  const gmap = Object.fromEntries(subs.map(([s, x]) => [s, Object.keys(x.grades).sort((a, b) => gn(a) - gn(b))]));
  h += `<section class="shero"><div class="shl"><h1>${esc(h1)}</h1>
<p class="shsub">Try ${esc(full(name, d.name))} style questions in about 10 minutes. No email needed.</p>
<ul class="shpts"><li><span aria-hidden="true">📝</span><span><b>Same kinds of questions</b> as the ${esc(d.name)}, written fresh by Owlmark</span></li>
<li><span aria-hidden="true">🦉</span><span><b>Every answer explained</b> step by step, with a hint and a second try</span></li>
<li><span aria-hidden="true">📊</span><span><b>A parent report</b> that shows which skills to practice next</span></li>
<li><span aria-hidden="true">🔒</span><span><b>No ads</b>, and children never give an email address</span></li></ul></div>
<form class="shbox" id="shform" action="/" method="get" data-grades="${esc(JSON.stringify(gmap))}"><h2>Start free ${esc(d.name.replace(/ Tests$/, ''))} practice</h2>
<input type="hidden" name="state" value="${code}">
<fieldset><legend>Subject</legend>${subs.map(([s], i) => `<label><input type="radio" name="subject" value="${s}"${i ? '' : ' checked'}> ${SUBW[s]}</label>`).join('')}</fieldset>
<label for="shg">Grade</label><select id="shg" name="grade">${gmap[subs[0][0]].map(g => `<option value="${g}">${GL(g)}</option>`).join('')}</select>
<button class="cta" type="submit">Start free practice</button>
<p class="note">A free practice set of 10 questions. Full-length practice tests are part of the paid plans. <a href="/#pricing">See plans</a></p></form></section>
<script>(function(){var f=document.getElementById('shform');if(!f)return;var G=JSON.parse(f.dataset.grades),sel=f.querySelector('select');
function fill(){var s=f.querySelector('input[name=subject]:checked').value,cur=sel.value;sel.innerHTML='';G[s].forEach(function(g){var o=document.createElement('option');o.value=g;o.textContent=g==='K'?'Kindergarten':'Grade '+g;sel.appendChild(o)});if(G[s].indexOf(cur)>=0)sel.value=cur}
f.addEventListener('change',function(e){if(e.target.name==='subject')fill()});
f.addEventListener('submit',function(e){e.preventDefault();location.href='/?state=${code}&grade='+encodeURIComponent(sel.value)+'&subject='+f.querySelector('input[name=subject]:checked').value+'#practice'})})();</script>
<p class="meta">${subs.map(([s, x]) => `${SUBJ[s]}, grades ${span(Object.keys(x.grades))}`).join(' · ')}</p>
<p>Practice tests built to match the ${esc(full(name, d.name))}: the same number of questions, the same kinds of questions and the same timing (or no time limit), so test day feels familiar. A talking owl teacher opens every skill with a short lesson, every question has a step-by-step explanation, and parents get a plain-English report with a mistake fingerprint that shows which kinds of mistakes keep coming back.</p>
`;
  for (const [s, x] of subs){
    const gs = Object.entries(x.grades).sort((a, b) => gn(a[0]) - gn(b[0]));
    h += `<h2>${esc(d.name)} ${SUBJ[s].toLowerCase()}</h2>
<div class="gcards">${gs.map(([g, o]) => `<div class="gcard"><b>${GL(g)}${o.nm ? ' · ' + esc(o.nm) : ''}</b><span>${lenOf(o)} · ${esc(timeOf(o))}</span><br><a class="go" href="/?state=${code}&amp;grade=${g}&amp;subject=${s}#practice">Practice ${GL(g)} →</a><br><a href="${gurl(name, g, s)}">Sample questions and test facts</a></div>`).join('')}</div>
${gs.map(([g, o]) => `<details><summary>About the ${GL(g)} practice test</summary><p>${esc(o.about)}</p></details>`).join('\n')}
`;
  }
  if (code === 'FL') h += `<h2>Kindergarten to grade 2 in Florida</h2>
<p>Florida's FAST progress monitoring starts in kindergarten. Kindergarten to grade 2 use Star Early Literacy, Star Reading and Star Math three times a year. Owlmark has practice built like those checks: short questions the owl reads aloud, no timer, 27 questions for early literacy and 34 for reading and math.</p>
<div class="gcards">${[['K', 'Kindergarten'], ['1', 'Grade 1'], ['2', 'Grade 2']].map(([g, n]) => `<div class="gcard"><b>${n}</b><span>Star-style reading and math practice</span><br><a class="go" href="/?state=FL&amp;grade=${g}&amp;subject=read#practice">Reading practice →</a><br><a class="go" href="/?state=FL&amp;grade=${g}&amp;subject=math#practice">Math practice →</a></div>`).join('')}</div>
`;
  if (code !== 'FL') h += `<h2>Kindergarten to grade 2 in ${esc(name)}</h2>
<p>The ${esc(d.name)} practice tests above cover the grades listed there. For kindergarten, grade 1 and grade 2, Owlmark has early reading and math practice built for young children: short questions the owl reads aloud, no timer, and a practice test of 27 to 34 questions. Reading covers letters and sounds, word reading, vocabulary and short passages. Math covers counting, place value, addition and subtraction, measurement and shapes. Many schools check these skills a few times a year with a short screener chosen by the school or district. This practice builds the same skills and is not tied to any one screener.</p>
<div class="gcards">${[['K', 'Kindergarten'], ['1', 'Grade 1'], ['2', 'Grade 2']].map(([g, n]) => `<div class="gcard"><b>${n}</b><span>Early reading and math skills</span><br><a class="go" href="/?state=${code}&amp;grade=${g}&amp;subject=read#practice">Reading practice →</a><br><a class="go" href="/?state=${code}&amp;grade=${g}&amp;subject=math#practice">Math practice →</a></div>`).join('')}</div>
`;
  h += `<h2>How Owlmark helps your child get ready</h2>
<ul>
<li><b>Weekly plan:</b> a 36-week school-year plan, a few short days a week, lighter on holiday weeks.</li>
<li><b>Lessons for every skill:</b> a talking owl teacher walks through each idea, then a worked example and a quick check.</li>
<li><b>Practice by topic:</b> short sets of 10 questions that go from easy to hard, with a hint and a second try.</li>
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
const SUBW = { math: 'Math', read: 'Reading' }, SUBU = { math: 'math', read: 'reading' };
const gurl = (name, g, s) => `/state-tests/${slug(name)}/${GS(g)}-${SUBU[s]}`;
const para = t => esc(t).replace(/\n/g, '<br>');
function gradePage(code, name, d, s, g, o){
  if (o.nm) d = { ...d, name: o.nm }; // a grade with its own test name (Indiana grade 2 reading: IREAD)
  const tn = `${d.name.startsWith(name) ? '' : name + ' '}${d.name.replace(/ Tests$/, '')}`, url = SITE + gurl(name, g, s), sm = SAMPLES[`${code}-${g}-${s}`] || {};
  const title = `${tn} ${GL(g)} ${SUBW[s]} practice test and sample questions | Owlmark`; // Nick 2026-12-21: grade page titles and H1s stay as they are
  const desc = `Free ${tn} ${GL(g).toLowerCase()} ${SUBU[s]} practice: ${o.len} questions, ${timeOf(o)}. Original sample questions with step-by-step answers, what the test covers, and tips for parents.`;
  const cats = sm.cats ? Object.entries(sm.cats).filter(([k]) => !sm.mix || sm.mix[k]) : [];
  const app = `/?state=${code}&amp;grade=${g}&amp;subject=${s}#practice`;
  const faq = [
    [`How long is the ${tn} grade ${g} ${SUBU[s]} practice test?`, `The Owlmark practice test has ${o.len} questions and is ${timeOf(o)}. It follows the length and timing the state publishes for the grade ${g} ${SUBU[s]} test.`],
    [`Are these real ${d.name} questions?`, `No. Every Owlmark question is original and written to practice the same skills and question types. Owlmark is independent and is not affiliated with or endorsed by any state education agency or test publisher. Practice scores are not official scores.`],
    cats.length ? [`What does the grade ${g} ${SUBU[s]} test cover?`, `The practice test covers ${cats.map(([, n]) => n).join(', ')}, in the same balance as the state's test design.`] : null,
    [`Is the practice free?`, `Yes, your child can try practice questions free with no sign-up or credit card. Full-length practice tests, practice by topic, lessons and the weekly plan are part of the paid Family plan.`],
    [`How should my child use the practice test?`, `Start with a short practice set to see the question types. Then take a full practice test, read the step-by-step explanation for each missed question, practice the weakest skills by topic, and take another test. Each full test uses a new mix of questions.`]
  ].filter(Boolean);
  let h = head(title, desc, url).replace('</style>', `.facts{border-collapse:collapse;margin:8px 0 14px}.facts td{border:1px solid var(--teal2);padding:8px 12px}.facts td:first-child{font-weight:700}
.sq{border:2px solid var(--teal2);border-radius:14px;padding:12px 16px;margin:12px 0}.sq ol{list-style:upper-alpha;margin:8px 0 8px 4px}.sq .tag{color:var(--soft);font-size:14px;font-weight:700}
</style>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }).replace(/</g, '\\u003c')}</script>`);
  h += `<p class="note"><a href="/state-tests/">State tests</a> › <a href="/state-tests/${slug(name)}">${esc(name)}</a> › ${GL(g)} ${SUBU[s]}</p>
<h1>${esc(tn)} ${GL(g)} ${SUBW[s]} practice test</h1>
<p>${esc(o.about)}</p>
<table class="facts"><tr><td>Test</td><td>${esc(full(name, d.name))}, ${GL(g).toLowerCase()} ${SUBU[s]}</td></tr><tr><td>Practice test length</td><td>${lenOf(o)}</td></tr><tr><td>Time</td><td>${esc(timeOf(o))}</td></tr></table>
<p><a class="cta" href="${app}">Start grade ${g} ${SUBU[s]} practice free</a><a class="cta ghost" href="/#pricing">See plans</a></p>
<p class="trust">No sign-up or credit card needed to try · No ads · Children never give an email address</p>
`;
  if (cats.length) h += `<h2>What the grade ${g} ${SUBU[s]} test covers</h2>
<ul>${cats.map(([k, n]) => `<li><b>${esc(n)}</b>${sm.mix && sm.mix[k] ? `: about ${sm.mix[k]} of ${o.len} questions on the practice test.` : '.'}${sm.tips && sm.tips[k] ? ` <span class="note">At home: ${esc(sm.tips[k])}</span>` : ''}</li>`).join('\n')}</ul>
`;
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
  const L = []; for (const [code, name] of NAMES){ const d = data(code); if (!d) continue; for (const [s, x] of Object.entries(d.subj)) for (const g of Object.keys(x.grades)) L.push([code, g, s]); }
  console.log(JSON.stringify(L)); process.exit(0);
}
fs.mkdirSync(OUT, { recursive: true });
const pages = [], gpages = [];
for (const [code, name] of NAMES){
  const d = data(code); if (!d || !Object.keys(d.subj).length) continue;
  fs.writeFileSync(path.join(OUT, slug(name) + '.html'), statePage(code, name, d)); pages.push([code, name, d]);
  fs.mkdirSync(path.join(OUT, slug(name)), { recursive: true });
  for (const [s, x] of Object.entries(d.subj)) for (const [g, o] of Object.entries(x.grades)){ fs.writeFileSync(path.join(ROOT, gurl(name, g, s) + '.html'), gradePage(code, name, d, s, g, o)); gpages.push(gurl(name, g, s)); }
}
let idx = head('State test practice for all 50 states and DC | Owlmark', 'Practice tests matched to each state\'s grade 3–8 math and ELA reading tests: STAAR, CAASPP, FAST, NYSTP, PSSA, Georgia Milestones and more. Original questions with explanations.', `${SITE}/state-tests/`);
idx += `<h1>State test practice</h1>
<p class="meta">All 50 states and DC · grades 3–8 math and ELA reading</p>
<p>Pick your state to see its test and start practicing. Each practice test matches its state test's length, question types and timing.</p>
<ul class="slist">${pages.map(([c, n, d]) => `<li><a href="/state-tests/${slug(n)}">${esc(n)}</a><br><small>${esc(d.name)}</small></li>`).join('')}</ul>
<p class="note">${INDEP}</p>
`;
fs.writeFileSync(path.join(OUT, 'index.html'), idx + foot);
const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE}/`, `${SITE}/state-tests/`, ...pages.map(([, n]) => `${SITE}/state-tests/${slug(n)}`), ...gpages.map(u => SITE + u), ...(fs.existsSync(path.join(__dirname, 'notes-urls.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'notes-urls.json'), 'utf8')).map(u => SITE + u) : []), `${SITE}/privacy`, `${SITE}/terms`];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(pages.length + ' state pages, ' + gpages.length + ' grade pages');
