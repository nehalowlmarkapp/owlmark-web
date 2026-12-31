/* Owl Notes: renders the list of notes for a grade and one note at a time.
   Addresses: /owl-notes/grade-6-math (or grade-6-reading for the set keyed 'R6') and /owl-notes/grade-6-math/percent-problems (old #6-pct links still work).
   The same code runs in tools/mknotes.cjs to write each page's HTML, and in the browser to unlock plan-only notes. */
(function(W){
function make(NOTES, GROUPS, FREE, S){
const open = (g, k) => !NOTES[g][k].locked;
// Repeating decimals are written with a combining bar (U+0305) after each digit; many fonts draw it off to the side, so use a real overline.
const bar = h => String(h).replace(/([\d.]*?)((?:\d\u0305)+)/g, (m, a, b) => `<span style="white-space:nowrap">${a}<span class="on-rep">${b.replace(/\u0305/g, '')}</span></span>`);
const esc = s => bar(String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
const slug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// A set key is the grade for math ('6'), 'R' + grade for reading ('R6') or 'S' + grade for science ('S5') or 'H' + grade for social studies ('H8') or 'V' + grade for civics ('V8'). The subject name comes from OWL_NOTE_GROUPS[key].subject.
// A state's own social studies course has a key of its own ('HD4' is Delaware grade 4, 'H7' Colorado grade 7) and names its state
// in OWL_NOTE_GROUPS[key].state and .code; its address starts with the state (/owl-notes/delaware-grade-4-social-studies).
// Every subject's notes start at the One subject price: science and social studies come with every paid plan (Nehal 2026-12-28).
const price = () => '$6.99';
const stateOf = g => (GROUPS[g] || {}).state || '';
const gnum = g => String(g).replace(/^(H[A-Z]|[RSHV])/, ''), subj = g => ((GROUPS[g] || {}).subject || 'Math').toLowerCase(), isK2 = g => /^R?[K12]$/.test(g), label = g => gnum(g) === 'K' ? `Kindergarten ${subj(g)}` : `${stateOf(g) ? stateOf(g) + ' grade' : 'Grade'} ${gnum(g)} ${subj(g)}`;
const gpath = g => `/owl-notes/${stateOf(g) ? stateOf(g).toLowerCase().replace(/[^a-z]+/g, '-') + '-' : ''}${gnum(g) === 'K' ? 'kindergarten' : 'grade-' + gnum(g).toLowerCase()}-${subj(g).replace(/[^a-z]+/g, '-')}`, npath = (g, k) => `${gpath(g)}/${slug(NOTES[g][k].name)}`;
const order = g => (GROUPS[g] ? GROUPS[g].groups.flatMap(x => x[1]) : Object.keys(NOTES[g] || {})).filter(k => NOTES[g][k]);
// The short text on a reading note's Think harder page: a blank line starts a new paragraph, and a single line break is kept (poems, lists).
const readHtml = t => t.split('\n\n').map(x => `<p>${esc(x).replace(/\n/g, '<br>').replace(/ {3,}/g, ' &nbsp;•&nbsp; ')}</p>`).join('');
const exHtml = x => `<p class="on-q">${esc(x.q)}</p><ol>${x.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol><p class="on-ans">Answer: <span>${esc(x.a)}</span></p>`;
// The practice link for a set (social studies belongs to a state: Texas grade 8 unless the set names another; civics is Massachusetts grade 8).
const plink = g => `/?${subj(g) === 'social studies' ? `state=${(GROUPS[g] || {}).code || 'TX'}&amp;` : subj(g) === 'civics' ? 'state=MA&amp;' : ''}grade=${esc(gnum(g))}&amp;subject=${subj(g) === 'reading' ? 'read' : subj(g) === 'science' ? 'sci' : subj(g) === 'social studies' ? 'soc' : subj(g) === 'civics' ? 'civ' : 'math'}#practice`;
// Most notes have a topic with the same key in Practice by topic. A note in CLOSE has no topic of its own: a member goes to the closest one, and
// the link says so. tools/check-note-links.cjs checks that every note leads to a topic.
const CLOSE = {}; // empty since 2026-12-30: items/note-*-think.js gave the last 48 their own topics. Grade -> { note key: topic id }
// A member's link opens the skill's lesson and practice on the child's page (skillGo in app.js reads ?skill=).
const topicFor = (g, k) => (CLOSE[g] || {})[k] || k, slink = (g, k) => `/?skill=${esc(g)}${k ? '-' + esc(topicFor(g, k)) : ''}#family`;
// One line under each note's name on the list: the first sentence of its big idea.
const lead = s => { const m = /^(.{30,170}?[.!?])(\s|$)/.exec(String(s || '')); return m ? m[1] : String(s || '').slice(0, 150); };
const slugOf = g => gpath(g).split('/').pop();
// Words for the hub pages: "7th", a note name inside a sentence, and a list that stays readable when its parts hold commas.
const ordn = n => n === 'K' ? 'Kindergarten' : n + (['th', 'st', 'nd', 'rd'][+n] || 'th'), ogr = n => n === 'K' ? 'Kindergarten' : ordn(n) + ' grade', Ogr = n => n === 'K' ? 'Kindergarten' : ordn(n) + ' Grade';
const low = s => /^(Earth|Sun|Moon|Greek|Latin|American|Ancient|Athens|Bill|Communism|Delaware|GCF|Jackson|Massachusetts|Reconstruction|[A-Z]{2})/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
const short = s => low(String(s).split(':')[0].trim());
const listOf = a => { const hard = a.some(x => /,| and /.test(x)), sep = hard ? '; ' : ', '; return a.length < 2 ? a.join('') : a.length === 2 && !hard ? a.join(' and ') : a.slice(0, -1).join(sep) + (hard ? '; and ' : ' and ') + a[a.length - 1]; };
// The search box on every list of notes (Nehal, 2026-12-28). Each card carries the words of its "Words to know" in data-w, so a search finds more than the name.
const finder = hint => `<form class="on-find" id="onfind" role="search"><input type="search" id="onq" aria-label="Search the Owl Notes" placeholder="${hint}" autocomplete="off" enterkeyhint="search" maxlength="60"></form>`;
const terms = n => (n.words || []).map(w => w[0]).join(' ');
// The short questions at the end of each list, also used for its structured data (tools/mknotes.cjs). Numbers and unit names come from the set.
// A question marked true is about what is free, so families with a plan do not see it.
const MOREQ = { 7: [['Are volume and surface area formulas included?', 'Yes. The notes give the volume formulas for prisms, cylinders, pyramids, cones and spheres, and the surface area formulas for prisms and cylinders, each with worked examples.']] };
function faq(g){
  const G = GROUPS[g], N = NOTES[g], st = stateOf(g), og = `${st ? st + ' ' : ''}${ogr(gnum(g))} ${subj(g)}`, total = Object.keys(N).length, free = (FREE[g] || []).filter(k => N[k]).length;
  const units = G.groups.map(([h, ids]) => `${low(h)} (${ids.filter(k => N[k]).length})`), plus = isK2(g) ? 'A Think harder page adds a longer problem and three challenges' : /^[3-8]$/.test(String(g)) ? 'A Think harder page adds a longer problem and three challenges' : /^R[3-8]$/.test(String(g)) ? 'A Think harder page adds a short text to try, a harder question and three challenges' : /^S[3-8]$/.test(String(g)) ? 'A Think harder page adds an investigation to read, a harder question and three challenges' : /^[HV]/.test(String(g)) && Object.values(N).every(n => n.deep || n.more) ? 'A Think harder page adds a source or case to read, a harder question and three challenges' : '';
  return [[`Which ${og} topics do Owl Notes cover?`, `${total} notes in ${units.length} units: ${units.slice(0, -1).join('; ')}; and ${units[units.length - 1]}.`],
    ...(MOREQ[g] || []),
    [`How many ${og} notes are free to print?`, `${free} of the ${total}. You can read and print them in full without an account. The other ${total - free} show a free preview, and a plan opens all of them.`, true],
    ['What is on each sheet?', `The big idea with a picture, the words to know, the rules, two worked examples, a mistake to watch for, ${isK2(g) ? 'something to do at home' : 'test tips'} and five quick checks.${plus ? ' ' + plus + '.' : ''} A full note prints on about three pages.`]];
}
function list(g){
  const G = GROUPS[g], N = NOTES[g], n = gnum(g), st = stateOf(g), og = `${st ? st + ' ' : ''}${ogr(n)} ${subj(g)}`, total = Object.keys(N).length, free = (FREE[g] || []).filter(k => N[k]);
  const others = [n, 'R' + n, 'S' + n].filter(o => o !== g && NOTES[o] && /^[RS]?[K\d]$/.test(g)).concat(st ? Object.keys(NOTES).filter(o => o !== g && stateOf(o) === st) : []);
  // One line under each unit's heading: how many notes, then the parts of a large unit (tools/note-cues.cjs) or the names of its notes.
  const blurb = ([h, ids, cue]) => { const a = ids.filter(k => N[k]).map(k => short(N[k].name)); return `<p class="on-grpd"><b>${a.length} note${a.length === 1 ? '' : 's'}</b>${cue ? '. ' + cue.map(([t, x]) => `<b>${esc(t)}:</b> ${esc(x)}.`).join(' ') : a.length < 2 ? '' : ': ' + esc(listOf(a)) + '.'}</p>`; };
  return `<div class="on-bar"><div class="on-crumb" role="navigation" aria-label="Breadcrumb"><a href="/" id="onback">Home</a> / <a href="/owl-notes/">Owl Notes</a> / <span>${esc(label(g))}</span></div><span class="on-cross">${others.map(o => `<a href="${gpath(o)}">${esc(label(o))} notes →</a>`).join('')}</span></div>
    <h1>${st ? esc(st) + ' ' : ''}${esc(Ogr(n))} ${esc(G.subject || 'Math')} Study Guides (Owl Notes)</h1>
    <p class="on-sub">${total} printable study sheets for ${esc(og)}, ${isK2(g) ? 'made for a child and a grown-up to read together' : 'built for state test prep and homework help'}. Each one explains one ${/^[HV]/.test(String(g)) ? 'topic' : 'skill'} with a picture, the rules, worked examples and quick checks.</p>
    <div class="on-cta">${S.paid ? `<a class="on-btn" href="${slink(g)}">Go to practice →</a>` : `<a class="on-btn on-pay" href="${plink(g)}">Try a free 10-question ${esc(label(g))} practice set →</a><a class="on-btn on-btn2 on-pay" href="/#pricing">See plans and pricing</a>`}${finder('Search notes')}</div><p class="on-found" id="onfound" role="status" hidden></p>
    ${S.paid ? '' : `<ul class="on-plans on-pay"><li><b>Free:</b> ${free.length} notes to read and print in full, no account needed</li><li><b>Preview:</b> the other ${total - free.length} show the big idea, the picture, the rules and the first worked example</li><li><b>With a plan:</b> all ${total} notes and unlimited practice, from ${price(g)} a month</li></ul>
    <section class="on-freebar on-pay" aria-labelledby="onfreeh"><h2 id="onfreeh">Free ${esc(og)} study sheets</h2><p>${order(g).filter(k => free.includes(k)).map(k => `<a href="${npath(g, k)}" target="_blank" rel="noopener">${esc(N[k].name)}</a>`).join('')}</p></section>`}
    ${G.groups.map(([h, ids, cue]) => `<h2 class="on-grp" id="${slug(h)}">${esc(h)}</h2>${blurb([h, ids, cue])}<ul class="on-list">${ids.filter(k => N[k]).map(k => `<li data-w="${esc(terms(N[k]))}"><a href="${npath(g, k)}" target="_blank" rel="noopener">${esc(N[k].name)}${S.paid ? '' : open(g, k) ? ' <span class="on-free">Free</span>' : ' <span class="on-lock">Preview</span>'}<span class="on-desc">${esc(lead(N[k].big))}</span></a></li>`).join('')}</ul>`).join('')}
    <div id="onmore"></div>
    ${S.paid ? '' : `<section class="on-card on-end"><div><h2>Ready to print all ${total} ${esc(og)} study sheets?</h2>
      <p>Owlmark plans include the printable Owl Notes for Kindergarten to grade 8 (your subject, science and social studies on the One subject plan, every subject on the Family plan), plus talking owl lessons, mistake fingerprints and full-length state practice tests, all ad-free.</p>
      <ul><li><b>Free:</b> ${free.length} full ${esc(label(g))} notes and 3 quick sample tests a day in each subject</li>
      <li><b>One subject ($6.99/mo or $59/yr):</b> every Owl Note in math or ELA reading, plus science and social studies, with unlimited practice in those subjects</li>
      <li><b>Family ($9.99/mo or $79/yr):</b> every Owl Note in every subject, plus unlimited math, science, social studies and ELA reading practice for up to 3 kids</li></ul>
      <p class="on-gate-btns"><a class="on-btn" href="/#pricing">Unlock all notes from ${price(g)} a month</a><a class="on-btn on-btn2" href="/#signin">Sign in</a></p></div>
      ${free[0] ? `<a class="on-thumb" href="${npath(g, free[0])}"><img src="/notes-img/${slugOf(g)}.jpg" width="450" height="582" loading="lazy" alt="A printable ${esc(label(g))} Owl Note: ${esc(N[free[0]].name)}"><span>See a free note: ${esc(N[free[0]].name)}</span></a>` : ''}</section>`}
    <section class="on-qa" id="faq"><h2 class="on-grp">Questions about ${esc(og)} Owl Notes</h2><div class="on-faq">${faq(g).map(([q, a, pay]) => `<div${pay ? ' class="on-pay"' : ''}><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}</div></section>
    <p class="on-foot">Owl Notes are written by Owlmark. They are a study aid, not an official state document.</p>`;
}
function note(g, k){
  const n = NOTES[g][k], ids = order(g), i = ids.indexOf(k), prev = ids[i - 1], next = ids[i + 1];
  if (!open(g, k)){
    // The preview of a plan-only note. The locked part is not in the page at all: members get it from the server.
    return `<div class="on-bar"><a href="${gpath(g)}">← All ${esc(label(g))} Owl Notes</a></div>
      <article class="owl-note"><section class="owl-note-free">
      <span class="on-tag">Owl Notes · ${esc(label(g))} study guide</span>
      <h1>${esc(n.name)} <span class="on-h1s">(${stateOf(g) ? esc(stateOf(g)) + ' ' : ''}${esc(Ogr(gnum(g)))} ${esc((GROUPS[g] || {}).subject || 'Math')} Study Guide)</span></h1>
      <section class="on-card on-big"><h2>💡 The big idea</h2><p>${esc(n.big)}</p></section>
      ${n.pic ? `<section class="on-card on-pic"><h2>👀 See it</h2><div class="on-fig">${bar(n.pic)}</div>${n.cap ? `<p class="on-cap">${esc(n.cap)}</p>` : ''}</section>` : ''}
      ${n.words ? `<section class="on-card"><h2>📖 Words to know</h2><dl class="on-words">${n.words.map(([w, d]) => `<div><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></section>` : ''}
      ${n.rules ? `<section class="on-card"><h2>📏 Rules to remember</h2><ul>${n.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></section>` : ''}
      ${n.ex ? `<section class="on-card"><h2>✏️ Worked example</h2>${exHtml(n.ex)}</section>` : ''}
      </section>
      <aside class="on-card on-gate owl-paywall-cta"><h2>🔒 Unlock the full printable ${esc(label(g))} study sheet</h2>
        <p>Members get the rest of this note: a harder ${isK2(g) ? '' : 'test-style '}example, the mistake to watch for, ${isK2(g) ? 'something to do at home' : 'test tips'}, five quick checks and a clean printable copy, plus all ${Object.keys(NOTES[g]).length} ${esc(label(g))} notes.</p>
        <p class="on-gate-btns"><a class="on-btn" href="/#pricing">Unlock all notes from ${price(g)} a month</a><a class="on-btn on-btn2" href="/#signin">Sign in</a></p>
        <p class="on-cap" style="text-align:left"><a href="${plink(g)}">Or try a free 10-question ${esc(label(g))} practice set →</a></p>
        <p class="on-cap" style="text-align:left">Free notes to read in full: ${FREE[g].map(f => `<a href="${npath(g, f)}">${esc(NOTES[g][f].name)}</a>`).join(' · ')}</p></aside>
      <section class="on-card owl-paywall" data-nosnippet><h2>In the full note</h2>
        <ul class="on-locked"><li>🎯 ${isK2(g) ? 'One step harder: a second example' : 'Level up: a test-style example'}</li><li>⚠️ Watch out: the mistake to avoid</li><li>🦉 Remember it: a memory tip</li>${isK2(g) ? '<li>👪 For grown-ups: something to do at home</li>' : '<li>📝 On the test: how the skill is asked</li>'}<li>✅ Quick check: five questions with answers</li>${/^[3-8]$/.test(g) || isK2(g) ? '<li>🧠 Think harder: why it works, a longer problem, a mistake to find and three challenge problems</li>' : /^R[3-8]$/.test(g) ? '<li>🧠 Think harder: a short text to try the skill on, a harder question step by step, a mistake to find and three challenge questions</li>' : /^S[3-8]$/.test(g) ? '<li>🧠 Think harder: an investigation to read, a harder question step by step, a mistake to find and three challenge questions</li>' : n.more ? '<li>🧠 Think harder: a source or case to read, a harder question step by step, a mistake to find and three challenge questions</li>' : ''}<li>🖨️ A clean copy to print</li></ul></section>
      </article>`;
  }
  return `<div class="on-bar"><a href="${gpath(g)}">← All ${esc(label(g))} Owl Notes</a><button type="button" id="onprint">Print this page</button></div>
    <p class="on-print-brand">Owlmark · owlmarkapp.com</p>
    <span class="on-tag">Owl Notes · ${esc(label(g))}</span>
    <h1>${esc(n.name)} <span class="on-h1s">(${stateOf(g) ? esc(stateOf(g)) + ' ' : ''}${esc(Ogr(gnum(g)))} ${esc((GROUPS[g] || {}).subject || 'Math')} Study Guide)</span></h1>
    <section class="on-card on-big"><h2>💡 The big idea</h2><p>${esc(n.big)}</p></section>
    ${n.pic ? `<section class="on-card on-pic"><h2>👀 See it</h2><div class="on-fig">${bar(n.pic)}</div>${n.cap ? `<p class="on-cap">${esc(n.cap)}</p>` : ''}</section>` : ''}
    <section class="on-card"><h2>📖 Words to know</h2><dl class="on-words">${n.words.map(([w, d]) => `<div><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></section>
    <section class="on-card"><h2>📏 Rules to remember</h2><ul>${n.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></section>
    <section class="on-card"><h2>✏️ Worked example</h2>${exHtml(n.ex)}</section>
    ${n.ex2 ? `<section class="on-card on-ex2"><h2>🎯 ${isK2(g) ? 'One step harder' : 'Level up: a test-style example'}</h2>${exHtml(n.ex2)}</section>` : ''}
    <section class="on-card on-watch"><h2>⚠️ Watch out</h2><p>${esc(n.watch)}</p></section>
    <section class="on-card on-tip"><h2>🦉 Remember it</h2><p>${esc(n.tip)}</p></section>
    ${n.test ? `<section class="on-card"><h2>${isK2(g) ? '👪 For grown-ups' : '📝 On the test'}</h2><p>${esc(n.test)}</p></section>` : ''}
    ${n.life ? `<section class="on-card"><h2>🌎 Where you will use it</h2><p>${esc(n.life)}</p></section>` : ''}
    <section class="on-card"><h2>✅ Quick check</h2><ol class="on-quick" id="onquick">${n.quick.map(([q, a]) => `<li>${esc(q)} <span class="a">${esc(a)}</span></li>`).join('')}</ol>
      <p class="on-noprint" style="margin-top:12px"><button type="button" class="on-ghost" id="onshow" aria-expanded="false">Show answers</button></p></section>
    ${n.deep ? `<div class="on-deep"><h2 class="on-deeph">🧠 Think harder</h2>
    <section class="on-card"><h2>💭 Why it works</h2><p>${esc(n.deep.why)}</p></section>
    ${n.deep.read ? `<section class="on-card on-read"><h2>📖 Read this first</h2>${readHtml(n.deep.read)}</section>` : ''}
    <section class="on-card on-ex2"><h2>🪜 ${n.deep.read ? 'A harder question' : 'A longer problem'}, step by step</h2>${exHtml(n.deep)}</section>
    <section class="on-card on-watch"><h2>🔍 Find the mistake</h2><p>${esc(n.deep.said)}</p><details class="on-fix"><summary>What went wrong?</summary><p>${esc(n.deep.fix)}</p></details><p class="on-paper on-room">What went wrong?</p></section>
    <section class="on-card"><h2>💪 Challenge yourself</h2><ol class="on-quick" id="ongo">${n.deep.go.map(([q, a]) => `<li>${esc(q)} <span class="a">${esc(a)}</span></li>`).join('')}</ol>
      <p class="on-noprint" style="margin-top:12px"><button type="button" class="on-ghost" id="ongoshow" aria-expanded="false">Show answers</button></p></section>
    <p class="on-paper on-key"><b>Answers (fold the page here before you start).</b> Find the mistake: ${esc(n.deep.fix)} Challenge yourself: ${n.deep.go.map(([, a], i) => `(${i + 1}) ${esc(i < 2 ? a.replace(/\.$/, '') : a)}`).join('; ')}</p></div>` : ''}
    ${n.links && n.links.length ? `<section class="on-card on-noprint"><h2>🔗 Goes with</h2><p class="on-links">${n.links.filter(l => NOTES[g][l]).map(l => `<a href="${npath(g, l)}">${esc(NOTES[g][l].name)}</a>`).join('')}</p></section>` : ''}
    ${S.paid ? `<p class="on-noprint"><a href="${slink(g, k)}"><b>${topicFor(g, k) === k ? 'Practice this skill on Owlmark' : `Practice the closest skill on Owlmark: ${esc(NOTES[g][topicFor(g, k)].name)}`} →</b></a></p>` : `<p class="on-noprint"><a href="${plink(g)}"><b>Practice this skill on Owlmark${stateOf(g) ? ` (${esc(label(g))})` : subj(g) === 'social studies' ? ' (Texas grade 8 social studies)' : subj(g) === 'civics' ? ' (Massachusetts grade 8 civics)' : ''} →</b></a></p>`}
    <div class="on-nav">${prev ? `<a href="${npath(g, prev)}">← ${esc(NOTES[g][prev].name)}</a>` : '<span></span>'}${next ? `<a href="${npath(g, next)}">${esc(NOTES[g][next].name)} →</a>` : ''}</div>`;
}
return { list, faq, note, topicFor, finder, terms, lead, order, gpath, npath, slug, open, label, gnum, subj, stateOf };
}
if (typeof module !== 'undefined' && module.exports){ module.exports = make; return; }
const root = document.getElementById('on'), g = document.body.dataset.g, k = document.body.dataset.k;
// Every page already holds its full HTML. The notes data is a large file, so it is fetched only when it is needed:
// for an old address, or to show a member the complete notes.
// A state's own social studies set is in a file of its own (SETFILE), so that the shared file stays small.
const SETFILE = /^(H[A-Z]\d|H7)$/;
const data = x => new Promise(res => { if (W.OWL_NOTES && (!SETFILE.test(x) || W.OWL_NOTES[x])) return res(); const s = document.createElement('script'); s.src = SETFILE.test(x) ? `/owl-notes/data/${x}.js` : '/items/owl-notes-data.js'; s.onload = s.onerror = () => res(); document.head.appendChild(s); });
const kit = S => make(W.OWL_NOTES || {}, W.OWL_NOTE_GROUPS || {}, W.OWL_NOTE_FREE || {}, S);
// Old addresses (/owl-notes#6-pct) move to the new ones.
const old = /^#((?:H[A-Z]|[RSHV])?[K1-8])(?:-([a-z0-9]+))?$/.exec(location.hash);
if (old){ data(old[1]).then(() => { const N = W.OWL_NOTES || {}; if (!N[old[1]]) return; const R = kit({ paid: false }); location.replace(old[2] && N[old[1]][old[2]] ? R.npath(old[1], old[2]) : R.gpath(old[1])); }); }
if (!root || !g) return;
/* Search. On a grade's list it filters that list and shows a few matches from other grades and subjects under it; on the page of all sets it
   searches every note. Other sets come from /owl-notes/search.json (tools/mknotes.cjs), fetched the first time someone uses the box. */
const plain = s => ' ' + String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const SKIP = new Set('a an the of to and or in on for with how do does i is are what my me note notes study guide guides sheet sheets help'.split(' '));
// Everyday words for the words the notes use.
const PHRASES = [[/ times tables? /g, ' multiplication facts '], [/ take ?aways? /g, ' subtract '], [/ main ideas? /g, ' central idea '], [/ greater than | less than /g, ' compare '], [/ telling time /g, ' time ']];
const SAME = { times: 'multipl', plus: 'add', sum: 'add', minus: 'subtract', difference: 'subtract', borrow: 'regroup', carry: 'regroup', carrying: 'regroup', borrowing: 'regroup', clock: 'elapsed', bedmas: 'operations', pemdas: 'operations',
  moral: 'theme', lesson: 'theme', vocab: 'word', proof: 'evidence', chart: 'graph', graph: 'graph', average: 'mean', slavery: 'slave' };
const root1 = w => /^multipl/.test(w) ? 'multipl' : /^divi[ds]/.test(w) ? 'divi' : /^percent/.test(w) ? 'percent' : w.length > 6 && /(ing|ies)$/.test(w) ? w.slice(0, -3) : w.length > 4 && /(ss|sh|ch|x|z)es$/.test(w) ? w.slice(0, -2) : w.length > 3 && /[^su]s$/.test(w) ? w.slice(0, -1) : w;
const wordsOf = q => { let p = plain(q); for (const [re, to] of PHRASES) p = p.replace(re, to); const a = p.trim().split(' ').filter(Boolean), b = a.filter(w => !SKIP.has(w)); return (b.length ? b : a); };
// Every word must start a word of the note. Numbers must match whole ("4" is not "40").
const hit = (text, ws) => ws.every(w => { const f = x => text.includes(/^\d+$/.test(x) || x.length < 2 ? ` ${x} ` : ' ' + x), r = root1(w), s = SAME[w] || SAME[r]; return f(r) || (s ? f(s) : false); });
// Letters that must change to turn one word into the other (two swapped letters count once), for a misspelled search.
const far = (a, b) => { const d = [...Array(a.length + 1)].map((x, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++){ d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } return d[a.length][b.length]; };
let ALL = null, asked = null, Q = '', VOC = null;
const index = () => asked = asked || fetch('/owl-notes/search.json').then(r => r.ok ? r.json() : Promise.reject()).then(d => { ALL = d.notes.map(([s, name, slug, words, lead, free]) => { const [key, label, path] = d.sets[s]; return { key, label, href: path + '/' + slug, name, lead, free, nm: plain(name), text: plain([name, words, lead, label].join(' ')) }; }); }).catch(() => { asked = null; });
const spell = ws => { VOC = VOC || [...new Set(ALL.flatMap(n => n.text.trim().split(' ')))].filter(w => w.length > 3);
  let changed = false; const out = ws.map(w => { if (w.length < 5 || ALL.some(n => hit(n.text, [w]))) return w; const lim = w.length > 7 ? 2 : 1; let best = null, bd = lim + 1;
    for (const v of VOC) if (Math.abs(v.length - w.length) <= lim){ const x = far(w, v); if (x < bd){ bd = x; best = v; } } if (best) changed = true; return best || w; }); return changed ? out : null; };
const mk = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text) x.textContent = text; return x; };
const card = n => { const li = mk('li'), a = mk('a', '', n.name + ' '); a.href = n.href; a.target = '_blank'; a.rel = 'noopener';
  const l = mk('span', n.free ? 'on-free' : 'on-lock', n.free ? 'Free' : 'Preview'); a.append(l, mk('span', 'on-from', n.label), mk('span', 'on-desc', n.lead)); li.append(a); return li; };
function find(){
  const box = document.getElementById('onq'), found = document.getElementById('onfound'), more = document.getElementById('onmore'); if (!box || !found || !more) return;
  const menu = k === '-menu', lists = [...root.querySelectorAll('.on-list')], here = ((root.querySelector('.on-crumb span') || {}).textContent) || '', rest = [...root.querySelectorAll('.on-end,.on-menu,.on-grpd,.on-qa,.on-freebar,.on-plans')];
  const num = x => +String(x).replace(/\D/g, ''), kind = x => /^[\dK]/.test(x) ? 'M' : x[0], st = x => /^H[A-Z]/.test(x) ? x.slice(0, 2) : '';
  // Same subject first, then the nearest grade. Another state's social studies comes last.
  const rank = (n, ws) => (st(n.key) && st(n.key) !== st(g) && !menu ? 100 : menu && st(n.key) ? 20 : 0) + (hit(n.nm, ws) ? 0 : 40) + (menu || kind(n.key) === kind(g) ? 0 : 10) + (menu ? 0 : Math.abs(num(n.key) - num(g)));
  const others = ws => { const seen = new Set(); return ALL.filter(n => (menu || n.key !== g) && hit(n.text, ws)).map(n => [rank(n, ws), n]).sort((a, b) => a[0] - b[0]).map(x => x[1]).filter(n => { const id = n.name + n.lead; return seen.has(id) ? false : seen.add(id); }); };
  const cards = menu ? [] : lists.flatMap(u => [...u.children]).map(li => [li, plain([li.dataset.w, li.textContent, here].join(' '))]);
  const show = () => {
    const typed = Q.trim(), on = plain(typed).trim().length > 0; let ws = on ? wordsOf(typed) : [], n = 0, fixed = '';
    more.textContent = ''; found.textContent = ''; found.hidden = !on; rest.forEach(x => x.hidden = on);
    if (on && ALL && !ALL.some(x => hit(x.text, ws))){ const s = spell(ws); if (s && ALL.some(x => hit(x.text, s))){ ws = s; fixed = s.join(' '); } }
    for (const [li, text] of cards){ const ok = !on || hit(text, ws); li.hidden = !ok; if (on && ok) n++; }
    if (!menu) for (const u of lists){ const none = on && ![...u.children].some(li => !li.hidden); u.hidden = none; let h = u.previousElementSibling; while (h && !h.matches('h2')) h = h.previousElementSibling; if (h) h.hidden = none; }
    if (!on) return;
    const o = ALL ? others(ws) : [], top = o.slice(0, menu ? 30 : 6), what = fixed ? `"${fixed}"` : `"${typed}"`;
    if (menu) found.textContent = !ALL ? 'Searching…' : o.length ? `${o.length} note${o.length === 1 ? '' : 's'} for ${what}${o.length > top.length ? `. Here are the first ${top.length}. Add a grade or another word to narrow it down.` : ''}` : `No notes for ${what}. Try one word, such as "fractions" or "theme".`;
    else found.textContent = n ? `${n} ${here} note${n === 1 ? '' : 's'} for ${what}` : !ALL ? 'Searching…' : o.length ? `No ${here} notes for ${what}, but other notes have it.` : `No notes for ${what}. Try one word from the skill's name.`;
    if (top.length){ const ul = mk('ul', 'on-list'); ul.append(...top.map(card)); if (!menu) more.append(mk('h2', 'on-grp', 'In other grades and subjects')); more.append(ul);
      if (!menu && o.length > top.length){ const p = mk('p'), a = mk('a', '', `See all ${o.length} in every grade →`); a.href = '/owl-notes/#q=' + encodeURIComponent(fixed || typed); a.style.fontWeight = 700; p.append(a); more.append(p); } }
  };
  const go = () => { Q = box.value; show(); if (Q.trim() && !ALL) index().then(show); };
  box.addEventListener('input', go); box.addEventListener('focus', index, { once: true });
  document.getElementById('onfind').addEventListener('submit', e => { e.preventDefault(); box.blur(); });
  if (menu && !Q && /^#q=/.test(location.hash)) try { Q = decodeURIComponent(location.hash.slice(3)).slice(0, 60); } catch(e){}
  if (Q){ box.value = Q; go(); }
}
function wire(){
  const pr = document.getElementById('onprint'); if (pr) pr.addEventListener('click', () => window.print());
  find();
  for (const [x, y] of [['onshow', 'onquick'], ['ongoshow', 'ongo']]){
    const b = document.getElementById(x), q = document.getElementById(y);
    if (b && q) b.addEventListener('click', () => { const on = q.classList.toggle('show'); b.textContent = on ? 'Hide answers' : 'Show answers'; b.setAttribute('aria-expanded', String(on)); });
  }
  // On paper, "What went wrong?" is always open.
  const fx = document.querySelector('.on-fix'); if (fx){ let was = false; addEventListener('beforeprint', () => { was = fx.open; fx.open = true; }); addEventListener('afterprint', () => { fx.open = was; }); }
}
wire();
// A signed-in family or kid with an active plan gets the plan-only notes from the server. Everyone else has only the previews.
const J = u => fetch(u, { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null);
// Signed-in families see the same links in the header as on the rest of the site (Nehal, 2026-12-30). A child's own sign-in has no Account page.
const acct = d => { const nv = document.querySelector('nav'); if (!nv || document.getElementById('onacct') || !d || d.ok === false) return;
  const box = mk('div', 'on-acct'), link = (t, h) => { const a = mk('a', '', t); a.href = h; box.append(a); }, out = mk('button', '', 'Sign out'); box.id = 'onacct'; out.type = 'button';
  if (d.kidMode) link('My page', '/#family'); else { link('My kids', '/#family'); link('Account', '/#account'); }
  out.addEventListener('click', () => { out.disabled = true; out.textContent = 'Signing out…';
    fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: '{}' }).then(r => { if (!r.ok) throw 0; for (const x of ['owl.in', 'owl.notes.paid']) try { localStorage.removeItem(x); } catch(e){} location.replace('/'); })
      .catch(() => { out.disabled = false; out.textContent = 'Sign out'; alert('We could not sign you out. Please check your internet connection and try again.'); }); });
  box.append(out); nv.append(box); nv.classList.add('on-navin'); };
// owl.notes.paid remembers an active plan, so the page head can hide the Free and lock labels before this check answers (no flash).
const hint = on => { try { on ? localStorage.setItem('owl.notes.paid', '1') : localStorage.removeItem('owl.notes.paid'); } catch(e){} document.documentElement.classList.toggle('on-paid', !!on); };
// A signed-in parent goes back to "My kids"; a visitor goes back to the list of all Owl Notes.
const back = d => { const b = document.getElementById('onback'); if (b && d && d.ok !== false && !d.kidMode){ b.href = '/#family'; b.textContent = 'My kids'; } };
// A one-subject plan opens the notes of its own subject, of science and of social studies; the Family plan opens every note.
const NSUB = /^[\dK]/.test(g) ? 'math' : g[0] === 'R' ? 'read' : g[0] === 'S' ? 'sci' : 'other', PNAME = { math: 'Math', read: 'Reading', sci: 'Science' };
const other = ps => { if (!PNAME[ps] || document.getElementById('onplan')) return; const p = document.createElement('p'); p.id = 'onplan'; p.className = 'on-sub on-pay';
  p.innerHTML = `<b>Your ${PNAME[ps]} plan includes ${ps === 'sci' ? 'the science and social studies' : ps === 'math' ? 'the math, science and social studies' : 'the reading, science and social studies'} Owl Notes.</b> The full notes on this page come with the Family plan. <a href="/#account">See your plan</a>`;
  const h = root.querySelector('h1'); if (h) h.insertAdjacentElement('afterend', p); };
// A member whose full notes did not arrive is told so, instead of only seeing the offer to buy a plan.
const stuck = () => { const h = root.querySelector('h1'); if (!h || document.getElementById('onplan')) return; const p = document.createElement('p'); p.id = 'onplan'; p.className = 'on-sub on-pay'; p.innerHTML = '<b>Your plan includes these notes, but the full versions did not load.</b> Check your internet connection, then <a href="">open this page again</a>.'; h.insertAdjacentElement('afterend', p); };
J('/api/me').then(d => { acct(d); if (k === '-menu') return; /* the menu of sets has nothing to unlock */ back(d); if (!(d && d.plan && d.plan.active)) { hint(false); return; }
  if (d.plan.subject && NSUB !== d.plan.subject && NSUB !== 'sci' && NSUB !== 'other') { other(d.plan.subject); return; }
  return Promise.all([J('/api/notes?g=' + encodeURIComponent(g)).catch(() => null), data(g)]).then(([x]) => { const N = W.OWL_NOTES || {}; if (!(x && x.notes) || !N[g]) { hint(false); stuck(); return; }
    Object.assign(N[g], x.notes); const R = kit({ paid: Object.values(N[g]).every(n => !n.locked) });
    const typing = (document.activeElement || {}).id === 'onq'; root.innerHTML = k && N[g][k] ? R.note(g, k) : R.list(g); wire(); if (typing && document.getElementById('onq')) document.getElementById('onq').focus(); back(d); hint(true); });
}).catch(() => { if (k !== '-menu') hint(false); });
})(typeof window !== 'undefined' ? window : {});
