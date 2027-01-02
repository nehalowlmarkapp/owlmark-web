// The homeschool pages: /homeschool (national), /homeschool/florida, and the states in homeschool-states.cjs. Run: node tools/mkhomeschool.cjs
// Words are written here by hand; the styles come from How Owlmark compares, and the FAQ data is made from the visible questions.
// Rules: lead with lessons, practice and Owl Notes (not tests). Never say Owlmark is a full curriculum, counts as a state's required
// test or evaluation, or is approved by a scholarship program. Check the Florida law and scholarship lines against SOURCES first.
// SOURCES: government websites only, the state education department first (Nehal, 2027-01-02). Florida, read that day: Florida Statutes
// 1002.41 and 1002.395; fldoe.org "annual assessment requirement" and the PEP questions page.
const fs = require('fs'), path = require('path'), { check } = require('./titles.cjs');
const PUB = path.join(__dirname, '..', 'public'), SITE = 'https://owlmarkapp.com', DAY = '2027-01-02', DAYT = 'January 2, 2027';
const css = fs.readFileSync(path.join(PUB, 'how-owlmark-compares.html'), 'utf8').match(/<style>[\s\S]*?<\/style>/)[0];
const plain = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
const td = (l, t) => `<td data-l="${l}">${t}</td>`;
const table = (heads, rows) => `<table class="two"><thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>\n${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => td(heads[i + 1], c)).join('')}</tr>`).join('\n')}\n</tbody></table>`;
const ask = (state) => `<div class="box" id="talk"><h2 style="margin-top:0">Homeschool parents: help shape Owlmark</h2>
<p>I run Owlmark, and I would like to talk with 10 ${state}homeschool parents for about 20 minutes each. I want to hear how you plan your week, what records you keep and what is missing today. It is a conversation, not a sales call.</p>
<p>Write to <a href="mailto:admin@owlmarkapp.com?subject=Homeschool%20parent%20talk">admin@owlmarkapp.com</a> with your state and your children’s grades. Please leave out their names.</p>
<p style="margin-bottom:0">Nehal Patel, founder of Owlmark</p></div>`;
const PLANS = `<p>Owlmark is free to try with no credit card. The free plan has 3 quick sample tests a day in each subject for each child, and 133 Owl Notes study guides in full. Lessons, topic practice and weekly plans are on the paid plans.</p>
<ul class="key">
<li><b>One subject:</b> $6.99 a month or $59 a year for math or ELA reading.</li>
<li><b>Family:</b> $9.99 a month or $79 a year for math and ELA reading together.</li>
</ul>
<p>Both paid plans cover up to 3 children. Both include science from grade 3, and social studies in the <a href="/social-studies">14 states and grades</a> where we have it.</p>`;
function page(p) {
  const url = SITE + p.at, faq = p.faq.map(([q, a]) => `<h3>${q}</h3>\n<p>${a}</p>`).join('\n');
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', itemListElement: p.crumbs.map(([name, at], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + at })) },
    { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) }] };
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<script>try{if(localStorage.getItem("owl.theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}</script>
<meta charset="utf-8">
<script>if(location.hostname==="www.owlmarkapp.com")location.replace("https://owlmarkapp.com"+location.pathname+location.search+location.hash)</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/owl-icon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<title>${check(p.title, url)}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<link href="/fonts/fonts.css" rel="stylesheet">
<link href="/legal.css" rel="stylesheet">
${css}
</head>
<body>
<nav><a href="/" class="brand"><img src="/logo-owl.svg" width="32" height="32" alt="Owlmark owl logo"> <span class="lgtx">Owlmark<small class="lgtag">Short practice. Calm, confident test days.</small></span></a></nav>
<main>
<p class="crumb">${p.crumbs.map(([n, at], i) => i === p.crumbs.length - 1 ? `<span aria-current="page">${n}</span>` : `<a href="${at}">${n}</a>`).join(' › ')}</p>
<h1>${p.h1}</h1>
<p class="meta">${p.meta} · <b>Last updated <time datetime="${DAY}">${DAYT}</time></b></p>
${p.body}
<h2>Questions homeschool parents ask</h2>
${faq}
<p class="note">${p.note}</p>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</main>
<footer><a href="/">Home</a> · <a href="/homeschool">Homeschool</a> · <a href="/state-tests/">State test practice</a> · <a href="/how-owlmark-compares">How Owlmark compares</a> · <a href="/owl-notes/">Owl Notes</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms of use</a></footer>
</body>
</html>
`;
  const f = path.join(PUB, p.at.slice(1) + '.html'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html);
}
const STATES = require('./homeschool-states.cjs');
// States that joined the federal scholarship tax credit for 2027 (irs.gov list of December 31, 2026).
const FSTC = new Set('AL AK AR CO CT DC FL GA ID IN IA KS KY LA MI MS MO MT NE NV NH NJ NM NY NC ND OH OK PA SC SD TN TX UT VT VA WV WY'.split(' '));
const fed = s => FSTC.has(s.code) ? `\n<p>${s.name} has also joined the new federal scholarship tax credit for 2027 (<a href="https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc-participating-states">IRS list</a>). Scholarship groups will give out the money. Whether a homeschool can take part depends on state law (<a href="https://www.irs.gov/newsroom/treasury-irs-provide-guidance-for-the-education-freedom-tax-credit">IRS guidance</a>), so ask the group before you plan on it.</p>` : '';
const INDEP = 'Owlmark is independent. It is not affiliated with or endorsed by any state education agency, scholarship organization or test publisher, and every practice question is original.';

page({
  at: '/homeschool', crumbs: [['Home', '/'], ['Homeschool', '/homeschool']],
  title: 'Homeschool lessons, practice and study guides, K–8 | Owlmark',
  desc: 'Short lessons, practice with every step explained and printable study guides for homeschool families, Kindergarten to grade 8. Use it beside your own curriculum.',
  h1: 'Lessons, practice and study guides for homeschool families',
  meta: 'Kindergarten to grade 8 · math and ELA reading, plus science from grade 3',
  body: `<div class="ans"><p>Owlmark adds short lessons, practice and printable study guides to the curriculum you already use. It is not a full curriculum. You choose the topic, your child learns and practices it, and you see what needs another look.</p></div>
<p><a class="cta" href="/#practice">Try 10 free questions</a><a class="cta ghost" href="/owl-notes/">See the study guides</a></p>
<h2>How it fits into a homeschool day</h2>
<ol class="key">
<li><b>Teach the idea.</b> A short lesson from our talking owl explains one skill with worked examples.</li>
<li><b>Practice it.</b> Your child answers a set of 10 questions on that skill. After a wrong answer there is a hint, a second try and then every step.</li>
<li><b>Keep a study guide.</b> Print the Owl Note for the topic and put it in your child’s binder.</li>
<li><b>See what to do next.</b> The report shows what went well and what to review, with a tip to use at home.</li>
</ol>
<h2>What you get in each grade band</h2>
${table(['Grades', 'What is there'], [
  ['Kindergarten to grade 2', 'Early reading and math, with a Read to me button that reads aloud in a natural recorded voice. Owl Notes study guides, and math worksheets in big print.'],
  ['Grades 3 to 8', 'Math, ELA reading and science, with lessons, topic practice, Owl Notes study guides and math worksheets.'],
])}
<h2>What helps you as the teacher</h2>
<ul class="key">
<li><b>Pick any topic in the grade.</b> Match the practice to what you taught this week, in any order.</li>
<li><b>Or follow a plan.</b> The 36-week plan follows a school calendar, and you can move to the week before or after.</li>
<li><b>A weekly email.</b> It shows the days practiced, the skills covered and the share of answers that were right.</li>
<li><b>A different grade for each subject.</b> Turn on homeschool tools on your Account page to set grade 5 for math and grade 3 for reading.</li>
<li><b>State test practice if you want it.</b> It is there for all 50 states and DC, and you can leave it out.</li>
</ul>
<h2>What Owlmark does not do</h2>
<ul class="key">
<li><b>It does not replace your curriculum.</b> There is no full writing program, and there are no high school courses.</li>
<li><b>It does not keep your legal records.</b> Keep your own attendance and portfolio in the way your state asks.</li>
<li><b>It does not count as a required yearly test.</b> Our practice scores are not official scores.</li>
</ul>
<h2>What it costs</h2>
${PLANS}
<p><a class="cta" href="/#pricing">See the plans</a></p>
${ask('')}
<h2>Find your state</h2>
<p>Homeschool rules are different in every state, so check your state education department’s website for notices, records and testing. These pages explain the main rules in plain words, with links to the official sources:</p>
<p>${[...STATES, { slug: 'florida', name: 'Florida' }].sort((x, y) => x.name < y.name ? -1 : 1).map(s => `<a href="/homeschool/${s.slug}">${s.name}</a>`).join(' · ')}</p>
<p>For the school tests in every state, <a href="/state-tests/">pick your state</a>.</p>`,
  faq: [
    ['Is Owlmark a full homeschool curriculum?', 'No. Owlmark gives lessons, practice and study guides for math and ELA reading from Kindergarten to grade 8, and science from grade 3. Use it beside your main curriculum.'],
    ['Can I use Owlmark with more than one child?', 'Yes. Every plan covers up to 3 children, and each child has their own grade, practice and progress.'],
    ['Do my children have to do the state tests?', 'Not on Owlmark. The lessons, topic practice and study guides work on their own. Whether your child must take a yearly test depends on your state’s homeschool rules.'],
    ['Can I print things?', 'Yes. Owl Notes study guides print for every grade, and paid plans with math also print math worksheets. 133 study guides are free in full.'],
    ['Does my child need an email address?', 'No. A parent makes the account and adds each child with a nickname and a grade. There are no ads and no tracking cookies.'],
  ], note: INDEP });

page({
  at: '/homeschool/florida', crumbs: [['Home', '/'], ['Homeschool', '/homeschool'], ['Florida', '/homeschool/florida']],
  title: 'Florida homeschool practice and study guides, K–8 | Owlmark',
  desc: 'Lessons, practice and printable study guides for Florida homeschool families, K–8, with the yearly evaluation choices and PEP testing rule in plain words.',
  h1: 'Owlmark for Florida homeschool families',
  meta: 'Kindergarten to grade 8 · math and ELA reading, plus science from grade 3',
  body: `<div class="ans"><p>Owlmark gives Florida families short lessons, practice and printable study guides that follow the state’s B.E.S.T. standards in math and ELA reading. Use it beside your own curriculum. FAST practice is there if you choose the state test.</p></div>
<p><a class="cta" href="/?state=FL#practice">Try 10 free questions</a><a class="cta ghost" href="/owl-notes/">See the study guides</a></p>
<h2>What Florida asks home education parents to do</h2>
<p>These rules are for families registered for home education with their school district (<a href="https://www.flsenate.gov/Laws/Statutes/2024/1002.41">Florida Statutes, section 1002.41</a>).</p>
<ul class="key">
<li><b>Send a notice.</b> Write to the district superintendent within 30 days of starting.</li>
<li><b>Keep a portfolio.</b> It has a log of activities, written as you teach, with the titles of reading materials, and samples of your child’s work. Keep it for 2 years.</li>
<li><b>File a yearly evaluation.</b> You choose one of five ways, listed below.</li>
</ul>
<h2>The five ways to do the yearly evaluation</h2>
${table(['Choice', 'How Owlmark can help'], [
  ['A Florida-certified teacher reviews the portfolio and talks with your child', 'Printed worksheets your child has finished can be added as work samples.'],
  ['A nationally normed achievement test, given by a certified teacher', 'Practice the math and reading skills first. Our questions are not from those tests.'],
  ['The state student assessment, given by a certified teacher where the district approves', 'Take full-length FAST-style practice tests at home first.'],
  ['An evaluation by a licensed psychologist or school psychologist', 'Owlmark has no special part in this one.'],
  ['Another way that you and the superintendent agree on', 'Ask your district what it accepts.'],
])}
<p>Owlmark practice does not count as your child’s yearly evaluation.</p>
<h2>If your child has a PEP scholarship</h2>
<p>The Personalized Education Program (PEP) is separate from district home education and has its own rules.</p>
<ul class="key">
<li><b>A yearly test.</b> PEP students take a national test from the state’s approved list, or Florida’s statewide tests. In grades 3 to 8 that means the end-of-year tests. They cannot take the fall and winter FAST tests, or the Kindergarten to grade 2 tests (<a href="https://www.fldoe.org/schools/school-choice/k-12-scholarship-programs/ftc/annual-assessment-requirement.stml">Florida Department of Education</a>).</li>
<li><b>Paying for Owlmark.</b> No scholarship program has reviewed or approved Owlmark. State law lets the money pay for curriculum and instructional materials, including digital ones (<a href="https://flsenate.gov/Laws/Statutes/2025/1002.395">section 1002.395</a>). Your scholarship organization reviews each purchase (<a href="https://www.fldoe.org/schools/school-choice/k-12-scholarship-programs/ftc/pep-faqs.stml">Florida Department of Education</a>), so please confirm with it before you pay.</li>
</ul>${fed({ code: 'FL', name: 'Florida' })}
<h2>What you get</h2>
<ul class="key">
<li><b>Lessons, then practice.</b> A short lesson on each skill, then 10 questions with every step explained.</li>
<li><b>Owl Notes study guides.</b> Print them for your child’s binder. 133 are free in full.</li>
<li><b>Kindergarten to grade 2.</b> Early reading and math with a Read to me button.</li>
<li><b>Science and civics.</b> Science for grades 3 to 8, and Florida grade 7 Civics.</li>
<li><b>FAST-style practice tests.</b> These are there when you want them. See <a href="/state-tests/florida">what Florida’s tests look like</a>.</li>
</ul>
<h2>What it costs</h2>
${PLANS}
<p><a class="cta" href="/#pricing">See the plans</a></p>
${ask('Florida ')}`,
  faq: [
    ['Can a Florida homeschooler take the FAST test?', 'Yes. The state student assessment is one of the five ways to do the yearly evaluation. A certified teacher gives it at a place and under conditions the district approves, so ask your district early.'],
    ['Does Owlmark count as my child’s yearly evaluation?', 'No. Owlmark is practice. Your child still needs one of the five evaluations in Florida law, or the yearly test if they have a PEP scholarship.'],
    ['Can I use PEP scholarship money for Owlmark?', 'Ask your scholarship organization before you pay. State law allows digital instructional materials, but the organization reviews each purchase, and no scholarship program has reviewed or approved Owlmark.'],
    ['Is Owlmark a full curriculum?', 'No. It adds lessons, practice and study guides to the curriculum you use, from Kindergarten to grade 8.'],
  ], note: INDEP + ' This page explains the rules in plain words and is not legal advice. Check with your school district or scholarship organization before you decide.' });
for (const s of STATES) page({
  at: `/homeschool/${s.slug}`, crumbs: [['Home', '/'], ['Homeschool', '/homeschool'], [s.name, `/homeschool/${s.slug}`]],
  title: `${s.name} homeschool rules, lessons and practice, K–8 | Owlmark`, desc: s.desc,
  h1: `Homeschooling in ${s.name}: the rules, and how Owlmark helps`,
  meta: 'Kindergarten to grade 8 · math and ELA reading, plus science from grade 3',
  body: `<div class="ans"><p>${s.lead}</p><p>Owlmark adds short lessons, practice and printable study guides to the curriculum you already use. It is not a full curriculum.</p></div>
<p><a class="cta" href="/?state=${s.code}#practice">Try 10 free questions</a><a class="cta ghost" href="/owl-notes/">See the study guides</a></p>
<h2>What ${s.name} asks homeschool parents to do</h2>
${table(['Topic', 'The rule'], s.rules)}
${s.after || ''}
<h2>Where Owlmark helps, and where it does not</h2>
<ul class="key">
${s.help.map(h => `<li>${h}</li>`).join('\n')}
<li>Owlmark does not file forms, keep your legal records or count as a test or evaluation that the state asks for.</li>
</ul>
<h2>Scholarship and state money</h2>
${s.money}${fed(s)}
<h2>What you get</h2>
<ul class="key">
<li><b>Lessons, then practice.</b> A short lesson on each skill, then 10 questions with every step explained.</li>
<li><b>Owl Notes study guides.</b> Print them for your child’s binder. 133 are free in full.</li>
<li><b>Kindergarten to grade 2.</b> Early reading and math with a Read to me button.</li>
<li><b>State test practice, if you want it.</b> See <a href="/state-tests/${s.slug}">what ${s.name}’s school tests look like</a>.</li>
</ul>
<h2>What it costs</h2>
${PLANS}
<p><a class="cta" href="/#pricing">See the plans</a></p>
${ask(s.name + ' ')}`,
  faq: [...s.faq, ['Is Owlmark a full curriculum?', 'No. It adds lessons, practice and study guides to the curriculum you use, from Kindergarten to grade 8.']],
  note: INDEP + ` We read these rules on government websites on ${DAYT}. Rules change, and this page is not legal advice, so check the official page before you decide.` });
console.log(STATES.length + 2, 'homeschool pages');
