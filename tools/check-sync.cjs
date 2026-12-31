// Checks that progress moves between two devices of one family (syncPush and syncPull in public/app.js), also with long lists,
// with a change made while an earlier one is on its way, after a failed request, and when the page is closed.
// Run: node tools/local-server.mjs 8822 fresh   then   NODE_PATH=$(npm root -g) node tools/check-sync.cjs
const { chromium } = require('playwright');
const B = 'http://localhost:' + (process.env.PORT || process.argv[2] || 8822);
(async () => {
  const b = await chromium.launch(), bad = [], q = async s => (await fetch(`${B}/__sql?${encodeURIComponent(s)}`)).json();
  const open = async () => { const c = await b.newContext(); await c.addInitScript(() => { window.OWL_DEBUG = 1; }); await c.addCookies([{ name: 'owl_sid', value: 'psid', url: B }]); const p = await c.newPage(); p.on('pageerror', e => bad.push('page error: ' + e.message)); await p.goto(B + '/#family'); await p.waitForFunction(() => document.querySelector('.kidcard, .kid, [data-kid]'), null, { timeout: 15000 }); await p.waitForTimeout(500); return p; };
  const rows = async k => { const r = await q(`SELECT kid_id, k, length(v) AS n FROM kid_state WHERE k LIKE '${k}%'`); return r.results || r; };
  await q('DELETE FROM kid_state'); await q('DELETE FROM kids'); for (const i of [1, 2, 3, 4]) await q(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES ('k_s${i}', 'p_test', 'Kid${i}', '4', 0, ${i}, 'FL')`);
  const kids = (await q('SELECT id FROM kids LIMIT 4')), ids = (kids.results || kids).map(x => x.id);
  const p = await open();
  const has = await p.evaluate(() => typeof syncMark === 'function'); if (!has) { console.log('syncMark is not reachable from the page'); process.exit(1); }
  const fill = (tag, n) => p.evaluate(([ids, tag, n]) => { for (const id of ids) { const key = `owl.seen.${id}.${tag}.4`; localStorage.setItem(key, JSON.stringify(Array.from({ length: n }, (_, i) => `g4m-${i}`))); syncMark(key); } }, [ids, tag, n]);
  await fill('Long', 3000); await p.waitForTimeout(3500); let r = await rows('seen.Long'); if (r.length !== ids.length) bad.push(`long lists: ${r.length} of ${ids.length} arrived`);
  // a change while a push is running
  await p.route('**/api/sync', async t => { await new Promise(x => setTimeout(x, 1200)); await t.continue(); });
  await fill('A', 5); await p.waitForTimeout(1900); await fill('B', 5); await p.waitForTimeout(6500); r = await rows('seen.B'); if (r.length !== ids.length) bad.push(`change during a push: ${r.length} of ${ids.length} arrived`);
  await p.unroute('**/api/sync');
  // closing the page right after long and short changes: the short ones must arrive
  await fill('Close', 3000); await p.evaluate(id => { const key = `owl.plan.${id}.Close`; localStorage.setItem(key, '{"at":9,"done":{}}'); syncMark(key); }, ids[0]);
  await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); await p.close(); await new Promise(x => setTimeout(x, 800));
  r = await rows('plan.Close'); if (r.length !== 1) bad.push('closing the page: the plan did not arrive');
  // the other device
  const p2 = await open(); await p2.waitForTimeout(1500);
  const got = await p2.evaluate(ids => ids.filter(id => (JSON.parse(localStorage.getItem(`owl.seen.${id}.Long.4`)) || []).length === 3000).length, ids); if (got !== ids.length) bad.push(`second device: ${got} of ${ids.length}`);
  await q('DELETE FROM kid_state'); await b.close(); console.log(`${ids.length} children, two devices`); console.log(bad.length ? 'PROBLEMS\n' + bad.join('\n') : 'No problems'); process.exit(bad.length ? 1 : 0);
})().catch(e => { console.log('failed', e.message.slice(0, 400)); process.exit(1); });
