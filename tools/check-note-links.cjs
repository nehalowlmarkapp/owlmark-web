/* Checks that every Owl Note leads a member to a topic in Practice by topic, and that the link, the child it picks and the header links work.
   Usage: node tools/build-site.cjs && node tools/local-server.mjs 8822 fresh &   then   node tools/check-note-links.cjs [http://localhost:8822] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), vm = require('vm');
const B = process.argv[2] || 'http://localhost:8822', ROOT = path.join(__dirname, '..');
let bad = 0, n = 0; const is = (what, ok, more = '') => { n++; if (!ok){ bad++; console.log('WRONG ' + what, String(more).slice(0, 300)); } };
const win = {}, cx = vm.createContext({ window: win });
for (const f of ['public/items/owl-notes-data.js', ...fs.readdirSync(ROOT + '/public/owl-notes/data').map(x => 'public/owl-notes/data/' + x)]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), cx);
const N = win.OWL_NOTES, R = require(ROOT + '/public/owl-notes.js')(N, win.OWL_NOTE_GROUPS, win.OWL_NOTE_FREE, { paid: true });
(async () => {
  const b = await chromium.launch();
  const open = async (url, sid = 'psid', size) => { const c = await b.newContext({ serviceWorkers: 'block', ...(size ? { viewport: size } : {}) }); await c.addCookies([{ name: 'owl_sid', value: sid, url: B }]); const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => is('no error on ' + url, false, e)); await p.goto(B + url); return p; };
  const sql = q => fetch(B + '/__sql?' + encodeURIComponent(q)).then(r => r.text());
  // 1. Every note's topic exists and has a lesson, and the link holds it.
  let p = await open('/#family'); await p.waitForFunction(() => window.OWL_TOPICS && window.OWL_DEBUG && OWL_DEBUG().fam.state === 'in');
  const T = await p.evaluate(() => Object.fromEntries(Object.entries(OWL_TOPICS).filter(x => Array.isArray(x[1])).map(([k, a]) => [k, a.map(t => t.id)])));
  const D = await p.evaluate(() => Object.fromEntries(Object.entries(OWL_PACKS ? OWL_PACKS.lessonIds : {})));
  let notes = 0, close = 0;
  for (const g of Object.keys(N)) for (const k of Object.keys(N[g])){ const t = R.topicFor(g, k); notes++; if (t !== k) close++; is(`${g}.${k} has a topic`, (T[g] || []).includes(t), t); is(`${g}.${k} has a lesson`, (D[g] || []).includes(t), t);
    if (!N[g][k].locked) is(`${g}.${k} link`, R.note(g, k).includes(`/?skill=${g}-${t}#family`)); }
  // 2. The link opens the lesson of that skill, on the page of the child in that grade.
  const ask = async (url, sid) => { const p = await open(url, sid), kid = p.locator('.whoask [data-w=kid]'); await p.waitForFunction(() => document.querySelector('.whoask') || document.querySelector('#practice.on .lsteps')); if (await kid.count()) await kid.click(); return p; };
  const lesson = async (url, sid, name, grade) => { const p = await ask(url, sid); await p.waitForSelector('#practice.on #app .lsteps'); const s = await p.evaluate(() => ({ t: document.getElementById('app').innerText, g: OWL_DEBUG().st.grade, k: OWL_DEBUG().st.kid, u: location.href })); is(url + ' opens ' + name, s.t.includes(name) && s.g === grade, s.t.slice(0, 200) + s.g); is(url + ' address is clean', !/skill=/.test(s.u), s.u); await p.context().close(); return s; };
  await sql("UPDATE kids SET picked = 1");
  const names = await p.evaluate(() => Object.fromEntries([['5', 'vol'], ['5', 'pv'], ['3', 'mult'], ['R5', 'theme'], ['S5', 'matter']].map(([k, t]) => [k + t, OWL_TOPICS[k].find(x => x.id === t).name])));
  await p.context().close();
  let r = await lesson('/?skill=5-vol#family', 'psid', names['5vol'], '5'); is('grade 5 goes to Maya', r.k === 'k_maya', r.k);
  r = await lesson('/?skill=3-mult#family', 'psid', names['3mult'], '3'); is('grade 3 goes to Leo', r.k === 'k_leo', r.k);
  await Promise.all([lesson('/?skill=5-pv#family', 'ksid', names['5pv'], '5'), lesson('/?skill=R5-theme#family', 'psid', names.R5theme, '5'), lesson('/?skill=S5-matter#family', 'ksid', names.S5matter, '5')]);
  p = await ask('/?skill=5#family'); await p.waitForSelector('#practice.on [data-topic]'); await p.context().close();
  p = await open('/?skill=7-pct#family'); await p.waitForSelector('.whoask'); let t = await p.locator('.whoask').innerText(); is('another grade is explained', /grade 7/.test(t) && /Maya/.test(t) && /Leo/.test(t), t); await p.context().close();
  // 3. From the note itself, with the header links.
  await Promise.all([['/owl-notes/grade-5-math/volume', 'psid', 'My kids Account Sign out'], ['/owl-notes/grade-5-math', 'psid', 'My kids Account Sign out'], ['/owl-notes/', 'psid', 'My kids Account Sign out'], ['/owl-notes/grade-5-math', 'ksid', 'My page Sign out']].map(async ([url, sid, want]) => {
    const p = await open(url, sid); await p.waitForSelector('#onacct'); const t = (await p.locator('#onacct').innerText()).replace(/\s+/g, ' '); is(url + ' header', t === want, t); await p.context().close(); }));
  p = await open('/owl-notes/grade-5-math', 'none'); await Promise.all([p.waitForResponse(r => r.url().endsWith('/api/me')), p.reload()]); await p.waitForTimeout(300); is('a visitor sees no account links', !await p.locator('#onacct').count()); await p.context().close();
  p = await open('/owl-notes/' + R.npath('5', 'vol').split('/owl-notes/')[1], 'psid', { width: 390, height: 800 }); await p.waitForSelector('#onacct'); is('fits a phone', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.screenshot({ path: '/tmp/note-phone.png' });
  await p.locator('a', { hasText: 'Practice this skill on Owlmark' }).click(); await p.waitForSelector('.whoask'); await p.locator('.whoask [data-w=kid]').click(); await p.waitForSelector('#practice.on #app .lsteps'); await p.screenshot({ path: '/tmp/note-lesson.png' }); await p.context().close();
  p = await open('/owl-notes/grade-5-math', 'psid', { width: 1300, height: 700 }); await p.waitForSelector('#onacct'); await p.screenshot({ path: '/tmp/note-wide.png' });
  await p.locator('#onacct button').click(); await p.waitForURL(B + '/'); is('signed out', (await p.evaluate(() => fetch('/api/me').then(r => r.status))) === 401);
  console.log(`${notes} notes, ${close} go to the closest topic, ${n} checks, ${bad ? bad + ' wrong' : 'all good'}`); await b.close(); process.exitCode = bad ? 1 : 0;
})().catch(e => { console.log('FAILED', e.message); process.exit(1); });
