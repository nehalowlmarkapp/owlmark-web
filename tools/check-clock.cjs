// Test clocks: time away from a test (child page, account page, page closed, another tab) is never used up, a K-2 question is never skipped while
// the child is gone, an untimed set opened again the next day does not count the night, and time really runs out when the child stays.
// Needs tools/local-server.mjs on 8822 (or the port given). NODE_PATH=$(npm root -g) node tools/check-clock.cjs
const { chromium } = require('playwright'), B = 'http://localhost:' + (process.argv[2] || 8822), bad = []; let n = 0;
const sql = async q => (await fetch(`${B}/__sql?${encodeURIComponent(q)}`)).json(), MIN = 60000;
const KIDS = { k_1: ['1', 'full', 'FL'], k_5: ['5', 'full', 'FL'], k_7: ['7', 'full', 'MO'], k_6: ['6', 'daily', 'TX'] };
const ONLY = process.argv[3]; // e.g. k_6: only this child
(async () => {
  for (const t of ['kids', 'results', 'kid_state', 'bank_use']) await sql('DELETE FROM ' + t);
  for (const [id, [g, , s]] of Object.entries(KIDS)) await sql(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES ('${id}', 'p_test', 'Kid${g}', '${g}', 0, 1, '${s}')`);
  const b = await chromium.launch();
  const jobs = Object.keys(KIDS).filter(k => !ONLY || k === ONLY).flatMap(k => ['#family', '#account', '#pricing', '/owl-notes', 'stay'].map(to => [k, to]));
  const one = async ([kid, to]) => { const [g, mode] = KIDS[kid], w = `grade ${g} ${mode}, ${to}`; const c = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
    try { await c.clock.install(); await c.addCookies([{ name: 'owl_sid', value: 'psid', url: B }]); const p = await c.newPage(); p.on('pageerror', e => bad.push(w + ' page error: ' + e.message));
      const run = async ms => { for (let t = 0; t < ms; t += 2 * MIN) await c.clock.runFor(Math.min(2 * MIN, ms - t)); }, load = async u => { await p.goto(B + u); await c.clock.runFor(2500); await p.waitForTimeout(900); await c.clock.runFor(500); };
      const see = () => p.evaluate(() => { const z = OWL_DEBUG().st, q = z.qd ? Math.round((z.qd.end - Date.now()) / 1000) : null; return { i: z.i, done: !!z.done, used: Math.round((Date.now() - z.t0) / 1000), q, saved: !!z.saved }; });
      const back = async () => { await p.evaluate(k => { location.hash = '#child/' + k; }, kid); await c.clock.runFor(600); const go = p.locator('button[data-do=resume]:visible').first(); if (await go.count()) await go.click(); else if (!await p.evaluate(() => !!document.querySelector('#practice .qn, #practice #next, #practice .tq') && document.getElementById('practice').getClientRects().length > 0)) bad.push(w + ': no way back to the test: ' + await p.evaluate(() => location.hash + ' ' + OWL_DEBUG().st.kid + ' ' + OWL_DEBUG().st.started + ' ' + document.body.innerText.replace(/\s+/g, ' ').slice(0, 260))); await c.clock.runFor(300); const who = p.locator('.whoask [data-w=kid]'); if (await who.count()) await who.click(); await c.clock.runFor(1200); };
      await load('/#child/' + kid); if (mode === 'daily') await p.evaluate(k => startDaily(k, 'math'), kid);
      else { await p.evaluate(([g, k]) => OWL_DEBUG().pick('math', g, k), [g, kid]); await p.waitForTimeout(700); await p.evaluate(() => { document.getElementById('practice').classList.add('on'); startTest('full'); }); for (let t = 0; t < 40 && !await p.evaluate(() => !!document.getElementById('prego')); t++) { await p.waitForTimeout(100); await c.clock.runFor(100); } await p.evaluate(() => { document.getElementById('prego').click(); }); }
      for (let t = 0; t < 40 && !await p.evaluate(() => { const z = OWL_DEBUG().st; return z.started && z.seq.length > 0; }); t++) await p.waitForTimeout(100); // the first question comes from the server
      await c.clock.runFor(3000); const a = await see();
      if (to === 'stay'){ let tmr = false; if (mode === 'full' && g !== '1') tmr = await p.evaluate(() => { const z = OWL_DEBUG().st, e = document.getElementById('tmr'); if (!e) return false; const m = e.innerText.match(/(\d+):/); z.t0 -= m[1] * 60000 - 60000; return true; }); await run(mode === 'daily' ? 5 * MIN : g === '1' ? 9 * MIN : 2 * MIN); if (tmr) for (let t = 0; t < 30 && !(await see()).done; t++) { await p.waitForTimeout(100); await c.clock.runFor(100); } const z = await see(); if (g === '1' ? z.i !== 2 : mode === 'daily' ? z.done || Math.abs(z.used - a.used - 300) > 5 : z.done !== tmr) bad.push(`${w}: ${JSON.stringify([a, z])}`); }
      else { if (to[0] === '#') await p.evaluate(h => { if (h === '#family') document.getElementById('practice').classList.remove('on'); location.hash = h; }, to); else await p.goto(B + to);
        await c.clock.runFor(1000); await run(to[0] === '#' ? 12 * MIN : 0); if (to[0] !== '#'){ await c.clock.fastForward(20 * 60 * MIN); await load('/#child/' + kid); }
        await back(); await c.clock.runFor(2500); const z = await see(); if (z.done || z.i !== a.i || z.used - a.used > 25 || z.used < 0 || (a.q !== null && (a.q - z.q > 25 || z.q > 245))) bad.push(`${w}: ${JSON.stringify([a, z])}`); }
      n++; } catch (x) { bad.push(w + ': ' + x.message.slice(0, 200)); } await c.close(); };
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await one(jobs.shift()); }));
  await b.close(); console.log(n + ' clocks checked'); console.log(bad.length ? 'PROBLEMS\n' + bad.join('\n') : 'No problems'); process.exit(bad.length ? 1 : 0);
})();
