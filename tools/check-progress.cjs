// Finished work must be counted, and must look the same on a second device: for six children, a daily 10, a topic set, a plan day,
// a weekly practice and a full test are finished in the app; then the child page is compared with the same page on a new device.
// Needs tools/local-server.mjs on 8822 (or the port given). NODE_PATH=$(npm root -g) node tools/check-progress.cjs
const { chromium } = require('playwright'), B = 'http://localhost:' + (process.argv[2] || 8822);
const sql = async q => (await fetch(`${B}/__sql?${encodeURIComponent(q)}`)).json(), bad = [];
const KIDS = [['K', 'FL', 'math'], ['2', 'TX', 'read'], ['3', 'NC', 'sci'], ['5', 'KY', 'socky'], ['6', 'CA', 'math'], ['8', 'MA', 'civ']];
(async () => {
  await sql('DELETE FROM kids'); await sql('DELETE FROM results'); await sql('DELETE FROM kid_state');
  for (const [i, [g, s]] of KIDS.entries()) await sql(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES ('k_p${i}', 'p_test', 'Kid${i}', '${g}', 0, 1, '${s}')`);
  const b = await chromium.launch();
  const open = async kid => { await sql('DELETE FROM bank_use'); const c = await b.newContext({ serviceWorkers: 'block' }); await c.addCookies([{ name: 'owl_sid', value: 'psid', url: B }]); const p = await c.newPage(); p.on('pageerror', e => bad.push(kid + ' page error: ' + String(e).slice(0, 160))); await p.goto(`${B}/#child/${kid}`); await p.waitForFunction(() => window.OWL_DEBUG && OWL_DEBUG().fam.state === 'in'); await p.waitForTimeout(700); return p; };
  const page = async (p, kid) => { await p.evaluate(k => { location.hash = '#family'; }, kid); await p.waitForTimeout(150); await p.evaluate(k => { location.hash = '#child/' + k; }, kid); await p.waitForTimeout(700); return p.evaluate(() => { const all = []; const names = [...document.querySelectorAll('a[data-subj]')].map(x => x.dataset.subj); for (const n of names){ document.querySelector(`a[data-subj="${n}"]`).click(); document.querySelectorAll('[data-do=seerep]').forEach(b => { const c = b.closest('.asec'); if (c) c.remove(); }); all.push((document.getElementById('famlist') || document.body).innerText.replace(/[ \t]+/g, ' ').trim()); } return { n: names.length, all: all.join('\n') }; }); };
  const todo = [...KIDS.keys()];
  await Promise.all([0, 1, 2].map(async () => { let i; while ((i = todo.shift()) !== undefined) { const [g, s, sub] = KIDS[i], kid = 'k_p' + i, who = `${s} grade ${g} ${sub}`; try {
    const p = await open(kid), n0 = {};
    const play = async (name, go) => { const r = await p.evaluate(async ([kid, sub, g, go]) => { const W = ms => new Promise(r => setTimeout(r, ms)), D = () => OWL_DEBUG(); const n0 = (D().fam.hist[kid] || []).length;
        D().pick(sub, g, kid); for (let t = 0; t < 60 && !goBank(); t++) await W(100); await W(200);
        const ts = D().topicsFor ? D().topicsFor() : []; const f = new Function('ts', 'kid', 'sub', go); try { f(ts, kid, sub); } catch (e) { return 'start: ' + e.message; } await goReady(); await W(300);
        const z = D().st; if (!z.started) return 'did not start'; z.pre = 0;
        for (let q = 0; q < 70; q++) { const it = D().byId[z.seq[z.i]]; if (!it) return 'question missing'; if ((it.type || 'mc') === 'mc') z.ans[it.id] = q % 4 ? it.answer : (it.answer + 1) % it.choices.length; z.chk && (z.chk[it.id] = 1); if (z.i < z.seq.length - 1) z.i++; else { const n = z.seq.length; if (!await more()) break; z.i++; } }
        z.done = true; z.t1 = z.t0 + 420000; D().render(); for (let t = 0; t < 40 && (D().fam.hist[kid] || []).length <= n0; t++) await W(100);
        return (D().fam.hist[kid] || []).length > n0 ? '' : 'not in the history'; }, [kid, sub, g, go]); if (r) bad.push(`${who}, ${name}: ${r}`); };
    const a0 = await page(p, kid);
    await play('daily 10', 'startDaily(kid, sub)'); await play('topic', "startTopic((ts[0]||{}).id)"); await play('weekly', "startTest('weekly')"); await play('full test', "startTest('full')");
    const a = await page(p, kid); await p.waitForTimeout(2200);
    const p2 = await open(kid); await p2.waitForTimeout(900); const c = await page(p2, kid);
    if (!a.n) bad.push(`${who}: subject tabs not found`); if (a.all === a0.all) bad.push(`${who}: the child page did not change`);
    if (/undefined|NaN|\[object/.test(a.all)) bad.push(`${who}: odd text ${(a.all.match(/.{0,40}(undefined|NaN|\[object).{0,40}/) || [])[0]}`);
    if (a.all !== c.all) { const x = a.all.split('\n'), y = c.all.split('\n'), d = x.filter(l => !y.includes(l)).slice(0, 4), e = y.filter(l => !x.includes(l)).slice(0, 4); bad.push(`${who}: second device differs\n   first: ${d.join(' / ').slice(0, 300)}\n   second: ${e.join(' / ').slice(0, 300)}`); }
    // No connection while a practice ends: the result waits on the device, also when another practice is started, and goes up later.
    if (i < 3){ const had = (await sql(`SELECT COUNT(*) AS n FROM results WHERE kid_id = '${kid}'`))[0].n; await p.route('**/api/results', r => r.abort());
      await play('topic without a connection', "startTopic((ts[1]||ts[0]).id)"); const shown = await p.evaluate(() => (document.getElementById('savenote') || {}).innerText || ''); if (!/kept on this device/.test(shown)) bad.push(`${who}: no note about the missing connection (${shown.slice(0, 60)})`);
      await p.unroute('**/api/results'); await p.evaluate(async ([s, g, k]) => { OWL_DEBUG().pick(s, g, k); await new Promise(r => setTimeout(r, 400)); startTest('weekly'); await goReady(); }, [sub, g, kid]); await p.reload(); await p.waitForFunction(() => window.OWL_DEBUG && OWL_DEBUG().fam.state === 'in'); await p.waitForTimeout(1200);
      const now = (await sql(`SELECT COUNT(*) AS n FROM results WHERE kid_id = '${kid}'`))[0].n, left = await p.evaluate(() => localStorage.getItem('owl.unsent')); if (now !== had + 1 || left) bad.push(`${who}: the result kept on the device did not go up (${had} to ${now}, left ${left})`);
    }
    if (process.env.SHOW) console.log('=====', who, a.all.slice(0, +process.env.SHOW));
    await p.close(); await p2.close(); } catch (e) { bad.push(`${who}: ${String(e).slice(0, 200)}`); } } }));
  await b.close(); console.log(`${KIDS.length} children, 4 practices each, two devices`); console.log(bad.length ? 'PROBLEMS\n' + [...new Set(bad)].join('\n') : 'No problems'); process.exit(bad.length ? 1 : 0);
})();
