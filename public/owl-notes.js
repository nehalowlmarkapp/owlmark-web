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
const gnum = g => String(g).replace(/^(H[A-Z]|[RSHV])/, ''), subj = g => ((GROUPS[g] || {}).subject || 'Math').toLowerCase(), label = g => `${stateOf(g) ? stateOf(g) + ' grade' : 'Grade'} ${gnum(g)} ${subj(g)}`;
const gpath = g => `/owl-notes/${stateOf(g) ? stateOf(g).toLowerCase().replace(/[^a-z]+/g, '-') + '-' : ''}grade-${gnum(g).toLowerCase()}-${subj(g).replace(/[^a-z]+/g, '-')}`, npath = (g, k) => `${gpath(g)}/${slug(NOTES[g][k].name)}`;
const order = g => (GROUPS[g] ? GROUPS[g].groups.flatMap(x => x[1]) : Object.keys(NOTES[g] || {})).filter(k => NOTES[g][k]);
const exHtml = x => `<p class="on-q">${esc(x.q)}</p><ol>${x.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol><p class="on-ans">Answer: <span>${esc(x.a)}</span></p>`;
// The practice link for a set (social studies belongs to a state: Texas grade 8 unless the set names another; civics is Massachusetts grade 8).
const plink = g => `/?${subj(g) === 'social studies' ? `state=${(GROUPS[g] || {}).code || 'TX'}&amp;` : subj(g) === 'civics' ? 'state=MA&amp;' : ''}grade=${esc(gnum(g))}&amp;subject=${subj(g) === 'reading' ? 'read' : subj(g) === 'science' ? 'sci' : subj(g) === 'social studies' ? 'soc' : subj(g) === 'civics' ? 'civ' : 'math'}#practice`;
// One line under each note's name on the list: the first sentence of its big idea.
const lead = s => { const m = /^(.{30,170}?[.!?])(\s|$)/.exec(String(s || '')); return m ? m[1] : String(s || '').slice(0, 150); };
const slugOf = g => gpath(g).split('/').pop();
// Words for the hub pages: "7th", a note name inside a sentence, and a list that stays readable when its parts hold commas.
const ordn = n => n + (['th', 'st', 'nd', 'rd'][+n] || 'th');
const low = s => /^(Earth|Sun|Moon|Greek|Latin|American|Ancient|Athens|Bill|Communism|Delaware|GCF|Jackson|Massachusetts|Reconstruction|[A-Z]{2})/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
const short = s => low(String(s).split(':')[0].trim());
const listOf = a => { const hard = a.some(x => /,| and /.test(x)), sep = hard ? '; ' : ', '; return a.length < 2 ? a.join('') : a.length === 2 && !hard ? a.join(' and ') : a.slice(0, -1).join(sep) + (hard ? '; and ' : ' and ') + a[a.length - 1]; };
function list(g){
  const G = GROUPS[g], N = NOTES[g], n = gnum(g), st = stateOf(g), og = `${st ? st + ' ' : ''}${ordn(n)} grade ${subj(g)}`, total = Object.keys(N).length, free = (FREE[g] || []).filter(k => N[k]);
  const others = [n, 'R' + n, 'S' + n].filter(o => o !== g && NOTES[o] && /^[RS]?\d$/.test(g)).concat(st ? Object.keys(NOTES).filter(o => o !== g && stateOf(o) === st) : []);
  // One line under each group heading that names its skills (groups with a single note need no line).
  const blurb = ids => { const a = ids.filter(k => N[k]).map(k => short(N[k].name)); return a.length < 2 ? '' : `<p class="on-grpd">Core ${esc(og)} skills, including ${esc(listOf(a.slice(0, 6)))}${a.length > 6 ? ', and more' : ''}.</p>`; };
  return `<div class="on-bar"><div class="on-crumb" role="navigation" aria-label="Breadcrumb"><a href="/" id="onback">Home</a> / <a href="/owl-notes/">Owl Notes</a> / <span>${esc(label(g))}</span></div><span class="on-cross">${others.map(o => `<a href="${gpath(o)}">${esc(label(o))} notes →</a>`).join('')}</span></div>
    <h1>${st ? esc(st) + ' ' : ''}${esc(ordn(n))} Grade ${esc(G.subject || 'Math')} Study Guides (Owl Notes)</h1>
    <p class="on-sub">One-page, binder-ready study sheets for every ${esc(og)} skill, built for state test prep and homework help. Each sheet covers the big idea with a picture, the words to know, the rules, two worked examples, a mistake to watch for, test tips and five quick checks.</p>
    ${S.paid ? '' : `<p class="on-sub on-pay"><b>${free.length} notes below are free to open and print in full.</b> Every other note shows its big idea, rules and first worked example. Unlock all ${total} ${esc(label(g))} notes, plus unlimited practice tests, from <b>${price(g)} a month</b>.</p>`}
    <p class="on-cta">${S.paid ? '<a class="on-btn" href="/#family">Go to practice →</a>' : `<a class="on-btn on-pay" href="${plink(g)}">Try a free 10-question ${esc(label(g))} practice set →</a><a class="on-btn on-btn2 on-pay" href="/#pricing">See plans and pricing</a>`}</p>
    ${G.groups.map(([h, ids]) => `<h2 class="on-grp">${esc(h)}</h2>${blurb(ids)}<ul class="on-list">${ids.filter(k => N[k]).map(k => `<li><a href="${npath(g, k)}" target="_blank" rel="noopener">${esc(N[k].name)}${S.paid ? '' : open(g, k) ? ' <span class="on-free">Free</span>' : ' <span class="on-lock" aria-label="Included with a plan">🔒</span>'}<span class="on-desc">${esc(lead(N[k].big))}</span></a></li>`).join('')}</ul>`).join('')}
    ${S.paid ? '' : `<section class="on-card on-end"><div><h2>Ready to print all ${total} ${esc(og)} study sheets?</h2>
      <p>Owlmark plans include the printable Owl Notes for grades 3 to 8 (your subject, science and social studies on the One subject plan, every subject on the Family plan), plus talking owl lessons, mistake fingerprints and full-length state practice tests, all ad-free.</p>
      <ul><li><b>Free:</b> ${free.length} full ${esc(label(g))} notes and 3 quick sample tests a day in each subject</li>
      <li><b>One subject ($6.99/mo or $59/yr):</b> every Owl Note in math or ELA reading, plus science and social studies, with unlimited practice in those subjects</li>
      <li><b>Family ($9.99/mo or $79/yr):</b> every Owl Note in every subject, plus unlimited math, science, social studies and ELA reading practice for up to 3 kids</li></ul>
      <p class="on-gate-btns"><a class="on-btn" href="/#pricing">Unlock all notes from ${price(g)} a month</a><a class="on-btn on-btn2" href="/#signin">Sign in</a></p></div>
      ${free[0] ? `<a class="on-thumb" href="${npath(g, free[0])}"><img src="/notes-img/${slugOf(g)}.jpg" width="450" height="582" loading="lazy" alt="A printable ${esc(label(g))} Owl Note: ${esc(N[free[0]].name)}"><span>See a free note: ${esc(N[free[0]].name)}</span></a>` : ''}</section>`}
    <p class="on-foot">Owl Notes are written by Owlmark. They are a study aid, not an official state document.</p>`;
}
function note(g, k){
  const n = NOTES[g][k], ids = order(g), i = ids.indexOf(k), prev = ids[i - 1], next = ids[i + 1];
  if (!open(g, k)){
    // The preview of a plan-only note. The locked part is not in the page at all: members get it from the server.
    return `<div class="on-bar"><a href="${gpath(g)}">← All ${esc(label(g))} Owl Notes</a></div>
      <article class="owl-note"><section class="owl-note-free">
      <span class="on-tag">Owl Notes · ${esc(label(g))} study guide</span>
      <h1>${esc(n.name)} <span class="on-h1s">(${stateOf(g) ? esc(stateOf(g)) + ' ' : ''}${esc(ordn(gnum(g)))} Grade ${esc((GROUPS[g] || {}).subject || 'Math')} Study Guide)</span></h1>
      <section class="on-card on-big"><h2>💡 The big idea</h2><p>${esc(n.big)}</p></section>
      ${n.pic ? `<section class="on-card on-pic"><h2>👀 See it</h2><div class="on-fig">${bar(n.pic)}</div>${n.cap ? `<p class="on-cap">${esc(n.cap)}</p>` : ''}</section>` : ''}
      ${n.words ? `<section class="on-card"><h2>📖 Words to know</h2><dl class="on-words">${n.words.map(([w, d]) => `<div><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></section>` : ''}
      ${n.rules ? `<section class="on-card"><h2>📏 Rules to remember</h2><ul>${n.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></section>` : ''}
      ${n.ex ? `<section class="on-card"><h2>✏️ Worked example</h2>${exHtml(n.ex)}</section>` : ''}
      </section>
      <aside class="on-card on-gate owl-paywall-cta"><h2>🔒 Unlock the full printable ${esc(label(g))} study sheet</h2>
        <p>Members get the rest of this note: a harder test-style example, the mistake to watch for, test tips, five quick checks and a clean printable copy, plus all ${Object.keys(NOTES[g]).length} ${esc(label(g))} notes.</p>
        <p class="on-gate-btns"><a class="on-btn" href="/#pricing">Unlock all notes from ${price(g)} a month</a><a class="on-btn on-btn2" href="/#signin">Sign in</a></p>
        <p class="on-cap" style="text-align:left"><a href="${plink(g)}">Or try a free 10-question ${esc(label(g))} practice set →</a></p>
        <p class="on-cap" style="text-align:left">Free notes to read in full: ${FREE[g].map(f => `<a href="${npath(g, f)}">${esc(NOTES[g][f].name)}</a>`).join(' · ')}</p></aside>
      <section class="on-card owl-paywall" data-nosnippet><h2>In the full note</h2>
        <ul class="on-locked"><li>🎯 Level up: a test-style example</li><li>⚠️ Watch out: the mistake to avoid</li><li>🦉 Remember it: a memory tip</li><li>📝 On the test: how the skill is asked</li><li>✅ Quick check: five questions with answers</li><li>🖨️ A clean copy to print</li></ul></section>
      </article>`;
  }
  return `<div class="on-bar"><a href="${gpath(g)}">← All ${esc(label(g))} Owl Notes</a><button type="button" id="onprint">Print this page</button></div>
    <p class="on-print-brand">Owlmark · owlmarkapp.com</p>
    <span class="on-tag">Owl Notes · ${esc(label(g))}</span>
    <h1>${esc(n.name)} <span class="on-h1s">(${stateOf(g) ? esc(stateOf(g)) + ' ' : ''}${esc(ordn(gnum(g)))} Grade ${esc((GROUPS[g] || {}).subject || 'Math')} Study Guide)</span></h1>
    <section class="on-card on-big"><h2>💡 The big idea</h2><p>${esc(n.big)}</p></section>
    ${n.pic ? `<section class="on-card on-pic"><h2>👀 See it</h2><div class="on-fig">${bar(n.pic)}</div>${n.cap ? `<p class="on-cap">${esc(n.cap)}</p>` : ''}</section>` : ''}
    <section class="on-card"><h2>📖 Words to know</h2><dl class="on-words">${n.words.map(([w, d]) => `<div><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></section>
    <section class="on-card"><h2>📏 Rules to remember</h2><ul>${n.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></section>
    <section class="on-card"><h2>✏️ Worked example</h2>${exHtml(n.ex)}</section>
    ${n.ex2 ? `<section class="on-card on-ex2"><h2>🎯 Level up: a test-style example</h2>${exHtml(n.ex2)}</section>` : ''}
    <section class="on-card on-watch"><h2>⚠️ Watch out</h2><p>${esc(n.watch)}</p></section>
    <section class="on-card on-tip"><h2>🦉 Remember it</h2><p>${esc(n.tip)}</p></section>
    ${n.test ? `<section class="on-card"><h2>📝 On the test</h2><p>${esc(n.test)}</p></section>` : ''}
    ${n.life ? `<section class="on-card"><h2>🌎 Where you will use it</h2><p>${esc(n.life)}</p></section>` : ''}
    <section class="on-card"><h2>✅ Quick check</h2><ol class="on-quick" id="onquick">${n.quick.map(([q, a]) => `<li>${esc(q)} <span class="a">${esc(a)}</span></li>`).join('')}</ol>
      <p class="on-noprint" style="margin-top:12px"><button type="button" class="on-ghost" id="onshow" aria-expanded="false">Show answers</button></p></section>
    ${n.links && n.links.length ? `<section class="on-card on-noprint"><h2>🔗 Goes with</h2><p class="on-links">${n.links.filter(l => NOTES[g][l]).map(l => `<a href="${npath(g, l)}">${esc(NOTES[g][l].name)}</a>`).join('')}</p></section>` : ''}
    <p class="on-noprint"><a href="${S.paid ? '/#family' : plink(g)}"><b>Practice this skill on Owlmark${stateOf(g) ? ` (${esc(label(g))})` : subj(g) === 'social studies' ? ' (Texas grade 8 social studies)' : subj(g) === 'civics' ? ' (Massachusetts grade 8 civics)' : ''} →</b></a></p>
    <div class="on-nav">${prev ? `<a href="${npath(g, prev)}">← ${esc(NOTES[g][prev].name)}</a>` : '<span></span>'}${next ? `<a href="${npath(g, next)}">${esc(NOTES[g][next].name)} →</a>` : ''}</div>`;
}
return { list, note, order, gpath, npath, slug, open, label, gnum, subj, stateOf };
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
function wire(){
  const pr = document.getElementById('onprint'); if (pr) pr.addEventListener('click', () => window.print());
  const b = document.getElementById('onshow'), q = document.getElementById('onquick');
  if (b && q) b.addEventListener('click', () => { const on = q.classList.toggle('show'); b.textContent = on ? 'Hide answers' : 'Show answers'; b.setAttribute('aria-expanded', String(on)); });
}
wire();
if (k === '-menu') return; // the menu of sets has nothing to unlock
// A signed-in family or kid with an active plan gets the plan-only notes from the server. Everyone else has only the previews.
const J = u => fetch(u, { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null);
// owl.notes.paid remembers an active plan, so the page head can hide the Free and lock labels before this check answers (no flash).
const hint = on => { try { on ? localStorage.setItem('owl.notes.paid', '1') : localStorage.removeItem('owl.notes.paid'); } catch(e){} document.documentElement.classList.toggle('on-paid', !!on); };
// A signed-in parent goes back to "My kids"; a visitor goes back to the list of all Owl Notes.
const back = d => { const b = document.getElementById('onback'); if (b && d && d.ok !== false && !d.kidMode){ b.href = '/#family'; b.textContent = 'My kids'; } };
// A one-subject plan opens the notes of its own subject, of science and of social studies; the Family plan opens every note.
const NSUB = /^\d/.test(g) ? 'math' : g[0] === 'R' ? 'read' : g[0] === 'S' ? 'sci' : 'other', PNAME = { math: 'Math', read: 'Reading', sci: 'Science' };
const other = ps => { if (!PNAME[ps] || document.getElementById('onplan')) return; const p = document.createElement('p'); p.id = 'onplan'; p.className = 'on-sub on-pay';
  p.innerHTML = `<b>Your ${PNAME[ps]} plan includes ${ps === 'sci' ? 'the science and social studies' : ps === 'math' ? 'the math, science and social studies' : 'the reading, science and social studies'} Owl Notes.</b> The full notes on this page come with the Family plan. <a href="/#account">See your plan</a>`;
  const h = root.querySelector('h1'); if (h) h.insertAdjacentElement('afterend', p); };
J('/api/me').then(d => { back(d); if (!(d && d.plan && d.plan.active)) { hint(false); return; }
  if (d.plan.subject && NSUB !== d.plan.subject && NSUB !== 'sci' && NSUB !== 'other') { other(d.plan.subject); return; }
  return Promise.all([J('/api/notes?g=' + encodeURIComponent(g)), data(g)]).then(([x]) => { const N = W.OWL_NOTES || {}; if (!(x && x.notes) || !N[g]) { hint(false); return; }
    Object.assign(N[g], x.notes); const R = kit({ paid: Object.values(N[g]).every(n => !n.locked) });
    root.innerHTML = k && N[g][k] ? R.note(g, k) : R.list(g); wire(); back(d); hint(true); });
}).catch(() => hint(false));
})(typeof window !== 'undefined' ? window : {});
