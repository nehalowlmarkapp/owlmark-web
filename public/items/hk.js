/* Kentucky social studies (KSA), grades 5 and 8: shared helpers. Loaded after hd.js (OWL_SSTATE) and the banks it shares
   questions with. Codes are Kentucky's own (Kentucky Academic Standards for Social Studies, 2022 edition), such as
   '5.C.CP.2': grade, discipline (C civics, E economics, G geography, H history), then the state's own code. '5.I.UE' and
   '8.I.UE' stand for the inquiry practice Using Evidence; the state's test puts those questions inside the four disciplines, so
   ours are counted under history. Multiple choice is worth 1 point and the other kinds 2, as on the state's test. */
{
const S = window.OWL_SCI, cat = code => { const d = code.split('.')[1]; return d === 'I' ? 'h' : d.toLowerCase(); };
const RIVER = '#2f6fb0', FOCUS = '#f2c46d';
const MISS = { p: [[-90.4, 39.4], [-90.2, 38.7], [-89.5, 37.3], [-89.2, 37], [-89.5, 36.4], [-90, 35.2]], col: RIVER, w: 3 };
const OHIO = { p: [[-80, 40.4], [-80.7, 39.6], [-82, 38.7], [-82.6, 38.4], [-83.7, 38.7], [-84.5, 39.1], [-84.9, 39.05], [-85.7, 38.3], [-86.5, 37.95], [-87.5, 37.95], [-88.1, 37.7], [-88.5, 37.1], [-89.2, 37]], col: RIVER, w: 3 };
const GAP = [-83.68, 36.6], ROAD = { p: [[-81.9, 36.6], GAP, [-84.05, 37.1], [-84.27, 37.9]], col: '#c8452e', w: 3, dash: '8 5' };
window.OWL_SSKY = g => ({
  ...window.OWL_SSTATE(n => `hk${g}-${String(n).padStart(4, '0')}`, c => [cat(c), c], { points: 2 }),
  RIVER, MISS, OHIO, GAP, ROAD,
  // Kentucky and its neighbors on today's state lines.
  ky: x => ({ k: 'map', set: 'us', box: [-90, 35.4, -80.4, 40.2], title: 'Kentucky and Its Neighbors (today\'s state lines)', fill: [{ c: ['Kentucky'], col: FOCUS }], ...x }),
  east: x => ({ k: 'map', set: 'us', box: [-92, 29.5, -66, 47.8], ...x }),
  // Share questions from another bank under Kentucky's codes. edits: { id: item => changes } for words that named another state.
  share: (key, from, base, pick, edits = {}) => {
    const B = window.OWL_BANK[key], F = window.OWL_BANK[from], pre = from.toLowerCase();
    for (const code in pick) for (const n of pick[code]){
      const it = F.items.find(x => x.id === `${pre}-${String(n).padStart(4, '0')}`); if (!it) throw new Error(`${from} ${n} is not there`);
      if (it.psg && !B.passages[it.psg]) B.passages[it.psg] = F.passages[it.psg];
      const { diff, ...rest } = it;
      B.items.push({ ...rest, ...(it.type === 'write' ? { diff } : {}), points: it.type === 'mc' ? 1 : 2, ...(edits[n] ? edits[n](it) : {}), id: `hk${key.slice(2)}-${base + n}`, cat: cat(code), align: { 'FL-BEST': code, TEKS: code } });
    }
  },
  // The same question or passage with some words changed: swap('Delaware', 'Kentucky').
  swap: (...pairs) => it => { const { id, points, diff, ...rest } = it; let s = JSON.stringify(rest); for (let i = 0; i < pairs.length; i += 2) s = s.split(pairs[i]).join(pairs[i + 1]); return JSON.parse(s); },
  // Shorter words for the right answer of a shared question, so that its length does not give it away.
  right: words => it => ({ choices: it.choices.map((c, i) => i === it.answer ? words : c) }),
  // A longer written answer, worth 4 points on the state's test: four lines in the checklist.
  long: (rubric, model, plan) => it => ({ points: 4, rubric, ...(model ? { model } : {}), ...(plan ? { plan } : {}), len: 'Write one or two paragraphs.' }),
  // Multiple choice that asks for a reason, an effect, a comparison or a conclusion is level 2; a single fact is level 1.
  levels: (key, hard) => {
    const THINK = /\b(why|explains?|shows?|conclusion|effects?|reasons?|purpose|main (difference|cause)|most likely|how (did|does|do|is|was|were|can|could)|supports?|suggest)\b/i;
    for (const it of window.OWL_BANK[key].items) { if (it.type === 'mc') it.diff = THINK.test(it.stem) ? 2 : 1; else if (!it.points) it.points = 2; } // two points for every other kind
    for (const n of hard) window.OWL_BANK[key].items.find(x => x.id === `hk${key.slice(2)}-${String(n).padStart(4, '0')}`).diff = 3;
    S.finish(key);
  }
});
}
