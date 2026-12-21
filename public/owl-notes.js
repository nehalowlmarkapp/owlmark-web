/* Owl Notes page: lists the notes for a grade and shows one note at a time. Address: /owl-notes#6-ratio */
(function(){
const NOTES = window.OWL_NOTES || {}, GROUPS = window.OWL_NOTE_GROUPS || {}, root = document.getElementById('on');
const FREE = window.OWL_NOTE_FREE || {}; let paid = false;
const open = (g, k) => !NOTES[g][k].locked;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const order = g => (GROUPS[g] ? GROUPS[g].groups.flatMap(x => x[1]) : Object.keys(NOTES[g] || {})).filter(k => NOTES[g][k]);
const exHtml = x => `<p class="on-q">${esc(x.q)}</p><ol>${x.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol><p class="on-ans">Answer: <span>${esc(x.a)}</span></p>`;
function list(g){
  const G = GROUPS[g], N = NOTES[g];
  document.title = `Owl Notes: one-page study notes for Grade ${g} math | Owlmark`;
  root.innerHTML = `<h1>Owl Notes</h1>
    <p class="on-sub">One page for each Grade ${esc(g)} ${esc(G.subject.toLowerCase())} skill: the big idea with a picture, the words to know, the rules, two worked examples, a mistake to watch for, test tips and five quick checks. Read one before practice, or print it for a binder.</p>
    ${G.groups.map(([h, ids]) => `<h2 class="on-grp">${esc(h)}</h2><ul class="on-list">${ids.filter(k => N[k]).map(k => `<li><a href="#${esc(g)}-${esc(k)}">${esc(N[k].name)}${paid ? '' : open(g, k) ? ' <span class="on-free">Free</span>' : ' <span class="on-lock" aria-label="Included with a plan">🔒</span>'}</a></li>`).join('')}</ul>`).join('')}
    ${paid ? '' : `<p class="on-plan">Notes marked <span class="on-free">Free</span> are open to everyone. All ${Object.keys(N).length} notes are included with every Owlmark plan. <a href="/#pricing">See plans</a> or <a href="/#signin">sign in</a>.</p>`}
    <p class="on-foot">Owl Notes are written by Owlmark. They are a study aid, not an official state document.</p>`;
}
function note(g, k){
  const n = NOTES[g][k], ids = order(g), i = ids.indexOf(k), prev = ids[i - 1], next = ids[i + 1];
  document.title = `${n.name}: Owl Notes, Grade ${g} math | Owlmark`;
  if (!open(g, k)){
    root.innerHTML = `<div class="on-bar"><a href="#${esc(g)}">← All Grade ${esc(g)} Owl Notes</a></div>
      <span class="on-tag">Owl Notes · Grade ${esc(g)} math</span>
      <h1>${esc(n.name)}</h1>
      <section class="on-card on-big"><h2>💡 The big idea</h2><p>${esc(n.big)}</p></section>
      ${n.pic ? `<section class="on-card on-pic"><h2>👀 See it</h2><div class="on-fig">${n.pic}</div>${n.cap ? `<p class="on-cap">${esc(n.cap)}</p>` : ''}</section>` : ''}
      <section class="on-card on-gate"><h2>🔒 The rest of this note comes with any Owlmark plan</h2>
        <p>Members get the full note: words to know, the rules, two worked examples, the mistake to watch for, test tips and five quick checks, plus a printable copy.</p>
        <p class="on-gate-btns"><a class="on-btn" href="/#pricing">See plans</a><a class="on-btn on-btn2" href="/#signin">Sign in</a></p>
        <p class="on-cap" style="text-align:left">Or read a free note: ${FREE[g].map(f => `<a href="#${esc(g)}-${esc(f)}">${esc(NOTES[g][f].name)}</a>`).join(' · ')}</p></section>`;
    return;
  }
  root.innerHTML = `<div class="on-bar"><a href="#${esc(g)}">← All Grade ${esc(g)} Owl Notes</a><button type="button" id="onprint">Print this page</button></div>
    <p class="on-print-brand">Owlmark · owlmarkapp.com</p>
    <span class="on-tag">Owl Notes · Grade ${esc(g)} math</span>
    <h1>${esc(n.name)}</h1>
    <section class="on-card on-big"><h2>💡 The big idea</h2><p>${esc(n.big)}</p></section>
    ${n.pic ? `<section class="on-card on-pic"><h2>👀 See it</h2><div class="on-fig">${n.pic}</div>${n.cap ? `<p class="on-cap">${esc(n.cap)}</p>` : ''}</section>` : ''}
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
    ${n.links && n.links.length ? `<section class="on-card on-noprint"><h2>🔗 Goes with</h2><p class="on-links">${n.links.filter(l => NOTES[g][l]).map(l => `<a href="#${esc(g)}-${esc(l)}">${esc(NOTES[g][l].name)}</a>`).join('')}</p></section>` : ''}
    <p class="on-noprint"><a href="/?grade=${esc(g)}&amp;subject=math#practice"><b>Practice this skill on Owlmark →</b></a></p>
    <div class="on-nav">${prev ? `<a href="#${esc(g)}-${esc(prev)}">← ${esc(NOTES[g][prev].name)}</a>` : '<span></span>'}${next ? `<a href="#${esc(g)}-${esc(next)}">${esc(NOTES[g][next].name)} →</a>` : ''}</div>`;
  document.getElementById('onprint').addEventListener('click', () => window.print());
  const b = document.getElementById('onshow'), q = document.getElementById('onquick');
  b.addEventListener('click', () => { const on = q.classList.toggle('show'); b.textContent = on ? 'Hide answers' : 'Show answers'; b.setAttribute('aria-expanded', String(on)); });
}
function route(){
  const m = /^#?([K1-8])(?:-([a-z0-9]+))?$/.exec(location.hash), g = m && NOTES[m[1]] ? m[1] : Object.keys(NOTES)[0];
  if (!g){ root.innerHTML = '<h1>Owl Notes</h1><p>The notes could not load. Please refresh the page.</p>'; return; }
  if (m && m[2] && NOTES[g][m[2]]) note(g, m[2]); else list(g);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route); route();
// A signed-in family or kid with an active plan gets the plan-only notes from the server. Everyone else has only the teasers.
const J = u => fetch(u, { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null);
J('/api/me').then(d => { if (!(d && d.plan && d.plan.active)) return;
  return Promise.all(Object.keys(NOTES).map(g => J('/api/notes?g=' + encodeURIComponent(g)).then(x => { if (x && x.notes) Object.assign(NOTES[g], x.notes); }))).then(() => { paid = Object.keys(NOTES).every(g => Object.values(NOTES[g]).every(n => !n.locked)); route(); });
}).catch(() => {});
})();
