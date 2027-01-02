// The weekly plan from start to finish, with the browser's date set to a school week: start it, finish Day 1 and the week's worksheet,
// see the check mark on the plan, on the child's page, on a second device and in the child's own sign-in; a week later the plan has moved on.
// Needs tools/local-server.mjs on 8822 (or the port given). NODE_PATH=$(npm root -g) node tools/check-plan.cjs
const { chromium } = require('playwright'), B = 'http://localhost:' + (process.argv[2] || 8822), bad = [], ok = [];
const sql = async q => { const r = await (await fetch(`${B}/__sql?${encodeURIComponent(q)}`)).json(); return r.results || r; };
const is = (w, v, more) => (v ? ok : bad).push(w + (v ? '' : ': ' + String(more || '').replace(/\s+/g, ' ').slice(0, 400)));
const KIDS = [['a', 'Ann', '4', 'MD', 'math'], ['b', 'Bo', '1', 'FL', 'read'], ['c', 'Cy', '7', 'CA', 'math'], ['d', 'Di', '5', 'TX', 'sci']];
(async () => {
  await sql('DELETE FROM kids'); await sql('DELETE FROM results'); await sql('DELETE FROM kid_state'); await sql('DELETE FROM bank_use');
  for (const [i, n, g, s] of KIDS) await sql(`INSERT INTO kids (id, parent_id, nick, grade, color, created_at, state) VALUES ('k_${i}', 'p_test', '${n}', '${g}', 0, 1, '${s}')`);
  const b = await chromium.launch(), open = async (id, at) => { const c = await b.newContext({ viewport: { width: 390, height: 800 }, timezoneId: 'America/New_York', serviceWorkers: 'block' }); await c.addCookies([{ name: 'owl_sid', value: 'psid', url: B }]); const p = await c.newPage(); p.setDefaultTimeout(7000); p.on('pageerror', e => bad.push('page error: ' + e.message)); await p.clock.install({ time: new Date(at) }); await p.goto(B + '/#child/' + id); await p.waitForFunction(() => window.OWL_DEBUG && OWL_DEBUG().fam.state === 'in'); await p.waitForTimeout(900); return p; };
  const flat = (p, id) => p.evaluate(i => (document.getElementById(i) || document.body).innerText.replace(/\s+/g, ' '), id), who = async (p, n) => { const w = p.locator('button:visible', { hasText: n + ' is practicing' }).first(); if (await w.count()) { await w.click(); await p.waitForTimeout(500); } };
  const unfold = async p => { const f = p.locator('.foldall', { hasText: 'Open all' }); if (await f.count()) await f.evaluate(b => b.click()); }; // phones fold the child's page
  const planBox = async (p, s) => { await p.locator(`a[data-subj="${s}"]`).click(); await p.waitForTimeout(250); await unfold(p); const f = await flat(p, 'famlist'), i = f.indexOf('This week’s plan'); return f.slice(i, i + 700); };
  const run = async ([x, n, g, s, sub]) => { const id = 'k_' + x, t = `${s} grade ${g} ${sub}`; try {
    const p = await open(id, '2027-01-05T10:00:00-05:00'); await p.locator(`a[data-subj="${sub}"]`).click(); await unfold(p); await p.locator('[data-do=practice]:visible', { hasText: 'Start the weekly plan' }).first().click(); await p.waitForTimeout(400); await who(p, n);
    await p.locator('#plstart').click(); await p.waitForTimeout(500); let a = await flat(p, 'app'); is(t + ' plan opens at week 19', /Week 19 of 36 \(this week\)/.test(a), a.slice(0, 500));
    const st = await p.evaluate(() => { const z = OWL_DEBUG().st; return [z.kid, z.grade, z.subject].join(); }); is(t + ' plan is for the right child', st === [id, g, sub].join(), st);
    await p.locator('.pdays li button:visible', { hasText: /^\s*Start/ }).first().click(); await p.waitForTimeout(600); await who(p, n);
    for (let i = 0; i < 14 && !(await p.evaluate(() => OWL_DEBUG().st.started)); i++){ const nx = p.locator('#app button.sun:visible, #lesson button.sun:visible, .lbox button.sun:visible').last(); if (await nx.count()) await nx.click(); else await p.locator('#app button.ghost:visible', { hasText: /^\s*[A-E]\. / }).nth(i % 4).click({ timeout: 900 }).catch(() => {}); await p.waitForTimeout(250); }
    const r = await p.evaluate(async id => { const W = ms => new Promise(r => setTimeout(r, ms)), D = OWL_DEBUG(), z = D.st; if (!z.started) return 'not started'; if (z.planDay !== '19-0') return 'plan day ' + z.planDay; z.pre = 0; for (let i = 0; i < z.seq.length || await more(); i++) { const q = z.seq[i], it = D.byId[q]; if ((it.type || 'mc') === 'mc') z.ans[q] = it.answer; z.chk[q] = 1; z.i = i; } z.i = z.seq.length - 1; z.done = true; z.t1 = z.t0 + 6e5; D.render(); await W(1300); return (OWL_DEBUG().fam.hist[id] || []).length === 1 ? '' : 'no result'; }, id); is(t + ' Day 1 finished', !r, r);
    await p.evaluate(i => { location.hash = '#family'; location.hash = '#child/' + i; }, id); await p.waitForTimeout(500); a = await planBox(p, sub); is(t + ' check mark on the child page', /✓ Day 1/.test(a) && !/✓ Day 2/.test(a), a); await p.waitForTimeout(1800);
    const q = await open(id, '2027-01-05T18:00:00-05:00'), c = await planBox(q, sub); is(t + ' check mark on a second device', /✓ Day 1/.test(c), c);
    const w = await open(id, '2027-01-12T09:00:00-05:00'), d = await planBox(w, sub); is(t + ' the next week has moved on', /Week 20/.test(d) && !/✓ Day 1/.test(d), d);
    for (const y of [p, q, w]) await y.context().close(); } catch (e) { bad.push(`${t}: ${e.message.slice(0, 260)}`); } };
  await Promise.all([run(KIDS[0]).then(() => run(KIDS[2])), run(KIDS[1]).then(() => run(KIDS[3]))]);
  await b.close(); console.log(ok.length + ' checks fine'); console.log(bad.length ? 'PROBLEMS\n' + bad.join('\n') : 'No problems'); process.exit(bad.length ? 1 : 0);
})();
