// States with their own math topic list (public/items/std-own.js): builds full-length, weekly and quick tests in every grade and says when a
// question belongs to a topic the state does not teach in that grade, when a test is too short, repeats a question or has an empty skill area.
// Needs tools/local-server.mjs. NODE_PATH=$(npm root -g) node tools/check-own.cjs [port] [state ...]   (about a minute for one state)
const { chromium } = require('playwright'), B = 'http://localhost:' + (process.argv[2] || 8822), bad = [];
const sql = async q => (await fetch(`${B}/__sql?${encodeURIComponent(q)}`)).json(), N = +process.env.N || 2;
(async () => {
  const b = await chromium.launch(), clean = setInterval(() => sql('DELETE FROM bank_use').catch(() => {}), 200);
  const open = async () => { const c = await b.newContext({ serviceWorkers: 'block' }); await c.addCookies([{ name: 'owl_sid', value: 'psid', url: B }]); const p = await c.newPage(); p.on('pageerror', e => bad.push('page error: ' + String(e).slice(0, 200))); return p; };
  const p0 = await open(); await p0.goto(B + '/', { waitUntil: 'load' }); const RD = process.env.READ ? 'R' : '', all = await p0.evaluate(R => Object.keys(R ? OWL_READ_OWN : OWL_MATH_OWN).map(k => k.slice(R.length)), RD) /* READ=1: reading */, want = process.argv.slice(3);
  const todo = all.filter(k => !want.length || want.includes(k.split('~')[1])), n = todo.length; let made = 0; await sql('DELETE FROM kids');
  for (const k of todo) { const [g, s] = k.split('~'); await sql(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state, picked) VALUES ('k_${g}${s}', 'p_test', 'Kid${g}', '${g}', 0, 1, '${s}', 1)`); }
  await Promise.all([0, 1, 2].map(async () => { const p = await open(); let k;
    while ((k = todo.shift())) { const [g, s] = k.split('~');
      await p.goto(B + '/', { waitUntil: 'load' }); await p.waitForFunction(() => window.OWL_DEBUG && OWL_DEBUG().fam.state === 'in', null, { timeout: 15000 });
      const r = await p.evaluate(async ([kid, k, N, RD]) => { const W = ms => new Promise(r => setTimeout(r, ms)), out = [], L = (RD ? OWL_READ_OWN : OWL_MATH_OWN)[RD + k].split(' '), sum = []; const g = k.split('~')[0];
        for (const mode of ['full', 'weekly', 'sample']) for (let i = 0; i < N; i++) {
          OWL_DEBUG().pick(RD ? 'read' : 'math', g, kid); for (let t = 0, n = 0, same = 0; t < 80 && same < 4; t++) { await W(150); const m = Object.keys(OWL_DEBUG().byId || {}).length; same = m && m === n ? same + 1 : 0; n = m; } /* until the questions have all arrived */
          startTest(mode); const D = OWL_DEBUG(), z = D.st; z.pre = 0;
          for (let q = 0; q < 90; q++) { const it = D.byId[z.seq[z.i]]; if (!it) break; const t = it.type || 'mc'; z.ans[it.id] = t === 'mc' ? (q % 3 ? it.answer : (it.answer + 1) % it.choices.length) : t === 'entry' ? 0 : it.answer; z.i++; if (z.i >= z.seq.length && !extend()) break; }
          const its = z.seq.map(x => D.byId[x]), P = D.prof, T = OWL_TOPICS[RD + g], c = {};
          for (const it of its) { const t = T.find(t => OWL_TOPICS.match(t, it)); if (t && !L.includes(t.id) && !/^g\dpt-/.test(it.id)) /* a performance task may use a skill of the grade before */ out.push(`${k} ${mode}: ${it.id} is about "${t.name}"`); if (P && P.cat) { const x = P.cats[it.cat] ? it.cat : P.cat(it, g); c[x] = (c[x] || 0) + 1; } }
          if (new Set(z.seq).size !== z.seq.length) out.push(`${k} ${mode}: a question twice`); const len = mode === 'full' && P && (P.len || (P.grades && P.grades[g] || {}).len); if (len && (its.length < len - 2 || its.length > len + 3)) out.push(`${k} full: ${its.length} questions and not ${len}`);
          if (mode === 'full') sum.push(its.length + JSON.stringify(c) + ' moved: ' + its.filter(x => /^OWN/.test((x.align || {})['FL-BEST'] || '')).length); if (P && mode === 'full') for (const x in P.cats) if (!c[x] && !((M => M && !M[x])(P.mix || (P.grades && P.grades[g] || {}).mix))) out.push(`${k} full: nothing in ${P.cats[x]}`);
        } return { out, sum }; }, [`k_${g}${s}`, k, N, RD]);
      bad.push(...r.out); made++; if (process.env.SHOW) console.log(k, r.sum.join(' ')); } }));
  clearInterval(clean); await b.close(); console.log(`${made} of ${n} grade lists checked`); console.log(bad.length ? 'PROBLEMS\n' + [...new Set(bad)].slice(0, 40).join('\n') : 'No problems'); process.exit(bad.length ? 1 : 0);
})();
