/* Difficulty for the adaptive engine: 1 easy, 2 medium (default), 3 hard.
   Author's estimate until real answer data exists. Items that set diff themselves (Grade 3) keep it. */
{
const D = {
  K: { 1: [1,2,4,6,12,13,19,25,26,29,31,33], 3: [8,9,10,11,15,17,22,23,28,34] },
  1: { 1: [2,6,10,13,19,22,28,30,31], 3: [15,17,18,20,23,24,29,34] },
  2: { 1: [5,6,11,12,20,22,24,30,31], 3: [3,9,13,15,16,18,29] },
  4: { 1: [4,12,13,14,15,25,30,31,32], 3: [5,6,8,20,23,24,29,33] },
  5: { 1: [2,6,11,24,27,29,34,36], 3: [9,12,13,14,15,17,18,20,22,26,33] }
};
for (const [g, m] of Object.entries(D)){
  const b = window.OWL_BANK[g]; if (!b) continue;
  const lv = {}; for (const [d, ns] of Object.entries(m)) ns.forEach(n => lv[`g${g}m-${String(n).padStart(4, '0')}`] = +d);
  b.items.forEach(it => { if (it.diff == null) it.diff = lv[it.id] || 2; });
}
}
