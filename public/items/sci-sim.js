/* Science simulations: "Run the investigation" (2026-12-26).

   WHY: Nick, 2026-12-26: "Simulation tools for science?" and "Variables in the simulation depend on the science
   itself. You wouldn't be copying anyone. You are just building a simulation to help prove science concepts".
   Several state science tests have the student collect the data in an on-screen simulation (Massachusetts' design for
   2027 has one in every task; Minnesota, Connecticut, Ohio and Oregon list simulations; see the notes in
   state-sci.js). Until now every Owlmark set gave its data in a finished table.

   HOW IT WORKS: a question carries fig: { k: 'sim', id: '<name>' }. The child picks a value for each variable, presses
   Run, sees a short animation, and the trial becomes a new row of "My data". The same table follows the child through
   every question of the set, because the trials are kept with the test in progress (st.sim, saved with the test, so a
   new test starts with an empty table). Outside a test the trials live in memory only.
   Each model below is a real relationship, computed, not a list of made-up numbers. Results never vary by chance, so
   a question about a trial has one right answer. A trial that was already run is not added twice.

   Loaded before app.js, like sci-figs.js: app.js adds every kind in OWL_FIGS to its figure table and passes in its
   drawing helpers plus mem() and save(). Each model here is Owlmark's own drawing and code.

   THE SCIENCE WAS CHECKED AGAINST (read 2026-12-26):
   - cart: OpenStax, Physics, 9.2 "Mechanical Energy and Conservation of Energy"
     (https://openstax.org/books/physics/pages/9-2-mechanical-energy-and-conservation-of-energy): KE = 1/2 m v^2,
     PE = m g h, KE1 + PE1 = KE2 + PE2 when friction and air resistance are ignored; dividing by m gives 2 g h = v^2,
     so the speed at the bottom depends on the height and not on the mass. OpenStax, College Physics 2e, 7.4
     (https://openstax.org/books/college-physics-2e/pages/7-4-conservative-forces-and-potential-energy): with
     conservative forces only the start and end points matter, not the path. The model uses g = 9.8 m/s^2.
   - pond: OpenStax, Biology 2e, 45.3 "Environmental Limits to Population Growth"
     (https://openstax.org/books/biology-2e/pages/45-3-environmental-limits-to-population-growth): logistic growth,
     dN/dt = r N (K - N) / K; K, the carrying capacity, is the largest population the environment can support; growth
     is fast while resources are plentiful, slows as they run short and levels off at K. The model starts with 10
     plants, uses r = 0.4 a day and lets K be 100, 200 or 400 plants for low, medium and high food. That K is in
     proportion to the food is the model's own simple choice, and the passage says so. */
{
const SIMS = {};
let H = null; const local = {};
const store = () => { try { return (H && H.mem && H.mem()) || local; } catch (e) { return local; } };
const keep = () => { try { if (H && H.save) H.save(); } catch (e) {} };
const stateOf = id => { const m = store(); if (!m[id] || !m[id].set || !Array.isArray(m[id].rows)) { const set = {}; for (const c of SIMS[id].ctl) set[c.key] = c.opts[0][0]; m[id] = { set, rows: [] }; } return m[id]; };
const same = (a, b, M) => M.ctl.every(c => a[c.key] === b[c.key]);
const lab = (c, v) => (c.opts.find(o => o[0] === v) || [v, String(v)])[1];
const calm = () => { try { return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

// ----- Model 1: a cart rolls down a ramp with no friction. Speed from the height, kinetic energy from mass and speed.
SIMS.cart = {
  title: 'Simulation: a cart on a ramp', run: 'Release the cart',
  ctl: [{ key: 'h', label: 'Height of the ramp', head: 'Height', opts: [[10, '10 cm'], [20, '20 cm'], [40, '40 cm'], [80, '80 cm']] },
    { key: 'm', label: 'Mass of the cart', head: 'Mass', opts: [[0.5, '0.5 kg'], [1, '1 kg'], [2, '2 kg']] }],
  out: [{ key: 'v', head: 'Speed', unit: 'm/s' }, { key: 'ke', head: 'Kinetic energy', unit: 'J' }],
  calc(s){ const gh = 9.8 * s.h / 100; return { v: Math.sqrt(2 * gh).toFixed(2), ke: (s.m * gh).toFixed(2) }; },
  scene(s, res, go, h){ const top = { 10: 112, 20: 98, 40: 74, 80: 34 }[s.h] || 98, base = 132, x0 = 62, x1 = 190, end = 308, n = s.m === 2 ? 3 : s.m === 1 ? 2 : 1;
    const ang = Math.atan2(base - top, x1 - x0) * 180 / Math.PI, sy = (top + (base - top) * 16 / (x1 - x0)).toFixed(1);
    const cart = `<g><rect x="-19" y="-18" width="38" height="12" rx="2" fill="#0f4c5c" stroke="#eaf3f4" stroke-width="1"/>${Array.from({ length: n }, (_, i) => `<rect x="-12" y="${-29 - i * 10}" width="24" height="9" rx="1.5" fill="#ffc93c" stroke="#10262d" stroke-width="1"/>`).join('')}<circle cx="-11" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/><circle cx="11" cy="-5" r="5" fill="#10262d" stroke="#eaf3f4" stroke-width="1"/></g>`;
    const moving = !res ? `<g transform="translate(${x0 + 16},${sy}) rotate(${ang.toFixed(1)})">${cart}</g>`
      : go && !calm() ? `<g>${cart}<animateMotion dur="1.3s" fill="freeze" rotate="auto" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.45 0 1 1" path="M${x0 + 16},${sy} L${x1},${base} L${end},${base}"/></g>`
      : `<g transform="translate(${end},${base})">${cart}</g>`;
    return h.svg(360, 172, `A cart with a mass of ${lab(this.ctl[1], s.m)} on a ramp ${lab(this.ctl[0], s.h)} high.${res ? ` At the bottom its speed is ${res.v} meters per second and its kinetic energy is ${res.ke} joules.` : ''}`,
      `<polygon points="${x0},${top} ${x0},${base} ${x1},${base}" fill="#cfe4e7" stroke="#0f4c5c" stroke-width="2"/><line x1="8" y1="${base}" x2="352" y2="${base}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`
      + `<line x1="${x0 - 10}" y1="${top}" x2="${x0 - 10}" y2="${base}" stroke="currentColor" stroke-width="1.5"/><line x1="${x0 - 15}" y1="${top}" x2="${x0 - 5}" y2="${top}" stroke="currentColor" stroke-width="1.5"/><line x1="${x0 - 15}" y1="${base}" x2="${x0 - 5}" y2="${base}" stroke="currentColor" stroke-width="1.5"/>`
      + h.T(x0 - 18, Math.min(base - 6, (top + base) / 2 + 6), lab(this.ctl[0], s.h).replace(' cm', ''), 'font-size="17" text-anchor="end" font-weight="700"') + h.T(x0 - 18, Math.min(base - 6, (top + base) / 2 + 6) + 16, 'cm', 'font-size="14" text-anchor="end"')
      + `<line x1="244" y1="${base - 40}" x2="244" y2="${base + 6}" stroke="#e8492e" stroke-width="2.5" stroke-dasharray="5 4"/>` + h.T(244, base + 26, 'speed sensor', 'font-size="16"')
      + moving + (res ? h.T(268, 26, `${res.v} m/s`, 'font-size="21" font-weight="700"') + h.T(268, 48, `${res.ke} J`, 'font-size="18"') : h.T(268, 26, `Cart: ${lab(this.ctl[1], s.m)}`, 'font-size="18" font-weight="700"'))); }
};

// ----- Model 2: a floating pond plant in a tank. Logistic growth: the food in the tank sets the limit.
SIMS.pond = {
  title: 'Simulation: duckweed in a tank', run: 'Grow the plants',
  ctl: [{ key: 'k', label: 'Food in the water', head: 'Food', opts: [[100, 'Low'], [200, 'Medium'], [400, 'High']] },
    { key: 'd', label: 'Days of growth', head: 'Days', opts: [[5, '5'], [10, '10'], [15, '15'], [20, '20'], [30, '30']] }],
  out: [{ key: 'n', head: 'Plants', unit: '' }],
  calc(s){ const N0 = 10, r = 0.4; return { n: String(Math.round(s.k / (1 + (s.k - N0) / N0 * Math.exp(-r * s.d)))) }; },
  scene(s, res, go, h){ const n = res ? +res.n : 10, dots = Math.max(2, Math.round(n / 4)); let seed = 7, out = '';
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < dots; i++) { const x = 22 + rnd() * 316, y = 46 + rnd() * 84; out += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="6.5" ry="5" fill="#2e8b57" stroke="#1d5c3a" stroke-width="1"${go && !calm() && i >= 2 ? ` opacity="0"><animate attributeName="opacity" from="0" to="1" begin="${(0.2 + 1.0 * i / dots).toFixed(2)}s" dur="0.25s" fill="freeze"/></ellipse>` : '/>'}`; }
    return h.svg(360, 172, `A tank of water seen from above with floating duckweed plants. Food in the water: ${lab(this.ctl[0], s.k)}.${res ? ` After ${s.d} days there are ${res.n} plants.` : ' At the start there are 10 plants.'}`,
      `<rect x="8" y="34" width="344" height="108" rx="12" fill="#d6ecf3" stroke="#0f4c5c" stroke-width="3"/>` + out
      + h.T(180, 23, res ? `Day ${s.d}: ${res.n} plants` : 'Day 0: 10 plants', 'font-size="20" font-weight="700"') + h.T(180, 164, 'One leaf is drawn for every 4 plants.', 'font-size="15"')); }
};

const inner = (id, h, flash) => { const M = SIMS[id], S = stateOf(id), e = h.esc; const last = flash && flash.row != null ? S.rows[flash.row] : null;
  const res = last ? M.calc(last) : null, show = last || S.set;
  return `<h5 class="simt">${e(M.title)}</h5><div class="simscene">${M.scene(show, res, !!(flash && flash.go), h)}</div>`
    + M.ctl.map(c => `<div class="simctl"><span class="siml" id="siml-${id}-${c.key}">${e(c.label)}</span><div class="simopts" role="radiogroup" aria-labelledby="siml-${id}-${c.key}">${c.opts.map(o => `<button type="button" class="simo" role="radio" aria-checked="${S.set[c.key] === o[0]}" data-simk="${c.key}" data-simv="${o[0]}">${e(o[1])}</button>`).join('')}</div></div>`).join('')
    + `<p class="simgo"><button type="button" class="sun simrun" data-simrun="1">▶ ${e(M.run)}</button></p>`
    + `<p class="simmsg" role="status" aria-live="polite">${flash && flash.msg ? e(flash.msg) : S.rows.length ? '' : 'Choose your settings, then press the button. Each trial is added to your table.'}</p>`
    + `<table class="sl tbl simdata"><caption style="caption-side:top;text-align:left;font-weight:700;padding-bottom:6px">My data</caption><thead><tr><th>Trial</th>${M.ctl.map(c => `<th>${e(c.head)}</th>`).join('')}${M.out.map(o => `<th>${e(o.head + (o.unit ? ' (' + o.unit + ')' : ''))}</th>`).join('')}</tr></thead><tbody>`
    + (S.rows.length ? S.rows.map((r, i) => { const o = M.calc(r); return `<tr${flash && flash.row === i ? ' class="simnew"' : ''}><td>${i + 1}</td>${M.ctl.map(c => `<td>${e(lab(c, r[c.key]))}</td>`).join('')}${M.out.map(x => `<td>${e(o[x.key])}</td>`).join('')}</tr>`; }).join('')
      : `<tr><td colspan="${1 + M.ctl.length + M.out.length}">No trials yet.</td></tr>`)
    + `</tbody></table>` + (S.rows.length ? `<p class="simclr"><button type="button" class="linkbtn" data-simclr="1">Clear my data and start over</button></p>` : ''); };

window.OWL_FIGS = window.OWL_FIGS || {};
window.OWL_FIGS.sim = (f, h) => { if (h && h.mem) H = h; else if (!H) H = h; const M = SIMS[f.id]; return M ? `<div class="simbox" data-sim="${f.id}">${inner(f.id, h || H)}</div>` : ''; };
// For checks and for other files: the result of one trial, e.g. OWL_SIM.calc('cart', { h: 40, m: 1 }).
window.OWL_SIM = { calc: (id, s) => SIMS[id].calc(s), ids: () => Object.keys(SIMS) };

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function' && typeof document.getElementById === 'function') { // not in the site build's sandbox
  const css = '.simbox{border:2px solid var(--line);border-radius:14px;padding:12px 12px 6px;background:var(--card);text-align:left}.simt{margin:0 0 8px;font-size:17px}'
    + '.simscene svg{max-width:100%;height:auto;display:block;margin:0 auto}.simctl{margin:10px 0}.siml{display:block;font-weight:700;margin-bottom:6px}.simopts{display:flex;flex-wrap:wrap;gap:6px}'
    + '.simo{min-height:44px;min-width:50px;padding:6px 5px;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}'
    + '.simo[aria-checked="true"]{border-color:#e0a800;background:#ffc93c;color:#10262d}.simgo{margin:12px 0 4px}.simrun{min-height:48px;padding:8px 22px}.simmsg{min-height:1.4em;margin:6px 0;font-weight:700}'
    + '.simbox table.simdata{width:100%;max-width:none;margin:6px 0 8px;font-size:15px;line-height:1.3}.simbox .simdata td,.simbox .simdata th{text-align:center;padding:6px 3px}.simbox .simdata td{white-space:nowrap}.simnew td{background:rgba(255,201,60,.4)}.simclr{margin:0 0 6px}';
  const put = () => { try { if (document.getElementById('simcss') || !document.head) return; const el = document.createElement('style'); el.id = 'simcss'; el.textContent = css; document.head.appendChild(el); } catch (e) {} };
  put();
  document.addEventListener('click', ev => { const t = ev.target && ev.target.closest ? ev.target.closest('[data-simk],[data-simrun],[data-simclr]') : null; if (!t) return;
    const box = t.closest('[data-sim]'); if (!box || !H) return; const id = box.getAttribute('data-sim'), M = SIMS[id]; if (!M) return; put();
    const S = stateOf(id); let flash = null, focus = '';
    if (t.hasAttribute('data-simk')) { const c = M.ctl.find(x => x.key === t.getAttribute('data-simk')), o = c && c.opts.find(x => String(x[0]) === t.getAttribute('data-simv')); if (!o) return; S.set[c.key] = o[0]; focus = `[data-simk="${c.key}"][data-simv="${o[0]}"]`; }
    else if (t.hasAttribute('data-simrun')) { let at = S.rows.findIndex(r => same(r, S.set, M)); focus = '[data-simrun]';
      if (at >= 0) flash = { row: at, go: true, msg: `You already ran this trial. It is trial ${at + 1} in your table.` };
      else { const row = {}; for (const c of M.ctl) row[c.key] = S.set[c.key]; S.rows.push(row); at = S.rows.length - 1; flash = { row: at, go: true, msg: `Trial ${at + 1} was added to your table.` }; } }
    else { S.rows = []; flash = { msg: 'Your table is empty. Run a new trial.' }; focus = '[data-simrun]'; }
    keep();
    document.querySelectorAll(`[data-sim="${id}"]`).forEach(b => { b.innerHTML = inner(id, H, b === box ? flash : (flash && flash.row != null ? { row: flash.row } : null)); });
    const f = focus && box.querySelector(focus); if (f && f.focus) { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } } });
}
}
