/* Search pages and page parts asked for by Nehal on 2026-12-30. Called by tools/mkstate.cjs.
     strip, stateQA, sections, miss, stateLd   parts of every /state-tests/<state> page
     changePage                                /state-tests/<state>/changes           (tools/state-changes.cjs)
     pairPage                                  /state-tests/compare/<a>-vs-<b>        (PAIRS below)
     howPage                                   /how-owlmark-compares
   Rule: structured data is built from the same strings that are printed on the page. tools/check-schema.cjs checks it. */
const fs = require('fs'), path = require('path');
const { fit } = require('./titles.cjs');
const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'compare-facts.json'), 'utf8'));
const MISS = JSON.parse(fs.readFileSync(path.join(__dirname, 'state-miss.json'), 'utf8'));
const CH = require('./state-changes.cjs');
// The pairs families move between most (Census Bureau, American Community Survey 2024, state-to-state moves). moved = [from, to, people].
// About a dozen on purpose: a page for every one of the 1,275 pairs would be thin copies of each other.
const PAIRS = [
  { a: 'TX', b: 'FL', moved: [['FL', 'TX', 52000], ['TX', 'FL', 45000]], tips: ['Florida tests three times a year (fall, winter and May). Texas tests once in spring now, and moves to three times a year in 2027–28.', 'A child used to the Texas test should practice with a clock. A child used to the Florida test should practice writing an essay from an article.', 'Florida has a rule for grade 3: a child needs Level 2 or higher on the May reading test to move up, with some exemptions.'] },
  { a: 'CA', b: 'TX', moved: [['CA', 'TX', 77000]], tips: ['The California test adapts to your child. The Texas guides do not describe STAAR as adaptive, so expect easy and hard questions mixed together.', 'California adds a performance task in math: several linked questions about one real situation. Texas mixes in more typed, drag and graph questions instead.', 'California’s English test has a listening part. STAAR has none.'] },
  { a: 'NY', b: 'FL', moved: [['NY', 'FL', 51000]], tips: ['New York gives its tests once, over two days for each subject. Florida gives three rounds a year, one session each.', 'New York children write short answers about what they read. Florida’s reading test has no written answers, and writing is a separate test in grades 4 to 10.', 'The Florida test adapts to your child, so some questions will feel hard. That is normal.'] },
  { a: 'IL', b: 'TX', moved: [], tips: ['Illinois stops when time is up: three 60-minute math sections. In Texas a child may keep working until the end of the school day.', 'Illinois asks for two essays about texts. Texas asks for one essay plus short written answers and editing questions.', 'The Illinois English test has fewer questions, but most have two parts.'] },
  { a: 'NY', b: 'NJ', moved: [['NY', 'NJ', 57000]], tips: ['New York is untimed. New Jersey has 75-minute sessions, and a 90-minute writing session.', 'New Jersey’s test has been adaptive since spring 2026. A child can change answers only inside the same session.', 'Both states expect children to write about what they read, so written answers are worth practicing either way.'] },
  { a: 'CA', b: 'NV', moved: [['CA', 'NV', 53000]], tips: ['These two are close cousins. Both states use the Smarter Balanced tests, so the question style, the listening part and the essay feel familiar.', 'Our practice tests have the same number of math questions for both states, so nothing new to get used to there.', 'Both tests are untimed and both adapt to your child.'] },
  { a: 'CA', b: 'AZ', moved: [['CA', 'AZ', 52000]], tips: ['Arizona’s test has about twice as many math questions, so practice longer sittings.', 'The California test adapts to your child. In Arizona, children in the same grade get the same scored questions.', 'Arizona gives its writing test in its own window in April, before or during reading and math.'] },
  { a: 'FL', b: 'GA', moved: [['FL', 'GA', 52000]], tips: ['Florida tests three times a year. The Georgia Milestones come once, in spring.', 'Georgia puts writing inside the English test in grades 3, 5 and 8. Florida has a separate writing test from grade 4.', 'Georgia’s English test and scores are new since 2026, so a Georgia score cannot be compared with a Florida level.'] },
  { a: 'CA', b: 'WA', moved: [['CA', 'WA', 44000]], tips: ['Both states use the Smarter Balanced tests: adaptive questions first, then a performance task.', 'Both are untimed, and both ask for an essay from grade 3.', 'The move changes very little on test day. The start of the school year and the test dates are what differ.'] },
  { a: 'NJ', b: 'PA', moved: [['NJ', 'PA', 38000]], tips: ['The New Jersey test adapts to your child. Pennsylvania does not describe the PSSA as adaptive.', 'Pennsylvania has nine stand-alone questions on grammar, capital letters and punctuation. Practice those before the first PSSA.', 'From grade 4, Pennsylvania asks for one essay that explains a text, called a text-dependent analysis.'] },
  { a: 'FL', b: 'NC', moved: [['FL', 'NC', 34000]], tips: ['Florida tests three times a year. North Carolina’s End-of-Grade tests come at the end of the year.', 'North Carolina stops at 3 hours. Most children finish in 2.', 'Neither state puts an essay in its reading test. Florida has a separate writing test from grade 4.'] },
  { a: 'NC', b: 'SC', moved: [['NC', 'SC', 33000]], tips: ['North Carolina’s reading test has no essay. South Carolina asks for one from grade 3, so practice writing about a text.', 'North Carolina stops at 3 hours. South Carolina sets no time limit.', 'Science is tested in different grades, so a move can add or skip a science test.'] },
];
// "Texas ... an essay in grades 3 to 8": the writing fact as part of a sentence.
const WR = { TX: 'asks for an essay in grades 3 to 8', FL: 'has no essay in its reading test but gives a separate writing test from grade 4', CA: 'asks for an essay in grades 3 to 8', NY: 'asks for short written answers, plus an essay in grades 4 to 8', IL: 'asks for two essays', NJ: 'asks for one long essay', NV: 'asks for an essay in grades 3 to 8', AZ: 'asks for an essay in grades 3 to 8', GA: 'asks for an essay in grades 3, 5 and 8', WA: 'asks for an essay in grades 3 to 8', PA: 'asks for short written answers in grade 3 and an essay in grades 4 to 8', NC: 'has no essay', SC: 'asks for an essay in grades 3 to 8' };
const CSS = `.crumb{font-size:15px;color:var(--soft);margin:0 0 14px}.crumb a{font-weight:700}
.chg{background:#fff4d1;color:#10262d;border-radius:18px;padding:16px 20px;margin:20px 0}.chg h2{margin:0 0 6px;color:#10262d}.chg p{margin:6px 0}
.ans{border-left:6px solid var(--sun);background:var(--teal2);border-radius:12px;padding:14px 18px;margin:16px 0}.ans p{margin:0}
.key{padding-left:22px}.key li{margin:0 0 8px}.links{line-height:2}
.two{width:100%;border-collapse:collapse;margin:12px 0}.two th,.two td{border:1px solid var(--teal2);padding:9px 11px;text-align:left;vertical-align:top;font-size:15px;line-height:1.45}.two thead th{background:var(--teal);color:#fff;font:600 16px Fredoka,sans-serif}.two tbody th{font-weight:800}
@media(max-width:700px){.two thead{position:absolute;left:-9999px}.two,.two tbody,.two tr,.two th,.two td{display:block}.two tr{border:2px solid var(--teal2);border-radius:14px;margin:0 0 10px;padding:8px 12px}.two th,.two td{border:0;padding:3px 0}.two tbody th{font-size:17px}.two td::before{content:attr(data-l) ": ";font-weight:800}}
`;
const STATECSS = `.fstrip{margin:14px 0 0;display:grid;gap:6px}.fstrip div{display:grid;grid-template-columns:6.4em 1fr;gap:10px;background:rgba(255,255,255,.1);border-radius:10px;padding:8px 12px;font-size:15px;line-height:1.35}.fstrip dt{font-weight:800;color:#ffe08a}.fstrip dd{margin:0}.fcap{font-size:14px;margin:8px 0 0;opacity:.92;line-height:1.4}
.pts{list-style:none;padding:0;margin:18px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}.pts li{display:flex;gap:10px;margin:0;font-size:16px;line-height:1.35}
.gc{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin:12px 0}.gc>div{border:2px solid var(--teal2);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;scroll-margin-top:16px}.gc h3{margin:0 0 4px;font:600 19px Fredoka,sans-serif}.gc p{margin:0 0 8px;font-size:15px;line-height:1.45}.gc .cta{margin:auto 0 0;text-align:center;padding:10px 16px;font-size:16px}
h2[id],h3[id]{scroll-margin-top:16px}
@media(max-width:760px){.crumb{margin-top:-12px}}
`;
module.exports = ({ names, data, sci, samples, k2, k2own, esc, slug, SITE, INDEP, head, foot }) => {
  const NM = Object.fromEntries(names), the = c => c === 'DC' ? 'the District of Columbia' : NM[c];
  const day = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const ldTag = g => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c')}</script>\n`;
  const org = { '@type': 'Organization', name: 'Owlmark', url: SITE + '/' };
  const list = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const low = s => s.charAt(0).toLowerCase() + s.slice(1), dot = s => /[.?!]$/.test(s) ? s : s + '.';
  // Breadcrumb: the visible line and its data come from the same list of [name, path].
  const crumb = c => `<p class="crumb">${c.map(([n, u], i) => i < c.length - 1 ? `<a href="${u}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`).join(' › ')}</p>\n`;
  const crumbLd = c => ({ '@type': 'BreadcrumbList', itemListElement: c.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
  const faqLd = qa => ({ '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  const faqHtml = qa => qa.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join('\n') + '\n';
  const free = (c, t) => `<a class="cta" href="/?state=${c}#practice">${t || `Try a free ${esc(NM[c])} set`}</a>`;
  const table = (heads, rows) => `<table class="two"><thead><tr>${heads.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>\n${rows.map(r => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((x, i) => `<td data-l="${esc(heads[i + 1])}">${esc(x)}</td>`).join('')}</tr>`).join('\n')}\n</tbody></table>\n`;

  /* ---------- facts ---------- */
  const sciGrades = c => { const s = sci[c]; if (!s || !s.confirmed) return 'Ask your school'; const g = s.grades; return g.length === 1 ? `Grade ${g[0]}` : g.length > 3 ? `Grades ${g[0]} to ${g[g.length - 1]}` : `Grades ${list(g.map(String))}`; };
  const fmt = c => { const f = F.states[c]; return f.adaptNote ? f.adaptNote[0] : f.adaptive ? 'Adaptive. Questions get harder or easier as your child answers.' : f.fixed ? 'Fixed. It does not adapt to your child’s answers.' : 'Not described as adaptive in the state guides we read.'; };
  const clock = c => { const f = F.states[c]; return f.limit === 'timed' ? 'Timed. ' + f.time : f.limit === 'plan' ? (/^Plan|^Schools plan|^About/.test(f.time) ? f.time : 'Planned times. ' + f.time) : f.time; };
  const facts = c => [['Format', fmt(c)], ['Clock', clock(c)], ['Writing', dot(F.states[c].write)], ['Science', dot(sciGrades(c))]];
  const cap = (c, d) => `${NM[c]} state test facts for grades 3 to 8, 2026–27 school year. Checked ${day(F.checked)}.`;
  const strip = (c, d) => `<dl class="fstrip">${facts(c).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<p class="fcap">${esc(cap(c, d))} Owlmark is independent, and its questions are original.</p>`;
  const stateQA = (c, d) => { const f = F.states[c], T = d.name.startsWith(NM[c]) ? '' : ` (${d.name})`, n = NM[c], S = sciGrades(c);
    return [
      [`Is the ${n} state test${T} timed?`, f.limit === 'none' ? `No. ${f.time.replace(/^No /, 'There is no ')}` : f.limit === 'timed' ? `Yes. ${f.time} A child with an IEP or a 504 plan may get more time if the plan says so.` : f.limit === 'ask' ? `We could not confirm a rule in the state’s documents. Ask your school.` : `The state gives planning times. ${f.time} Ask your school whether a child may keep working.`],
      [`Is the ${n} state test adaptive?`, f.adaptNote ? f.adaptNote[1] : f.adaptive ? 'Yes. Questions get harder or easier as your child answers, so two children in the same class can see different questions.' : f.fixed ? 'No. It is a fixed test, so the questions do not change with your child’s answers.' : 'The state guides we read do not describe it as adaptive. Your school can tell you for certain.'],
      [`Does the ${n} state test have writing?`, `${/no (long )?essay/i.test(f.write) ? 'There is no essay on the test.' : 'Yes.'} ${dot(f.write)}`],
      [`Which grades take the ${n} science test?`, S === 'Ask your school' ? 'We could not confirm the grades in a state document. Ask your school.' : `${dot(S)} The test is called ${sci[c].test}.`],
    ]; };
  const stateCrumb = c => [['State tests', '/state-tests/'], [NM[c], `/state-tests/${slug(NM[c])}`]];
  const stateLd = (c, d, qa) => { const url = `${SITE}/state-tests/${slug(NM[c])}`; return ldTag([crumbLd(stateCrumb(c)), faqLd(qa),
    { '@type': 'Dataset', name: `${NM[c]} state test facts`, description: cap(c, d), url, dateModified: F.checked, creator: org, isAccessibleForFree: true, spatialCoverage: NM[c], variableMeasured: facts(c).map(([k, v]) => ({ '@type': 'PropertyValue', name: k, value: v })) }]); };

  /* ---------- the 15 biggest states: math and reading by grade, on the state page itself ---------- */
  const MAJOR = { 3: 'multiplication, division and first fractions', 4: 'multi-digit multiplication and adding fractions', 5: 'adding and multiplying fractions, decimals and volume', 6: 'ratios, dividing fractions and first equations', 7: 'proportions, negative numbers and equations', 8: 'linear equations, functions and the Pythagorean theorem' };
  const CC = ['CA', 'IL', 'MI', 'WA']; // Common Core math states whose test reports skills, not topics
  const card = (c, s, g, o) => { const x = samples[`${c}-${g}-${s}`] || {}, m = Object.entries(x.mix || {}).filter(([k]) => x.cats && x.cats[k]), sum = m.reduce((n, [, v]) => n + v, 0), exact = String(sum) === String(o.len);
    const p = [], w = s === 'math' ? 'math' : 'reading';
    p.push(`The practice test has ${String(o.len).replace('–', ' to ')} questions${o.wr ? `, ${o.wr} of them written` : ''}. ${o.minutes ? `Time limit: ${o.minutes} minutes.` : /^no time limit/.test(o.timeNote || '') || /^untimed/.test(o.timeNote || '') ? 'No time limit.' : 'No timer in our practice.'}`);
    if (c === 'FL') p.push(s === 'math' ? `The spring test allows ${+g < 6 ? 100 : 120} minutes. It adapts to your child.` : 'Stories, poems and articles, with vocabulary. The spring test allows 120 minutes.');
    else if (s === 'math' && CC.includes(c)) p.push(`Most questions are on ${MAJOR[g]}. Your child also explains answers and solves real-life problems.`);
    else if (m.length) { const top = [...m].sort((a, b) => b[1] - a[1]); p.push(exact ? `${s === 'math' ? 'Biggest areas' : 'Made up of'}: ${(s === 'math' ? top.slice(0, 2) : top).map(([k, n]) => `${x.cats[k]} (${n})`).join(', ')}.` : `Areas: ${top.map(([k]) => x.cats[k]).join(', ')}.`); }
    if (s === 'math') { const cl = (o.about.match(/[^.;]*\b[Cc]alculators?\b[^.;]*\./g) || []).map(t => t.trim()).find(t => t.length < 170); if (cl) p.push(cl.charAt(0).toUpperCase() + cl.slice(1)); }
    return `<div id="${s === 'math' ? 'math' : 'reading'}-grade-${g}"><h3>Grade ${g} ${w}</h3><p>${esc(p.join(' '))}</p><a class="cta" href="/?state=${c}&amp;grade=${g}&amp;subject=${s}#practice">Practice Grade ${g} ${w}</a></div>`; };
  const big = c => !!MISS.states[c];
  const sections = (c, d) => { if (!big(c)) return ''; const n = NM[c]; let h = '';
    for (const [s, id, t] of [['math', 'math', 'math'], ['read', 'reading', c === 'FL' ? 'ELA reading' : 'reading and ELA']]){ const G = ['3', '4', '5', '6', '7', '8'].filter(g => d.subj[s].grades[g]);
      h += `<h2 id="${id}">${esc(n)} ${t}, grades ${G[0]} to ${G[G.length - 1]}</h2>\n<div class="gc">\n${G.map(g => card(c, s, g, d.subj[s].grades[g])).join('\n')}\n</div>\n`; }
    return h; };
  const miss = c => !big(c) ? '' : `<h2 id="parents-miss">What parents usually miss</h2>\n<ul class="key">\n${MISS.states[c].li.map(([b, t]) => `<li><b>${esc(b)}</b> ${esc(t)}</li>`).join('\n')}\n</ul>\n`;
  const jump = c => !big(c) ? '' : `<p class="links"><b>Jump to:</b> <a href="#math">Math by grade</a> · <a href="#reading">Reading by grade</a> · <a href="#parents-miss">What parents usually miss</a></p>\n`;

  /* ---------- links between the pages ---------- */
  const pslug = p => `${slug(NM[p.a])}-vs-${slug(NM[p.b])}`, pname = p => `${NM[p.a]} vs. ${NM[p.b]}`;
  const mine = c => PAIRS.filter(p => p.a === c || p.b === c);
  const chgBox = c => CH[c] ? `<div class="chg"><h2>What is changing in ${esc(NM[c])}</h2><p>${esc(CH[c].short)} <a href="/state-tests/${slug(NM[c])}/changes"><b>See what changed</b></a></p></div>\n` : '';
  const cmpLinks = c => `<p class="links"><b>Moving, or just curious?</b> ${mine(c).map(p => `<a href="/state-tests/compare/${pslug(p)}">${esc(pname(p))}</a>`).concat(`<a href="/state-tests/compare#${slug(NM[c])}">${esc(NM[c])} next to all 50 states</a>`).join(' · ')}</p>\n`;
  const shell = (title, desc, url, css = '') => head(title, desc, url).replace('</style>', CSS + css + '</style>');

  /* ---------- /state-tests/<state>/changes ---------- */
  const changePage = c => { const x = CH[c], n = NM[c], u = `/state-tests/${slug(n)}/changes`, url = SITE + u, cr = [...stateCrumb(c), ['What is changing', u]], t = data(c).name;
    return shell(fit(`${x.title || x.h1} | Owlmark`, x.title || x.h1), x.sum.length > 158 ? x.short : x.sum, url) + crumb(cr) + `<h1>${esc(x.h1)}</h1>
<p class="meta">${esc(n)} · grades 3 to 8 · <b>Last updated <time datetime="${x.checked}">${day(x.checked)}</time></b></p>
<div class="ans"><p>${esc(x.sum)}</p></div>
<h2>Before and now</h2>
${table(['', 'Before', 'Now or next'], x.rows)}<h2>Dates to know</h2>
<ul class="key">
${x.dates.map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join('\n')}
</ul>
<h2>What this means for your child</h2>
<ul class="key">
${x.fam.map(f => `<li>${esc(f)}</li>`).join('\n')}
</ul>
${x.note ? `<p class="note"><b>About our practice:</b> ${esc(x.note)}</p>\n` : ''}<h2>If your child is in Kindergarten to grade 2</h2>
<p>${esc(x.k2)}</p>
<h2>The ${esc(n)} test today</h2>
${table(['', `${t}, 2026–27`], facts(c))}<p class="links"><a href="/state-tests/${slug(n)}"><b>All ${esc(n)} practice by grade</b></a> · <a href="/state-tests/compare#${slug(n)}">Compare ${esc(n)} with other states</a>${mine(c).map(p => ` · <a href="/state-tests/compare/${pslug(p)}">${esc(pname(p))}</a>`).join('')}</p>
<h2>Try it at home</h2>
<p>A free set has 10 questions, takes about 10 minutes and needs no email. The skills do not change when a test changes its name, so short, steady practice still helps.</p>
<p>${free(c)}<a class="cta ghost" href="/state-tests/${slug(n)}">${esc(n)} practice tests</a></p>
<h2>Questions parents ask</h2>
${faqHtml(x.qa)}<p class="note">Sources: ${x.src.map(([a, b]) => `<a href="${esc(b)}">${esc(a)}</a>`).join('; ')}. Read ${day(x.checked)}. Your school has the final word on dates. See something out of date? Write to <a href="mailto:admin@owlmarkapp.com">admin@owlmarkapp.com</a>.</p>
<p class="note">${INDEP}</p>
${ldTag([{ '@type': 'Article', headline: x.h1, url, datePublished: x.checked, dateModified: x.checked, author: org, publisher: org }, crumbLd(cr), faqLd(x.qa)])}` + foot; };

  /* ---------- /state-tests/compare/<a>-vs-<b> ---------- */
  const G = ['3', '4', '5', '6', '7', '8'], span = v => { const n = String(v).split('–').map(Number); return [n[0], n[n.length - 1]]; };
  const cnt = (c, s, g) => { const f = F.states[c][s === 'math' ? 'math' : 'ela'], o = ((data(c).subj[s] || {}).grades || {})[g]; return f && !/^\d+ to \d+$/.test(f) ? null : o ? span(o.len) : null; };
  const rg = ([a, b]) => a === b ? `${a}` : `${a} to ${b}`;
  const tot = (c, s) => { const f = F.states[c][s === 'math' ? 'math' : 'ela']; if (f) return f; const n = G.map(g => cnt(c, s, g)).filter(Boolean).flat(); return rg([Math.min(...n), Math.max(...n)]); };
  const pairPage = p => { const { a, b } = p, A = NM[a], B = NM[b], ta = data(a).name.replace(/^New York State Tests$/, 'state test'), tb = data(b).name.replace(/^New York State Tests$/, 'state test'), u = `/state-tests/compare/${pslug(p)}`, url = SITE + u;
    // 1. question count, with the grade where the two are furthest apart
    const d = G.map(g => { const x = cnt(a, 'math', g), y = cnt(b, 'math', g); return x && y ? { g, lo: y[0] - x[1], hi: y[1] - x[0] } : null; }).filter(Boolean), mid = z => (z.lo + z.hi) / 2, far = d.length ? d.reduce((m, z) => Math.abs(mid(z)) > Math.abs(mid(m)) ? z : m) : null;
    let s1 = tot(a, 'math') === tot(b, 'math') && !/[a-z]{3}/i.test(tot(a, 'math')) ? `Both math tests have ${tot(a, 'math')} questions` : `The ${A} math test has ${low(tot(a, 'math'))} questions, and the ${B} math test has ${low(tot(b, 'math'))}`;
    if (far && mid(far)) { const more = mid(far) > 0, lo = Math.max(0, more ? far.lo : -far.hi), hi = more ? far.hi : -far.lo, all = d.every(z => mid(z) === mid(far)); s1 += `: ${more ? B : A} asks ${rg([lo, hi])} more ${all ? 'in every grade' : `in grade ${far.g}, where the gap is widest`}`; }
    const tm = c => { const f = F.states[c]; return f.limit === 'none' ? `${NM[c]} has no time limit` : f.limit === 'timed' ? `${NM[c]} is timed` : `${NM[c]} gives planning times`; };
    const [la, lb] = [F.states[a].limit, F.states[b].limit], s2 = la === lb && la === 'none' ? `Neither state sets a time limit` : la === lb && la === 'timed' ? 'Both states use timed sessions' : `${tm(a)}, and ${tm(b)}`;
    const s3 = WR[a] === WR[b] ? `Both states ask for an essay in grades 3 to 8` : `For writing, ${A} ${WR[a]}, and ${B} ${WR[b]}`;
    const sum = `${s1}. ${s2}. ${s3}.`, title = `${A} vs. ${B} state tests: ${ta === 'state test' ? 'New York' : ta} and ${tb === 'state test' ? 'New York' : tb} compared, 2026–27`;
    const rows = [['Test', data(a).name, data(b).name], ['Math questions, grades 3 to 8', tot(a, 'math'), tot(b, 'math')], ['English (ELA) questions', tot(a, 'read'), tot(b, 'read')], ['Clock', clock(a), clock(b)], ['Format', fmt(a), fmt(b)], ['Writing', dot(F.states[a].write), dot(F.states[b].write)], ['Science', dot(sciGrades(a)), dot(sciGrades(b))]];
    const per = G.filter(g => cnt(a, 'math', g) && cnt(b, 'math', g) && cnt(a, 'read', g) && cnt(b, 'read', g)).map(g => [`Grade ${g}`, rg(cnt(a, 'math', g)), rg(cnt(b, 'math', g)), rg(cnt(a, 'read', g)), rg(cnt(b, 'read', g))]);
    const cr = [['State tests', '/state-tests/'], ['Compare', '/state-tests/compare'], [`${A} vs. ${B}`, u]];
    const qa = [[`Is the ${A} test harder than the ${B} test?`, 'Nobody can say from the length alone. The skills in math and reading are mostly the same. The test itself is what differs: the number of questions, the clock and the writing.'], [`Will my child have to take both tests?`, `Usually not. A child takes the test of the state where they go to school in spring. If you move during the test window, ask both schools.`]];
    const k = c => k2own[c] ? k2own[c].replace(/practice tests? built (from|like)/, 'our practice tests are built $1') : k2[c];
    return shell(fit(`${title} | Owlmark`, title, title.replace(', 2026–27', ''), `${A} vs. ${B} state tests compared, 2026–27 | Owlmark`, `${A} vs. ${B} state tests compared, 2026–27`), `${s1}. ${s2}. See both state tests side by side.`, url) + crumb(cr) + `<h1>${esc(A)} vs. ${esc(B)}: state tests side by side</h1>
<p class="meta">Grades 3 to 8 · 2026–27 school year · <b>Last updated <time datetime="${F.checked}">${day(F.checked)}</time></b></p>
<div class="ans"><p>${esc(sum)}</p></div>
${p.moved.length ? `<p>${esc(p.moved.map(([x, y, n]) => `About ${n.toLocaleString('en-US')} people moved from ${NM[x]} to ${NM[y]} in 2024`).join(', and ').replace(/, and About/, ', and about'))}, by Census Bureau estimates. If your family is one of them, here is what changes at test time.</p>` : `<p>If your family is moving between ${esc(A)} and ${esc(B)}, here is what changes at test time.</p>`}
${table(['', A, B], rows)}<h2>What this means if you move</h2>
<ul class="key">
${p.tips.map(t => `<li>${esc(t)}</li>`).join('\n')}
</ul>
${per.length ? `<h2>Questions in each grade</h2>
${table(['Grade', `${A} math`, `${B} math`, `${A} ELA`, `${B} ELA`], per)}<p class="note">These are the counts in our practice tests, set from each state’s published test design. On test day a child may see a few more, because states try out new questions that do not count.</p>
` : ''}<h2>Kindergarten to grade 2</h2>
<p><b>${esc(A)}:</b> ${esc(a === 'FL' ? 'Florida checks reading and math three times a year from Kindergarten.' : k(a))}</p>
<p><b>${esc(B)}:</b> ${esc(b === 'FL' ? 'Florida checks reading and math three times a year from Kindergarten.' : k(b))}</p>
${[a, b].some(c => CH[c]) ? `<h2>What is changing</h2>
<ul class="key">
${[a, b].filter(c => CH[c]).map(c => `<li><b>${esc(NM[c])}:</b> ${esc(CH[c].short)} <a href="/state-tests/${slug(NM[c])}/changes">See what changed in ${esc(NM[c])}</a></li>`).join('\n')}
</ul>
` : ''}<h2>Practice for either test</h2>
<p>A free set has 10 questions, takes about 10 minutes and needs no email. Full practice tests come with a paid plan.</p>
<p>${free(a)}${free(b)}</p>
<p class="links"><a href="/state-tests/${slug(A)}"><b>All ${esc(A)} practice</b></a> · <a href="/state-tests/${slug(B)}"><b>All ${esc(B)} practice</b></a> · <a href="/state-tests/compare">Compare all 50 states</a></p>
<h2>Questions parents ask</h2>
${faqHtml(qa)}<p class="note">Sources: each state education department’s test designs, manuals and parent guides, read in December 2026.${a === 'NJ' || b === 'NJ' ? ' New Jersey’s question counts come from a school district notice.' : ''}${a === 'GA' || b === 'GA' ? ' Georgia’s math times come from school district pages.' : ''}${p.moved.length ? ' Moves: U.S. Census Bureau, American Community Survey, 2024, rounded.' : ''} See something out of date? Write to <a href="mailto:admin@owlmarkapp.com">admin@owlmarkapp.com</a>.</p>
<p class="note">${INDEP}</p>
${ldTag([{ '@type': 'Article', headline: `${A} vs. ${B}: state tests side by side`, url, datePublished: F.checked, dateModified: F.checked, author: org, publisher: org }, crumbLd(cr), faqLd(qa)])}` + foot; };

  /* ---------- /how-owlmark-compares ---------- */
  const howPage = () => { const u = '/how-owlmark-compares', url = SITE + u, on = '2026-12-30', cr = [['Home', '/'], ['How Owlmark compares', u]];
    const plans = [['Price', '$0', '$6.99 a month or $59 a year', '$9.99 a month or $79 a year'], ['Child profiles', 'Up to 3', 'Up to 3', 'Up to 3'],
      ['Subjects', 'Math, ELA reading and science', 'Math or ELA reading, plus science and social studies', 'Math, ELA reading, science and social studies'],
      ['Grades', 'Kindergarten to grade 8 (science from grade 3)', 'Kindergarten to grade 8 (science from grade 3)', 'Kindergarten to grade 8 (science from grade 3)'],
      ['Practice each day', '3 quick sample tests a day in each subject, per child', 'Unlimited practice by topic', 'Unlimited practice by topic'],
      ['Full-length state practice tests', 'No', 'Unlimited', 'Unlimited'], ['Lessons and weekly plan', 'No', 'Yes', 'Yes'], ['Printable math worksheets', 'No', 'Yes, with the Math plan (Kindergarten to grade 8)', 'Yes (Kindergarten to grade 8)'],
      ['Ads', 'None', 'None', 'None'], ['Tracking cookies or analytics tools', 'None', 'None', 'None'], ['Child email needed', 'No', 'No', 'No'],
      ['Where questions come from', 'Original, written for Owlmark', 'Original, written for Owlmark', 'Original, written for Owlmark']];
    const ask = [['Does it show ads to children?', 'No. There are no ads on any plan.'], ['Does it use tracking cookies or analytics tools?', 'No. The only cookie keeps a family signed in.'],
      ['Does my child need an account?', 'No. Without an account, practice stays in the browser on your device. A parent can add a child with a nickname, and can turn on a kid sign-in that only opens practice.'],
      ['What does it save about my child?', 'With a parent’s consent: nickname, grade, state and practice results. Written answers and unfinished practice only if the parent turns that on. No full name, email, birthday, photo or school.'], ['Can I delete it?', 'Yes. A parent can download or delete the data at any time.'],
      ['Is it made for my state’s test?', 'There is practice for all 50 states and DC. Where a state does not publish a number, the page says so.'], ['Does it use real test questions?', 'No. Every question is original. Owlmark is not affiliated with any state or test company.'],
      ['What is free, exactly?', '3 quick sample tests a day in each subject for each child, with explanations, and 133 Owl Notes study guides in full.'], ['Can I cancel?', 'Yes, anytime from the account page. Plans renew until you cancel.']];
    const qa = [['How much does Owlmark cost?', 'Owlmark is free to try, with no credit card. One subject (math or reading) is $6.99 a month or $59 a year. Family (math and reading) is $9.99 a month or $79 a year. Both paid plans include science and social studies where available, and every plan covers up to 3 children.'],
      ['Does Owlmark have ads?', 'No. Owlmark has no ads, no tracking cookies and no analytics tools, on the free plan and on paid plans.'],
      ['Can my child use Owlmark without an account?', 'Yes. Your child can try free practice in the browser with no account and no email. The answers stay on your device.'],
      ['Is Owlmark connected to a state or a test company?', 'No. Owlmark is independent, and every practice question is original. Practice scores are not official scores.']];
    return shell('How Owlmark compares: price, ads, privacy and what is free | Owlmark', 'Owlmark prices, free plan limits, ads, privacy and question sources in one table. No ads, no tracking cookies, up to 3 children on every plan, from $0 to $9.99 a month.', url, '@media(min-width:1040px){.plans{width:calc(100% + 200px);margin-left:-100px}}\n') + crumb(cr) + `<h1>How Owlmark compares</h1>
<p class="meta">Prices, free limits, ads and privacy in plain words · <b>Last updated <time datetime="${on}">${day(on)}</time></b></p>
<div class="ans"><p>Owlmark is state test practice for Kindergarten to grade 8. It is free to try, and paid plans are $6.99 or $9.99 a month for up to 3 children. There are no ads and no tracking cookies, and a child never needs an email address.</p></div>
${table(['', 'Free', 'One subject', 'Family'], plans).replace('class="two"', 'class="two plans"')}<p>${`<a class="cta" href="/#practice">Try 10 free questions</a><a class="cta ghost" href="/#pricing">See the plans</a>`}</p>
<p class="note">Social studies is ready in 14 states, in the grades where the state tests it. <a href="/social-studies">See the list</a></p>
<h2>Nine questions to ask any practice site</h2>
<p>Use these to compare us with anything else you are looking at. Our answers are on the right. For another site, look at its pricing page and its privacy policy.</p>
${table(['Question', 'Owlmark’s answer'], ask)}<h2>When something else may fit better</h2>
<ul class="key">
<li><b>You want official questions.</b> Many states post free practice or released tests. Start with your state education department’s website, then use us for extra practice.</li>
<li><b>You want everything free.</b> Our full-length tests, lessons and weekly plans are paid. The free plan is short daily practice.</li>
<li><b>You need a live tutor.</b> Owlmark has lessons and step-by-step explanations, but no person to talk to.</li>
<li><b>You want an app from an app store.</b> Owlmark runs in the web browser on a phone, tablet or computer. iOS and Android apps are not out yet.</li>
<li><b>Your child is in high school.</b> We stop at grade 8.</li>
<li><b>You want essays graded for you.</b> Our practice shows a checklist and a sample answer, and a parent does the scoring.</li>
</ul>
<h2>Find your state</h2>
<p>See what your child’s test looks like, then try a free set for it. <a href="/state-tests/">Pick your state</a> or <a href="/state-tests/compare">compare all 50 states</a>.</p>
<h2>Questions parents ask</h2>
${faqHtml(qa)}<p class="note">Prices and limits come from our <a href="/#pricing">plans</a>, and the privacy facts from our <a href="/privacy">privacy notice</a>. We do not list other companies’ prices, because they change and we cannot vouch for them.</p>
<p class="note">${INDEP}</p>
${ldTag([crumbLd(cr), faqLd(qa)])}` + foot; };

  return { CSS, STATECSS, F, CH, PAIRS, strip, stateQA, stateLd, stateCrumb, crumb, crumbLd, sections, miss, jump, chgBox, cmpLinks, changePage, pairPage, howPage, pslug, pname, fmt, clock, big };
};
