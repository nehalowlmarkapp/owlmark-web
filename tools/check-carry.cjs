// Checks "Finish on another device": an unfinished practice that a child starts on one device and finishes on another, only when the
// parent turned it on (kids.carry). Written 2026-12-30.
// Run: node tools/local-server.mjs 8822 fresh   then   NODE_PATH=$(npm root -g) node tools/check-carry.cjs [port]
const { chromium } = require('playwright'), B = 'http://localhost:' + (process.argv[2] || 8822), crypto = require('crypto');
const sql = async q => { const r = await (await fetch(`${B}/__sql?${encodeURIComponent(q)}`)).json(); return r.results || r; }, bad = [], say = [];
const sha = s => crypto.createHash('sha256').update(s).digest('base64url'), W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  for (const t of ['kids', 'results', 'kid_state', 'bank_use']) await sql(`DELETE FROM ${t}`);
  const now = Date.now(); for (const [id, nick, g, st] of [['k_ann', 'Ann', '5', 'MD'], ['k_ben', 'Ben', '3', 'FL']]) await sql(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES ('${id}', 'p_test', '${nick}', '${g}', 0, 1, '${st}')`);
  for (const [s, k] of [['asid', 'k_ann'], ['bsid', 'k_ben']]) await sql(`INSERT OR REPLACE INTO sessions (id_hash, parent_id, created_at, expires_at, kid_id) VALUES ('${sha(s)}', 'p_test', ${now}, ${now + 864e5}, '${k}')`);
  await sql(`UPDATE kids SET carry = 1 WHERE id = 'k_ann'`); await sql('UPDATE kids SET picked = 1');
  const b = await chromium.launch();
  const sign = (c, sid) => c.addCookies([{ name: 'owl_sid', value: sid, url: B }]);
  const open = async (c, hash = '') => { const p = await c.newPage(); p.on('pageerror', e => bad.push('page error ' + String(e).slice(0, 200))); await p.goto(B + '/' + hash, { waitUntil: 'load' }); await ready(p); return p; };
  const ready = p => p.waitForFunction(() => window.OWL_DEBUG && OWL_DEBUG().fam.state === 'in', null, { timeout: 20000 });
  const start = (p, kid, g, mode = 'full') => p.evaluate(async ([kid, g, mode]) => { const W = ms => new Promise(r => setTimeout(r, ms)); OWL_DEBUG().pick('math', g, kid); for (let t = 0; t < 60 && !Object.keys(OWL_DEBUG().byId || {}).length; t++) await W(200); await W(500); document.getElementById('practice').classList.add('on'); startTest(mode); OWL_DEBUG().st.pre = 0; save(); }, [kid, g, mode]);
  const play = (p, n) => p.evaluate(n => { const D = OWL_DEBUG(), z = D.st; for (let q = 0; q < n; q++) { const it = D.byId[z.seq[z.i]]; if (!it) break; if ((it.type || 'mc') === 'mc') z.ans[it.id] = it.answer; z.i++; if (z.i >= z.seq.length && !extend()) break; } if (z.i >= z.seq.length) z.i = z.seq.length - 1; D.render(); save(); return Object.keys(z.ans).length; }, n);
  const finish = async p => { await p.evaluate(() => { const D = OWL_DEBUG(), z = D.st; z.done = true; z.t1 = Date.now(); save(); D.render(); }); await W(1200); };
  const see = p => p.evaluate(() => { const D = OWL_DEBUG(), z = D.st; return { kid: z.kid, open: !!(z.started && !z.done), t0: z.t0, n: Object.keys(z.ans).length, who: D.fam.kidMode ? D.fam.kids[0].nick : 'parent' }; });
  const rows = k => sql(`SELECT kid_id, t0, n FROM results WHERE kid_id = '${k}'`);
  const back = async p => { await p.bringToFront(); await p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('focus')); }); await W(900); };
  const ok = (t, name, more = '') => { (t ? say : bad).push(`${name}${more ? ' (' + more + ')' : ''}`); };

  const dev = async (sid, hash) => { const c = await b.newContext({ serviceWorkers: 'block' }); await sign(c, sid); return [c, await open(c, hash)]; };
  const again = async p => { await p.reload({ waitUntil: 'load' }); await ready(p); await W(1500); };
  const card = p => p.evaluate(() => (document.querySelector('.wip') || {}).innerText || '');
  const cloud = async k => { const r = await sql(`SELECT v FROM kid_state WHERE kid_id = '${k}' AND k = 'wipc.s'`); return r.length ? JSON.parse(r[0].v) : null; };
  { // 1. Ann starts on a tablet, goes on on a laptop, and finishes there.
    const [, a] = await dev('asid'); await start(a, 'k_ann', '5'); await play(a, 6); const was = await see(a); await W(2500);
    const [, d] = await dev('asid'); await W(1500); const z = await see(d); ok(z.open && z.n === was.n, '1a. the laptop has the same test and answers', JSON.stringify(z)); const t = await card(d); ok(/progress/i.test(t), '1b. the laptop shows the card', t.replace(/\s+/g, ' ').slice(0, 200));
    await play(d, 5); const more = await see(d); await W(2500); await again(a); const y = await see(a); ok(y.open && y.n === more.n && y.n > was.n, '1c. back on the tablet: caught up', `${y.n} of ${more.n}`);
    const id = await a.evaluate(() => { const D = OWL_DEBUG(); return D.st.seq.join() }), id2 = await d.evaluate(() => OWL_DEBUG().st.seq.join()); ok(id === id2, '1d. same questions in the same order');
    await finish(d); await W(2500); ok((await cloud('k_ann')).s === null, '1e. nothing left in the account after it is finished'); await again(a); const x = await see(a); ok(!x.open, '1f. not open on the tablet any more', JSON.stringify(x)); ok((await rows('k_ann')).length === 1, '1g. one result');
    // 2. An old copy never wins: the tablet is opened again first, then the laptop goes further.
    await start(a, 'k_ann', '5'); await play(a, 4); await W(2500); await again(d); const n0 = (await see(d)).n; await play(d, 8); const n1 = (await see(d)).n; await W(2500); await again(a); await again(d); await again(a); ok((await see(a)).n === n1 && (await see(d)).n === n1 && n1 > n0, '2. opening pages again keeps the newest', `${n0}, ${n1}, ${(await see(a)).n}, ${(await see(d)).n}`);
    // 3. Discard on one device.
    const e = await open(d.context()); await W(1500); await e.evaluate(() => { const m = document.getElementById('navme'); if (m) m.click(); }); await W(500); const btn = await e.evaluate(() => { const b = document.querySelector('.wip [data-do=discard]'); if (b) b.click(); return b ? '' : document.getElementById('practice').className + ' ' + document.getElementById('app').innerText.slice(0, 120); }); if (btn) bad.push('3. no Discard button: ' + btn); await W(400); await e.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => b.textContent === 'Yes, discard it'); if (b) b.click(); }); await W(2500);
    ok(!(await see(e)).open, '3a. discarded on the laptop'); await again(a); ok(!(await see(a)).open, '3b. gone on the tablet too', JSON.stringify(await see(a))); }
  await sql('DELETE FROM results');
  { // 4. A different unfinished practice on each device: both stay.
    const [, a] = await dev('asid'), [, d] = await dev('asid'); await start(a, 'k_ann', '5'); await play(a, 6); const wa = await see(a); await start(d, 'k_ann', '5', 'weekly'); await play(d, 3); const wd = await see(d); await W(2500); await again(a); await again(d); ok((await see(a)).n === wa.n && (await see(a)).open && (await see(d)).n === wd.n && (await see(d)).open, '4. two different practices are both kept'); await finish(d); await W(2000); await again(a); ok((await see(a)).open, '4b. finishing one leaves the other open'); await finish(a); }
  { // 5. A parent sees it, writing stays, and a child without the setting sends nothing.
    const [, a] = await dev('asid'); await start(a, 'k_ann', '5'); await play(a, 5); await a.evaluate(() => { const D = OWL_DEBUG(), z = D.st; z.ans[z.seq[z.i]] = 'My name is Ann and this is a long typed answer.'; save(); }); const was = await see(a); await W(2500);
    const v = JSON.stringify(await cloud('k_ann')); ok(!/typed answer/.test(v), '5a. typed writing is not sent', v.length + ' characters in all'); const [, p] = await dev('psid', '#child/k_ann'); await W(2000); const z = await see(p); ok(z.open && z.kid === 'k_ann' && z.n === was.n - 1, "5b. the parent's phone shows Ann's practice", JSON.stringify(z));
    const [, e] = await dev('bsid'); await start(e, 'k_ben', '3', 'weekly'); await play(e, 4); await W(2500); ok(!(await cloud('k_ben')), '5c. nothing is sent for Ben, whose parent did not turn it on');
    const r = await e.evaluate(async () => (await (await fetch('/api/sync', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ items: [{ kid: 'k_ben', k: 'wipc.s', v: '{"sv":1}' }, { kid: 'k_ann', k: 'wipc.s', v: '{"sv":1}' }] }) })).json()).saved); ok(r === 0, '5d. the server refuses it for Ben, and from Ben for Ann', String(r));
    await p.evaluate(async () => { await fetch('/api/kids/k_ann', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nick: 'Ann', grade: '5', state: 'MD', carry: false }) }); }); ok(!(await cloud('k_ann')), '5e. turning it off deletes it at once'); await again(a); ok((await see(a)).open && (await see(a)).n === was.n && !(await cloud('k_ann')), '5f. the practice stays on the device'); }
  await b.close(); console.log(say.join('\n')); console.log(bad.length ? 'PROBLEMS\n' + [...new Set(bad)].join('\n') : 'No problems'); process.exit(bad.length ? 1 : 0);
})().catch(e => { console.log(say.join('\n')); console.log('failed', String(e).slice(0, 500), bad.join('\n')); process.exit(1); });
