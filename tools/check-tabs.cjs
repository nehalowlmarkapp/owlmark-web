// Checks what happens when the child or the tab changes in the middle of practice: a brother or sister signs in on a second tab of the
// same browser, a parent runs two children in two tabs, one child has the same test open twice, and the same child signs in on a
// second device. No answer may be lost, and no result may land on another child. Written 2026-12-30.
// Run: node tools/local-server.mjs 8822 fresh   then   NODE_PATH=$(npm root -g) node tools/check-tabs.cjs [port]
const { chromium } = require('playwright'), B = 'http://localhost:' + (process.argv[2] || 8822), crypto = require('crypto');
const sql = async q => { const r = await (await fetch(`${B}/__sql?${encodeURIComponent(q)}`)).json(); return r.results || r; }, bad = [], say = [];
const sha = s => crypto.createHash('sha256').update(s).digest('base64url'), W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  for (const t of ['kids', 'results', 'kid_state', 'bank_use']) await sql(`DELETE FROM ${t}`);
  const now = Date.now(); for (const [id, nick, g, st] of [['k_ann', 'Ann', '5', 'MD'], ['k_ben', 'Ben', '3', 'FL']]) await sql(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES ('${id}', 'p_test', '${nick}', '${g}', 0, 1, '${st}')`);
  for (const [s, k] of [['asid', 'k_ann'], ['bsid', 'k_ben']]) await sql(`INSERT OR REPLACE INTO sessions (id_hash, parent_id, created_at, expires_at, kid_id) VALUES ('${sha(s)}', 'p_test', ${now}, ${now + 864e5}, '${k}')`);
  const b = await chromium.launch();
  const sign = (c, sid) => c.addCookies([{ name: 'owl_sid', value: sid, url: B }]);
  const open = async (c, hash = '') => { const p = await c.newPage(); p.on('pageerror', e => bad.push('page error ' + String(e).slice(0, 200))); await p.goto(B + '/' + hash, { waitUntil: 'load' }); await ready(p); return p; };
  const ready = p => p.waitForFunction(() => window.OWL_DEBUG && OWL_DEBUG().fam.state === 'in', null, { timeout: 20000 });
  const start = (p, kid, g, mode = 'full') => p.evaluate(async ([kid, g, mode]) => { const W = ms => new Promise(r => setTimeout(r, ms)); OWL_DEBUG().pick('math', g, kid); for (let t = 0; t < 60 && !goBank(); t++) await W(200); await W(500); document.getElementById('practice').classList.add('on'); startTest(mode); await goReady(); OWL_DEBUG().st.pre = 0; save(); }, [kid, g, mode]);
  const play = (p, n) => p.evaluate(async n => { const D = OWL_DEBUG(), z = D.st; for (let q = 0; q < n; q++) { const it = D.byId[z.seq[z.i]]; if (!it) break; if ((it.type || 'mc') === 'mc') z.ans[it.id] = it.answer; z.i++; if (z.i >= z.seq.length && !await more()) break; } if (z.i >= z.seq.length) z.i = z.seq.length - 1; D.render(); save(); return Object.keys(z.ans).length; }, n);
  const finish = async p => { await p.evaluate(() => { const D = OWL_DEBUG(), z = D.st; z.done = true; z.t1 = Date.now(); save(); D.render(); }); await W(1200); };
  const see = p => p.evaluate(() => { const D = OWL_DEBUG(), z = D.st; return { kid: z.kid, open: !!(z.started && !z.done), t0: z.t0, n: Object.keys(z.ans).length, who: D.fam.kidMode ? D.fam.kids[0].nick : 'parent' }; });
  const rows = k => sql(`SELECT kid_id, t0, n FROM results WHERE kid_id = '${k}'`);
  const back = async p => { await p.bringToFront(); await p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('focus')); }); await W(900); };
  const ok = (t, name, more = '') => { (t ? say : bad).push(`${name}${more ? ' (' + more + ')' : ''}`); };

  { // 1. Ann is in a full test. Ben signs in on a second tab of the same browser and practices. Ann finishes.
    const c = await b.newContext({ serviceWorkers: 'block' }); await sign(c, 'asid'); const a = await open(c); await start(a, 'k_ann', '5'); await play(a, 6); const was = await see(a);
    await sign(c, 'bsid'); const d = await open(c); const ben = await see(d); ok(ben.kid !== 'k_ann' && ben.who === 'Ben', "1a. Ben's tab shows Ben, not Ann's test", JSON.stringify(ben));
    await start(d, 'k_ben', '3', 'weekly'); await play(d, 4); await back(a); const now = await see(a); ok(now.kid === 'k_ann' && Math.abs(now.t0 - was.t0) < 3000 && now.n === was.n, "1b. Ann's test stays on her tab", JSON.stringify([was, now]));
    await play(a, 5); await finish(a); const note = await a.evaluate(() => (document.getElementById('savenote') || {}).textContent); ok(!(await rows('k_ben')).length, "1c. nothing of Ann's went to Ben"); say.push('   note on the report: ' + note);
    await finish(d); ok((await rows('k_ben')).length === 1, "1d. Ben's own result is saved");
    await a.reload({ waitUntil: 'load' }); await ready(a); await W(600); await sign(c, 'asid'); await a.reload({ waitUntil: 'load' }); await ready(a); await W(1500); ok((await rows('k_ann')).length === 1, "1e. Ann's result arrives when Ann signs in again", (await rows('k_ann')).length + ' saved'); await c.close(); }
  await sql('DELETE FROM results');
  { // 2. Same, but Ann's tab is opened again in the middle, while Ben is signed in. Ann signs in later and goes on.
    const c = await b.newContext({ serviceWorkers: 'block' }); await sign(c, 'asid'); const a = await open(c); await start(a, 'k_ann', '5'); await play(a, 6); const was = await see(a);
    await sign(c, 'bsid'); const d = await open(c); await start(d, 'k_ben', '3', 'weekly'); await play(d, 3); await a.reload({ waitUntil: 'load' }); await ready(a); await W(600); const m = await see(a); ok(m.kid === 'k_ben', "2a. after a refresh the tab belongs to Ben", JSON.stringify(m));
    await sign(c, 'asid'); await a.reload({ waitUntil: 'load' }); await ready(a); await W(800); const z = await see(a); ok(z.kid === 'k_ann' && Math.abs(z.t0 - was.t0) < 3000 && z.n === was.n, "2b. Ann signs in again and her test is where she left it", JSON.stringify(z)); await c.close(); }
  await sql('DELETE FROM results');
  { // 3. A parent is signed in, Ann in one tab and Ben in another; Ann's tab is refreshed in the middle.
    const c = await b.newContext({ serviceWorkers: 'block' }); await sign(c, 'psid'); const a = await open(c); await start(a, 'k_ann', '5'); await play(a, 6); const d = await open(c); await start(d, 'k_ben', '3', 'weekly'); await play(d, 3); const was = await see(a);
    await a.reload({ waitUntil: 'load' }); await ready(a); await W(700); const z = await see(a); ok(z.kid === 'k_ann' && Math.abs(z.t0 - was.t0) < 3000 && z.n === was.n, "3a. a refresh keeps Ann's test on Ann's tab", JSON.stringify(z));
    if (z.kid === 'k_ann') { await finish(a); await finish(d); ok((await rows('k_ann')).length === 1 && (await rows('k_ben')).length === 1, '3b. each result goes to its own child'); } await c.close(); }
  await sql('DELETE FROM results');
  { // 4. One child, the same test in two tabs.
    const c = await b.newContext({ serviceWorkers: 'block' }); await sign(c, 'asid'); const a = await open(c); await start(a, 'k_ann', '5'); await play(a, 4); const d = await open(c); await W(500); const z = await see(d); ok(z.t0 === (await see(a)).t0, '4a. the second tab opens the same test', JSON.stringify(z));
    await play(d, 6); const n = (await see(d)).n; await back(a); const y = await see(a); ok(y.n === n, '4b. the first tab catches up with the second', `${y.n} of ${n} answers`); await play(a, 1); await back(d); ok((await see(d)).n >= (await see(a)).n, '4c. and the other way round');
    await finish(d); await back(a); const x = await see(a); ok(!x.open, '4d. a test finished in one tab is not open in the other', JSON.stringify(x)); ok((await rows('k_ann')).length === 1, '4e. one result, not two'); await c.close(); }
  await sql('DELETE FROM results');
  { // 5. The same child on a second device.
    const c = await b.newContext({ serviceWorkers: 'block' }), e = await b.newContext({ serviceWorkers: 'block' }); await sign(c, 'asid'); await sign(e, 'asid'); const a = await open(c); await start(a, 'k_ann', '5'); await play(a, 6); const was = await see(a);
    const d = await open(e); await W(800); const z = await see(d); say.push('   second device shows: ' + JSON.stringify(z)); await start(d, 'k_ann', '5'); await play(d, 5); await finish(d);
    await a.reload({ waitUntil: 'load' }); await ready(a); await W(800); const y = await see(a); ok(Math.abs(y.t0 - was.t0) < 3000 && y.n === was.n && y.open, '5a. the test on the first device is untouched', JSON.stringify(y)); await finish(a); ok((await rows('k_ann')).length === 2, '5b. both finished tests are saved'); await c.close(); await e.close(); }
  await b.close(); console.log(say.join('\n')); console.log(bad.length ? 'PROBLEMS\n' + [...new Set(bad)].join('\n') : 'No problems'); process.exit(bad.length ? 1 : 0);
})().catch(e => { console.log(say.join('\n')); console.log('failed', String(e).slice(0, 500), bad.join('\n')); process.exit(1); });
