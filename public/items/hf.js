/* Florida social studies: grade 7 Civics (the Civics End-of-Course Assessment). Shared helpers, bank key HF7, subject key 'socfl'.
   Loaded after the banks it shares questions with (v8, h7, h8, hd7, hg8, hi5, hl8, hm8, hn8, hv7).
   Codes are Florida's own benchmarks (2021 Civics and Government standards): 'SS.7.CG.1.3'. Questions are written with the short
   form '1.3'.

   DESIGN SOURCES (Florida Department of Education, read 2026-12-28): Civics EOC Assessment Test Item Specifications (November 2023);
   Social Studies Test Design Summary (October 18, 2023); Civics and Government Instructional Guide, grades 6-8 (February 2026); the
   grade 7 benchmarks with their clarifications; and, as models of level and style only, the Civics EOC Spring 2024 Released Test
   Items (48 questions, 28 of them with an excerpt, a diagram, a chart, a timeline or a picture) and the eight 2013 sample questions.
   The test: about 48 to 54 questions with the tryout questions, one 160-minute session, every question multiple choice with four
   choices and worth one point. Reporting categories: Origins and Purposes of Law and Government 25 to 30%, Roles, Rights, and
   Responsibilities of Citizens 15 to 20%, Government Policies and Political Processes 20 to 25%, Organization and Function of
   Government 20 to 25%. Every question here is original. No state question is copied. */
{
const S = window.OWL_SCI, id = n => `hf7-${String(n).padStart(4, '0')}`;
// Reporting categories by benchmark (Test Design Summary). 1.1 and 1.4 are tested with 1.2, and 3.14 with 2.6.
const CATS = { o: ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11', '3.10'], c: ['2.1', '2.2', '2.3', '2.4', '2.5', '3.6', '3.11'],
  p: ['2.6', '2.7', '2.8', '2.9', '2.10', '3.14', '3.15', '4.1', '4.2', '4.3', '4.4'], g: ['3.1', '3.2', '3.3', '3.4', '3.5', '3.7', '3.8', '3.9', '3.12', '3.13'] };
const catOf = c => { const k = Object.keys(CATS).find(k => CATS[k].includes(c)); if (!k) throw new Error(`no Florida category for ${c}`); return k; };
const code = c => 'SS.7.CG.' + c;
window.OWL_SSFL = () => {
  const H = window.OWL_SSTATE(id, c => [catOf(c), code(c)], { points: 1 });
  return { ...H, CATS,
    // A diagram of steps with one empty box: one numbered row for each step (rows fit a phone better than a wide chart), and
    // '?' marks the step to find.
    flow: (title, ...boxes) => H.tbl(['Step', 'What happens'], boxes.map((b, i) => [String(i + 1), b]), title),
    // Share questions from another bank under Florida's codes: pick = { '1.3': [22] }; edits = { number: item => changes }.
    share: (from, base, pick, edits = {}) => {
      const B = window.OWL_BANK.HF7, F = window.OWL_BANK[from], pre = from.toLowerCase();
      for (const c in pick) for (const n of pick[c]){
        const it = F.items.find(x => x.id === `${pre}-${String(n).padStart(4, '0')}`); if (!it) throw new Error(`${from} ${n} is not there`);
        if (it.psg || it.type !== 'mc') throw new Error(`${from} ${n} is not a single multiple-choice question`);
        const { diff, points, ...rest } = it;
        B.items.push({ ...rest, ...(edits[n] ? edits[n](it) : {}), id: id(base + n), cat: catOf(c), align: { 'FL-BEST': code(c), TEKS: code(c) } });
      }
    },
    // One point for every question, and a level: a reason, an effect, a comparison or a conclusion is 2, a single fact is 1.
    levels: hard => {
      const THINK = /\b(why|explains?|shows?|conclusion|effects?|reasons?|purpose|main (difference|cause)|most likely|how (did|does|do|is|was|were|can|could)|supports?|suggest|based on|according to|completes?)\b/i;
      for (const it of window.OWL_BANK.HF7.items){ it.diff = THINK.test(it.stem) || it.fig ? 2 : 1; it.points = 1; }
      for (const n of hard){ const it = window.OWL_BANK.HF7.items.find(x => x.id === id(n)); if (!it) throw new Error(`hf7 ${n} is not there`); it.diff = 3; }
      S.finish('HF7');
    }
  };
};
}
