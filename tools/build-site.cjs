/* Builds the published site: public/ -> dist/ (runs by itself before every deploy, see "build" in wrangler.jsonc).
   Why: public/items holds every question with its answer. Those files must never be published, because anyone could
   save them. So the published site gets
     dist/              everything in public/ except the question files; index.html loads engine.js in their place
     dist/engine.js     test rules, topic names, plans and drawings (no questions)
     dist/_bank/<secret>/<tier>/  the questions, one file per bank. The Worker never serves this folder to visitors: it
                        hands the questions out at /api/bank after checking the account (src/bank.js). The secret part
                        changes with the questions and is written only to src/bank-index.json, which the Worker reads.
   Tiers: guest (a small sample), free (signed in, no plan: a larger sample and the idea and one worked example per skill), full (paid plan).
   Nothing changes for whoever writes questions: add the file to public/items and a script tag to public/index.html.
   The build stops, and nothing is deployed, if a question would end up in a public file.
   Usage: node tools/build-site.cjs */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), PUB = path.join(ROOT, 'public'), OUT = path.join(ROOT, 'dist');
const GUEST_N = 60, FREE_N = 180, POOL_GUEST = 8, POOL_FREE = 24, NEXT_N = 24;
const stop = m => { console.error('BUILD STOPPED: ' + m); process.exit(1); };

/* ---------- 1. Run the question files the way a browser does ---------- */
const html = require('./home-faq.cjs')(fs.readFileSync(path.join(PUB, 'index.html'), 'utf8')), TAG = /<script src="(items\/[^"]+)"><\/script>\n?/g;
const files = [...html.matchAll(TAG)].map(m => m[1]);
if (files.length < 50) stop('the question files were not found in index.html');
const quiet = { log() {}, warn() {}, error() {}, info() {} };
const page = () => { const w = { console: quiet, document: { createElement: () => ({ style: {} }), addEventListener() {} } }; w.window = w; return vm.createContext(w); };
const W = page(), src = {}, fnKey = new Map();
const flat = x => JSON.stringify(x, (k, v) => typeof v === 'function' ? (fnKey.has(v) || fnKey.set(v, fnKey.size), 'fn' + fnKey.get(v)) : v) || '';
const nItems = w => Object.values(w.OWL_BANK || {}).reduce((n, b) => n + (b.items || []).length + Object.keys(b.passages || {}).length, 0)
  + (w.OWL_STATE ? Object.values(w.OWL_STATE.items).reduce((n, l) => n + l.length, 0) + Object.keys(w.OWL_STATE.passages).length : 0)
  + Object.values(w.OWL_LESSONS || {}).reduce((n, l) => n + Object.keys(l).length, 0);
// What the app calls while it runs: state test rules, plan calendar, topic matching, drawings.
const rules = w => { const S = w.OWL_STATE || {}, o = {};
  for (const k in S) if (!/^(items|passages)$/.test(k) && k[0] !== '_') o['s' + k] = flat(S[k]);
  for (const [n, k] of [['p', 'OWL_PLANS'], ['t', 'OWL_TOPICS'], ['f', 'OWL_FIGS']]) for (const x in w[k] || {}) if (typeof w[k][x] === 'function') o[n + x] = flat(w[k][x]);
  o.ref = flat(w.OWL_SCI_REF); o.geo = flat(w.OWL_GEO); return o; };
let engine = [], n0 = 0, r0 = {}; const loose = [];
for (const f of files) {
  src[f] = fs.readFileSync(path.join(PUB, f), 'utf8'); vm.runInContext(src[f], W, { filename: f });
  const n1 = nItems(W), r1 = rules(W), ch = Object.keys(r1).filter(k => r1[k] !== r0[k]);
  if (ch.length) { if (n1 === n0) engine.push(f); else loose.push([f, ch]); }
  n0 = n1; r0 = r1;
}
const B = W.OWL_BANK, ST = W.OWL_STATE, TP = W.OWL_TOPICS, CC = W.OWL_CCSS, PL = W.OWL_PLANS, LS = W.OWL_LESSONS;
// Saved answers, printed worksheets and "seen" lists name a question by its id, so two questions may not share one.
// Every question must have a key that can be right (2026-12-29: 238 two-part social studies questions had none, so each answer was marked wrong).
function badKey(it) {
  const t = it.type || 'mc', a = it.answer, c = it.choices, ok = j => Number.isInteger(j) && j >= 0;
  if (t === 'mc') return !(Array.isArray(c) && ok(a) && a < c.length);
  if (t === 'multi') return !(Array.isArray(c) && Array.isArray(a) && a.length && a.length < c.length && new Set(a).size === a.length && a.every(j => ok(j) && j < c.length));
  if (t === 'ebsr') return !(Array.isArray(it.parts) && it.parts.length === 2 && !it.parts.some(p => badKey(p)));
  if (t === 'drop') return !(Array.isArray(a) && a.length && a.every((v, i) => (Array.isArray(it.opts[0]) ? it.opts[i] || [] : it.opts).includes(v)));
  if (t === 'match') return !(Array.isArray(a) && a.length === it.rows.length && !(it.opts && a.some(v => !it.opts.includes(v))));
  if (t === 'drag') return !(Array.isArray(a) && a.some(ok) && a.every(v => (v === -1 || ok(v)) && v < it.bins.length)); // -1: this label stays out
  if (t === 'entry') return a === undefined || a === null || a === '' || Number.isNaN(a);
  return false;
}
{ const bad = []; for (const l of [...Object.values(B).map(b => b.items), ...Object.values(ST.items)]) for (const it of l || []) if (badKey(it)) bad.push(it.id);
  if (bad.length) stop(`${bad.length} questions have no right answer or a key that is not among the choices, for example ${bad.slice(0, 8).join(', ')}`); }
// A poem without poem: true shows as one run-on paragraph with a number. Line breaks inside a paragraph need poem: true, or a "## " heading of their own.
{ const bad = []; for (const k in B) for (const [id, p] of Object.entries(B[k].passages || {})) if (!p.poem && (p.paras || []).some(t => !String(t).trim() || (/\n.*\n/.test(t) && !/^•/.test(t)))) bad.push(`${k} ${id}`);
  if (bad.length) stop(`these passages have line breaks but no poem: true: ${bad.slice(0, 8).join(', ')}`); }
for (const k in B) { const ids = new Set(); for (const it of B[k].items) { if (ids.has(it.id)) stop(`two questions in bank ${k} have the id ${it.id}. Give one of them another id.`); ids.add(it.id); } }
// A topic without questions shows an empty practice set. The sweep looks at one state's topics only, so all of them are counted here.
for (const k in B) for (const t of Array.isArray(TP[k]) ? TP[k] : []) { const c = B[k].items.filter(it => TP.match(t, it)).length; if (c < 10) stop(`the topic "${t.name}" (${k}, ${t.id}) has only ${c} questions.`); }
// A question file may also define a drawing (a plain function): the function alone is copied. Anything else would need its file.
let extra = '';
for (const [f, ch] of loose) for (const k of ch) {
  if (k[0] !== 'f') stop(`${f} holds questions and also test rules (${k}). Move the rules to a file of their own.`);
  extra += `OWL_FIGS[${JSON.stringify(k.slice(1))}] = ${W.OWL_FIGS[k.slice(1)].toString()};\n`;
}

/* ---------- 2. Facts the app needs before any question is loaded ---------- */
const plain = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => typeof v !== 'function'));
// Indiana's IREAD for grade 2 is made from the GRADE 3 bank, which a second grader's page does not have, so it is written out here as a
// list of its own (found 2026-12-30: since the questions moved behind /api/bank that full test had 4 questions and not 38).
ST.items['IREAD-R2'] = ST.lazy.IREAD('R2'); if (ST.items['IREAD-R2'].length < 60) stop('the IREAD list for Indiana grade 2 is short');
const meta = {}, ccOn = [], catOf = {}, lessonIds = {}, lazyKeys = Object.keys(ST.lazy).filter(p => p !== 'IREAD');
for (const k in B) {
  const { items, passages, ...m } = B[k]; meta[k] = { ...m, items: [], ...(passages ? { passages: {} } : {}) };
  if (items.some(it => (it.align && it.align.CCSS) || (CC[k] && TP[k] && (t => t && CC[k][t.id])(TP[k].find(t => TP.match(t, it)))))) ccOn.push(k);
  const c = catOf[k] = {}; for (const it of items) { const a = it.align && (it.align['FL-BEST'] || it.align.BEST); if (a && !c[a]) c[a] = it.cat; }
}
for (const k in LS) lessonIds[k] = Object.keys(LS[k]);

/* ---------- 3. Samples: a fixed mix of every area, level and question type ---------- */
// Topic rules hold patterns (RegExp), which JSON would lose, so the engine's data is written as code.
const kind = v => Object.prototype.toString.call(v).slice(8, -1);
const code = v => { const t = kind(v); if (t === 'RegExp') return String(v); if (t === 'Array') return '[' + v.map(code).join(',') + ']';
  if (t === 'Object') return '{' + Object.keys(v).filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ':' + code(v[k])).join(',') + '}';
  if (v === undefined) return 'null'; if (['String', 'Number', 'Boolean', 'Null'].includes(t)) return JSON.stringify(v); return stop(`${t} in the topic data`); };
const hash = s => crypto.createHash('sha1').update('owl-sample-' + s).digest('hex');
const unitOf = it => it.psg ? [].concat(it.psg).join('+') : it.id;
if ((W.OWL_LV_MISS || []).length) stop(`items/zz-levels.js names questions that are not in the bank: ${W.OWL_LV_MISS.slice(0, 8).join(', ')}`);
// The five levels of a question. The rule is in src/levels.js, which stays on the server; the bank gets only its result (it.lv, see put()). A text
// counts as easy as the three easiest questions about it, because the free quick practice asks three about each.
const qLv = vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/levels.js'), 'utf8').replace(/^export /gm, '') + '\n;qLv', { URL });
const unitLv = l => { const a = l.map(qLv).sort((x, y) => x - y).slice(0, 3); return Math.round(a.reduce((m, x) => m + x, 0) / a.length); };
/* The free quick practice starts easy and climbs to hard, and a miss leads back (Nehal 2026-12-30), so a sample needs questions at every level.
   Before, thinking questions went first and most samples had almost nothing easy (Grade 5 reading: none). Of 12 places, 2 are extra easy,
   3 easy, 3 medium, 3 hard and 1 extra hard; the areas take turns inside each level. */
const LV_TURN = [2, 3, 4, 1, 2, 3, 4, 5, 2, 3, 4, 1];
function sample(items, n) {
  const units = {}; for (const it of items) (units[unitOf(it)] = units[unitOf(it)] || []).push(it);
  const groups = {}; for (const [u, l] of Object.entries(units)){ if (l.every(i => i.practice || i.topicOnly || i.explain || i.rsv || i.gap)) continue;
    const v = unitLv(l), g = groups[v] = groups[v] || {}, c = l[0].cat + '|' + ((l[0].type || 'mc') === 'mc' ? 'mc' : 'x'); (g[c] = g[c] || []).push(u); }
  // Inside a level and an area, thinking questions go first.
  const rank = u => units[u].some(i => i.think) ? 0 : 1;
  for (const v in groups) for (const c in groups[v]) groups[v][c].sort((a, b) => rank(a) - rank(b) || (hash(a) < hash(b) ? -1 : 1));
  // One question of a kind first: the same story with other numbers or names ("Mia has 7 nickels"), or the next one of a numbered series (2gen-words1-02), comes again only when nothing else is left.
  const same = u => units[u].length > 1 || units[u][0].psg ? u : /gen-\w*?-\d+$/.test(units[u][0].id) ? units[u][0].id.replace(/-\d+$/, '') : String(units[u][0].stem || '').replace(/<[^>]+>/g, ' ').replace(/[0-9][0-9,.\/]*/g, '#').replace(/\b[A-Z][a-z]+('s)?\b/g, 'N').toLowerCase().replace(/[^a-z#]+/g, ' ').trim().split(' ').slice(0, 9).join(' ');
  const ids = new Set(), took = new Set(), kinds = new Set(), at = {}; let left = n;
  const next = (v, again) => { const g = groups[v]; if (!g) return null; const cs = Object.keys(g).sort(); at[v] = at[v] || 0;
    for (let i = 0; i < cs.length; i++){ const u = g[cs[(at[v] + i) % cs.length]].find(x => !took.has(x) && (again || !kinds.has(same(x)))); if (u){ at[v] += i + 1; return u; } } return null; };
  for (const again of [false, true]) for (let dry = 0, i = 0; left > 0 && dry < LV_TURN.length; i++){
    const u = next(LV_TURN[i % LV_TURN.length], again); if (!u){ dry++; continue; }
    dry = 0; took.add(u); kinds.add(same(u)); units[u].forEach(it => ids.add(it.id)); left -= units[u].length; }
  return items.filter(it => ids.has(it.id));
}
const used = (items, all) => { const o = {}; for (const it of items) for (const p of [].concat(it.psg || [])) if (all[p]) o[p] = all[p]; return o; };

// The weekly email reads the names of skills from items/skills.json, which tools/skills-map.js makes from the topics. It must not fall behind.
{ const m = JSON.parse(fs.readFileSync(path.join(PUB, 'items/skills.json'), 'utf8')), old = [];
  for (const k in TP) if (Array.isArray(TP[k])) for (const t of TP[k]) if (!m.topics[k] || !m.topics[k][t.id]) old.push(k + ' ' + t.id);
  if (old.length) stop(`items/skills.json is out of date (${old.slice(0, 5).join(', ')}). Serve public/ on port 8811 and run node tools/skills-map.js`); }

/* ---------- 4. Write dist/ ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
const keep = new Set(['items/skills.json', 'items/owl-notes-data.js']); // names of skills, and the free Owl Notes
fs.cpSync(PUB, OUT, { recursive: true, filter: p => { const r = path.relative(PUB, p).split(path.sep).join('/'); return !r.startsWith('items/') || keep.has(r); } });
// Some practice questions use a passage that is kept with the state tests (the writing drafts): it travels with them.
const stateOnly = (k, q) => !(B[k].passages && B[k].passages[q]) && !!ST.passages[q];
// Every question gets its level here (lv 1 to 5), so that the rule itself never travels.
const withLv = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.map(x => { if (!x || !x.id || !x.type) return x; const { lh, ...o } = x; return { ...o, lv: qLv(x) }; }) : v]));
const put = (f, o0) => { const o = withLv(o0), p = path.join(OUT, '_bank', '_new', f), s = JSON.stringify(o, (k, v) => { if (!['String', 'Number', 'Boolean', 'Null', 'Undefined', 'Array', 'Object'].includes(kind(v)) || (typeof v === 'number' && !isFinite(v))) stop(`${kind(v)} inside the questions of ${f} (${k})`); return v; }); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); return s; };
const ver = crypto.createHash('sha1'), ORDER = ['K', '1', '2', '3', '4', '5', '6', '7', '8'];
for (const k in B) {
  // Bonus questions come from the next grade (math, app.js setup): a few easy and medium ones travel with this grade.
  const nx = /^[K0-9]$/.test(k) && B[ORDER[ORDER.indexOf(k) + 1]], full = !nx ? [] : nx.items.filter(i => !i.psg && !i.topicOnly && !i.gap && (i.diff || 2) <= 2);
  // Lessons come with a paid plan. A free account gets only what the skill card on a child's page shows its parent (skillCard in app.js):
  // the idea and one worked example. The steps, the other examples, the parts, the common mistakes and the questions come with the plan.
  const cards = l => Object.fromEntries(Object.entries(l).map(([id, L]) => { const w = [].concat(L.watch || [])[0], o = { card: true };
    for (const f of ['emoji', 'hook', 'about']) if (L[f] !== undefined) o[f] = L[f];
    return [id, { ...o, ...(w ? { watch: [w] } : L.ex ? { ex: L.ex } : {}) }]; }));
  const tier = (items, bonus, les) => ({ items, ...(B[k].passages ? { passages: les === 'full' ? B[k].passages : used(items, B[k].passages) } : {}), ...(items.some(i => [].concat(i.psg || []).some(q => stateOnly(k, q))) ? { shared: Object.fromEntries(Object.entries(used(items, ST.passages)).filter(([q]) => stateOnly(k, q))) } : {}), ...(bonus.length ? { nx: bonus } : {}), ...(les ? { lessons: les === 'full' ? LS[k] || {} : cards(LS[k] || {}) } : {}) });
  ver.update(put(`full/${k}.json`, tier(B[k].items, sample(full, NEXT_N * 4), 'full')));
  ver.update(put(`free/${k}.json`, tier(sample(B[k].items, FREE_N), sample(full, NEXT_N), 'free')));
  ver.update(put(`guest/${k}.json`, tier(sample(B[k].items, GUEST_N), sample(full, NEXT_N), '')));
  for (const t of ['full', 'free']) if (LS[k]) put(`${t}/les/${k}.json`, t === 'full' ? LS[k] : cards(LS[k])); // the page gets these, never the files above
}
// State-only questions: which lists each state's test uses. Lists the app works out from the bank itself (ST.lazy) are not stored.
const real = Object.keys(ST.items).filter(p => !lazyKeys.includes(p.slice(0, p.lastIndexOf('-')))), pools = {};
const SUBJ = { math: '', read: 'R', sci: 'S', soc: 'H', civ: 'V', socde: 'HD', socfl: 'HF', socga: 'HG', socin: 'HI', socky: 'HK', socla: 'HL', socmd: 'HM', socmi: 'HN', soctn: 'HT', socva: 'HV', socwi: 'HW' };
for (const code of Object.keys(ST.tests)) for (const s in SUBJ) for (const g of ORDER) {
  const T = ST.tests[code][s], k = SUBJ[s] + g; if (!T || !T.grades || !T.grades[g] || !B[k]) continue;
  const from = [code].concat(T.pools || []); let l = from.map(p => `${p}-${k}`).filter(p => real.includes(p));
  if (from.some(p => lazyKeys.includes(p))) l = [...new Set(l.concat(lazyNeeds(from, k)))];
  if (l.length) pools[`${code}|${k}`] = l;
}
// A worked-out list can itself read other state-only lists (Indiana's IREAD reads the phonics list): ask it.
function lazyNeeds(from, k) { const seen = new Set(), keepItems = ST.items;
  ST.items = new Proxy({ ...keepItems }, { get: (o, p) => { if (typeof p === 'string' && real.includes(p)) seen.add(p); return o[p]; } });
  try { for (const p of from) if (ST.lazy[p]) ST.lazy[p](k); } finally { ST.items = keepItems; }
  return [...seen]; }
// A test can also keep its own questions in a list by itself (window.OWL_CO_SCI[5], Colorado science). Every state's test is
// asked which lists it reads; each becomes a pool named "OWL_CO_SCI~5", which the app puts back in the same place.
const KNOWN = ['OWL_BANK', 'OWL_STATE', 'OWL_TOPICS', 'OWL_CCSS', 'OWL_PLANS', 'OWL_FIGS', 'OWL_LESSONS'], side = {};
const isList = l => Array.isArray(l) && l.length > 0 && l.every(i => i && typeof i === 'object' && i.id && i.stem);
let reads = new Set();
const own = Object.keys(W).filter(n => /^OWL_/.test(n) && !KNOWN.includes(n) && kind(W[n]) === 'Object').map(n => [n, W[n]]);
for (const [n, o] of own) W[n] = new Proxy(o, { get: (t, x) => { if (typeof x === 'string' && isList(t[x])) { side[`${n}~${x}`] = t[x]; reads.add(`${n}~${x}`); } return t[x]; } });
const eachTest = f => { for (const code of new Set(['FL', ...Object.keys(ST.tests)])) for (const s in SUBJ) for (const g of ORDER) if (B[SUBJ[s] + g]) f(code, s, g, `${code}|${SUBJ[s] + g}`); };
eachTest((code, s, g, at) => { reads = new Set(); ST.profile(code, s, g); if (reads.size) pools[at] = [...new Set((pools[at] || []).concat(...reads))]; });
for (const [n, o] of own) W[n] = o;
// A test may also borrow questions of another grade (P.extra). The browser has only the child's own grade, so every borrowed question must be in
// one of the lists above. Alabama's grade 6 science test lost its borrowed questions this way and came out short (found 2026-12-30).
eachTest((code, s, g, at) => { const P = ST.profile(code, s, g); if (!P || !P.extra || !P.extra.length) return;
  const lazy = lazyKeys.map(p => ST.items[`${p}-${SUBJ[s] + g}`] || []); // worked out in the browser
  const have = new Set(B[SUBJ[s] + g].items.concat(...lazy, ...(pools[at] || []).map(p => side[p] || ST.items[p] || [])).map(i => i.id)), gone = P.extra.filter(i => !have.has(i.id));
  if (gone.length) stop(`${code} ${s} grade ${g}: ${gone.length} borrowed questions never reach the browser (${gone[0].id})`); });
const everyPsg = Object.assign({}, ...Object.values(B).map(b => b.passages || {}), ST.passages);
for (const p in side) for (const [t, n] of [['full', 0], ['free', POOL_FREE], ['guest', POOL_GUEST]]) {
  const items = n ? sample(side[p], n) : side[p]; ver.update(put(`${t}/p/${p}.json`, { items, passages: used(items, everyPsg) })); }
for (const p of real) for (const [t, n] of [['full', 0], ['free', POOL_FREE], ['guest', POOL_GUEST]]) {
  const items = n ? sample(ST.items[p], n) : ST.items[p]; ver.update(put(`${t}/p/${p}.json`, { items, passages: used(items, ST.passages) })); }
// The sample above is the same for every state, so a state whose test takes only some of the questions (science tests made of
// sets, for example) could be left with a very short quick sample, or none (Nebraska and Oklahoma grade 8 science, found
// 2026-12-28). Such a state gets a small list of its own from the same bank, "TOP.NE-S8", so that a sample is full length and
// looks like that state's test. A plan has the whole bank already, so its list is empty.
// The list draws on the shared bank and on the state's own files (Indiana grade 6 science has only questions of its own).
const TOP_MIN = 20;
eachTest((code, s, g, at) => {
  const P = ST.profile(code, s, g), k = SUBJ[s] + g; if (!P) return;
  const on = i => !i.explain && !i.pt && !i.topicOnly && (P.onTest ? !!P.onTest(i, g) : !i.practice) && !(P.fullOnly && P.fullOnly(i)) && !!P.cats[P.cat(i, g)];
  const got = n => { const ids = new Set(sample(B[k].items, n).map(i => i.id)); for (const p of pools[at] || []) for (const i of sample(side[p] || ST.items[p] || [], n === GUEST_N ? POOL_GUEST : POOL_FREE)) ids.add(i.id); return ids; };
  const all = [...new Map(B[k].items.concat(P.extra || []).map(i => [i.id, i])).values()], tops = {};
  for (const [t, n] of [['guest', GUEST_N], ['free', FREE_N]]) {
    const ids = got(n); let left = TOP_MIN - all.filter(i => ids.has(i.id) && on(i)).length; if (left <= 0) continue;
    const units = {}; for (const it of all) if (on(it)) (units[unitOf(it)] = units[unitOf(it)] || []).push(it);
    const by = {}; for (const [u, l] of Object.entries(units)) if (l.length <= 10 && l.every(i => !ids.has(i.id))) (by[P.cat(l[0], g)] = by[P.cat(l[0], g)] || []).push(u);
    for (const c in by) by[c].sort((a, b) => hash(a) < hash(b) ? -1 : 1);
    const add = []; for (let i = 0, any = true; any && left > 0; i++) { any = false; for (const c of Object.keys(by).sort()) { const u = by[c][i]; if (!u || left <= 0) continue; any = true; add.push(...units[u]); left -= units[u].length; } }
    if (add.length) tops[t] = add;
  }
  // Nothing is published while a visitor or a free account would get a short quick sample in any state, grade or subject.
  const want = Math.min(10, P.sampleLen || 10);
  for (const [t, n] of [['guest', GUEST_N], ['free', FREE_N]]) { const ids = got(n); for (const i of tops[t] || []) ids.add(i.id);
    const have = all.filter(i => ids.has(i.id) && on(i)).length; if (have < want) stop(`the ${t === 'guest' ? "visitor's" : "free account's"} quick sample for ${code} ${s} grade ${g} has ${have} questions, and it needs at least ${want}`); }
  if (!Object.keys(tops).length) return;
  const name = `TOP.${code}-${k}`; pools[at] = (pools[at] || []).concat(name);
  for (const t of ['full', 'free', 'guest']) { const items = tops[t] || []; ver.update(put(`${t}/p/${name}.json`, { items, passages: used(items, everyPsg) })); }
});
const sum = ver.digest('hex'), v = sum.slice(0, 12), dir = crypto.createHash('sha256').update('owl-bank-folder-' + sum).digest('hex').slice(0, 40);
fs.renameSync(path.join(OUT, '_bank', '_new'), path.join(OUT, '_bank', dir));
// (src/bank-index.json is written below, when the engine is known)

// Many states share one plan: it is written once, and "same" names the other states that use it.
const plans = plain(PL), same = {}, seenPlan = {};
for (const k of Object.keys(plans)) { const j = JSON.stringify(plans[k]); if (seenPlan[j]) { same[k] = seenPlan[j]; delete plans[k]; } else seenPlan[j] = k; }
const data = { meta, topics: plain(TP), ccss: plain(CC), plans, same };
const eng = `/* Built by tools/build-site.cjs. Test rules, topic names and drawings; the questions come from /api/bank. */
window.OWL_PACKS = ${JSON.stringify({ v, ccOn, catOf, lessonIds, pools })};
window.OWL_DATA = ${code(data)};
window.OWL_BANK = OWL_DATA.meta; window.OWL_TOPICS = {}; window.OWL_CCSS = {}; window.OWL_PLANS = {}; window.OWL_FIGS = {}; window.OWL_LESSONS = {};
Object.assign(OWL_TOPICS, OWL_DATA.topics); Object.assign(OWL_CCSS, OWL_DATA.ccss);
${engine.map(f => `/* ${f} */\n${src[f]}`).join('\n')}
${extra}Object.assign(OWL_TOPICS, OWL_DATA.topics); Object.assign(OWL_CCSS, OWL_DATA.ccss); Object.assign(OWL_PLANS, OWL_DATA.plans); for (const k in OWL_DATA.same) OWL_PLANS[k] = OWL_PLANS[OWL_DATA.same[k]];
OWL_STATE.items = {}; delete window.OWL_DATA;
`;
const SH = require('./shrink.cjs'), engOut = SH.js(eng);
// The picking code runs on our server only (src/pick.js): the same engine, the parts of app.js that both sides need, and src/pick-rules.js.
const pickSrc = require('./pick-src.cjs').worker(engOut), e = crypto.createHash('sha1').update(pickSrc).digest('hex').slice(0, 8);
fs.writeFileSync(path.join(ROOT, 'src', 'pick-engine.js'), pickSrc); fs.writeFileSync(path.join(ROOT, 'src', 'bank-index.json'), JSON.stringify({ v, e, dir, banks: Object.keys(B), pools }));
fs.writeFileSync(path.join(OUT, 'engine.js'), engOut);
fs.writeFileSync(path.join(OUT, 'app.js'), SH.js(fs.readFileSync(path.join(PUB, 'app.js'), 'utf8'), true)); fs.writeFileSync(path.join(OUT, 'owl-notes.js'), SH.js(fs.readFileSync(path.join(PUB, 'owl-notes.js'), 'utf8')));
let first = true;
fs.writeFileSync(path.join(OUT, 'index.html'), SH.html(html).replace(TAG, () => first ? (first = false, '<script src="engine.js"></script>\n') : ''));

for (const k in B) for (const it of B[k].items) for (const q of [].concat(it.psg || [])) if (!(B[k].passages && B[k].passages[q]) && !ST.passages[q]) stop(`${it.id} has no passage (${q})`);

// Short addresses for the app's links to a topic's Owl Note (/owl-notes/to/7-pct), so that the note opens at once. The app knows topic ids, not the
// names in the addresses. Cloudflare reads at most 2,000 of these lines.
{ const f = path.join(OUT, '_redirects'), D = path.join(OUT, 'owl-notes'), to = [];
  for (const g of fs.readdirSync(D).filter(x => x !== 'data' && fs.statSync(path.join(D, x)).isDirectory())) for (const n of fs.readdirSync(path.join(D, g)).filter(x => x.endsWith('.html'))) {
    const m = /<body data-g="([^"]+)" data-k="([^"]+)"/.exec(fs.readFileSync(path.join(D, g, n), 'utf8')); if (m) to.push(`/owl-notes/to/${m[1]}-${m[2]} /owl-notes/${g}/${n.slice(0, -5)} 302`); }
  const s = fs.readFileSync(f, 'utf8').trimEnd() + '\n' + to.join('\n') + '\n', L = s.split('\n').filter(x => x && x[0] !== '#');
  if (!to.length || new Set(L.map(x => x.split(' ')[0])).size !== L.length) stop('the short addresses of the Owl Notes are missing or double');
  if (L.length > 2000) stop(`_redirects has ${L.length} lines, Cloudflare reads 2,000`);
  fs.writeFileSync(f, s); }

/* ---------- 5. Checks: the engine runs, and no question is in a public file ---------- */
const E = page(); try { vm.runInContext(engOut, E, { filename: 'engine.js' }); } catch (e) { stop('engine.js does not run: ' + e.stack); }
if (nItems(E)) stop('engine.js holds questions, passages or lessons');
for (const [n, k] of [['topics', 'OWL_TOPICS'], ['plans', 'OWL_PLANS'], ['drawings', 'OWL_FIGS'], ['state tests', 'OWL_STATE'], ['standards', 'OWL_CCSS']]) {
  const a = Object.keys(k === 'OWL_STATE' ? W[k].tests : W[k]).sort().join(), b = Object.keys(k === 'OWL_STATE' ? E[k].tests : E[k]).sort().join(); if (a !== b) stop(`${n} are missing in engine.js`); }
// Every picture must come out of engine.js exactly as it does from the source files (until 2027-01-02, the maps of the United States were empty on the site:
// the file with their shapes holds no drawing of its own, so it was left out).
{ const seen = new Set(), bad = [], none = [], help = new Proxy({}, { get: (t, x) => (...a) => `<${String(x)} ${a.map(v => v && typeof v === 'object' ? JSON.stringify(v) : v).join(' ')}>` });
  const walk = (o, id, d) => { if (!o || typeof o !== 'object' || d > 9) return;
    if (typeof o.k === 'string' && typeof W.OWL_FIGS[o.k] === 'function') { const s = JSON.stringify(o); if (seen.has(s)) return; seen.add(s);
      const draw = w => { try { return String(w.OWL_FIGS[o.k](JSON.parse(s), help)); } catch (e) { return 'error'; } }, a = draw(W); if (a === 'error') none.push(`${id} (${o.k})`); else if (a !== draw(E)) bad.push(`${id} (${o.k})`); }
    for (const x in o) walk(o[x], typeof o.id === 'string' ? o.id : id || x, d + 1); };
  for (const k in B) walk(B[k].items, k, 0); walk(ST.items, 'state', 0); for (const k in LS) walk(LS[k], '', 0);
  if (bad.length) stop(`${bad.length} pictures look different with engine.js, for example ${bad.slice(0, 5).join(', ')}. A file that they need is missing in the engine.`);
  if (none.length > seen.size / 20) stop(`${none.length} pictures could not be compared, for example ${none.slice(0, 5).join(', ')}`);
  console.log(`${seen.size - none.length} pictures are the same with engine.js, ${none.length} not compared ${none.slice(0, 3).join(', ')}`); }
// Each state's test must find the same questions of its own as it does straight from public/.
for (const k in B) { E.OWL_BANK[k].items = B[k].items; E.OWL_BANK[k].passages = B[k].passages; } E.OWL_STATE.passages = ST.passages;
eachTest((code, s, g, at) => {
  E.OWL_STATE.items = {}; for (const p in side) { const [n, x] = p.split('~'); if (E[n]) delete E[n][x]; }
  for (const p of (pools[at] || []).filter(p => !p.startsWith('TOP.'))) { const [n, x] = p.split('~'); if (x) (E[n] = E[n] || {})[x] = side[p]; else E.OWL_STATE.items[p] = ST.items[p]; }
  const of = w => { const q = w.OWL_STATE.profile(code, s, g); return q ? [q.key, q.test, q.len, ...(q.extra || []).map(i => i.id)].join() : ''; };
  if (of(W) !== of(E)) stop(`the ${code} ${s} grade ${g} test does not find its own questions. Keep them in OWL_STATE.items or in a list like window.OWL_CO_SCI[5].`);
});
// Every run of 14 words in the public files is compared with every question, explanation and passage.
const norm = s => (String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/\\[nt]/g, ' ').toLowerCase().match(/[a-z0-9]+/g) || []), RUN = 14;
const runs = f => { const o = new Set(), w = norm(fs.readFileSync(path.join(OUT, f), 'utf8')); for (let i = 0; i + RUN <= w.length; i++) o.add(w.slice(i, i + RUN).join(' ')); return o; };
// The app's own hints share general advice with explanations ("line up the numbers by place"), so there only the question itself counts.
const E1 = runs('engine.js'), A1 = new Set([...runs('app.js'), ...runs('index.html')]), left = [];
const seenIn = (t, pub = E1) => { const w = norm(t); for (let i = 0; i + RUN <= w.length; i++) { const r = w.slice(i, i + RUN).join(' '); if (pub.has(r)) return r; } return ''; };
const all = Object.values(B).flatMap(b => b.items).concat(real.flatMap(p => ST.items[p]), Object.values(side).flat());
// Words that several questions share are a pattern ("answer Part A, then Part B"), not a question.
const often = new Map(); for (const it of all) for (const r of new Set([it.stem, it.why].flatMap(t => { const w = norm(t); return w.map((_, i) => w.slice(i, i + RUN)).filter(x => x.length === RUN).map(x => x.join(' ')); }))) if (E1.has(r) || A1.has(r)) often.set(r, (often.get(r) || 0) + 1);
for (const [r, n] of often) if (n > 2) { E1.delete(r); A1.delete(r); }
for (const it of all) { const r = seenIn(it.stem) || seenIn(it.why) || seenIn(it.stem, A1); if (r) left.push(`${it.id} ("${r}")`); }
for (const o of Object.values(B).map(b => b.passages).concat(ST.passages)) for (const [id, x] of Object.entries(o || {})) { const r = [].concat(x.paras || []).map(q => seenIn(typeof q === 'string' ? q : JSON.stringify(q))).find(Boolean); if (r) left.push(`${id} ("${r}")`); }
if (left.length) stop(`${left.length} questions or passages are in a public file, for example ${left.slice(0, 12).join(', ')}`);
// Real "last changed" dates in the sitemap (see tools/sitemap.cjs).
{ const SM = require('./sitemap.cjs'), U = 'https://owlmarkapp.com', ps = fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8').match(/<loc>[^<]*/g).map(s => s.slice(5 + U.length));
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), SM.xml(U, ps, SM.dates(PUB, ps))); }
if (['engine.js', 'index.html'].some(f => fs.readFileSync(path.join(OUT, f), 'utf8').includes(dir))) stop('the secret folder name is in a public file');
if (fs.readdirSync(path.join(OUT, 'items')).some(f => !keep.has('items/' + f))) stop('a question file is still in dist/items');
console.log(`dist/ ready: ${Object.keys(B).length} banks, ${all.length} questions behind /api/bank, engine ${Math.round(engOut.length / 1024)} KB${SH.on ? '' : ' (NOT shrunk)'} from ${engine.length} of ${files.length} files, version ${v}`);
