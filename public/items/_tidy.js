/* Loaded last, after every question file. Sorts each grade's math questions by how much thinking they ask for (Nehal, 2026-12-28:
   testers in Kindergarten and grade 5 found practice too easy, and the older questions "keep popping up in bunch").
   No question is changed or deleted. Two marks are added, and the app reads them when it picks questions:
     one: 1   a warm-up: one step, such as "4 + 3 = ?" or "How many quarts are in 2 gallons?". A practice set has at most 2,
              and more only for a child who needs the basics.
     rsv: 1   the reserve: one more copy of a question we already ask with other names or numbers. The best few of each kind stay in
              front. The others are used only by a child who needs more basic practice or has finished the rest of a skill, and
              never in a full-length test.
   A warm-up that was labelled hard (diff 3 or 4) is labelled medium.
   Which banks are sorted is listed in DO; a bank joins when its new thinking questions are ready. */
(() => {
  const DO = ['K', '1', '2', '3', '4', '5', '6', '7', '8'];
  const text = x => String(x || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const REASON = /\bnot\b|\bwhy\b|explain|mistake|error|wrong|\bcorrect\b|which (statement|question|story|equation|expression|number sentence)|always|greatest possible|least possible|at least|missing|without|how can you|how do you know|compare|same (number|value|amount)|estimate/i;
  // The number of steps in the written solution that work something out.
  const worked = it => text(it.why).split(/\bWhy\b|\bCheck\b/)[0].split(/Step \d+:/).slice(1).filter(s => /=/.test(s)).length;
  const isOne = (it, k2) => {
    const t = it.type || 'mc'; if (it.md || it.think || it.psg || it.explain || it.pt || (t !== 'mc' && t !== 'entry')) return false;
    const s = text(it.stem), n = s.split(' ').length, sents = (s.match(/[.?!](\s|$)/g) || []).length;
    if (REASON.test(s) && n >= 7) return false;
    const w = worked(it), labelled = /Step 3:/.test(it.why || '');
    if (k2) return !(labelled && n >= 18) && !(w >= 2 && n >= 12);
    if (n < 15 && sents <= 1 && !it.fig) return true;
    return !(w >= 2 || (sents >= 3 && (String(it.why || '').match(/=/g) || []).length >= 3));
  };
  // Two questions are the same kind when only names, numbers or the things counted differ.
  const mask = s => text(s).replace(/\b[A-Z][a-z]+\b/g, 'N').replace(/[\d$][\d,.:/$%°]*/g, '#').replace(/(#[\s−–+×÷-]*)+/g, '#').toLowerCase();
  const wordsOf = m => new Set(m.match(/[a-z]{2,}/g) || []);
  const near = (a, b) => { if (a.size < 6 || b.size < 6) return false; let n = 0; a.forEach(x => { if (b.has(x)) n++; }); return n / (a.size + b.size - n) >= .7; };
  const mix = id => { let x = 7; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };
  const keepN = l => l[0].one ? (text(l[0].stem).split(' ').length < 9 ? 6 : 3) : 5; // short facts keep more, for fluency
  const sortBank = (items, k2) => {
    const fams = new Map(); // code|type|figure -> [{ words, list }]
    for (const it of items){
      if (it.psg || it.pt || it.explain || it.stretch) continue;
      if (isOne(it, k2)){ it.one = 1; if (it.diff > 2) it.diff = 2; }
      if (it.think || it.sample || /^(Multiply|Divide): /.test(it.stem)) continue; // the grade 3 fact fluency set is short facts on purpose
      const m = mask(it.stem) + (/^[^a-z]*$/.test(mask(it.stem)) ? text(it.stem).replace(/[^+−×÷=<>?]/g, '') : ''), w = wordsOf(m), a = it.align || {};
      const key = [a['FL-BEST'] || a.CCSS || it.cat, it.type || 'mc', it.fig ? it.fig.k : '', it.one ? 1 : 0].join('|');
      if (!fams.has(key)) fams.set(key, []);
      const l = fams.get(key), f = l.find(x => x.m === m || near(x.w, w)); if (f) f.list.push(it); else l.push({ m, w, list: [it] });
    }
    for (const l of fams.values()) for (const { list } of l){
      const n = keepN(list); if (list.length <= n) continue;
      list.sort((a, b) => (b.diff || 2) - (a.diff || 2) || mix(a.id) - mix(b.id)).slice(n).forEach(it => { it.rsv = 1; });
    }
  };
  // Reading: the single skill questions (no passage) were made in groups from one pattern, such as r5lang-dq-01 to r5lang-dq-12. The six hardest
  // of each group stay in front. A single question that is not labelled hard is a warm-up. Questions about a passage are left alone. So are questions with a level set by hand (it.lh, _rlv.js).
  const sortRead = items => { const fams = new Map();
    for (const it of items){ if (it.psg || it.think || it.explain || it.stretch || it.lh) continue; if ((it.diff || 2) <= 2) it.one = 1; if (it.sample) continue;
      const m = /^(.*[a-z].*)-\d+[a-z]?$/i.exec(it.id), k = m && !/^r\dr$|^rKr$/.test(m[1]) ? m[1] : ''; if (!k) continue; if (!fams.has(k)) fams.set(k, []); fams.get(k).push(it); }
    // Letters, sounds and spelling (it.wk): each question teaches another letter or word, so they are not copies. All but the easiest few stay (2026-12-29).
    for (const l of fams.values()){ const n = l[0].wk ? 40 : 6; if (l.length > n) l.sort((a, b) => (b.diff || 2) - (a.diff || 2) || mix(a.id) - mix(b.id)).slice(n).forEach(it => { it.rsv = 1; }); } };
  // The quick sample (what a visitor sees first) is drawn from questions marked sample: two whole texts with five questions each, or in
  // Kindergarten to grade 2 short texts with three questions and the thinking skill questions. The older easy ones stay for a child who needs them.
  const sampleRead = (B, k2) => { const old = B.items.filter(i => i.sample), P = B.passages || {}, by = {};
    old.forEach(i => { if (k2 ? !(i.diff === 1) : true) delete i.sample; });
    const key = i => [].concat(i.psg).join('+');
    B.items.forEach(i => { if (i.psg && !i.practice && !i.topicOnly && !i.explain && !i.pt) (by[key(i)] = by[key(i)] || []).push(i); });
    const cap = k2 ? 3 : 5, all = Object.values(by).filter(l => l.length >= cap), avg = l => l.reduce((n, i) => n + (i.diff || 2), 0) / l.length;
    const T = all.filter(l => l[0].think), O = all.filter(l => !l[0].think && [].concat(l[0].psg).length === 1).sort((a, b) => avg(b) - avg(a) || mix(a[0].id) - mix(b[0].id)).slice(0, k2 ? 0 : 5);
    T.concat(O).forEach(l => l.slice(0, cap).forEach(i => { i.sample = true; }));
    if (k2){ const n = {}; B.items.filter(i => i.think && !i.psg && !i.practice).sort((a, b) => mix(a.id) - mix(b.id)).forEach(i => { n[i.cat] = (n[i.cat] || 0) + 1; if (n[i.cat] <= 10) i.sample = true; }); } };
  // Science and social studies: a single multiple-choice question that is labelled easy asks for one fact, so it is a warm-up.
  const sortSci = items => items.forEach(it => { if (it.diff === 1 && (it.type || 'mc') === 'mc' && !(it.think || it.psg || it.explain || it.stretch || it.pt)) it.one = 1; });
  const READ = ['K', '1', '2', '3', '4', '5', '6', '7', '8'];
  const B = window.OWL_BANK || {}, S = window.OWL_STATE;
  for (const g of READ) if (B['R' + g]){ sortRead(B['R' + g].items || []); sampleRead(B['R' + g], /^[K12]$/.test(g)); }
  for (const g of ['3', '4', '5', '6', '7', '8']) if (B['S' + g]) sortSci(B['S' + g].items || []);
  // Social studies courses (keys H.. and V8) join when they have thinking questions.
  for (const k of Object.keys(B)) if (/^[HV]/.test(k) && (B[k].items || []).some(it => it.think)) sortSci(B[k].items);
  for (const k of DO){ if (B[k]) sortBank(B[k].items || [], /^[K12]$/.test(k));
    if (S) for (const x of Object.keys(S.items || {})) if (x.endsWith('-' + k) && !x.startsWith('PT-')) sortBank(S.items[x], false); }

  // Word forms (2026-12-30): questions built from a pattern said "1 shells", "7 buss" and "4 sandwichs". This runs after the sorting, so the
  // same questions stay in front. No lookbehind here: old iPhones cannot read it.
  const ONE = /(^|[^\d.,\/$⁄+ ] ?)1 ((?:red|blue|green|yellow|black|white|orange|purple|extra|single|paper|bigger|smaller|hundred|ten) )?(pieces|slices|units|sections|wholes|packs|clips|tenths|parts|riders|guests|pencils|singles|fingers|halves|digits|oranges|dogs|frogs|crayons|balloons|shells|pizzas|marbles|students|tens|thousands|factors)\b( are\b| need\b| hop\b)?/g;
  const VERB = { ' are': ' is', ' need': ' needs', ' hop': ' hops' };
  const words = t => t.replace(/\bsandwichs\b/g, 'sandwiches').replace(/\bbuss\b/g, 'buses').replace(/\b(a|A) (eraser|octagon|electrician)\b/g, '$1n $2').replace(/= 1 feet\b/g, '= 1 foot')
    .replace(ONE, (m, a, adj, n, v) => `${a}1 ${adj || ''}${n === 'halves' ? 'half' : n.slice(0, -1)}${v ? VERB[v] : ''}`).replace(/\b(t|T)here are 1 (?=[a-z]+[^s\d\W]\b)/g, '$1here is 1 ');
  const fix = x => typeof x === 'string' ? words(x) : Array.isArray(x) ? x.map(fix) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, fix(v)])) : x;
  const PARTS = ['stem', 'say', 'why', 'choices', 'rows', 'opts', 'parts', 'answer', 'unit'];
  const all = l => (l || []).forEach(it => PARTS.forEach(k => { if (it[k] !== undefined && it[k] !== null) it[k] = fix(it[k]); }));
  for (const k of DO){ if (B[k]) all(B[k].items); if (S) for (const x of Object.keys(S.items || {})) if (x.endsWith('-' + k)) all(S.items[x]); }
})();
