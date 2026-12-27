/* Louisiana social studies (LEAP), grades 3 to 8: shared helpers. Loaded after hd.js (OWL_SSTATE) and the banks it shares
   questions with. Codes are Louisiana's own (2022 Louisiana Student Standards for Social Studies), such as '5.11.d': grade,
   standard, then the part of the standard. Each grade has three content categories and one for skills, taken from the reporting
   categories in the state's LEAP assessment guides (the state's two skill categories are joined here).
   Points follow the state's guides: 1 for multiple choice and choose-several, 2 for two-part and technology questions (the state
   gives up to 3), 4 for a written answer.

   DESIGN SOURCES (Louisiana Department of Education, read 2026-12-27): LEAP Assessment Guide for Social Studies, grades 3-4
   (December 2026) and grades 5-8 (August 2026); practice questions for grades 3 and 8 (for level only); 2022 standards. */
{
const S = window.OWL_SCI;
// Category of a standard, by grade: [last standard number of the skills, { category: standards }]. Anything else is a skill.
const CAT = {
  3: { r: '6 7 10 11 13 14 16 21 22 23 24', g: '8 12 20 25 27 28', i: '9 10.e 15 17 18 26' },
  4: { n: '9 10 11 12 13 15', e: '14 19', c: '16 17 18 8' },
  5: { e: '8 9 10 11', a: '13', r: '12 14' },
  6: { c: '8 9 10', r: '11', u: '12' },
  7: { f: '8 9 10.a 10.b 10.c', g: '10 11 12.a 12.b 12.c 12.d', w: '12.e 13 14' },
  8: { i: '8 9 10', d: '11 12 13', m: '14 15 16 17' }
};
const catOf = code => { const [g, n, p] = code.split('.'), T = CAT[g]; for (const exact of [true, false]) for (const c in T) if (T[c].split(' ').includes(exact ? `${n}.${p}` : n)) return c; return 's'; };
const RIVER = '#2f6fb0', FOCUS = '#f2c46d';
const MISS = { p: [[-90.4, 39.4], [-90.2, 38.7], [-89.5, 37.3], [-89.2, 37], [-89.5, 36.4], [-90, 35.2], [-91.1, 33.6], [-90.9, 32.3], [-91.6, 31], [-91.2, 30.4], [-90.1, 29.95], [-89.3, 29.1]], col: RIVER, w: 3 };
const RED = { p: [[-94, 33.6], [-93.7, 32.5], [-93.1, 31.75], [-92.4, 31.3], [-91.75, 31]], col: RIVER, w: 2 };
const id = g => n => `hl${g}-${String(n).padStart(4, '0')}`;
window.OWL_SSLA = g => ({
  ...window.OWL_SSTATE(id(g), c => [catOf(`${g}.${c}`), `${g}.${c}`], { points: 2 }),
  RIVER, MISS, RED,
  // Louisiana on today's state lines.
  la: x => ({ k: 'map', set: 'us', box: [-94.6, 28.7, -88.4, 33.6], title: 'Louisiana (today\'s state lines)', fill: [{ c: ['Louisiana'], col: FOCUS }], ...x }),
  usa: x => ({ k: 'map', set: 'us', box: [-125, 24, -66, 50], ...x }),
  // Share questions from another bank under Louisiana's codes: pick = { '9.g': [58] }; edits = { id: item => changes }.
  share: (from, base, pick, edits = {}) => {
    const key = 'HL' + g, B = window.OWL_BANK[key], F = window.OWL_BANK[from], pre = from.toLowerCase();
    for (const c in pick) for (const n of pick[c]){
      const it = F.items.find(x => x.id === `${pre}-${String(n).padStart(4, '0')}`); if (!it) throw new Error(`${from} ${n} is not there`);
      if (it.psg && !B.passages[it.psg]) B.passages[it.psg] = F.passages[it.psg];
      const { diff, points, ...rest } = it, code = `${g}.${c}`;
      B.items.push({ ...rest, ...(it.type === 'write' ? { diff } : {}), ...(edits[n] ? edits[n](it) : {}), id: `hl${g}-${base + n}`, cat: catOf(code), align: { 'FL-BEST': code, TEKS: code } });
    }
  },
  // The same question with some words changed: swap('Kentucky', 'Louisiana').
  swap: (...pairs) => it => { const { id, points, diff, ...rest } = it; let s = JSON.stringify(rest); for (let i = 0; i < pairs.length; i += 2) s = s.split(pairs[i]).join(pairs[i + 1]); return JSON.parse(s); },
  // Shorter words for the right answer of a shared question, so that its length does not give it away.
  right: words => it => ({ choices: it.choices.map((c, i) => i === it.answer ? words : c) }),
  // A checklist of four lines, one point each, for a shared written answer.
  long: (rubric, model, plan) => () => ({ rubric, ...(model ? { model } : {}), ...(plan ? { plan } : {}) }),
  // Points for every kind of question, and a level: a reason, an effect, a comparison or a conclusion is 2, a single fact is 1.
  levels: hard => {
    const key = 'HL' + g, THINK = /\b(why|explains?|shows?|conclusion|effects?|reasons?|purpose|main (difference|cause)|most likely|how (did|does|do|is|was|were|can|could)|supports?|suggest)\b/i;
    for (const it of window.OWL_BANK[key].items){
      if (it.type === 'mc') it.diff = THINK.test(it.stem) ? 2 : 1;
      it.points = it.type === 'mc' || it.type === 'multi' ? 1 : it.type === 'write' ? 4 : 2;
      if (it.type === 'write') it.len = g < 5 ? 'Write four or five sentences.' : 'Write one or two paragraphs.';
    }
    for (const n of hard) window.OWL_BANK[key].items.find(x => x.id === id(g)(n)).diff = 3;
    S.finish(key);
  }
});
}
