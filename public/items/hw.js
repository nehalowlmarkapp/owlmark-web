/* Wisconsin social studies (Forward Exam), grades 4 and 8: shared helpers. Loaded after the banks it shares questions with.
   Codes are Wisconsin's own (Wisconsin Standards for Social Studies, 2018) without the 'SS.' in front: 'Econ2.b', 'Geog5.a'.
   The first letters give the strand: BH behavioral sciences, Econ economics, Geog geography, Hist history, PS political science.
   The grade 4 test covers the standards of grades 3 to 5, and the grade 8 test covers grades 6 to 8.

   DESIGN SOURCES (Wisconsin Department of Public Instruction, read 2026-12-27): Social Studies Forward Exam blueprint, Test Designs
   2026, the 2026-27 family sheet, the Users' Guide with the points used in spring 2026, and the 2018 standards. 40 questions count,
   one point each. The standards name skills and ideas, not a list of facts, so the examples here are our own choice. */
{
const S = window.OWL_SCI, CAT = { BH: 'b', Econ: 'e', Geog: 'g', Hist: 'h', PS: 'p' }, catOf = code => CAT[code.match(/^[A-Za-z]+/)[0]];
const id = g => n => `hw${g}-${String(n).padStart(4, '0')}`, FOCUS = '#f2c46d', BLUE = '#3f7fb5';
// Three rivers, simplified: the Mississippi with the St. Croix, the Wisconsin, and the Fox. The last two almost meet at Portage.
const RIVERS = { miss: [[-92.3, 46.1], [-92.87, 45.6], [-92.75, 44.95], [-92.8, 44.75], [-92.1, 44.4], [-91.6, 44.03], [-91.25, 43.8], [-91.2, 43.3], [-91.15, 43], [-90.65, 42.5]],
  wis: [[-89.1, 46.13], [-89.4, 45.6], [-89.65, 45.2], [-89.63, 44.95], [-89.57, 44.52], [-89.85, 44.35], [-89.95, 43.85], [-89.75, 43.62], [-89.46, 43.54], [-89.73, 43.28], [-90.35, 43.18], [-91.15, 43]],
  fox: [[-89.46, 43.54], [-89.2, 43.8], [-88.95, 43.97], [-88.54, 44.02], [-88.45, 44.2], [-88.2, 44.4], [-88, 44.53]] };
window.OWL_SSWI = g => ({
  ...window.OWL_SSTATE(id(g), c => [catOf(c), c], { points: 1 }),
  FOCUS, BLUE,
  // Wisconsin and its neighbors, on today's state lines.
  wi: x => ({ k: 'map', set: 'us', box: [-94, 42, -86.3, 47.6], title: 'Wisconsin (today\'s state lines)', fill: [{ c: ['Wisconsin'], col: FOCUS }], ...x }),
  usa: x => ({ k: 'map', set: 'us', box: [-125, 24, -66, 50], ...x }),
  bars: (title, max, step, rows) => ({ k: 'bars', title, max, step, rows }),
  rivers: Object.values(RIVERS).map(p => ({ p, col: BLUE, w: 2.5 })),
  // Share questions from another bank under Wisconsin's codes: pick = { 'Econ2.b': [20] }; edits = { number: item => changes }.
  share: (from, base, pick, edits = {}) => {
    const B = window.OWL_BANK['HW' + g], F = window.OWL_BANK[from], pre = from.toLowerCase();
    for (const c in pick) for (const n of pick[c]){
      const it = F.items.find(x => x.id === `${pre}-${String(n).padStart(4, '0')}`); if (!it) throw new Error(`${from} ${n} is not there`);
      if (it.psg || it.type === 'write') throw new Error(`${from} ${n} belongs to a source set`);
      const { diff, points, ...rest } = it;
      B.items.push({ ...rest, ...(edits[n] ? edits[n](it) : {}), id: id(g)(base + n), cat: catOf(c), align: { 'FL-BEST': c, TEKS: c } });
    }
  },
  // The same question with some words changed: swap('Lansing', 'Madison').
  swap: (...pairs) => it => { const { id, points, diff, ...rest } = it; let s = JSON.stringify(rest); for (let i = 0; i < pairs.length; i += 2) s = s.split(pairs[i]).join(pairs[i + 1]); return JSON.parse(s); },
  // One point for every question, and a level: a reason, an effect, a comparison or a conclusion is 2, a single fact is 1.
  levels: hard => {
    const key = 'HW' + g, THINK = /\b(why|explains?|shows?|conclusion|effects?|reasons?|purpose|main (difference|cause)|most likely|how (did|does|do|is|was|were|can|could)|supports?|suggest)\b/i;
    for (const it of window.OWL_BANK[key].items){ if (it.type === 'mc') it.diff = THINK.test(it.stem) ? 2 : 1; it.points = 1; }
    for (const n of hard) window.OWL_BANK[key].items.find(x => x.id === id(g)(n)).diff = 3;
    S.finish(key);
  }
});
}
