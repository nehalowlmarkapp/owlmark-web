{
const all = window.OWL_ITEMS, cats = window.OWL_CATS;
const app = document.getElementById('app');
const KEY = 'owl.test.g3m.v2';
const FULL_MIN = 80;
// full test: round-robin across categories so topics are mixed like test day
const full = (() => { const g = Object.keys(cats).map(c => all.filter(i => i.cat === c)), out = [];
  for (let k = 0; out.length < all.length; k++) g.forEach(x => x[k] && out.push(x[k])); return out; })();
const sets = { sample: all.filter(i => i.sample), full };
let items = sets.sample, tick = null;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

let st = load() || fresh();
function fresh(){ return { mode:'sample', started:false, i:0, ans:{}, done:false, t0:0, t1:0 }; }
function load(){ try { return JSON.parse(localStorage.getItem(KEY)); } catch(e){ return null; } }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e){} }

const star = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z" fill="#ffc93c" stroke="#b7860f" stroke-width="1"/></svg>';
const figs = {
  grid(f){
    let c = '';
    for (let r=0;r<f.h;r++) for (let k=0;k<f.w;k++) c += `<rect x="${40+k*40}" y="${20+r*40}" width="40" height="40" fill="#e3f0f1" stroke="#0f4c5c" stroke-width="2"/>`;
    const W = 80+f.w*40, H = 60+f.h*40;
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="Rectangle ${f.w} units long and ${f.h} units wide drawn on a grid">${c}
      ${f.lw ? `<text x="${40+f.w*20}" y="${H-12}" text-anchor="middle" font-size="16" fill="currentColor">${f.lw}</text>` : ''}
      ${f.lh ? `<text x="22" y="${20+f.h*20}" text-anchor="middle" font-size="16" fill="currentColor" transform="rotate(-90 22 ${20+f.h*20})">${f.lh}</text>` : ''}</svg>`;
  },
  clock(f){
    const hand = (d, len, w) => { const x = 110 + len*Math.sin(d*Math.PI/180), y = 110 - len*Math.cos(d*Math.PI/180); return `<line x1="110" y1="110" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#10262d" stroke-width="${w}" stroke-linecap="round"/>`; };
    let nums = '';
    for (let n=1;n<=12;n++){ const d=n*30; nums += `<text x="${(110+70*Math.sin(d*Math.PI/180)).toFixed(1)}" y="${(116-70*Math.cos(d*Math.PI/180)).toFixed(1)}" text-anchor="middle" font-size="18" font-weight="700" fill="#10262d">${n}</text>`; }
    let ticks = '';
    for (let t=0;t<60;t++){ const d=t*6, r1 = t%5 ? 92 : 88; ticks += `<line x1="${(110+r1*Math.sin(d*Math.PI/180)).toFixed(1)}" y1="${(110-r1*Math.cos(d*Math.PI/180)).toFixed(1)}" x2="${(110+97*Math.sin(d*Math.PI/180)).toFixed(1)}" y2="${(110-97*Math.cos(d*Math.PI/180)).toFixed(1)}" stroke="#10262d" stroke-width="${t%5?1:3}"/>`; }
    return `<svg viewBox="0 0 220 220" width="220" role="img" aria-label="Analog clock"><circle cx="110" cy="110" r="102" fill="#fff" stroke="#0f4c5c" stroke-width="6"/>${ticks}${nums}${hand((f.h%12)*30 + f.m*0.5, 48, 7)}${hand(f.m*6, 78, 4)}<circle cx="110" cy="110" r="6" fill="#e8492e"/></svg>`;
  },
  picto(){
    const rows = [['Ana',5],['Ben',3],['Cam',4]];
    return `<table style="border-collapse:collapse;font-size:18px">
      <caption style="text-align:left;font-weight:700;padding-bottom:6px">Books read this month</caption>
      ${rows.map(([n,k]) => `<tr><th style="text-align:left;padding:6px 14px 6px 0">${n}</th><td>${star.repeat(k)}</td></tr>`).join('')}
      </table><p class="note" style="margin-top:8px">Key: each ${star} stands for 2 books.</p>`;
  }
};

function correct(it, a){
  if (a == null) return false;
  switch (it.type){
    case 'mc': return a === it.answer;
    case 'multi': return Array.isArray(a) && a.length === it.answer.length && it.answer.every(x => a.includes(x));
    case 'entry': return Number(String(a).replace(/[, ]/g,'')) === it.answer && String(a).trim() !== '';
    case 'shade': return Array.isArray(a) && a.filter(Boolean).length === it.answer;
    case 'match': return Array.isArray(a) && it.answer.every((x,j) => a[j] === x);
  }
  return false;
}

function intro(){
  app.innerHTML = `
    <h3>Choose a practice test</h3>
    <p>Both cover all four FAST Grade 3 math areas. Have scratch paper ready. Calculators are not used in Grade 3.</p>
    <ul>${Object.values(cats).map(c => `<li>${c}</li>`).join('')}</ul>
    <div class="opts" role="radiogroup" style="margin-bottom:18px">
      <label class="opt"><input type="radio" name="mode" value="sample" ${st.mode!=='full'?'checked':''}> <span><b>Quick sample</b>: ${sets.sample.length} questions, about 20 minutes, no timer</span></label>
      <label class="opt"><input type="radio" name="mode" value="full" ${st.mode==='full'?'checked':''}> <span><b>Full-length practice</b>: ${sets.full.length} questions, ${FULL_MIN}-minute timer like test day</span></label>
    </div>
    <p class="note">Practice scores show strengths and next steps. They are not official FAST scores and do not predict a FAST result.</p>
    <button class="sun" id="go" type="button">Start the test</button>`;
  document.getElementById('go').onclick = () => {
    st.mode = app.querySelector('input[name=mode]:checked').value;
    st.started = true; st.t0 = Date.now(); save(); render();
  };
}
function left(){ return Math.max(0, st.t0 + FULL_MIN*60000 - Date.now()); }
function clock(){
  const el = document.getElementById('tmr'); if (!el) return;
  const ms = left(), m = Math.floor(ms/60000), s = Math.floor(ms/1000)%60;
  el.textContent = `${m}:${String(s).padStart(2,'0')} left`;
  if (ms <= 0){ st.done = true; st.t1 = Date.now(); save(); render(); }
}

function body(it, a){
  if (it.type === 'mc' || it.type === 'multi'){
    const multi = it.type === 'multi';
    return `${multi ? '<p class="note">Select all that apply.</p>' : ''}<div class="opts" role="${multi?'group':'radiogroup'}">${it.choices.map((c,j) => {
      const on = multi ? (a||[]).includes(j) : a === j;
      return `<label class="opt"><input type="${multi?'checkbox':'radio'}" name="q" value="${j}" ${on?'checked':''}> ${esc(c)}</label>`;
    }).join('')}</div>`;
  }
  if (it.type === 'entry') return `<div class="entry"><label for="ent" class="sr" style="position:absolute;left:-9999px">Your answer</label><input id="ent" inputmode="numeric" autocomplete="off" value="${esc(a ?? '')}"><span>${esc(it.unit)}</span></div>`;
  if (it.type === 'shade'){
    const s = a || Array(it.parts).fill(false);
    return `<div class="shade" style="grid-template-columns:repeat(${it.parts},1fr)">${s.map((on,j) => `<button type="button" data-p="${j}" aria-pressed="${on}" aria-label="Part ${j+1}"></button>`).join('')}</div><p class="note">Shaded: ${s.filter(Boolean).length} of ${it.parts} parts. Tap again to unshade.</p>`;
  }
  if (it.type === 'match'){
    const s = a || [];
    return `<div class="match">${it.rows.map((r,j) => `<div><span>${r[0]}</span><select data-m="${j}" aria-label="Compare ${r[0]} and ${r[1]}"><option value="">?</option>${['<','>','='].map(o => `<option ${s[j]===o?'selected':''}>${o}</option>`).join('')}</select><span>${r[1]}</span></div>`).join('')}</div>`;
  }
}

function question(){
  const it = items[st.i], a = st.ans[it.id], n = items.length;
  app.innerHTML = `
    <div class="bar"><span>Question ${st.i+1} of ${n}</span><div class="track"><i style="width:${(st.i/n)*100}%"></i></div>${st.mode==='full' ? '<span id="tmr" aria-live="off"></span>' : `<span class="note">${esc(cats[it.cat])}</span>`}</div>
    <div class="stem">${esc(it.stem)}</div>
    ${it.fig ? `<div class="fig">${figs[it.fig.k](it.fig)}</div>` : ''}
    ${body(it, a)}
    <div class="nav2">
      <button class="ghost" id="back" type="button" ${st.i ? '' : 'disabled'}>Back</button>
      <button class="sun" id="next" type="button">${st.i === n-1 ? 'Finish and see report' : 'Next question'}</button>
    </div>`;

  app.querySelectorAll('input[name=q]').forEach(el => el.onchange = () => {
    if (it.type === 'mc') st.ans[it.id] = +el.value;
    else st.ans[it.id] = [...app.querySelectorAll('input[name=q]:checked')].map(x => +x.value);
    save();
  });
  const ent = document.getElementById('ent');
  if (ent){ ent.oninput = () => { st.ans[it.id] = ent.value; save(); }; ent.onkeydown = e => { if (e.key === 'Enter') go(1); }; }
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
    const s = st.ans[it.id] || Array(it.parts).fill(false);
    s[+b.dataset.p] = !s[+b.dataset.p]; st.ans[it.id] = s; save(); question();
    app.querySelector(`[data-p="${b.dataset.p}"]`).focus();
  });
  app.querySelectorAll('[data-m]').forEach(s => s.onchange = () => {
    const v = st.ans[it.id] || []; v[+s.dataset.m] = s.value; st.ans[it.id] = v; save();
  });
  document.getElementById('back').onclick = () => go(-1);
  document.getElementById('next').onclick = () => go(1);
  if (st.mode === 'full') clock();
}

function go(d){
  st.i += d;
  if (st.i >= items.length){ st.i = items.length-1; st.done = true; st.t1 = Date.now(); }
  save(); render();
  document.getElementById('practice').scrollIntoView({block:'start'});
}

function shown(it, a){
  if (a == null || (Array.isArray(a) && !a.length)) return 'No answer';
  if (it.type === 'mc') return it.choices[a];
  if (it.type === 'multi') return a.map(j => it.choices[j]).join('; ');
  if (it.type === 'entry') return `${a} ${it.unit}`;
  if (it.type === 'shade') return `${a.filter(Boolean).length} of ${it.parts} parts shaded`;
  if (it.type === 'match') return it.rows.map((r,j) => `${r[0]} ${a[j]||'?'} ${r[1]}`).join(', ');
}
function key(it){
  if (it.type === 'mc') return it.choices[it.answer];
  if (it.type === 'multi') return it.answer.map(j => it.choices[j]).join('; ');
  if (it.type === 'entry') return `${it.answer.toLocaleString()} ${it.unit}`;
  if (it.type === 'shade') return `${it.answer} of ${it.parts} parts shaded`;
  if (it.type === 'match') return it.rows.map((r,j) => `${r[0]} ${it.answer[j]} ${r[1]}`).join(', ');
}

function report(){
  const res = items.map(it => ({ it, ok: correct(it, st.ans[it.id]) }));
  const got = res.filter(r => r.ok).length, pct = Math.round(got / items.length * 100);
  const band = pct >= 80 ? ['Ready', 'Strong work across the board. Keep skills fresh with a full-length test.']
    : pct >= 60 ? ['On track', 'Solid in most areas. Focus practice on the skills listed below.']
    : pct >= 40 ? ['Getting there', 'Some skills are clicking. Short daily practice on the skills below will help most.']
    : ['Needs support', 'Start with the explanations below together, then try a few questions a day.'];
  const mins = Math.max(1, Math.round((st.t1 - st.t0) / 60000));
  const byCat = Object.keys(cats).map(c => { const r = res.filter(x => x.it.cat === c); return { c, n: r.length, ok: r.filter(x => x.ok).length }; });
  const miss = res.filter(r => !r.ok);

  app.innerHTML = `
    <h3>Parent score report · ${st.mode==='full' ? 'Full-length practice' : 'Quick sample'}</h3>
    <div class="score">
      <div><div class="big">${got}/${items.length}</div><span class="band-label">${band[0]}</span><p class="note" style="margin:0">${pct}% correct · ${mins} minute${mins>1?'s':''}</p></div>
      <div><p>${band[1]}</p>
        <div class="cats">${byCat.map(b => `<div class="cat"><span>${esc(cats[b.c])}</span><span>${b.ok} of ${b.n}</span><div class="track"><i style="width:${b.ok/b.n*100}%"></i></div></div>`).join('')}</div>
      </div>
    </div>
    ${miss.length ? `<h3>Practice next</h3><p>${[...new Set(miss.map(r => r.it.align['FL-BEST']))].sort().map(c => `<b>${esc(c)}</b>`).join(', ')}. These are the Florida B.E.S.T. benchmarks behind the missed questions.</p>` : '<p>No missed questions. Nice!</p>'}
    <h3>Question review</h3>
    <div class="review">${res.map((r,j) => `
      <div class="rv"><h3><span>${j+1}.</span> <span class="tag ${r.ok?'y':'n'}">${r.ok?'Correct':'Not yet'}</span> <small>${esc(r.it.align['FL-BEST'])}</small></h3>
      <p><b>Question:</b> ${esc(r.it.stem)}</p>
      <p><b>Your child's answer:</b> ${esc(shown(r.it, st.ans[r.it.id]))}</p>
      ${r.ok ? '' : `<p><b>Correct answer:</b> ${esc(key(r.it))}</p>`}
      <p><b>Why:</b> ${esc(r.it.why)}</p>
      ${!r.ok && r.it.traps && st.ans[r.it.id] != null && r.it.traps[st.ans[r.it.id]] ? `<p><b>About that choice:</b> ${esc(r.it.traps[st.ans[r.it.id]])}</p>` : ''}
      </div>`).join('')}</div>
    ${st.mode==='full' && st.t1 - st.t0 >= FULL_MIN*60000 ? '<p class="note">Time ran out. Unanswered questions count as not yet.</p>' : ''}
    <p class="note" style="margin-top:18px">Practice results are not official FAST scores and do not predict a FAST achievement level.</p>
    <div class="nav2"><button class="ghost" id="again" type="button">Retake the sample</button><a class="btn sun" href="#signup">Save results with a free account</a></div>`;
  document.getElementById('again').onclick = reset;
}

function reset(){ st = fresh(); save(); render(); }
function render(){
  items = sets[st.mode] || sets.sample;
  clearInterval(tick); tick = null;
  if (!st.started) intro();
  else if (st.done) report();
  else { question(); if (st.mode === 'full'){ clock(); tick = setInterval(clock, 1000); } }
}
document.getElementById('restart').onclick = reset;
render();

/* sign-up: COPPA-minded preview. Nothing leaves the page. */
const sf = document.getElementById('sf'), err = document.getElementById('serr');
sf.addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('pemail').value.trim();
  const pass = document.getElementById('ppass').value;
  const grade = document.getElementById('kgrade').value;
  const nick = document.getElementById('kname').value.trim();
  const msg = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'Please enter a valid email address.'
    : pass.length < 8 ? 'Your password needs at least 8 characters.'
    : !grade ? "Please choose your child's grade."
    : /@/.test(nick) ? "Please use a nickname, not an email, for your child."
    : !document.getElementById('adult').checked ? 'Only a parent or guardian 18 or older can create an account.'
    : !document.getElementById('consent').checked ? 'Please agree to the privacy notice to continue.' : '';
  err.textContent = msg;
  if (msg) return;
  const box = document.getElementById('signbox');
  box.innerHTML = `<div class="done"><h2>Check your email</h2><p></p><p>In the live site, we would send a confirmation link to this address. Your child's profile is only created after you confirm, so we know a parent set it up.</p><p class="note">Preview only: nothing was sent or saved.</p></div>`;
  box.querySelector('p').textContent = `Account preview created for ${email}, with a Grade ${grade} profile${nick ? ' for ' + nick : ''}.`;
});
}
