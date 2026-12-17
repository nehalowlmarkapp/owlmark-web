/* ===== Colorado: CMAS Mathematics, grades 3-8 =====
   Checked 2026-12-17 against the CDE "CMAS Grade N Mathematics Frameworks" (Summative Assessment Framework, FINAL),
   the CMAS Mathematics Evidence Statements (based on PARCC) and the CMAS Paper Practice Resources, shared by Nick.
   Reporting categories by score points (about 50-51 points per test):
     Subclaim A Major Content: G3 22 pts (43-44%), G4 24 (47-48%), G5 23 (45-46%), G6 20 (39-40%), G7 23 (45-46%), G8 24 (47-48%)
     Subclaim B Supporting Content: G3 9 (18%), G4 7 (14%), G5 8 (16%), G6 11 (22%), G7 8 (16%), G8 7 (13-14%)
     Subclaim C Expressing Mathematical Reasoning: 10-11 pts (20-22%) every grade
     Subclaim D Modeling and Application: 9 pts (18%) every grade
   Major clusters (Subclaim A) per the frameworks: G3 NF.A, OA.A-D, MD.A, MD.C; G4 NBT.A-B, NF.A-C, OA.A; G5 NBT.A-B,
   NF.A-B; G6 RP.A, NS.A, NS.C, EE.A-C; G7 RP.A, NS.A, EE.A-B; G8 EE.A-C, F.A-B, G.A-B. Every other cluster is Supporting.
   Item types (practice resources): multiple choice, multi-part (Part A/B/C), constructed response, and online
   technology-enhanced items (tables, fill in the blank, number lines, graphs, shading fractions). G6-8 sections have a
   non-calculator part then a calculator part; G3-5 no calculator. The frameworks give points, not item counts or times,
   so the length (about 44 questions) and the 195-minute timer stay as before and the about text says "about". */
if (window.OWL_STATE && window.OWL_STATE.mathCC && window.OWL_STATE.tests.CO) {
const ST = window.OWL_STATE;
const MAJOR = { 3: ['NF.A', 'OA.A', 'OA.B', 'OA.C', 'OA.D', 'MD.A', 'MD.C'], 4: ['NBT.A', 'NBT.B', 'NF.A', 'NF.B', 'NF.C', 'OA.A'], 5: ['NBT.A', 'NBT.B', 'NF.A', 'NF.B'],
  6: ['RP.A', 'NS.A', 'NS.C', 'EE.A', 'EE.B', 'EE.C'], 7: ['RP.A', 'NS.A', 'EE.A', 'EE.B'], 8: ['EE.A', 'EE.B', 'EE.C', 'F.A', 'F.B', 'G.A', 'G.B'] };
// Domain fallback when an item has no cluster code: the domain that is mostly major content in that grade.
const MAJOR_D = { 3: ['NF', 'OA'], 4: ['NBT', 'NF', 'OA'], 5: ['NBT', 'NF'], 6: ['RP', 'NS', 'EE'], 7: ['RP', 'NS', 'EE'], 8: ['EE', 'F'] };
const CC = { a: 'Major Content', b: 'Supporting Content', c: 'Expressing Mathematical Reasoning', d: 'Modeling and Application' };
const REASON = /\b(which statement|is (he|she|they) (correct|right)|true\?|explain|reason|mistake|error|agree|which (is|are) true|always|never|prove|justif|why does|how do you know|which sentence|compare)/i;
const MODEL = /(\$|store|bought|buy|cost|recipe|miles|team|class|students|game|garden|party|trip|survey|has \d|had \d|altogether|in all|how many more|left|each)/i;
// Cluster code of a question: from its topic's Common Core code (items/ccss.js), else its own CCSS tag.
const ccOf = (it, g) => {
  if (it.align && it.align.CCSS) return String(it.align.CCSS).split(',')[0].trim();
  const T = window.OWL_TOPICS, C = window.OWL_CCSS; if (!T || !C || !T[g] || !C[g]) return '';
  const t = T[g].find(x => T.match(x, it)), e = t && C[g][t.id]; return (e && e.cc[0]) || '';
};
const MEMO = {};
function coCat(it, g){
  g = +g;
  if (it.reason || it.type === 'ebsr' || REASON.test(it.stem || '')) return 'c';
  const key = g + ':' + it.id; if (MEMO[key]) return MEMO[key];
  const code = ccOf(it, String(g)), m = /^\d\.([A-Z]+)\.([A-Z])/.exec(code), d = /^\d\.([A-Z]+)/.exec(code);
  let k = m ? (MAJOR[g].includes(m[1] + '.' + m[2]) ? 'a' : 'b') : d ? (MAJOR_D[g].includes(d[1]) ? 'a' : 'b') : 'a';
  // Modeling: real-world story problems (several steps or a table or graph to read) about major or supporting content.
  if (MODEL.test(it.stem || '') && ((it.stem || '').length > 90 || it.fig)) k = 'd';
  return MEMO[key] = k;
}
const ALL = { OA: 'a', NBT: 'a', NF: 'a', MD: 'b', G: 'b', RP: 'a', NS: 'a', EE: 'a', F: 'a', SP: 'b' };
const gr = mix => ({ len: 44, minutes: 195, cats: CC, mix, of: ALL });
const math = ST.mathCC({ nm: 'CMAS', agency: 'the Colorado Department of Education', short: 'CMAS Math', test: 'Colorado CMAS Mathematics practice', pools: ['MR'],
  nonMC: .45, catFn: coCat,
  grades: { 3: gr({ a: 19, b: 8, c: 9, d: 8 }), 4: gr({ a: 21, b: 6, c: 9, d: 8 }), 5: gr({ a: 20, b: 7, c: 9, d: 8 }),
    6: gr({ a: 18, b: 9, c: 9, d: 8 }), 7: gr({ a: 20, b: 7, c: 9, d: 8 }), 8: gr({ a: 21, b: 6, c: 9, d: 8 }) },
  quota: [{ cat: 'c', n: 4, test: it => !!it.reason }],
  tips: { a: 'Practice the big skills of the grade a few minutes a day (in grades 3-5 multiplication, division and fractions; in grades 6-8 ratios, equations and functions).',
    b: 'Measure, graph and look at shapes together: data, geometry and measurement questions support the big skills.',
    c: 'Make a mistake on purpose ("Is 3/4 smaller than 1/2?") and ask your child to prove whether you are right. Explaining is scored on this test.',
    d: 'Turn everyday moments (shopping, cooking, sports) into word problems and ask your child to plan the steps before solving.' },
  about: (g, p) => `Built like the Colorado CMAS Grade ${g} math test: about ${p.len} questions in the four reporting categories of the CDE CMAS Mathematics Framework (Major Content, Supporting Content, Expressing Mathematical Reasoning, and Modeling and Application), in the same balance as the framework's score points. Like the real test, many questions are not plain multiple choice: some have Part A and Part B, need a typed answer, or use tables and graphs. ${+g >= 6 ? 'On test day each section starts with a part without a calculator, then a part with one. ' : 'Calculators are not used in this grade. '}CDE publishes points rather than question counts, so the length is approximate. The timer is set to ${p.minutes} minutes.` });
math.calc = { 6: 'basic', 7: 'sci', 8: 'sci' };
math.ref = () => []; // CMAS reference sheets not yet shared; hide the Florida sheet rather than show the wrong one
math.grades = Object.fromEntries(Object.entries(math.grades).map(([g, v]) => [g, { ...v, kinds: { mc: .45, entry: .3, tei: .25 } }]));
ST.tests.CO.math = math;
}
