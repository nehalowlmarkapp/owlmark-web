/* The page that compares every state's test: /state-tests/compare. Called by tools/mkstate.cjs, so it is rebuilt with the state pages.
   Question counts come from the test profiles; tools/compare-facts.json holds the rest (times, written answers) and the counts
   that a state publishes differently or not at all. The numbers in the text are counted from the table, never typed. */
const fs = require('fs'), path = require('path');
module.exports = ({ names, data, sci, head, foot, esc, slug, SITE, INDEP, SEO }) => {
  const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'compare-facts.json'), 'utf8')), G = ['3', '4', '5', '6', '7', '8'];
  const day = new Date(F.checked + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const nums = (d, s) => G.map(g => ((d.subj[s] || {}).grades || {})[g]).filter(Boolean).flatMap(o => String(o.len).split('–').map(Number));
  const rng = n => { const a = Math.min(...n), b = Math.max(...n); return a === b ? `${a}` : `${a} to ${b}`; };
  const list = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const rows = names.map(([c, n]) => { const d = data(c), f = F.states[c]; if (!d || !f) throw new Error('compare: no facts for ' + c);
    const m = nums(d, 'math'), s = sci[c], gs = s.grades;
    return { c, n, f, test: d.name, m, math: f.math || rng(m), ela: f.ela || rng(nums(d, 'read')), sci: !s.confirmed ? 'Ask your school' : gs.length > 3 ? `${gs[0]} to ${gs[gs.length - 1]}` : list(gs.map(String)) }; });
  const by = l => rows.filter(r => r.f.limit === l), none = by('none'), timed = by('timed'), ad = rows.filter(r => r.f.adaptive), sci58 = rows.filter(r => r.sci === '5 and 8');
  const pub = rows.filter(r => !r.f.math), lo = Math.min(...pub.flatMap(r => r.m)), hi = Math.max(...pub.flatMap(r => r.m));
  const at = v => list(pub.filter(r => r.m.includes(v)).map(r => r.n)), nm = r => (/^District/.test(r.n) ? 'the ' : '') + r.n;
  const word = none.length > rows.length / 2 ? 'In most states, no.' : 'It depends on the state.';
  const qa = [
    ['Are state tests timed?', `${word} We found no time limit in ${none.length} of the 50 states and DC. Timed sessions are used in ${timed.length}: ${list(timed.map(nm))}. Schools in the others plan a set amount of time or do not publish a rule we could confirm.`],
    ['What grades take state tests?', 'Every state tests reading and math each year in grades 3 to 8, because federal law requires it. Science is tested at least once in grades 3 to 5 and once in grades 6 to 9. Some states also test Kindergarten to grade 2.'],
    ['Which states use adaptive tests?', `An adaptive test gives harder or easier questions depending on your child's answers. At least ${ad.length} of 51 are adaptive: ${list(ad.map(nm))}.`],
    ['Which state test is the shortest?', `In math, the fewest questions we found in one grade is ${lo}, in ${at(lo)}. The most is ${hi}, in ${at(hi)}. A shorter test is not an easier one: every state covers the full year of math for the grade.`],
    ['We are moving to another state. What changes for my child?', 'The skills in math and reading are mostly the same from state to state. What changes is the test itself: how long it is, whether there is a clock, and how much writing it asks for. Choose both states above the table to see them together.'],
  ];
  const url = `${SITE}/state-tests/compare`, title = 'State tests compared 2026–27: length, time limits and writing in all 50 states | Owlmark';
  const desc = `Compare the grade 3 to 8 state tests in all 50 states and DC: number of questions, time limits, essays and science grades. ${none.length} have no time limit.`;
  const org = { '@type': 'EducationalOrganization', name: 'Owlmark', url: SITE + '/' };
  const cr = [['State tests', '/state-tests/'], ['Compare', '/state-tests/compare']];
  // The same table as a file, for anyone who wants to work with it (and for the Dataset data below).
  const csv = [['State', 'Test', 'Math questions', 'ELA questions', 'Time', 'Writing', 'Science grades'], ...rows.map(r => [r.n, r.test, r.math, r.ela, r.f.time, r.f.write, r.sci])].map(x => x.map(v => /[",]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v).join(',')).join('\r\n') + '\r\n';
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'state-tests', 'state-tests-2026-27.csv'), '\ufeff' + csv);
  const dsText = 'State tests for grades 3 to 8 in all 50 states and DC, 2026–27: test name, math and ELA questions, time, writing and science grades.';
  const ld = { '@context': 'https://schema.org', '@graph': [
    SEO.crumbLd(cr),
    { '@type': 'Dataset', name: 'State tests compared, 2026–27', description: dsText, url, dateModified: F.checked, creator: org, isAccessibleForFree: true, spatialCoverage: 'United States', variableMeasured: ['Math questions', 'ELA questions', 'Time', 'Writing', 'Science grades'], distribution: { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE}/state-tests/state-tests-2026-27.csv` } },
    { '@type': 'Article', headline: 'State tests compared: length, time limits and writing in all 50 states', url, datePublished: F.checked, dateModified: F.checked, author: org, publisher: org },
    { '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) } ] };
  const opt = rows.map(r => `<option value="${r.c}">${esc(r.n)}</option>`).join('');
  const css = SEO.CSS + `.cmp{border:2px solid var(--teal2);border-radius:16px;padding:14px 16px;margin:18px 0 12px}.cmp>b{display:block;font:600 19px Fredoka,sans-serif;margin:0 0 8px}
.cmp .pick{display:grid;grid-template-columns:1fr 1fr auto;gap:10px;align-items:end}.cmp label{font-weight:700;font-size:15px;display:grid;gap:4px;min-width:0}
.cmp select,.cmp button{font:inherit;font-weight:700;min-height:46px;border:2px solid var(--teal2);border-radius:12px;padding:8px 10px;background:#fff;color:#10262d;width:100%;min-width:0}.cmp button{cursor:pointer;width:auto;padding:8px 16px}
.chg{background:#fff4d1;color:#10262d;border-radius:18px;padding:18px 20px 10px;margin:24px 0}.chg h2{margin:0 0 10px;color:#10262d}.cite{border:2px solid var(--teal2);border-radius:14px;padding:12px 16px;scroll-margin-top:20px}.cite span{overflow-wrap:anywhere}
.key{padding-left:22px}.key li{margin:0 0 8px}
.ct td:nth-child(2) b,.ct th b{font-size:15px}.ct th[scope=row]{white-space:normal;min-width:120px}.ct th small{font:400 14px 'Nunito Sans',sans-serif}.ct tr[hidden],#cmore[hidden]{display:none!important}.ct thead th{position:sticky;top:0}#cmore{display:block;width:100%;font:800 17px 'Nunito Sans',sans-serif;min-height:50px;border:2px solid var(--teal2);border-radius:999px;background:transparent;color:inherit;cursor:pointer;margin:4px 0 12px}
@media print{#cmp,#cmore{display:none!important}.ct tr,.key li{break-inside:avoid}.ct thead th{position:static}h2,h3{break-after:avoid}}
@media(min-width:1040px){.ct{width:calc(100% + 300px);margin-left:-150px}}
@media(max-width:700px){.cmp .pick{grid-template-columns:1fr 1fr}.cmp button{grid-column:1/-1;width:100%}.ct td{grid-template-columns:7.5em 1fr}}
`;
  return head(title, desc, url).replace('</style>', css + '</style>') + SEO.crumb(cr) + `<h1>State tests compared: all 50 states and DC</h1>
<p class="meta">Grades 3 to 8 · 2026–27 school year<br><b>Last updated <time datetime="${F.checked}">${day}</time></b> · <a href="#cite">Cite this page</a></p>
<p><b>State tests are not all alike.</b> A math test has ${lo} questions in one state and ${hi} in another. Some let a child work until they finish, and others stop when time is up. This page puts all of them side by side.</p>
<h2>What we found</h2>
<ul class="key">
<li><b>${none.length} of 51 have no time limit.</b> Timed sessions are used in ${timed.length}.</li>
<li><b>Math tests run from ${lo} to ${hi} questions.</b> The shortest is in ${at(lo)} and the longest is in ${at(hi)}.</li>
<li><b>At least ${ad.length} of 51 are adaptive.</b> The questions get harder or easier as your child answers.</li>
<li><b>${sci58.length} test science in grades 5 and 8.</b> The others use different grades, or more of them.</li>
</ul>
<div class="chg" id="changes"><h2>What is changing</h2>
<ul class="key">
${Object.keys(SEO.CH).map(c => { const n = names.find(x => x[0] === c)[1]; return `<li><b>${esc(n)}:</b> ${esc(SEO.CH[c].short)} <a href="/state-tests/${slug(n)}/changes">See what changed</a></li>`; }).join('\n')}
<li><b>Wyoming:</b> WY-TOPP moved to a new testing company for 2026–27, so practice screens may look different.</li>
</ul></div>
<h2>Find your state</h2>
<div class="cmp" id="cmp" hidden><b>See one state, or compare two</b><div class="pick"><label>State<select id="c1"><option value="">All states</option>${opt}</select></label><label>Compare with<select id="c2"><option value="">None</option>${opt}</select></label><button type="button" id="c0">Show all</button></div></div>
<table class="gt ct" id="ct"><thead><tr><th scope="col">State and test</th><th scope="col">Math questions</th><th scope="col">ELA questions</th><th scope="col">Time</th><th scope="col">Writing</th><th scope="col">Science grades</th></tr></thead><tbody>
${rows.map(r => `<tr id="${slug(r.n)}" data-c="${r.c}"><th scope="row"><a href="/state-tests/${slug(r.n)}">${esc(r.n)}</a><small>${esc(r.test)}</small></th><td data-l="Math">${esc(r.math)}</td><td data-l="ELA">${esc(r.ela)}</td><td data-l="Time">${esc(r.f.time)}</td><td data-l="Writing">${esc(r.f.write)}</td><td data-l="Science">${r.sci === 'Ask your school' ? r.sci : (/ /.test(r.sci) ? 'Grades ' : 'Grade ') + r.sci}</td></tr>`).join('\n')}
</tbody></table>
<button type="button" id="cmore" hidden>Show all ${rows.length} states</button>
<p class="note" id="data">${esc(dsText)} <a href="/state-tests/state-tests-2026-27.csv" download>Download the table (CSV)</a></p>
<h2>Two states side by side</h2>
<p>These are pairs many families move between.</p>
<p class="links">${SEO.PAIRS.map(p => `<a href="/state-tests/compare/${SEO.pslug(p)}">${esc(SEO.pname(p))}</a>`).join(' · ')}</p>
<h2>How to read the numbers</h2>
<p>ELA means English language arts: reading, and in most states writing too. A range such as "38 to 48" covers grades 3 to 8, because older grades often get more questions.</p>
<p>Question counts are the ones Owlmark uses in its own practice tests. We set them from each state's published test design. On test day your child may see up to about 10 more, because states mix in new questions that do not count. An adaptive test can also vary from child to child. "Not published" means the state does not give a number.</p>
<p>Times are for most children. A child with an IEP or a 504 plan may get more. Your school has the final word on dates and times.</p>
<p class="cite" id="cite"><b>Cite this page:</b> Owlmark. "State tests compared: all 50 states and DC." Last updated ${day}. <span>${url}</span></p>
<h2>What about Kindergarten to grade 2?</h2>
<p>Most state tests start in grade 3, but younger children are often checked too, usually with a short reading check. Florida checks reading and math three times a year from Kindergarten. Alabama gives its state test in grade 2, Indiana gives its IREAD reading test in grade 2, and Arkansas has state tests from Kindergarten. Open your state's page to see what your school does.</p>
<h2>Questions parents ask</h2>
${qa.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join('\n')}
<h2>Practice for your state's test</h2>
<p>Owlmark has practice for every state on this page: math and ELA reading for Kindergarten to grade 8, plus science from grade 3. You can try sample questions free, and full practice tests come with a paid plan.</p>
<p><a class="cta" href="/#practice">Try a free set</a><a class="cta ghost" href="/state-tests/">Pick your state</a></p>
<p class="note">Sources: each state education department's test blueprints, design summaries, administration manuals and parent guides, read in December 2026. Georgia's math times and New Jersey's question counts come from school district pages, and Tennessee's times are the state's 2024–25 figures. See something out of date? Write to <a href="mailto:admin@owlmarkapp.com">admin@owlmarkapp.com</a>.</p>
<p class="note">${INDEP}</p>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script>(function(){var a=document.getElementById('c1'),b=document.getElementById('c2'),r=document.querySelectorAll('#ct tbody tr');document.getElementById('cmp').hidden=false;
var m=document.getElementById('cmore'),few=window.innerWidth<=700&&!/^#[a-z]/.test(location.hash); // on a phone, six states first
function go(){var x=a.value,y=b.value,s=few&&!x&&!y;m.hidden=!s;for(var i=0;i<r.length;i++){var c=r[i].getAttribute('data-c');r[i].hidden=x||y?c!==x&&c!==y:s&&i>5}}
a.onchange=b.onchange=go;m.onclick=document.getElementById('c0').onclick=function(){few=false;a.value='';b.value='';go()};window.addEventListener('beforeprint',function(){few=false;go()});go()})()</script>
` + foot;
};
