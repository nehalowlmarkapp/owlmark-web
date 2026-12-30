// Checks that a result survives being saved: every state, subject and grade keeps its skill areas and its subject, and real practice
// sets played in the browser come back the same. Written 2026-12-30, after math results turned out to lose their skill areas in 40 states.
// Usage: node tools/build-site.cjs && (node tools/local-server.mjs 8822 fresh &) && node tools/check-save.cjs   (about a minute)
const { chromium } = require('playwright'), B = 'http://localhost:' + (process.argv[2] || 8822);
const sql = async q => (await fetch(`${B}/__sql?${encodeURIComponent(q)}`)).json(), bad = [];
const PLAY = [['math', 'K', 'FL'], ['math', '3', 'FL'], ['math', '4', 'MA'], ['math', '5', 'MD'], ['math', '7', 'CA'], ['math', '6', 'NY'], ['read', '1', 'TX'], ['read', '4', 'FL'], ['read', '6', 'OK'], ['sci', '3', 'FL'], ['sci', '4', 'AL'], ['sci', '5', 'FL'], ['sci', '8', 'MA'], ['sci', '6', 'UT'],
  ['socky', '5', 'KY'], ['socky', '8', 'KY'], ['socin', '5', 'IN'], ['socde', '4', 'DE'], ['socde', '6', 'DE'], ['socde', '8', 'DE'], ['socga', '8', 'GA'], ['socla', '3', 'LA'], ['socla', '4', 'LA'], ['socla', '8', 'LA'], ['socmd', '8', 'MD'], ['socmi', '5', 'MI'], ['soctn', '8', 'TN'], ['socva', '4', 'VA'], ['socwi', '4', 'WI'], ['socfl', '7', 'FL'], ['soc', '8', 'TX'], ['soc', '7', 'CO'], ['civ', '8', 'MA']];
(async () => {
  await sql(`DELETE FROM kids`); await sql(`DELETE FROM results`); await sql(`DELETE FROM bank_use`);
  for (const [i, [, g, st]] of PLAY.entries()) await sql(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES ('k_t${i}', 'p_test', 'Kid${i}', '${g}', 0, 1, '${st}')`);
  await sql(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES ('k_all', 'p_test', 'All', '5', 0, 1, 'FL')`);
  const b = await chromium.launch(), todo = [...PLAY.keys()];
  const open = async () => { const ctx = await b.newContext({ serviceWorkers: 'block' }); await ctx.addCookies([{ name: 'owl_sid', value: 'psid', url: B }]); const p = await ctx.newPage(); p.on('pageerror', e => bad.push('page error: ' + String(e).slice(0, 200))); await p.goto(B + '/', { waitUntil: 'load' }); await p.waitForTimeout(1500); return p; };
  // 1. Every test design: the names of its skill areas go through the real save and back.
  const p0 = await open(), all = await p0.evaluate(async () => { const S = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' '), sets = {}, out = [];
    for (const s of S) for (const j of ['math', 'read', 'sci', 'soc', 'civ', 'socde', 'socfl', 'socga', 'socin', 'socky', 'socla', 'socmd', 'socmi', 'soctn', 'socva', 'socwi']) for (const g of 'K12345678') { let P = null; try { P = OWL_STATE.profile(s, j, g); } catch (e) { continue; } if (P && P.cats) { const k = Object.keys(P.cats).join(); (sets[j + '|' + k] = sets[j + '|' + k] || []).push(s + g); } }
    let t0 = 1.7e12; const sent = {};
    for (const [k, who] of Object.entries(sets)) { const [j, c] = k.split('|'); t0 += 1000; sent[t0] = [j, c, who.slice(0, 3).join()]; await fetch('/api/results', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kid: 'k_all', t0, t1: t0 + 60000, grade: '5', test: 'x', subj: j, mode: 'full', got: 1, n: 2, cats: Object.fromEntries(c.split(',').map(x => [x, [1, 2, 2]])) }) }); }
    const me = await (await fetch('/api/me')).json(), got = Object.fromEntries((me.hist.k_all || []).map(x => [x.t0, x]));
    for (const [t, [j, c, who]] of Object.entries(sent)) { const x = got[t]; if (!x) out.push(`${j} ${who}: not saved`); else { if (x.subj !== j) out.push(`${j} ${who}: came back as ${x.subj}`); const lost = c.split(',').filter(y => !(y in x.cats)); if (lost.length) out.push(`${j} ${who}: lost the skill areas ${lost.join(', ')}`); } }
    return { n: Object.keys(sets).length, out }; });
  bad.push(...all.out); console.log(`${all.n} test designs saved and read back`);
  // 2. Real weekly sets, half of them answered wrong, through the app itself.
  let done = 0;
  await Promise.all([0, 1, 2].map(async () => { const p = await open(); let i;
    while ((i = todo.shift()) !== undefined) { await sql(`DELETE FROM bank_use`); const [s, g, st] = PLAY[i], name = `${st} grade ${g} ${s}`;
      try {
        await p.goto(B + '/', { waitUntil: 'load' }); await p.waitForFunction(() => window.OWL_DEBUG && OWL_DEBUG().fam.state === 'in', null, { timeout: 15000 });
        const r = await p.evaluate(async ([kid, s, g]) => { const W = ms => new Promise(r => setTimeout(r, ms)); OWL_DEBUG().pick(s, g, kid); for (let t = 0; t < 60 && !Object.keys(OWL_DEBUG().byId || {}).length; t++) await W(200); await W(500);
          startTest('weekly'); const D = OWL_DEBUG(), z = D.st; z.pre = 0;
          for (let q = 0; q < 60; q++) { const it = D.byId[z.seq[z.i]]; if (!it) break; if ((it.type || 'mc') === 'mc') z.ans[it.id] = q % 2 ? it.answer : (it.answer + 1) % it.choices.length; z.i++; if (z.i >= z.seq.length && !extend()) break; }
          z.i = z.seq.length - 1; z.done = true; z.t1 = Date.now(); D.render(); for (let t = 0; t < 40 && !(OWL_DEBUG().fam.hist[kid] || []).length; t++) await W(150);
          const F = OWL_DEBUG(), x = (F.fam.hist[kid] || [])[0]; return { sub: F.st.subject, x, as: x && F.subjOfResult(x), seen: F.seenGet().size }; }, ['k_t' + i, s, g]);
        if (r.sub !== s) bad.push(`${name}: the app opened ${r.sub}`); else if (!r.x) bad.push(`${name}: the result was not saved`);
        else { if (r.as !== s) bad.push(`${name}: counted as ${r.as}`); if (!Object.keys(r.x.cats).length) bad.push(`${name}: no skill areas`); if (!Object.keys(r.x.tops || {}).length) bad.push(`${name}: no topics`); if (!r.x.test) bad.push(`${name}: no test name`); if (!r.seen) bad.push(`${name}: seen questions not kept`); }
        done++;
      } catch (e) { bad.push(`${name}: ${String(e).slice(0, 160)}`); } } }));
  await b.close(); console.log(`${done} practice sets played and saved`); console.log(bad.length ? 'PROBLEMS\n' + [...new Set(bad)].join('\n') : 'No problems'); process.exit(bad.length ? 1 : 0);
})();
