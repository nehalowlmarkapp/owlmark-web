/* Maryland grade 8 social studies (MCAP, United States History): shared helpers. Loaded after hl8.js and the other banks it
   shares questions with. Codes are Owlmark's own: '<topic>.<letter>'. The letter is the Maryland standard a question belongs to:
   C civics, P peoples of the nation and world, G geography, E economics, H history, S skills and processes (the questions on an
   argument set). The topic decides the unit, and the unit is the reporting category.

   DESIGN SOURCES (Maryland State Department of Education, read 2026-12-27): MCAP Social Studies 8 Blueprint (April 2024), grade 8
   FAQ, Middle School United States History Framework, and the rubrics for content answers and evidence based arguments.
   The state does not publish points for each kind of selected question, so 1 for multiple choice and choose-several and 2 for the
   other kinds is our choice. Written answers are 2 or 4 points, as the state says. */
{
const S = window.OWL_SCI;
const UNIT = { a: 'french acts declare revwar revpeople', g: 'articles convention constitution ratify', n: 'presidents parties louisiana war1812 nation', x: 'growth immigrants slavery jackson removal reform west disunion', c: 'civilwar freedom homefront recon denied' };
const unitOf = t => { for (const u in UNIT) if (UNIT[u].split(' ').includes(t)) return u; throw new Error('no unit for ' + t); };
const id = n => `hm8-${String(n).padStart(4, '0')}`, full = c => 'MD.' + c;
const K = window.OWL_SSTATE(id, c => [unitOf(c.split('.')[0]), full(c)], { points: 2 });
window.OWL_SSMD = {
  ...K, TOPICS: Object.values(UNIT).join(' ').split(' '), unitOf,
  // The two written answers of an argument set, and a written answer that stands alone (psg is null, fig is its source).
  write: (n, c, psg, stem, plan, rubric, model, fig) => { const { psg: p, ...it } = K.write(n, c, psg, stem, plan, rubric, model); return { ...it, ...(p ? { psg: p } : {}), points: rubric.length, ...(fig ? { fig } : {}) }; },
  usa: x => ({ k: 'map', set: 'us', box: [-125, 24, -66, 50], ...x }),
  east: x => ({ k: 'map', set: 'us', box: [-93, 28, -66, 47.5], ...x }),
  md: x => ({ k: 'map', set: 'us', box: [-80, 37.6, -74.6, 40.4], title: 'Maryland and its neighbors (today\'s state lines)', fill: [{ c: ['Maryland'], col: '#f2c46d' }], ...x }),
  // Share questions from another bank: pick = { 'acts.C': [20] }; edits = { number: item => changes }.
  share: (from, base, pick, edits = {}) => {
    const B = window.OWL_BANK.HM8, F = window.OWL_BANK[from], pre = from.toLowerCase();
    for (const c in pick) for (const n of pick[c]){
      const it = F.items.find(x => x.id === `${pre}-${String(n).padStart(4, '0')}`); if (!it) throw new Error(`${from} ${n} is not there`);
      if (it.psg && !B.passages[it.psg]) B.passages[it.psg] = F.passages[it.psg];
      const { diff, points, ...rest } = it;
      B.items.push({ ...rest, ...(it.type === 'write' ? { diff, points: 4 } : {}), ...(edits[n] ? edits[n](it) : {}), id: id(base + n), cat: unitOf(c.split('.')[0]), align: { 'FL-BEST': full(c), TEKS: full(c) } });
    }
  },
  long: (rubric, model, plan) => () => ({ rubric, ...(model ? { model } : {}), ...(plan ? { plan } : {}) }),
  right: words => it => ({ choices: it.choices.map((c, i) => i === it.answer ? words : c) }),
  levels: hard => {
    const THINK = /\b(why|explains?|shows?|conclusion|effects?|reasons?|purpose|main (difference|cause)|most likely|how (did|does|do|is|was|were|can|could)|supports?|suggest)\b/i;
    for (const it of window.OWL_BANK.HM8.items){
      if (it.type === 'mc') it.diff = THINK.test(it.stem) ? 2 : 1;
      if (it.type !== 'write') it.points = it.type === 'mc' || it.type === 'multi' ? 1 : 2;
      else it.len = it.points === 2 ? 'Write two or three sentences.' : 'Write one or two paragraphs.';
    }
    for (const n of hard) window.OWL_BANK.HM8.items.find(x => x.id === id(n)).diff = 3;
    S.finish('HM8');
  }
};
}
