/* South Carolina SC READY Science, grade 6: the questions the test borrows from other grades' banks.
   Nothing here is added to a grade's science bank. The list sits in window.OWL_SC_SCI[6] and reaches a test only
   through the South Carolina profile (state-sci.js, prof.extra), so no other state's test and no topic set shows it.

   WHY A SEPARATE LIST. South Carolina's grade 6 test covers 16 performance expectations (SC READY Science Grade 6 Test
   Blueprint 2026-27): 6-PS1-4, 6-PS3-3, 6-PS3-4, 6-PS4-2, 6-LS1-1, 6-LS1-2, 6-LS1-3, 6-LS1-8, 6-ESS1-4, 6-ESS2-1 to
   6-ESS2-6 and 6-ESS3-2. Our grade 6 bank follows another course sequence and holds nine of them. Our grade 8 bank
   holds every middle school standard (its own questions plus the grade 6 and 7 questions as review copies, ids
   s8-6... and s8-7...). So this file COPIES from the grade 8 bank the questions and investigation sets on South
   Carolina's 16 expectations, except the review copies of our own grade 6 questions, which the grade 6 bank already has.

   Copies get new ids ("sc6-" + the old id), keep their investigation set, and carry a plain skill name for the parent
   report. Every question, storyline and table is Owlmark's own. No state or vendor question was copied. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK || {}, TP = window.OWL_TOPICS || {};
const code = it => (it.align && it.align.TEKS) || '';
const B8 = (BK.S8 || {}).items || [];
const skillOf = it => { if (!TP.match) return undefined; for (const g of [8, 6, 7]){ const t = (TP['S' + g] || []).find(x => TP.match(x, it)); if (t) return t.name.replace(/^Grade \d review: /, ''); } return undefined; };
const copy = tag => it => { const { rev, nat, ...c } = it; const s = skillOf(it); return { ...c, id: tag + it.id, sc: true, ...(s ? { skill: s } : {}) }; };
const pass = list => { if (!ST) return; const P = (BK.S8 || {}).passages || {}; for (const it of list) for (const k of [].concat(it.psg || [])) if (P[k] && !ST.passages[k]) ST.passages[k] = P[k]; };
const plain = it => !it.pool && !it.ma && !it.nos && !it.ga && !it.fl && !it.nc && !it.oh && !it.ok && !it.pa;
const key = it => [].concat(it.psg)[0];
const SC6 = /^MS-(PS1-4|PS3-[34]|PS4-2|LS1-[1238]|ESS1-4|ESS2-[1-6]|ESS3-2)$/;
const SC6SETS = new Set(['g7ice', 'g8cliff', 'g7ridge', 'g7quarry', 'g7balloon', 'g7bend', 'g7gauge', 'g8canyon', 'g7wax', 'g7crystal', 'g7volcano', 'g8pane', 'g8isles', 'g8five', 'g8sands', 'g8tsun', 'g8quiet']);
const G6 = B8.filter(it => plain(it) && !(/^s8-(6\d{3}$|r)/.test(it.id) && +it.rev === 6) && (it.psg ? SC6SETS.has(key(it)) : SC6.test(code(it))));
pass(G6);
window.OWL_SC_SCI = { 6: G6.map(copy('sc6-')) };
}
