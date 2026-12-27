/* Tennessee social studies (TCAP), grades 6 to 8: shared helpers. Loaded after the banks it shares questions with.
   Codes are Tennessee's own (Tennessee Academic Standards for Social Studies, 2017, in force through 2026-27): '6.05', '7.33', '8.47'.
   A revised set with new numbers replaces them in 2027-28.

   DESIGN SOURCES (Tennessee Department of Education, read 2026-12-27): TCAP social studies blueprints for grades 6, 7 and 8
   (June 2026) and the grades 6-8 assessment overview (June 2023). Multiple choice is worth 1 point; multiple select and the
   technology questions are worth 2. There are no written answers. */
{
const S = window.OWL_SCI, id = g => n => `ht${g}-${String(n).padStart(4, '0')}`, FOCUS = '#f2c46d';
// The last standard of each reporting category, in the order of the state's blueprint.
const CATS = { 6: [['m', 12], ['e', 24], ['a', 38], ['g', 50], ['r', 62]], 7: [['a', 14], ['i', 26], ['m', 39], ['e', 52], ['x', 65]], 8: [['c', 20], ['n', 33], ['s', 48], ['x', 60], ['w', 75]] };
const catOf = code => { const [g, n] = code.split('.'); return CATS[g].find(x => +n <= x[1])[0]; };
window.OWL_SSTN = g => ({
  ...window.OWL_SSTATE(id(g), c => [catOf(c), c], { points: 2 }),
  FOCUS,
  // Tennessee and its neighbors, on today's state lines.
  tn: x => ({ k: 'map', set: 'us', box: [-91.5, 33, -80, 38.5], title: 'Tennessee (today\'s state lines)', fill: [{ c: ['Tennessee'], col: FOCUS }], ...x }),
  usa: x => ({ k: 'map', set: 'us', box: [-125, 24, -66, 50], ...x }),
  // Share questions from another bank under Tennessee's codes: pick = { '6.05': [20] }; edits = { number: item => changes }.
  share: (from, base, pick, edits = {}) => {
    const B = window.OWL_BANK['HT' + g], F = window.OWL_BANK[from], pre = from.toLowerCase();
    for (const c in pick) for (const n of pick[c]){
      const it = F.items.find(x => x.id === `${pre}-${String(n).padStart(4, '0')}`); if (!it) throw new Error(`${from} ${n} is not there`);
      if (it.psg || it.type === 'write') throw new Error(`${from} ${n} belongs to a source set`);
      const { diff, points, ...rest } = it;
      B.items.push({ ...rest, ...(edits[n] ? edits[n](it) : {}), id: id(g)(base + n), cat: catOf(c), align: { 'FL-BEST': c, TEKS: c } });
    }
  },
  // Points for every kind of question, and a level: a reason, an effect, a comparison or a conclusion is 2, a single fact is 1.
  levels: hard => {
    const key = 'HT' + g, THINK = /\b(why|explains?|shows?|conclusion|effects?|reasons?|purpose|main (difference|cause)|most likely|how (did|does|do|is|was|were|can|could)|supports?|suggest)\b/i;
    for (const it of window.OWL_BANK[key].items){
      if (it.type === 'mc') it.diff = THINK.test(it.stem) ? 2 : 1;
      it.points = it.type === 'mc' ? 1 : 2;
    }
    for (const n of hard) window.OWL_BANK[key].items.find(x => x.id === id(g)(n)).diff = 3;
    S.finish(key);
  }
});
}
