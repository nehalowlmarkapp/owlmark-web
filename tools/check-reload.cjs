// Checks that a page opened again in the middle of practice comes back exactly as it was: same subject, same questions, same place, same
// answers, and still the same child. Every kind of subject, plus a short network failure. Written 2026-12-30.
// Usage: node tools/build-site.cjs && (node tools/local-server.mjs 8822 fresh &) && node tools/check-reload.cjs   (about a minute)
const { chromium } = require('playwright'), B = 'http://localhost:' + (process.argv[2] || 8822);
const sql = async q => (await fetch(`${B}/__sql?${encodeURIComponent(q)}`)).json(), bad = [];
const PLAY = [['math', '4', 'FL', 'full'], ['math', '5', 'MD', 'full'], ['math', '7', 'CA', 'full'], ['math', '3', 'TX', 'weekly'], ['math', 'K', 'NY', 'weekly'], ['read', '5', 'FL', 'full'], ['read', '4', 'TX', 'full'], ['read', '7', 'NY', 'full'], ['sci', '3', 'FL', 'weekly'], ['sci', '4', 'NC', 'weekly'], ['sci', '5', 'TX', 'full'], ['sci', '8', 'MA', 'full'], ['sci', '6', 'UT', 'full'],
  ['socky', '5', 'KY', 'full'], ['socde', '6', 'DE', 'full'], ['socga', '8', 'GA', 'full'], ['socla', '3', 'LA', 'full'], ['socmd', '8', 'MD', 'full'], ['socva', '7', 'VA', 'full'], ['socfl', '7', 'FL', 'full'], ['soc', '8', 'TX', 'full'], ['civ', '8', 'MA', 'full']];
(async () => {
  await sql(`DELETE FROM kids`); await sql(`DELETE FROM results`); await sql(`DELETE FROM bank_use`); await sql(`DELETE FROM kid_state`);
  for (const [i, [, g, st]] of PLAY.entries()) await sql(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES ('k_r${i}', 'p_test', 'Kid${i}', '${g}', 0, 1, '${st}')`);
  const b = await chromium.launch(), todo = [...PLAY.keys()]; let done = 0;
  const look = p => p.evaluate(() => { const D = OWL_DEBUG(), z = D.st; return { fam: D.fam.state, sub: z.subject, kid: z.kid, i: z.i, seq: (z.seq || []).join(), ans: JSON.stringify(z.ans), text: document.getElementById('app').innerText.length }; });
  await Promise.all([0, 1, 2].map(async () => { const ctx = await b.newContext({ serviceWorkers: 'block' }); await ctx.addCookies([{ name: 'owl_sid', value: 'psid', url: B }]); const p = await ctx.newPage(); let who = ''; p.on('pageerror', e => bad.push(`${who}: page error ${String(e).slice(0, 160)}`)); let i;
    while ((i = todo.shift()) !== undefined) { await sql(`DELETE FROM bank_use`); const [s, g, st, mode] = PLAY[i], kid = 'k_r' + i; who = `${st} grade ${g} ${s} ${mode}`;
      try {
        await p.goto(B + '/', { waitUntil: 'load' }); await p.waitForFunction(() => window.OWL_DEBUG && OWL_DEBUG().fam.state === 'in', null, { timeout: 15000 });
        await p.evaluate(async ([kid, s, g, mode]) => { const W = ms => new Promise(r => setTimeout(r, ms)); OWL_DEBUG().pick(s, g, kid); for (let t = 0; t < 60 && !Object.keys(OWL_DEBUG().byId || {}).length; t++) await W(200); await W(400);
          startTest(mode); const D = OWL_DEBUG(), z = D.st; z.pre = 0; for (let q = 0; q < 8; q++) { const it = D.byId[z.seq[z.i]]; if (!it) break; if ((it.type || 'mc') === 'mc') z.ans[it.id] = it.answer; z.i++; if (z.i >= z.seq.length && !extend()) break; } if (z.i >= z.seq.length) z.i = z.seq.length - 1; D.render(); save(); }, [kid, s, g, mode]);
        const a = await look(p);
        for (const how of ['reload', 'lost connection']) {
          if (how !== 'reload') { let n = 0; await p.route('**/api/me', r => n++ ? r.continue() : r.abort()); }
          await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.OWL_DEBUG && OWL_DEBUG().fam.state !== 'loading', null, { timeout: 20000 }); await p.waitForTimeout(500);
          if (how !== 'reload') await p.unroute('**/api/me');
          const z = await look(p); for (const k of ['sub', 'kid', 'i', 'seq', 'ans', 'fam']) if (a[k] !== z[k]) bad.push(`${who}, ${how}: ${k} was ${String(a[k]).slice(0, 60)}, now ${String(z[k]).slice(0, 60)}`); if (z.text < 40) bad.push(`${who}, ${how}: empty screen`); }
        done++;
      } catch (e) { bad.push(`${who}: ${String(e).slice(0, 160)}`); } } }));
  await b.close(); console.log(`${done} practices opened again twice`); console.log(bad.length ? 'PROBLEMS\n' + [...new Set(bad)].join('\n') : 'No problems'); process.exit(bad.length ? 1 : 0);
})();
