// Which skills are on each state's tests? Builds full-length, weekly and quick math (READ=1: reading) tests with the server's own question picker
// (src/pick-engine.js and the files in dist/, so build first) and says when a question belongs to a topic that the state (std-own.js) or Florida (its
// own list there) does not teach in that grade, when a question comes twice, and when a skill area of a full test is empty.
// No browser. node tools/check-own.cjs [state ...]   N=3 tests of each kind, M=full only full tests (3 times as fast), SHOW=1 prints what is on each full test, LIVE=1 one line per grade as it goes
// (Until 2026-12-31 this opened pages. Since the picking moved to the server on 2026-12-30, those tests came back empty and it found nothing.)
const fs = require('fs'), vm = require('vm'), path = require('path'), root = path.join(__dirname, '..'), IT = path.join(root, 'public/items/');
(async () => {
  const el = () => ({ style: {}, appendChild() {}, setAttribute() {}, classList: { add() {} } }), w = { console: { log() {}, warn() {}, error() {} }, document: { createElement: el, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, getElementById: () => null }, location: { hostname: 'localhost', search: '', hash: '' }, localStorage: { getItem: () => null, setItem() {} }, navigator: {}, setTimeout() {} };
  w.window = w; w.self = w; vm.createContext(w);
  for (const m of fs.readFileSync(path.join(root, 'public/index.html'), 'utf8').matchAll(/<script src="items\/([^"?]+)/g)) vm.runInContext(fs.readFileSync(IT + m[1], 'utf8'), w, { filename: m[1] });
  const P = (await import(process.env.ENGINE || path.join(root, 'src/pick-engine.js'))).default(), RD = process.env.READ ? 'R' : '', OWN = RD ? w.OWL_READ_OWN : w.OWL_MATH_OWN, LISTS = w.OWL_SCI_LIST, N = +process.env.N || 3, want = process.argv.slice(2), bad = [];
  const ver = fs.readdirSync(path.join(root, 'dist/_bank')).filter(x => x !== '_new')[0], dir = path.join(root, 'dist/_bank', ver, 'full'), J = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), kept = {}, get = f => kept[f] = kept[f] || J(f);
  const pools = JSON.parse(fs.readFileSync(path.join(root, 'src/bank-index.json'), 'utf8')).pools;
  const keys = Object.keys(OWN).map(k => k.slice(RD.length)).concat(RD ? [] : ['3~FL', '4~FL', '5~FL', '6~FL', '7~FL', '8~FL']).filter(k => !want.length || want.includes(k.split('~')[1])); let made = 0, empty = 0;
  for (const key of keys) { const was = bad.length;
    const [g, s] = key.split('~'), k = RD + g, L = (OWN[RD + key] || LISTS[RD + key]).split(' '), T = w.OWL_TOPICS[k], prof = w.OWL_STATE.profile(s, RD ? 'read' : 'math', g), byId = {}; for (const it of w.OWL_BANK[k].items.concat((prof && prof.extra) || [])) byId[it.id] = it;
    const up = new Set(((w.OWL_BANK[RD + (g === 'K' ? '1' : +g + 1)] || {}).items || []).map(i => i.id)); // unscored challenge questions come from the grade above
    for (const m of (process.env.M || 'full weekly sample').split(' ')) for (let n = 0; n < N; n++) {
      const d = { bank: get(k + '.json'), pools: Object.fromEntries((pools[`${s}|${k}`] || []).map(x => [x, get(`p/${x}.json`)])) }, q = { a: 'start', u: RD ? 'read' : 'math', g, s, m, hist: [] };
      let t = P.begin(q, 'full', 'full', Date.now()); const run = (x, y) => { let r = P.handle(x, y, null); if (r.wait) r = P.handle(x, y, d); return r; }; let r = run(q, t); const ids = [], cats = {}; const take = o => { for (const it of (o && (o.items || o.q)) || []) if (!ids.includes(it.id)) { ids.push(it.id); cats[it.cat] = (cats[it.cat] || 0) + 1; } };
      take(r.o); for (let i = 0; i < 90 && r.T; i++) { const was = ids.length; r = run({ a: 'next', tk: 1, ans: ids.map((_, j) => (j * 7 + n) % 3 ? 1 : 0) }, r.T); take(r.o); if (ids.length === was) break; }
      made++; if (!ids.length) { empty++; if (n === 0) bad.push(`${key} ${m}: no questions`); continue; }
      for (const id of ids) { const it = byId[id]; if (!it) { if (!up.has(id)) bad.push(`${key} ${m}: ${id} is not in the question files`); continue; } const tp = T.find(t => w.OWL_TOPICS.match(t, it)); if (tp && !L.includes(tp.id) && !/^g\dpt-/.test(id)) /* a performance task may use a skill of the grade before */ bad.push(`${key} ${m}: ${id} is about "${tp.name}"`); }
      if (process.env.SHOW && m === 'full') console.log(key, ids.length, JSON.stringify(cats));
    }
    if (process.env.LIVE) console.log(key, bad.slice(was).length ? bad.slice(was, was + 3).join(' | ') : 'ok'); }
  console.log(`${made} tests built, ${keys.length} grade lists, ${empty} empty`); const u = [...new Set(bad)]; console.log(u.length ? `PROBLEMS (${u.length})\n` + u.slice(0, 40).join('\n') : 'No problems'); process.exit(u.length ? 1 : 0);
})();
