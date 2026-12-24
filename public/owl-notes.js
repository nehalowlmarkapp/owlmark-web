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
const gnum = g => String(g).replace(/^[RSHV]/, ''), subj = g => ((GROUPS[g] || {}).subject || 'Math').toLowerCase(), label = g => `Grade ${gnum(g)} ${subj(g)}`;
const gpath = g => `/owl-notes/grade-${gnum(g).toLowerCase()}-${subj(g).replace(/[^a-z]+/g, '-')}`, npath = (g, k) => `${gpath(g)}/${slug(NOTES[g][k].name)}`;
const order = g => (GROUPS[g] ? GROUPS[g].groups.flatMap(x => x[1]) : Object.keys(NOTES[g] || {})).filter(k => NOTES[g][k]);
const exHtml = x => `<p class="on-q">${esc(x.q)}</p><ol>${x.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol><p class="on-ans">Answer: <span>${esc(x.a)}</span></p>`;
function list(g){
  const G = GROUPS[g], N = NOTES[g];
  const other = /^[SHV]/.test(g) ? gnum(g) : /^R/.test(g) ? gnum(g) : 'R' + g; // science links back to math
  return `<div class="on-bar"><a href="/#family">← My kids</a>${NOTES[other] ? `<a href="${gpath(other)}">${esc(label(other))} Owl Notes →</a>` : ''}</div>
    <h1>${esc(label(g))} Owl Notes</h1>
    <p class="on-sub">Pick a skill to open its note in a new tab. There is a note for each ${esc(label(g))} skill: the big idea with a picture, the words to know, the rules, two worked examples, a mistake to watch for, test tips and five quick checks. Read one before practice, or print it for a binder.</p>
    ${G.groups.map(([h, ids]) => `<h2 class="on-grp">${esc(h)}</h2><ul class="on-list">${ids.filter(k => N[k]).map(k => `<li><a href="${npath(g, k)}" target="_blank" rel="noopener">${esc(N[k].name)}${S.paid ? '' : open(g, k) ? ' <span class="on-free">Free</span>' : ' <span class="on-lock" aria-label="Included with a plan">🔒</span>'}</a></li>`).join('')}</ul>`).join('')}
    ${S.paid ? '' : `<p class="on-plan">Notes marked <span class="on-free">Free</span> are open to everyone. All ${Object.keys(N).length} notes are included with every Owlmark plan. <a href="/#pricing">See plans</a> or <a href="/#signin">sign in</a>.</p>`}
    <p class="on-foot">Owl Notes are written by Owlmark. They are a study aid, not an official state document.</p>`;
}
function note(g, k){
  const n = NOTES[g][k], ids = order(g), i = ids.indexOf(k), prev = ids[i - 1], next = ids[i + 1];
  if (!open(g, k)){
    return `<div class="on-bar"><a href="${gpath(g)}">← All ${esc(label(g))} Owl Notes</a></div>
      <span class="on-tag">Owl Notes · ${esc(label(g))}</span>
      <h1>${esc(n.name)}</h1>
      <section class="on-card on-big"><h2>💡 The big idea</h2><p>${esc(n.big)}</p></section>
      ${n.pic ? `<section class="on-card on-pic"><h2>👀 See it</h2><div class="on-fig">${bar(n.pic)}</div>${n.cap ? `<p class="on-cap">${esc(n.cap)}</p>` : ''}</section>` : ''}
      <section class="on-card on-gate"><h2>🔒 The rest of this note comes with any Owlmark plan</h2>
        <p>Members get the full note: words to know, the rules, two worked examples, the mistake to watch for, test tips and five quick checks, plus a printable copy.</p>
        <p class="on-gate-btns"><a class="on-btn" href="/#pricing">See plans</a><a class="on-btn on-btn2" href="/#signin">Sign in</a></p>
        <p class="on-cap" style="text-align:left">Or read a free note: ${FREE[g].map(f => `<a href="${npath(g, f)}">${esc(NOTES[g][f].name)}</a>`).join(' · ')}</p></section>`;
  }
  return `<div class="on-bar"><a href="${gpath(g)}">← All ${esc(label(g))} Owl Notes</a><button type="button" id="onprint">Print this page</button></div>
    <p class="on-print-brand">Owlmark · owlmarkapp.com</p>
    <span class="on-tag">Owl Notes · ${esc(label(g))}</span>
    <h1>${esc(n.name)}</h1>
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
    <p class="on-noprint"><a href="/?${subj(g) === 'social studies' ? 'state=TX&amp;' : subj(g) === 'civics' ? 'state=MA&amp;' : ''}grade=${esc(gnum(g))}&amp;subject=${subj(g) === 'reading' ? 'read' : subj(g) === 'science' ? 'sci' : subj(g) === 'social studies' ? 'soc' : subj(g) === 'civics' ? 'civ' : 'math'}#practice"><b>Practice this skill on Owlmark${subj(g) === 'social studies' ? ' (Texas grade 8 social studies)' : subj(g) === 'civics' ? ' (Massachusetts grade 8 civics)' : ''} →</b></a></p>
    <div class="on-nav">${prev ? `<a href="${npath(g, prev)}">← ${esc(NOTES[g][prev].name)}</a>` : '<span></span>'}${next ? `<a href="${npath(g, next)}">${esc(NOTES[g][next].name)} →</a>` : ''}</div>`;
}
return { list, note, order, gpath, npath, slug, open, label, gnum, subj };
}
if (typeof module !== 'undefined' && module.exports){ module.exports = make; return; }
const NOTES = W.OWL_NOTES || {}, S = { paid: false }, R = make(NOTES, W.OWL_NOTE_GROUPS || {}, W.OWL_NOTE_FREE || {}, S), root = document.getElementById('on');
// Old addresses (/owl-notes#6-pct) move to the new ones.
const old = /^#([RSHV]?[K1-8])(?:-([a-z0-9]+))?$/.exec(location.hash);
if (old && NOTES[old[1]]){ location.replace(old[2] && NOTES[old[1]][old[2]] ? R.npath(old[1], old[2]) : R.gpath(old[1])); return; }
const g = document.body.dataset.g, k = document.body.dataset.k; if (!root || !g || !NOTES[g]) return;
function wire(){
  const pr = document.getElementById('onprint'); if (pr) pr.addEventListener('click', () => window.print());
  const b = document.getElementById('onshow'), q = document.getElementById('onquick');
  if (b && q) b.addEventListener('click', () => { const on = q.classList.toggle('show'); b.textContent = on ? 'Hide answers' : 'Show answers'; b.setAttribute('aria-expanded', String(on)); });
}
if (k === '-menu') return; // the menu of sets has nothing to unlock
const draw = () => { root.innerHTML = k && NOTES[g][k] ? R.note(g, k) : R.list(g); wire(); };
wire();
// A signed-in family or kid with an active plan gets the plan-only notes from the server. Everyone else has only the teasers.
const J = u => fetch(u, { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null);
// owl.notes.paid remembers an active plan, so the page head can hide the Free and lock labels before this check answers (no flash).
const hint = on => { try { on ? localStorage.setItem('owl.notes.paid', '1') : localStorage.removeItem('owl.notes.paid'); } catch(e){} document.documentElement.classList.toggle('on-paid', !!on); };
J('/api/me').then(d => { if (!(d && d.plan && d.plan.active)) { hint(false); return; }
  return J('/api/notes?g=' + encodeURIComponent(g)).then(x => { if (!(x && x.notes)) { hint(false); return; } Object.assign(NOTES[g], x.notes); S.paid = Object.values(NOTES[g]).every(n => !n.locked); draw(); hint(true); });
}).catch(() => hint(false));
})(typeof window !== 'undefined' ? window : {});
