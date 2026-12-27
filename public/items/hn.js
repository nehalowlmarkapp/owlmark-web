/* Michigan social studies (M-STEP), grades 5 and 8: shared helpers. Loaded after hm8d.js and the banks it shares questions with.
   Codes are Michigan's own (Michigan K-12 Standards for Social Studies, 2019), with the grade in front: '3.H3.0.7', '4.E1.0.4',
   '5.U3.1.2', '6.G2.1.3', '7.W2.1.1', '8.U5.2.2'. The letter gives the reporting category: H Michigan history, U United States
   history, W world history, G geography, C civics, E economics. The grade 5 test covers the standards of grades 3 to 5, and the
   grade 8 test covers grades 6 to 8.

   DESIGN SOURCES (Michigan Department of Education, read 2026-12-27): M-STEP social studies test blueprint (updated August 2024),
   Guide to State Assessments (spring 2027), performance level descriptors (May 2025) and the 2019 standards.
   The state does not publish the kinds of questions or their points, so 1 point for multiple choice and choose-several and 2 for
   the other kinds is our choice. */
{
const S = window.OWL_SCI, CAT = { H: 'm', U: 'u', W: 'w', G: 'g', C: 'c', E: 'e' }, catOf = code => CAT[code.split('.')[1][0]];
const id = g => n => `hn${g}-${String(n).padStart(4, '0')}`, FOCUS = '#f2c46d';
window.OWL_SSMI = g => ({
  ...window.OWL_SSTATE(id(g), c => [catOf(c), c], { points: 2 }),
  FOCUS,
  // Michigan and the Great Lakes around it, on today's state lines.
  mi: x => ({ k: 'map', set: 'us', box: [-91, 41.3, -82, 48.4], title: 'Michigan (today\'s state lines)', fill: [{ c: ['Michigan'], col: FOCUS }], ...x }),
  usa: x => ({ k: 'map', set: 'us', box: [-125, 24, -66, 50], ...x }),
  // Share questions from another bank under Michigan's codes: pick = { '5.U3.1.2': [20] }; edits = { number: item => changes }.
  share: (from, base, pick, edits = {}) => {
    const B = window.OWL_BANK['HN' + g], F = window.OWL_BANK[from], pre = from.toLowerCase();
    for (const c in pick) for (const n of pick[c]){
      const it = F.items.find(x => x.id === `${pre}-${String(n).padStart(4, '0')}`); if (!it) throw new Error(`${from} ${n} is not there`);
      if (it.psg || it.type === 'write') throw new Error(`${from} ${n} belongs to a source set`);
      const { diff, points, ...rest } = it;
      B.items.push({ ...rest, ...(edits[n] ? edits[n](it) : {}), id: id(g)(base + n), cat: catOf(c), align: { 'FL-BEST': c, TEKS: c } });
    }
  },
  // The same question with some words changed: swap('Kentucky', 'Michigan').
  swap: (...pairs) => it => { const { id, points, diff, ...rest } = it; let s = JSON.stringify(rest); for (let i = 0; i < pairs.length; i += 2) s = s.split(pairs[i]).join(pairs[i + 1]); return JSON.parse(s); },
  // Shorter words for the right answer of a shared question, so that its length does not give it away.
  right: words => it => ({ choices: it.choices.map((c, i) => i === it.answer ? words : c) }),
  // Points for every kind of question, and a level: a reason, an effect, a comparison or a conclusion is 2, a single fact is 1.
  levels: hard => {
    const key = 'HN' + g, THINK = /\b(why|explains?|shows?|conclusion|effects?|reasons?|purpose|main (difference|cause)|most likely|how (did|does|do|is|was|were|can|could)|supports?|suggest)\b/i;
    for (const it of window.OWL_BANK[key].items){
      if (it.type === 'mc') it.diff = THINK.test(it.stem) ? 2 : 1;
      it.points = it.type === 'mc' || it.type === 'multi' ? 1 : 2;
    }
    for (const n of hard) window.OWL_BANK[key].items.find(x => x.id === id(g)(n)).diff = 3;
    S.finish(key);
  }
});
}
