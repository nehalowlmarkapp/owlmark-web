/* Math topic lists that follow a state's OWN standards (Nehal, 2026-12-30: "practice questions are also based on individual state's
   standards"). Holds no questions. Loaded after gap-plans.js and std-tx-fin.js, before _tidy.js.
   OWN['5~TX'] = the topics that the state teaches in that grade, in the order a family sees them. Every other topic of the grade stays
   open under "More topics". The 36-week plan of that state is made from the shared plan: a day with a topic that the state does not
   teach in this grade gets one that it does. No week is added or moved, so days that a child has checked off keep their place.
   The state's full-length test leaves the same topics out (found 2026-12-30: Texas grade 8 tests could ask about factoring, grade 4
   tests about fractions times whole numbers).

   TEXAS, read 2026-12-30: 19 TAC Chapter 111, Kindergarten to grade 2 (law.cornell.edu and regulations.justia.com copies of the code), and
   TEA's "Assessment Eligible TEKS" for grades 3 to 8. No revised K-8 math TEKS on TEA's implementation page for 2026-27 or later.
   Moved to "More topics" because Texas teaches them in another grade or not before high school:
   1 adding two-digit numbers (2.4B) · 2 skip-counting (1.5B), perimeter (3.7B) · 3 whole numbers as fractions, lines and symmetry (4.6A, B)
   4 facts (3.4F), factors and primes (5.4A), fractions times whole numbers (5.3I) · 5 fractions as division (6.2E), percents (6.4E)
   6 dividing whole numbers (5.3C) · 7 laws of exponents, equivalent expressions (6.7D), building triangles, cylinders (8.7A)
   8 exponent rules, order of operations with roots, repeated events (7.6), factoring, two-step inequalities (7.11A), x² = p, comparing
     functions, two-way tables. */
{
const OWN = window.OWL_MATH_OWN = {
  'K~TX': 'count seq cmp teen ten facts word shapes build meas data',
  '1~TX': 'count pv cmp more facts three word eq money shapes frac len time data',
  '2~TX': 'pv cmp more facts add100 add1000 word eq even arrays frac money shapes rows len time data',
  '3~TX': 'pv round addsub est mult facts div unk props x10 multi unit nline equiv cmpf area perim quad equal time liquid mass graphs lineplot pat fin',
  '4~TX': 'pv round dec addsub mult div est multi eq pat equiv cmpf addf area angles shapes conv timemoney data fin',
  '5~TX': 'pv round mult div decas decmd addf multf divf multi ooo pat vol area shapes coord conv money data fin',
  '6~TX': 'rat abs int intmd frmd decmd multi gcf exp fdp ratio rate pct expr equiv eq twovar ineq coord area vol stats plots fin',
  '7~TX': 'ops conv word propr prop urate propw pct units eq ineq circle area scale angles solid prob sample stats graphs fin',
  '8~TX': 'irr sci slope lineq func eq sys scatter pyth volcs angles trans congr sim fin'
};
const T = window.OWL_TOPICS, P = window.OWL_PLANS, S = window.OWL_SCI_LIST = window.OWL_SCI_LIST || {};
const nameOf = (g, id) => T[g].find(t => t.id === id).name;
for (const [key, str] of Object.entries(OWN)){
  const [g, s] = key.split('~'), list = str.split(' ');
  if (window.OWL_DATA){ S[key] = str; continue; } // on the published site the topics and finished plans come with the page (tools/build-site.cjs)
  for (const id of list) if (!T[g].some(t => t.id === id)) throw new Error(`std-own.js: no topic ${id} in grade ${g} (${s})`);
  if (new Set(list).size !== list.length) throw new Error('std-own.js: a topic is listed twice in ' + key);
  S[key] = str;
  const base = P && (P[key] || P[g]); if (!base) continue;
  const pl = P[key] = { ...base, weeks: base.weeks.map(w => ({ ...w, days: w.days.map(d => ({ ...d })) })) }, on = id => list.includes(id), W = pl.weeks;
  const uses = {}; for (const w of W) for (const d of w.days) if (d.topic && !d.review) uses[d.topic] = (uses[d.topic] || 0) + 1;
  const free = []; W.forEach((w, i) => { if (w.days.some(d => d.topic && !d.review && !on(d.topic))) free.push(i); });
  const owed = list.filter(id => !uses[id]);
  // A topic with no day yet takes a whole week that is free now, the last free week first. Then the topics with the fewest days get the rest.
  const next = () => owed.length ? owed.pop() : list.slice().sort((a, b) => (uses[a] || 0) - (uses[b] || 0) || list.indexOf(a) - list.indexOf(b))[0];
  for (const i of free.reverse()){
    const id = next(), w = W[i]; let n = 0;
    for (const d of w.days) if (d.topic && !d.review && !on(d.topic)){ d.topic = id; n++; }
    uses[id] = (uses[id] || 0) + n; w.title = nameOf(g, w.days.find(d => d.topic && !d.review).topic);
  }
  // No free week left: the second day of the topic that has the most days.
  for (const id of owed.splice(0)){
    const most = Object.keys(uses).filter(on).sort((a, b) => uses[b] - uses[a])[0]; let i = W.length - 1;
    while (i >= 0 && !(W[i].days[1] && W[i].days[1].topic === most && !W[i].days[1].review)) i--;
    if (i >= 0){ W[i].days[1].topic = id; uses[most]--; uses[id] = 1; }
  }
  // A review day looks back at a topic that came before it.
  W.forEach((w, i) => w.days.forEach(d => { if (d.topic && d.review && !on(d.topic)){ let j = i - 1; const before = []; for (; j >= 0; j--) for (const x of W[j].days) if (x.topic && !x.review && !before.includes(x.topic)) before.push(x.topic); d.topic = before[Math.min(2, before.length - 1)] || w.days[0].topic; } }));
}

/* A topic that the state does not teach in this grade stays off its full-length test. Questions without a topic stay as they were. */
const ST = window.OWL_STATE;
const off = window.OWL_MATH_OFF = (it, g, s) => { const l = OWN[g + '~' + s], t = l && (T[g] || []).find(t => T.match(t, it)); return !!t && !` ${l} `.includes(` ${t.id} `); }; // app.js asks this for Kindergarten to grade 2, which have no state profile
if (ST && ST.profile){
  const base = ST.profile;
  ST.profile = (state, subj, grade, ...r) => {
    const p = base(state, subj, grade, ...r); if (!p || subj !== 'math' || !OWN[grade + '~' + state]) return p;
    const on = p.onTest; // the profile is made new on every call (see _gap.js)
    p.onTest = function(it, g){ return !off(it, g, state) && (on ? on.call(this, it, g) : !it.practice); };
    return p;
  };
}
}
