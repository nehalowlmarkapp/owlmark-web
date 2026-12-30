/* Puts the skills added on 2026-12-29 (gap-*.js) into the 36-week plans. Loaded after the gap files. Holds no questions.
   A state's plan is the shared plan with one topic day changed for each added skill that the state teaches in that grade:
   the second day of the last week on the closest older skill. If there is no such week, a review day later in the year.
   Checked-off days keep their place, because no week is added or moved. Florida keeps the shared plan. */
{
const P = window.OWL_PLANS, G = window.OWL_GAPS || {}, C = window.OWL_CCSS || {}, on = window.OWL_GAP_ON;
const NEAR = { K: { build: 'shapes' }, 2: { skip: 'more', rows: 'arrays' }, 3: { unk: 'div' }, 4: { addsub: 'round', shapes: 'angles' }, 6: { div: 'decmd', twovar: 'eq' },
  7: { urate: 'prop', tri: 'scale', angles: 'circle' }, 8: { compf: 'func', congr: 'trans', volcs: 'pyth', twoway: 'scatter' } };
const place = (weeks, near, id) => {
  const all = weeks.map((w, i) => i), has = i => weeks[i].days.slice(0, 2).every(d => d.topic === near);
  let i = all.filter(has).pop(); if (i !== undefined){ weeks[i].days[1] = { topic: id }; return i; }
  const at = weeks.findIndex(w => w.days.slice(0, 2).some(d => d.topic === near));
  i = all.find(j => j > at && weeks[j].days[2].review && weeks[j].days[2].topic !== id); if (i === undefined) return -1;
  weeks[i].days[2] = { topic: id }; return i;
};
const copy = pl => ({ ...pl, weeks: pl.weeks.map(w => ({ ...w, days: w.days.slice() })) });
if (P && P['3']) place(P['3'].weeks, NEAR[3].unk, 'unk');
if (P && on) for (const g of Object.keys(G)) if (P[g] && NEAR[g]) for (const s of 'AL AK AZ AR CA CO CT DE DC GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ')) {
  const ids = Object.keys(G[g]).filter(id => NEAR[g][id] && C[g] && C[g][id] && C[g][id].cc.some(c => on(c, s))); if (!ids.length) continue;
  const pl = P[`${g}~${s}`] = copy(P[g]); for (const id of ids) place(pl.weeks, NEAR[g][id], id);
}
}
