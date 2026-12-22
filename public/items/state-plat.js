/* ===== Test-day toolbar style and measuring tools, by state =====
   State tests run on a few delivery platforms, and the toolbar a child sees comes from the platform. Owlmark has two
   toolbar styles, both our own design and wording: the default one (tools named Mark, Cross out, Notes, Reference),
   and plat 'tn' for states whose test runs on Pearson's TestNav (Review, Bookmark, Pointer, Answer eliminator,
   Notepad, Exhibits). Only states checked against an official source are listed (2026-12-20):
     CO  CMAS TestNav 8 tools tutorial (Nick's files): ruler in math grades 3-8, protractor in grades 4-7.
     ND  ND A+ is on the Pearson support site; math blueprint: ruler grade 3, protractor grade 4.
     IA  Iowa LEAD is delivered in TestNav (Iowa Department of Education assessment page).
     KY  KSA 2026 Online Testing Toolbox (KDE): TestNav; ruler in math, protractor in grades 4 and 5.
     IL  IAR: TestNav (ISBE IAR page, 2025-26).   VA  SOL: TestNav (VDOE practice items page).
   Every other state keeps the default style until its platform is checked. Add a state here, nothing else. */
if (window.OWL_STATE && window.OWL_STATE.tests) {
const ST = window.OWL_STATE;
['CO', 'ND', 'IA', 'KY', 'IL', 'VA'].forEach(c => { const T = ST.tests[c]; if (T) ['math', 'read'].forEach(s => { if (T[s]) T[s].plat = 'tn'; }); });
const tools = (c, by) => { const m = ST.tests[c] && ST.tests[c].math; if (m && m.grades) Object.entries(by).forEach(([g, t]) => { if (m.grades[g]) m.grades[g] = { ...m.grades[g], tools: t }; }); };
const R = ['ruler'], RP = ['ruler', 'protractor'];
tools('CO', { 3: R, 4: RP, 5: RP, 6: RP, 7: RP, 8: R });
tools('KY', { 3: R, 4: RP, 5: RP, 6: R, 7: R, 8: R });
tools('ND', { 3: R, 4: ['protractor'] });
tools('MS', { 3: R, 4: RP, 5: RP, 6: RP, 7: RP, 8: RP }); // MAAP Calculator, Ruler, and Protractor Policy (ruler grades 3-8, protractor grades 4-8)
/* Written "explain your reasoning" math questions (items/m-explain.js) for states whose math test has hand-scored
   constructed-response questions: Colorado (5 hand-scored items per form, 2024-25 technical report), New York
   (constructed response in both sessions), Pennsylvania (3 open-ended items), Massachusetts (4 constructed responses),
   Louisiana (2 constructed-response items), Iowa (its grade 6-8 practice tests ask for written justification; the
   count is ours). explain = how many appear on one full-length practice test. */
Object.entries({ CO: 3, NY: 3, PA: 3, MA: 3, LA: 2, NM: 2, IA: 2 }).forEach(([c, n]) => { const T = ST.tests[c]; if (T && T.math) T.math.explain = n; });
}
