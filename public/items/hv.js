/* Virginia social studies (SOL): shared helpers. Loaded after the banks it shares questions with.
   HV4 is Virginia Studies (grade 4 in the state's standards) and HV7 is Civics and Economics (grade 7).
   Codes are Virginia's own (2023 History and Social Science Standards of Learning): 'VS.3e', 'CE.12c'.

   DESIGN SOURCES (Virginia Department of Education, read 2026-12-27): SOL test blueprints for Virginia Studies and for Civics and
   Economics (2023 standards, updated July 2026) and the April 2023 standards document. Each test has 40 questions that count, multiple
   choice with up to 15% technology questions, and no written answers. Every question counts the same here. */
{
const S = window.OWL_SCI, id = g => n => `hv${g}-${String(n).padStart(4, '0')}`, FOCUS = '#f2c46d', BLUE = '#3f7fb5';
// Reporting categories of the two blueprints, by standard number.
const CATS = { 4: { g: [1, 2], c: [3, 4, 5, 6, 12], w: [7, 8, 9], t: [10, 11, 13] }, 7: { c: [1, 2, 3, 4, 5], p: [6, 7, 8, 9, 10], e: [11, 12, 13, 14] } };
const catOf = (g, code) => { const n = +code.match(/\d+/)[0]; return Object.keys(CATS[g]).find(k => CATS[g][k].includes(n)); };
// Virginia's four long rivers, the Fall Line and the Blue Ridge, simplified.
const RIVERS = { potomac: [[-77.73, 39.32], [-77.35, 39.05], [-77.04, 38.82], [-77.27, 38.45], [-77, 38.3], [-76.3, 37.97]], rappahannock: [[-78.05, 38.68], [-77.46, 38.3], [-76.9, 37.95], [-76.35, 37.6]],
  york: [[-77.45, 37.85], [-76.79, 37.53], [-76.5, 37.24], [-76.3, 37.22]], james: [[-79.8, 37.7], [-79.15, 37.41], [-78.5, 37.75], [-77.43, 37.53], [-77.25, 37.3], [-76.78, 37.2], [-76.35, 36.97]] };
const FALL = [[-77.12, 38.95], [-77.46, 38.3], [-77.43, 37.54], [-77.4, 37.23], [-77.55, 36.56]], RIDGE = [[-77.75, 39.3], [-78.35, 38.65], [-79.3, 37.75], [-79.9, 37.2], [-80.6, 36.6]];
window.OWL_SSVA = g => ({
  ...window.OWL_SSTATE(id(g), c => [catOf(g, c), c], { points: 1 }),
  FOCUS, BLUE, RIVERS, FALL, RIDGE,
  // Virginia and its neighbors, on today's state lines.
  va: x => ({ k: 'map', set: 'us', box: [-84, 36, -75, 40], title: 'Virginia (today\'s state lines)', fill: [{ c: ['Virginia'], col: FOCUS }], ...x }),
  usa: x => ({ k: 'map', set: 'us', box: [-125, 24, -66, 50], ...x }),
  rivers: Object.values(RIVERS).map(p => ({ p, col: BLUE, w: 2.5 })),
  // Share questions from another bank under Virginia's codes: pick = { 'VS.3e': [20] }; edits = { number: item => changes }.
  share: (from, base, pick, edits = {}) => {
    const B = window.OWL_BANK['HV' + g], F = window.OWL_BANK[from], pre = from.toLowerCase();
    for (const c in pick) for (const n of pick[c]){
      const it = F.items.find(x => x.id === `${pre}-${String(n).padStart(4, '0')}`); if (!it) throw new Error(`${from} ${n} is not there`);
      if (it.psg || it.type === 'write') throw new Error(`${from} ${n} belongs to a source set`);
      const { diff, points, ...rest } = it;
      B.items.push({ ...rest, ...(edits[n] ? edits[n](it) : {}), id: id(g)(base + n), cat: catOf(g, c), align: { 'FL-BEST': c, TEKS: c } });
    }
  },
  // One point for every question, and a level: a reason, an effect, a comparison or a conclusion is 2, a single fact is 1.
  levels: hard => {
    const key = 'HV' + g, THINK = /\b(why|explains?|shows?|conclusion|effects?|reasons?|purpose|main (difference|cause)|most likely|how (did|does|do|is|was|were|can|could)|supports?|suggest)\b/i;
    for (const it of window.OWL_BANK[key].items){ if (it.type === 'mc') it.diff = THINK.test(it.stem) ? 2 : 1; it.points = 1; }
    for (const n of hard) window.OWL_BANK[key].items.find(x => x.id === id(g)(n)).diff = 3;
    S.finish(key);
  }
});
}
