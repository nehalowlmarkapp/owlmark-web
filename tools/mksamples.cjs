/* Collects the sample questions shown on the grade-level state pages into tools/state-samples.json.
   It opens the app itself for each state, grade and subject (node tools/local-server.mjs 8811 static first), so every sample is a
   question that is really on that state's practice test, with that state's category names. Then run tools/mkstate.cjs.
     node tools/mkstate.cjs --list > /tmp/list.json && node tools/mksamples.cjs /tmp/list.json
   Run node tools/build-site.cjs first: samples are taken first from the questions that a free account can see, so these public pages
   give away very little that belongs to a plan (science: at most 4 questions of a topic are ever shown). Each question or passage is used on as few pages as possible, because Google leaves out pages
   that look like copies of each other (Search Console, 2026-12-29: 21 science pages and 82 reading pages "crawled, not indexed"). */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'state-samples.json'), list = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), out = process.argv.includes('--merge') && fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {}, PAR = 4;
const DIST = path.join(__dirname, '../dist/_bank'), BD = fs.readdirSync(DIST).find(d => d !== '_new'), freeOf = k => { const f = path.join(DIST, BD, 'free', k + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).items.map(i => i.id) : []; }, FREE = {}, USE = {};
const pick = ([key, n, free, use]) => {
  const isFree = new Set(free), used = id => use[id] || 0;
  const D = { ...OWL_DEBUG(), ...OWL_ALL() }, pr = D.prof || null, hash = s => { let h = 7; for (const c of s) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0; return h >>> 0; };
  const sci = key.endsWith('-sci');
  if (sci ? !pr || D.st.subject !== 'sci' || (pr.key !== key.split('-')[0] && pr.key !== 'SCI') : pr && pr.key !== key.split('-')[0]) return null;
  const plain = v => typeof v === 'string' && !/[<>]/.test(v);
  const usable = onTest => Object.values(D.byId).filter(it => (pr && onTest ? it.onT && !it.topicOnly : !it.practice) && !it.fig && !it.say && !it.psg && !it.explain && !it.eqn && !it.rule && !it.expr && !it.frac && !it.points
    && (it.type === 'mc' ? Array.isArray(it.choices) && it.choices.every(plain) && Number.isInteger(it.answer) : it.type === 'entry' && ['string', 'number'].includes(typeof it.answer))
    && plain(it.stem) && it.stem.length >= 50 && it.stem.length <= 420 && plain(it.why) && it.why.length > 80 && !/table|graph|shown|picture|diagram|below|above|model/i.test(it.stem))
    .sort((a, b) => hash(key + a.id) - hash(key + b.id));
  // Science tests made only of investigation sets (Massachusetts, Maryland) have no stand-alone questions to show, so
  // their samples come from the same grade's practice by topic. The page says "from the grade N practice", which is true.
  let pool = usable(true); if (sci && pool.length < 4) pool = usable(false);
  const names = pr && pr.cats || {}, q = [], ids = [], skills = new Set(), per = {}, want = [1, 2, 2, 3, 3, 4];
  const show = it => ({ cat: names[it.cat] || '', stem: it.stem, choices: it.type === 'mc' ? it.choices : null, ans: it.type === 'mc' ? 'ABCDEF'[it.answer] + '. ' + it.choices[it.answer] : String(it.answer), why: it.why });
  let topics, cats = [...new Set(pool.map(i => i.cat))];
  const OPEN = 4; // science: a topic with fewer free questions than this opens the same few more for every state's page, never others
  if (sci) { // one question from each of n topics that this state teaches in this grade, taking turns between the areas of science
    const core = D.topicsCore(), okIds = new Set(usable(false).map(i => i.id)); topics = core.map(t => ({ id: t.id, name: t.name, ng: t.ng || 0 }));
    const C = core.map(t => { const a = D.topicPool(t).filter(i => okIds.has(i.id)).sort((x, y) => isFree.has(y.id) - isFree.has(x.id) || hash('open' + x.id) - hash('open' + y.id));
      return { t, area: t.area || (a[0] || {}).cat, a, free: a.slice(0, Math.max(OPEN, a.filter(i => isFree.has(i.id)).length)) }; }).filter(c => c.a.length), low = c => Math.min(...(c.free.length ? c.free : c.a).map(i => used(i.id)));
    C.sort((a, b) => !!b.free.length - !!a.free.length || low(a) - low(b) || hash(key + a.t.id) - hash(key + b.t.id));
    while (q.length < n && C.length) { const last = q.length ? per.last : '', best = C[0].free.length ? low(C[0]) : 0, j = Math.max(0, C.findIndex(c => c.area !== last && c.free.length && low(c) <= best + 2)), c = C.splice(j, 1)[0], d = want[q.length % want.length];
      const it = (c.free.length ? c.free : c.a).filter(i => !ids.includes(i.id)).sort((a, b) => used(a.id) - used(b.id) || Math.abs((a.diff || 2) - d) - Math.abs((b.diff || 2) - d) || hash(key + a.id) - hash(key + b.id))[0];
      if (!it) continue; per.last = c.area; ids.push(it.id); q.push({ ...show(it), cat: c.t.name }); }
    cats = [];
  }
  for (let i = 0; q.length < n && i < n * 4; i++){
    const c = cats.length ? cats[i % cats.length] : null, d = want[q.length % want.length];
    const it = pool.filter(x => x.cat === c && !skills.has(x.skill || x.align && x.align['FL-BEST'] || x.id)).sort((a, b) => Math.abs((a.diff || 2) - d) - Math.abs((b.diff || 2) - d))[0];
    if (!it) continue; skills.add(it.skill || it.align && it.align['FL-BEST'] || it.id); per[c] = 1;
    ids.push(it.id); q.push(show(it));
  }
  // Reading: one short passage with three of its questions first, then standalone questions.
  let psg = null;
  if (key.endsWith('-read')){
    const B = window.OWL_BANK['R' + key.split('-')[1]], P = { ...((window.OWL_STATE && window.OWL_STATE.passages) || {}), ...(B && B.passages || {}) };
    const qs = Object.values(D.byId).filter(it => (pr ? it.onT && !it.topicOnly : !it.practice) && typeof it.psg === 'string' && it.type === 'mc' && !it.fig && it.cat !== 'listen' && Array.isArray(it.choices) && it.choices.every(plain) && plain(it.stem) && plain(it.why));
    const by = {}; qs.forEach(it => (by[it.psg] = by[it.psg] || []).push(it));
    const ok = Object.keys(by).filter(k => { const x = P[k]; if (!x || !x.title || !Array.isArray(x.paras) || !x.paras.every(plain) || x.listen || x.audio || by[k].length < 3) return false; const w = x.paras.join(' ').split(/\s+/).length; return w >= 90 && w <= 480; })
      .sort((a, b) => by[b].some(i => isFree.has(i.id)) - by[a].some(i => isFree.has(i.id)) || used('p:' + a) - used('p:' + b) || hash(key + a) - hash(key + b));
    if (ok.length){ const k = ok[0], x = P[k]; ids.push('p:' + k); psg = { title: x.title, by: plain(x.by) ? x.by : '', paras: x.paras };
      const three = by[k].sort((a, b) => (a.diff || 2) - (b.diff || 2)).filter((it, i, arr) => i === 0 || i === Math.floor(arr.length / 2) || i === arr.length - 1).slice(0, 3);
      q.unshift(...three.map(it => ({ cat: names[it.cat] || '', stem: it.stem, choices: it.choices, ans: 'ABCDEF'[it.answer] + '. ' + it.choices[it.answer], why: it.why, p: 1 }))); q.length = Math.min(q.length, 4); }
  }
  // Science pages take their test facts from the app too (mkstate.cjs does not load the science profiles).
  const facts = sci ? { test: pr.test, short: pr.short, len: pr.len, minutes: pr.minutes || 0, timeNote: pr.timeNote || '', general: !!pr.general, about: typeof pr.about === 'function' ? pr.about.call(pr, D.st.grade, pr) : pr.about || '' } : undefined;
  return { ids, topics, band: sci && !!(window.OWL_SCI_BAND || {})[`S${key.split('-')[1]}~${key.split('-')[0]}`] || undefined, psg, cats: pr ? pr.cats : null, mix: pr ? pr.mix : null, tips: pr ? pr.tips : null, note: pr ? pr.note : null, q, facts };
};
(async () => {
  const b = await chromium.launch(); let i = 0;
  await Promise.all(Array.from({ length: PAR }, async () => {
    const p = await b.newPage();
    while (i < list.length){
      const [st, g, s] = list[i++], key = `${st}-${g}-${s}`;
      try { await p.goto(`${process.env.OWL_BASE || 'http://localhost:8811'}/?state=${st}&grade=${g}&subject=${s}#practice`); await p.waitForFunction(() => window.OWL_ALL && Object.keys(OWL_ALL().byId).length > 50, null, { timeout: 20000 });
        const bk = (s === 'sci' ? 'S' : s === 'read' ? 'R' : '') + g, free = FREE[bk] = FREE[bk] || freeOf(bk);
        const r = await p.evaluate(pick, [key, s === 'read' ? 4 : 5, free, USE]); if (r) { r.ids.forEach(id => { USE[id] = (USE[id] || 0) + 1; }); r.paid = r.ids.filter(id => !id.startsWith('p:') && !free.includes(id)).length; delete r.ids; out[key] = r; } else console.log('skip', key); }
      catch (e) { console.log('fail', key, e.message.slice(0, 80)); }
    }
  }));
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'state-samples.json'), JSON.stringify(out));
  const n = Object.values(out).map(x => x.q.length); console.log(Object.keys(out).length + ' pages, samples min ' + Math.min(...n) + ', pages with fewer than 3: ' + n.filter(x => x < 3).length);
})();
