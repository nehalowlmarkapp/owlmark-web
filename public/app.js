{
const BANK = window.OWL_BANK, ALLG = ['K','1','2','3','4','5'];
// Subjects share one player. Math banks are keyed by grade ('3'); reading banks by 'R' + grade ('R3').
const SUBJ = { math: { name: 'Math', pre: '' }, read: { name: 'Reading', pre: 'R' } };
const bkey = g => (SUBJ[st.subject] ? SUBJ[st.subject].pre : '') + g;
const gradesFor = s => ALLG.filter(g => BANK[SUBJ[s].pre + g]);
const app = document.getElementById('app');
const KEY = 'owl.test.math.v3';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let bank, cats, sets, items, tick = null;

// Authors write the correct choice first; shuffled banks reorder choices with a fixed seed per item,
// so positions vary but stay the same on every visit (saved answers still line up).
function mix(it){
  if (!bank.shuffle || it.type !== 'mc' || it.fixed) return it;
  let h = 2166136261; for (const ch of it.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  const order = it.choices.map((_, j) => j);
  for (let j = order.length - 1; j > 0; j--){ const k = Math.floor(rnd() * (j + 1)); [order[j], order[k]] = [order[k], order[j]]; }
  const traps = it.traps ? Object.fromEntries(order.map((o, j) => [j, it.traps[o]]).filter(x => x[1])) : undefined;
  return { ...it, choices: order.map(o => it.choices[o]), answer: order.indexOf(it.answer), traps };
}
function setup(g){
  bank = BANK[bkey(g)] || BANK['3']; cats = bank.cats;
  const all = bank.items.map(i => mix({ type: 'mc', ...i }));
  // full test: round-robin across categories so topics are mixed like test day
  const grp = Object.keys(cats).map(c => all.filter(i => i.cat === c)), full = [];
  for (let k = 0; full.length < all.length; k++) grp.forEach(x => x[k] && full.push(x[k]));
  // passage-based banks keep authored order so questions stay with their passage
  if (bank.ordered){
    const pk = Object.keys(bank.passages || {}), at = i => i.psg ? pk.indexOf([].concat(i.psg)[0]) : -1;
    full.length = 0; full.push(...all.map((i, n) => [i, n]).sort((x, y) => at(x[0]) - at(y[0]) || x[1] - y[1]).map(x => x[0]));
  }
  const flagged = (bank.ordered ? full : all).filter(i => i.sample);
  sets = { sample: flagged.length ? flagged : full.slice(0, 10), full };
}

let st = null; st = load() || fresh();
if (!SUBJ[st.subject]) st.subject = 'math';
function fresh(g, subject){ return { subject: subject || (st && st.subject) || 'math', grade: g || '3', mode:'sample', started:false, i:0, ans:{}, done:false, t0:0, t1:0 }; }
function load(){ try { return JSON.parse(localStorage.getItem(KEY)); } catch(e){ return null; } }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e){} }
const gname = g => g === 'K' ? 'Kindergarten' : `Grade ${g}`;

const D = Math.PI/180;
const star = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z" fill="#ffc93c" stroke="#b7860f" stroke-width="1"/></svg>';
const svg = (w, h, label, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
const T = (x, y, t, o='') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="16" fill="currentColor" ${o}>${esc(t)}</text>`;
const shapePath = {
  triangle: 'M40 8 L72 68 L8 68Z', square: 'M10 10 H70 V70 H10Z', rectangle: 'M2 22 H78 V62 H2Z', circle: '',
  hexagon: 'M22 6 H58 L76 40 L58 74 H22 L4 40Z', pentagon: 'M40 4 L76 30 L62 74 H18 L4 30Z',
  trapezoid: 'M22 16 H58 L76 66 H4Z', rhombus: 'M40 2 L76 40 L40 78 L4 40Z', parallelogram: 'M22 16 H78 L58 66 H2Z'
};
const figs = {
  grid(f){
    let c = '';
    for (let r=0;r<f.h;r++) for (let k=0;k<f.w;k++) c += `<rect x="${40+k*40}" y="${20+r*40}" width="40" height="40" fill="#e3f0f1" stroke="#0f4c5c" stroke-width="2"/>`;
    const W = 80+f.w*40, H = 60+f.h*40;
    return svg(W, H, `Rectangle ${f.w} units long and ${f.h} units wide drawn on a grid`, c +
      (f.lw ? T(40+f.w*20, H-12, f.lw) : '') + (f.lh ? T(22, 20+f.h*20, f.lh, `transform="rotate(-90 22 ${20+f.h*20})"`) : ''));
  },
  clock(f){
    const hand = (d, len, w) => `<line x1="110" y1="110" x2="${(110+len*Math.sin(d*D)).toFixed(1)}" y2="${(110-len*Math.cos(d*D)).toFixed(1)}" stroke="#10262d" stroke-width="${w}" stroke-linecap="round"/>`;
    let nums = '', ticks = '';
    for (let n=1;n<=12;n++){ const d=n*30; nums += `<text x="${(110+70*Math.sin(d*D)).toFixed(1)}" y="${(116-70*Math.cos(d*D)).toFixed(1)}" text-anchor="middle" font-size="18" font-weight="700" fill="#10262d">${n}</text>`; }
    for (let t=0;t<60;t++){ const d=t*6, r1 = t%5 ? 92 : 88; ticks += `<line x1="${(110+r1*Math.sin(d*D)).toFixed(1)}" y1="${(110-r1*Math.cos(d*D)).toFixed(1)}" x2="${(110+97*Math.sin(d*D)).toFixed(1)}" y2="${(110-97*Math.cos(d*D)).toFixed(1)}" stroke="#10262d" stroke-width="${t%5?1:3}"/>`; }
    return svg(220, 220, 'Analog clock', `<circle cx="110" cy="110" r="102" fill="#fff" stroke="#0f4c5c" stroke-width="6"/>${ticks}${nums}${hand((f.h%12)*30 + f.m*0.5, 48, 7)}${hand(f.m*6, 78, 4)}<circle cx="110" cy="110" r="6" fill="#e8492e"/>`);
  },
  picto(f){
    const rows = f.rows || [['Ana',5],['Ben',3],['Cam',4]], per = f.per || 2, unit = f.unit || 'books';
    return `<table style="border-collapse:collapse;font-size:18px">
      <caption style="text-align:left;font-weight:700;padding-bottom:6px">${esc(f.title || 'Books read this month')}</caption>
      ${rows.map(([n,k]) => `<tr><th style="text-align:left;padding:6px 14px 6px 0">${esc(n)}</th><td>${star.repeat(k)}</td></tr>`).join('')}
      </table><p class="note" style="margin-top:8px">Key: each ${star} stands for ${per} ${esc(per === 1 ? unit.replace(/s$/,'') : unit)}.</p>`;
  },
  objs(f){
    const per = f.row || 5, rows = Math.ceil(f.n / per), W = per*56+8, H = rows*56+8;
    const draw = {
      apple: (x,y) => `<circle cx="${x}" cy="${y+3}" r="19" fill="#e8492e"/><path d="M${x} ${y-14} q4 -10 12 -10" stroke="#7a4d32" stroke-width="3" fill="none"/><ellipse cx="${x+8}" cy="${y-14}" rx="7" ry="4" fill="#1d7a55"/>`,
      ball: (x,y) => `<circle cx="${x}" cy="${y}" r="20" fill="#ffc93c" stroke="#b7860f" stroke-width="2"/><path d="M${x-20} ${y} h40" stroke="#b7860f" stroke-width="2"/>`,
      fish: (x,y) => `<ellipse cx="${x-3}" cy="${y}" rx="17" ry="11" fill="#0f4c5c"/><path d="M${x+12} ${y} l12 -10 v20z" fill="#0f4c5c"/><circle cx="${x-11}" cy="${y-3}" r="3" fill="#fff"/>`,
      star: (x,y) => `<g transform="translate(${x-20} ${y-20}) scale(1.66)"><path d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z" fill="#ffc93c" stroke="#b7860f"/></g>`
    }[f.kind || 'apple'];
    let c = ''; for (let i=0;i<f.n;i++) c += draw(32 + (i%per)*56, 32 + Math.floor(i/per)*56);
    return svg(W, H, `${f.n} pictures`, c);
  },
  blocks(f){
    let c = '', x = 6;
    for (let i=0;i<(f.h||0);i++){ for (let r=0;r<10;r++) for (let k=0;k<10;k++) c += `<rect x="${x+k*10}" y="${6+r*10}" width="10" height="10" fill="#ffc93c" stroke="#b7860f"/>`; x += 112; }
    for (let i=0;i<(f.t||0);i++){ for (let r=0;r<10;r++) c += `<rect x="${x}" y="${6+r*10}" width="10" height="10" fill="#7cc4cf" stroke="#0f4c5c"/>`; x += 18; }
    x += 8;
    for (let i=0;i<(f.o||0);i++){ c += `<rect x="${x + (i%2)*14}" y="${66 + Math.floor(i/2)*-14 + 26}" width="10" height="10" fill="#e8492e" stroke="#8a2a1a"/>`; }
    if (f.o) x += 30;
    return svg(Math.max(x, 60), 112, `Base-ten blocks: ${f.h||0} hundreds, ${f.t||0} tens, ${f.o||0} ones`, c);
  },
  coins(f){
    const spec = { q:[26,'25¢','#c9ced3'], d:[18,'10¢','#c9ced3'], n:[22,'5¢','#c9ced3'], p:[19,'1¢','#c98a5b'] };
    let x = 4, c = '';
    f.list.forEach(k => { const [r, t, col] = spec[k]; c += `<circle cx="${x+r}" cy="32" r="${r}" fill="${col}" stroke="#555" stroke-width="2"/><text x="${x+r}" y="37" text-anchor="middle" font-size="${r>20?14:12}" font-weight="700" fill="#10262d">${t}</text>`; x += 2*r + 8; });
    return svg(x, 64, 'Coins: ' + f.list.map(k => ({q:'quarter',d:'dime',n:'nickel',p:'penny'})[k]).join(', '), c);
  },
  shapes(f){
    let c = '';
    f.list.forEach((k, i) => { const x = i*100;
      c += `<g transform="translate(${x+10} 4)">` + (k === 'circle' ? '<circle cx="40" cy="40" r="36"' : `<path d="${shapePath[k]}"`) + ' fill="#e3f0f1" stroke="#0f4c5c" stroke-width="4"/></g>';
      c += T(x+50, 106, f.labels ? f.labels[i] : String.fromCharCode(65+i), 'font-weight="700"'); });
    return svg(f.list.length*100, 114, 'Shapes labeled ' + f.list.map((_, i) => f.labels ? f.labels[i] : String.fromCharCode(65+i)).join(', '), c);
  },
  bars(f){
    const W = 360, H = 230, L = 44, B = 190, max = f.max, step = f.step || 1, bw = Math.min(56, (W-L-10)/f.rows.length - 16);
    let c = '';
    for (let v=0; v<=max; v+=step){ const y = B - v/max*160; c += `<line x1="${L}" y1="${y}" x2="${W-6}" y2="${y}" stroke="#c6d6d9"/><text x="${L-8}" y="${y+5}" text-anchor="end" font-size="13" fill="currentColor">${v}</text>`; }
    f.rows.forEach(([n,v], i) => { const x = L + 14 + i*(bw+16), h = v/max*160; c += `<rect x="${x}" y="${B-h}" width="${bw}" height="${h}" fill="#0f4c5c"/>` + T(x+bw/2, B+20, n, 'font-size="14"'); });
    return `<p style="margin:0 0 4px;font-weight:700">${esc(f.title)}</p>` + svg(W, H, f.title, c);
  },
  angle(f){
    const a = f.deg, x2 = 110 + 90*Math.cos(-a*D), y2 = 120 + 90*Math.sin(-a*D);
    return svg(240, 150, `An angle of about ${a} degrees`, `<line x1="110" y1="120" x2="210" y2="120" stroke="#0f4c5c" stroke-width="4" stroke-linecap="round"/><line x1="110" y1="120" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#0f4c5c" stroke-width="4" stroke-linecap="round"/><path d="M140 120 A30 30 0 0 0 ${(110+30*Math.cos(-a*D)).toFixed(1)} ${(120+30*Math.sin(-a*D)).toFixed(1)}" fill="none" stroke="#e8492e" stroke-width="3"/><circle cx="110" cy="120" r="5" fill="#10262d"/>`);
  },
  prism(f){
    const s = 34, dx = 16, dy = -12, ox = 10, oy = 14 + f.w*12 + f.h*s; let c = '';
    const P = pts => `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" stroke="#0f4c5c" stroke-width="1.5" stroke-linejoin="round"`;
    for (let w = f.w-1; w >= 0; w--) for (let z = 0; z < f.h; z++) for (let x = 0; x < f.l; x++){
      const X = ox + x*s + w*dx, Y = oy - z*s + w*dy;
      c += P([[X,Y-s],[X+s,Y-s],[X+s+dx,Y-s+dy],[X+dx,Y-s+dy]]) + ' fill="#ffe08a"/>';
      c += P([[X+s,Y],[X+s+dx,Y+dy],[X+s+dx,Y-s+dy],[X+s,Y-s]]) + ' fill="#e0a92a"/>';
      c += `<rect x="${X}" y="${Y-s}" width="${s}" height="${s}" fill="#ffc93c" stroke="#0f4c5c" stroke-width="1.5"/>`;
    }
    return svg(ox + f.l*s + f.w*dx + 12, oy + 12, `Rectangular prism made of unit cubes, ${f.l} long, ${f.w} wide, ${f.h} high`, c);
  },
  coord(f){
    const n = f.max || 8, g = 30, o = 34; let c = '';
    for (let i=0;i<=n;i++){ c += `<line x1="${o+i*g}" y1="${10}" x2="${o+i*g}" y2="${10+n*g}" stroke="#c6d6d9"/><line x1="${o}" y1="${10+i*g}" x2="${o+n*g}" y2="${10+i*g}" stroke="#c6d6d9"/>`;
      c += `<text x="${o+i*g}" y="${30+n*g}" text-anchor="middle" font-size="13" fill="currentColor">${i}</text>`; if (i) c += `<text x="${o-10}" y="${14+(n-i)*g}" text-anchor="end" font-size="13" fill="currentColor">${i}</text>`; }
    c += `<line x1="${o}" y1="${10+n*g}" x2="${o+n*g}" y2="${10+n*g}" stroke="#10262d" stroke-width="2"/><line x1="${o}" y1="10" x2="${o}" y2="${10+n*g}" stroke="#10262d" stroke-width="2"/>`;
    (f.pts||[]).forEach(([x,y,l]) => { c += `<circle cx="${o+x*g}" cy="${10+(n-y)*g}" r="6" fill="#e8492e"/><text x="${o+x*g+10}" y="${10+(n-y)*g-8}" font-size="16" font-weight="700" fill="currentColor">${esc(l)}</text>`; });
    return svg(o+n*g+20, n*g+40, 'Coordinate grid with labeled points', c);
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
  const star = bank.style === 'star' && bank.tts !== false, timed = !!bank.minutes;
  app.innerHTML = `
    <h3>Choose a subject</h3>
    <div class="grades" role="group" aria-label="Subject">${Object.keys(SUBJ).map(s => `<button type="button" class="${s===st.subject?'sun':'ghost'}" data-s="${s}" aria-pressed="${s===st.subject}">${SUBJ[s].name}</button>`).join('')}</div>
    <h3>Choose a grade</h3>
    <div class="grades" role="group" aria-label="Grade">${gradesFor(st.subject).map(g => `<button type="button" class="${g===st.grade?'sun':'ghost'}" data-g="${g}" aria-pressed="${g===st.grade}">${g==='K'?'K':g}</button>`).join('')}</div>
    <h3>${gname(st.grade)}: ${esc(bank.test)}</h3>
    <p>${esc(bank.about)}</p>
    <ul>${Object.values(cats).map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    <div class="opts" role="radiogroup" style="margin-bottom:18px">
      <label class="opt"><input type="radio" name="mode" value="sample" ${st.mode!=='full'?'checked':''}> <span><b>Quick sample</b>: ${sets.sample.length} questions, no timer</span></label>
      <label class="opt"><input type="radio" name="mode" value="full" ${st.mode==='full'?'checked':''}> <span><b>Full-length practice</b>: ${sets.full.length} questions${timed ? `, ${bank.minutes}-minute timer like test day` : ', same length as test day'}</span></label>
    </div>
    ${star ? `<p class="note">${esc(bank.ttsNote || 'Every question has a Read to me button, so early readers can listen.')}</p>` : ''}
    <p class="note">Practice scores show strengths and next steps. They are not official FAST scores and do not predict a FAST result.</p>
    <button class="sun" id="go" type="button">Start the test</button>`;
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { st = fresh(b.dataset.g); save(); render(); app.querySelector(`[data-g="${b.dataset.g}"]`).focus(); });
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const s = b.dataset.s, gs = gradesFor(s); st = fresh(gs.includes(st.grade) ? st.grade : gs[0], s); save(); render(); app.querySelector(`[data-s="${s}"]`).focus(); });
  document.getElementById('go').onclick = () => {
    st.mode = app.querySelector('input[name=mode]:checked').value;
    st.started = true; st.t0 = Date.now(); save(); render();
  };
}
const timed = () => st.mode === 'full' && !!bank.minutes;
function left(){ return Math.max(0, st.t0 + bank.minutes*60000 - Date.now()); }
function clock(){
  const el = document.getElementById('tmr'); if (!el) return;
  const ms = left(), m = Math.floor(ms/60000), s = Math.floor(ms/1000)%60;
  el.textContent = `${m}:${String(s).padStart(2,'0')} left`;
  if (ms <= 0){ st.done = true; st.t1 = Date.now(); save(); render(); }
}
function speak(it){
  try {
    const sy = window.speechSynthesis; if (!sy) return false;
    sy.cancel();
    const say = t => { const u = new SpeechSynthesisUtterance(t); u.rate = 0.9; sy.speak(u); };
    say(it.say || it.stem);
    // sayChoices: false keeps the child decoding the printed words on their own (phonics, word reading)
    if (it.sayChoices !== false) (it.choices || []).forEach((c, j) => say(`${String.fromCharCode(65+j)}. ${c}`));
    return true;
  } catch(e){ return false; }
}

function body(it, a){
  if (it.type === 'mc' || it.type === 'multi'){
    const multi = it.type === 'multi';
    return `${multi ? '<p class="note">Select all that apply.</p>' : ''}<div class="opts" role="${multi?'group':'radiogroup'}">${it.choices.map((c,j) => {
      const on = multi ? (a||[]).includes(j) : a === j;
      return `<label class="opt"><input type="${multi?'checkbox':'radio'}" name="q" value="${j}" ${on?'checked':''}> ${bank.style==='star' ? `<b>${String.fromCharCode(65+j)}</b> ` : ''}${esc(c)}</label>`;
    }).join('')}</div>`;
  }
  if (it.type === 'entry') return `<div class="entry"><label for="ent" class="sr" style="position:absolute;left:-9999px">Your answer</label><input id="ent" inputmode="numeric" autocomplete="off" value="${esc(a ?? '')}"><span>${esc(it.unit)}</span></div>`;
  if (it.type === 'shade'){
    const s = a || Array(it.parts).fill(false);
    return `<div class="shade" style="grid-template-columns:repeat(${it.parts},1fr)">${s.map((on,j) => `<button type="button" data-p="${j}" aria-pressed="${on}" aria-label="Part ${j+1}"></button>`).join('')}</div><p class="note">Shaded: ${s.filter(Boolean).length} of ${it.parts} parts. Tap again to unshade.</p>`;
  }
  if (it.type === 'match'){
    const s = a || [];
    if (it.opts) return `<div class="match tbl">${it.rows.map((r,j) => `<div><span>${esc(r[0])}</span><select data-m="${j}" aria-label="${esc(r[0])}"><option value="">Choose</option>${it.opts.map(o => `<option ${s[j]===o?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`).join('')}</div>`;
    return `<div class="match">${it.rows.map((r,j) => `<div><span>${r[0]}</span><select data-m="${j}" aria-label="Compare ${r[0]} and ${r[1]}"><option value="">?</option>${['<','>','='].map(o => `<option ${s[j]===o?'selected':''}>${o}</option>`).join('')}</select><span>${r[1]}</span></div>`).join('')}</div>`;
  }
}

function passage(ids){
  return [].concat(ids).map(id => { const p = bank.passages[id]; let n = 0;
    return `<article class="psg-text" aria-label="${esc(p.title)}"><h4>${esc(p.title)}</h4>${p.by ? `<p class="by">${esc(p.by)}</p>` : ''}${p.intro ? `<p class="note">${esc(p.intro)}</p>` : ''}${p.paras.map(t => t.startsWith('## ') ? `<h5>${esc(t.slice(3))}</h5>`
      : p.poem ? `<p class="stz">${t.split('\n').map(esc).join('<br>')}</p>`
      : `<p><span class="pn">${++n}</span>${esc(t)}</p>`).join('')}</article>`; }).join('');
}
function question(){
  const it = items[st.i], a = st.ans[it.id], n = items.length;
  const qa = `${bank.style==='star' && bank.tts !== false ? '<button class="ghost" id="say" type="button" style="margin-bottom:12px">Read to me</button>' : ''}
    <div class="stem">${esc(it.stem)}</div>
    ${it.fig ? `<div class="fig">${figs[it.fig.k](it.fig)}</div>` : ''}
    ${body(it, a)}`;
  app.innerHTML = `
    <div class="bar"><span>Question ${st.i+1} of ${n}</span><div class="track"><i style="width:${(st.i/n)*100}%"></i></div>${timed() ? '<span id="tmr" aria-live="off"></span>' : `<span class="note">${esc(cats[it.cat])}</span>`}</div>
    ${it.psg ? `<div class="psg"><div class="psg-box" tabindex="0">${passage(it.psg)}</div><div>${qa}</div></div>` : qa}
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
  const sb = document.getElementById('say');
  if (sb) sb.onclick = () => { if (!speak(it)) sb.textContent = 'Read-aloud is not available in this browser'; };
  if (timed()) clock();
}

function go(d){
  try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch(e){}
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
  if (it.type === 'match') return it.rows.map((r,j) => it.opts ? `${r[0]}: ${a[j]||'?'}` : `${r[0]} ${a[j]||'?'} ${r[1]}`).join(it.opts ? '; ' : ', ');
}
function key(it){
  if (it.type === 'mc') return it.choices[it.answer];
  if (it.type === 'multi') return it.answer.map(j => it.choices[j]).join('; ');
  if (it.type === 'entry') return `${it.answer.toLocaleString()} ${it.unit}`;
  if (it.type === 'shade') return `${it.answer} of ${it.parts} parts shaded`;
  if (it.type === 'match') return it.rows.map((r,j) => it.opts ? `${r[0]}: ${it.answer[j]}` : `${r[0]} ${it.answer[j]} ${r[1]}`).join(it.opts ? '; ' : ', ');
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
    <h3>Parent score report · ${gname(st.grade)} ${esc(bank.short)} · ${st.mode==='full' ? 'Full-length practice' : 'Quick sample'}</h3>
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
      ${r.it.psg ? `<p><b>Passage:</b> ${[].concat(r.it.psg).map(id => esc(bank.passages[id].title)).join(' and ')}</p>` : ''}
      <p><b>Question:</b> ${esc(r.it.stem)}</p>
      <p><b>Your child's answer:</b> ${esc(shown(r.it, st.ans[r.it.id]))}</p>
      ${r.ok ? '' : `<p><b>Correct answer:</b> ${esc(key(r.it))}</p>`}
      <p><b>Why:</b> ${esc(r.it.why)}</p>
      ${!r.ok && r.it.traps && st.ans[r.it.id] != null && r.it.traps[st.ans[r.it.id]] ? `<p><b>About that choice:</b> ${esc(r.it.traps[st.ans[r.it.id]])}</p>` : ''}
      </div>`).join('')}</div>
    ${bank.style==='star' ? '<p class="note">The real test is adaptive and reports a scale score. This practice shows percent correct by skill area instead.</p>' : ''}
    ${timed() && st.t1 - st.t0 >= bank.minutes*60000 ? '<p class="note">Time ran out. Unanswered questions count as not yet.</p>' : ''}
    <p class="note" style="margin-top:18px">Practice results are not official FAST scores and do not predict a FAST achievement level.</p>
    <div class="nav2"><button class="ghost" id="again" type="button">Try again or pick another grade</button><a class="btn sun" href="#signup">Get saved results: join the waitlist</a></div>`;
  document.getElementById('again').onclick = reset;
}

function reset(){ st = fresh(st.grade); save(); render(); }
function render(){
  if (!BANK[bkey(st.grade)]) st = fresh(gradesFor(st.subject)[0] || '3');
  setup(st.grade);
  items = sets[st.mode] || sets.sample;
  if (st.i >= items.length) st.i = 0;
  clearInterval(tick); tick = null;
  if (!st.started) intro();
  else if (st.done) report();
  else { question(); if (timed()){ clock(); tick = setInterval(clock, 1000); } }
}
window.OWL_DEBUG = () => ({ items, st, figs });
document.getElementById('restart').onclick = reset;
render();

/* waitlist: parents only. Posts to the Worker at /api/waitlist; nothing about the child is sent. */
const sf = document.getElementById('sf'), err = document.getElementById('serr'), sbtn = document.getElementById('sbtn');
sf.addEventListener('submit', async e => {
  e.preventDefault();
  const email = document.getElementById('pemail').value.trim();
  const adult = document.getElementById('adult').checked, consent = document.getElementById('consent').checked;
  const msg = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'Please enter a valid email address.'
    : !adult ? 'Only a parent or guardian 18 or older can join.'
    : !consent ? 'Please agree to the privacy notice to continue.' : '';
  err.textContent = msg;
  if (msg) return;
  const grades = [...sf.querySelectorAll('input[name=g]:checked')].map(x => x.value);
  sbtn.disabled = true; sbtn.textContent = 'Joining...';
  try {
    const r = await fetch('/api/waitlist', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, grades, adult, consent, website: document.getElementById('website').value }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) throw new Error(d.error || 'Something went wrong. Please try again later.');
    const box = document.getElementById('signbox');
    box.innerHTML = '<div class="done"><h2>You\'re on the list</h2><p></p><p>We\'ll email you when parent accounts open. No spam, and you can ask us to remove you at any time.</p></div>';
    box.querySelector('p').textContent = `Thanks! We saved ${email}.`;
  } catch (x) {
    err.textContent = x.message && !/fetch|network|JSON/i.test(x.message) ? x.message : 'We could not reach the server. Please try again in a minute.';
    sbtn.disabled = false; sbtn.textContent = 'Join the waitlist';
  }
});
}
