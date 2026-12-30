/* Middle school science topics for every grade from 6 to 8 (2026-12-29). Holds no questions of its own.
   States do not agree on the year: one teaches forces in grade 6, another one in grade 8, and in many states each school district
   chooses. So grade 6 also gets the topics that we first wrote for grades 7 and 8, grade 7 gets those of grades 6 and 8, and
   grade 8 gets the new pool topics (it already reviews grades 6 and 7, see s8e.js). A copy has the flag pool, so it is used in topic practice
   and in a state's own practice test (ownTest in state-sci.js) and never changes the state tests we already have.
   ng = the grade that owns the topic's Owl Note, for the link on the lesson page (app.js, owlNoteAt).
   Loaded after all grade 6 to 8 science files and before _tidy.js. */
{
const B = window.OWL_BANK, TP = window.OWL_TOPICS, LS = window.OWL_LESSONS;
const own8 = TP.S8.filter(t => !/ review: /.test(t.name)), SRC = { 6: [...TP.S6], 7: [...TP.S7], 8: own8 };
// Flags that tie a question to one state's test, or to a full-length test, mean nothing in another grade.
const DROP = ['nc', 'oh', 'ok', 'pa', 'tn', 'ut', 'va', 'wi', 'ga', 'ms', 'mo', 'md', 'pe', 'fl', 'nat', 'rev', 'sample', 'home', 'also'];
const SOLO = 16, SETS = 3; // of each topic: every thinking question, every easy one, up to 16 others and up to 3 investigation sets
const mix = id => { let x = 7; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
const pickOf = (from, t) => { const all = B['S' + from].items, eng = t.id === 'engineer' || t.id === 'systems', m = all.filter(i => !i.rev && (!i.ma || (eng && (i.think || i.one || i.more || i.diff === 1) && !i.psg)) && !i.ok && !i.ut && !i.pt && (!i.form || (eng && (i.think || i.one || i.more || i.diff === 1) && !i.psg)) && !i.fixed && TP.match(t, i));
  const solo = m.filter(i => !i.psg && i.type !== 'write'), th = solo.filter(i => i.think), ez = solo.filter(i => !i.think && (i.one || i.more || i.diff === 1)), rest = solo.filter(i => !i.think && !i.one && !i.more && i.diff !== 1).sort((a, b) => (b.diff || 2) - (a.diff || 2) || mix(a.id) - mix(b.id)).slice(0, SOLO);
  const by = new Map(); for (const i of all) if (typeof i.psg === 'string') (by.get(i.psg) || by.set(i.psg, []).get(i.psg)).push(i);
  const sets = [...by.values()].filter(l => l.length >= 4 && l.every(i => m.includes(i))).sort((a, b) => mix(a[0].psg) - mix(b[0].psg)).slice(0, SETS);
  return th.concat(ez, rest, ...sets); };
for (const k of ['S6', 'S7', 'S8']) for (const t of TP[k]) { const n = {}; for (const i of B[k].items) if (TP.match(t, i)) n[i.cat] = (n[i.cat] || 0) + 1; t.area = Object.keys(n).sort((a, b) => n[b] - n[a])[0]; } // for the headings on the practice page
const PICK = {}; for (const g of [6, 7, 8]) PICK[g] = SRC[g].map(t => [t, pickOf(g, t)]);
for (const to of [6, 7, 8]) for (const from of [6, 7, 8]) { if (to === from) continue;
  const K = 'S' + to, F = 'S' + from, seen = new Set(B[K].items.filter(i => i.rev === from).map(i => i.id.replace(/^s8-r/, ''))); // _sthink.js already copied these
  for (const [t, items] of PICK[from]) {
    const have = TP[K].find(x => x.id === t.id); if (have) { have.ng = from; continue; } // grade 8 has these as reviews
    TP[K].push({ ...t, codes: [...t.codes], home: 'POOL', ng: from }); if (LS[F][t.id]) LS[K][t.id] = LS[F][t.id];
    for (const it of items) { if (seen.has(it.id)) continue; seen.add(it.id); const c = JSON.parse(JSON.stringify(it)); DROP.forEach(k => { delete c[k]; }); if (c.ma) { delete c.ma; delete c.form; } // the harder engineering questions were written for Massachusetts, but they fit every state that opens these two topics
      B[K].items.push({ ...c, id: `s${to}-x${it.id}`, pool: true }); if (it.psg && B[F].passages[it.psg]) (B[K].passages = B[K].passages || {})[it.psg] = B[F].passages[it.psg]; } }
}
}
