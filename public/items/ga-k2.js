/* Georgia K-2 reading and language practice (rules in state-tests2.js). The blueprint Nehal sent on 2026-12-30 (DRC BEACON Early Years ELA,
   August 2024) asks for the same skills as Michigan's K-2 benchmark, so Georgia uses the questions written for mi-k2.js and al-r2.js.
   Load it after mi-k2.js and before state-tests2.js. */
{
const S = window.OWL_STATE;
if (S) ['K', '1', '2'].forEach(g => S.lib.put('GA-R' + g, {}, (S.items['MI-R' + g] || []).map(it => ({ ...it }))));
}
