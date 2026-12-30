/* ===== Calculator and no-calculator parts of state math tests =====
   Many states let children use a calculator on only part of the math test. A full-length practice test for
   those states now has the same two parts: app.js (calcPlan) hides the calculator in the no-calculator part, picks
   questions that are fair to do by hand there, and shows a changeover screen between the parts.
     off    how many questions (whole number) or what share (below 1) of the test has no calculator
     last   the no-calculator part comes second (Arizona, Nebraska); otherwise it comes first
     cats   the state ties the no-calculator part to reporting categories: only these are asked there, and off is
            worked out from the test's own mix
     items  no separate part: the calculator is hidden on questions in these categories (Montana's testlets)
     est    the state says there are two parts but does not publish the split (or the order), so the size is our estimate
   Sources (see the notes above each state in state-tests.js, state-tests2.js and state-xx.js), checked 2026-12-22:
     AL ACAP technical report: 15 / 13 / 10 of 46.     AR ATLAS blueprint: grade 6, first two categories.
     AZ calculator in Unit 1 only, grades 7-8.         CO CMAS frameworks: 27-28% / 24% / 27-28% non-calculator points.
     IL Section 1 Part A (grades 6-7) or all of Section 1 (grade 8); sizes are estimates.
     IN non-calculator standards list: nearly all of Number Sense (some grade 6-7 algebra too, not modeled).
     KS each session starts without one; size not published.   KY Part A; size not published.
     LA session 1 of 3.   MA, RI session 1 of 2, grades 7-8.   MN four non-calculator questions.
     MT four testlets.    NC 15 of 45.    ND Number and Operations.    NE Part 1 only has the calculator.
     NH, UT grade 6, second segment only.   NM session 2 of 2.   NY grade 6, session 2 of 2.   OH Part 2, grades 6-7.
     SC first part; size not published.   TN Subpart 1: 16-18 of 43-53 questions.
     VA 7-11 (grade 6) and 5-9 (grade 7) questions.   WI one of three sessions; order not published.
     WV grade 6 Expressions and Equations section.
   Not listed because the source gives no usable detail: PA, GA, and the Smarter Balanced states and Oregon (their
   calculator comes and goes question by question).
   GRADES 3-5 (added 2026-12-30; before that five states showed a calculator on every question, or none):
     NC 20 of 40 questions (NCDPI EOG Mathematics Test Specifications).   NM session 1 of 2 has none (NM-MSSA Calculator Policy).
     KY Part A has none; size not published (KDE Calculator Use Policy).   MD section 1 has none, section 2 mixes both.
     TN Subpart 1: 22-24 of 43-53 questions.   VA 11-13 (grade 4) and 10-14 (grade 5) questions; none at all in grade 3.
     MN 4 of the online test's questions in every grade 3 to 8 have none (2024-25 MCA technical manual, 1.3.1); four-function in
     grades 3 to 5, scientific in 6 and 7, graphing in 8 (Desmos instructions in the state's student tools; 2026 calculator guidelines). */
if (window.OWL_STATE && window.OWL_STATE.tests){
const ST = window.OWL_STATE, all = o => ({ 6: o, 7: o, 8: o }), low = o => ({ 3: o, 4: o, 5: o });
const HALF = { off: .5 }, HALFE = { off: .5, est: true }, THIRD = { off: 1 / 3 }, THIRDE = { off: 1 / 3, est: true };
const S = {
  AL: { 6: { off: 15 }, 7: { off: 13 }, 8: { off: 10 } },
  AR: { 6: { cats: ['n', 'p'] } },
  AZ: { 7: { off: .5, last: true }, 8: { off: .5, last: true } },
  CO: { 6: { off: .275 }, 7: { off: .24 }, 8: { off: .275 } },
  IL: { 6: { off: 1 / 6, est: true }, 7: { off: 1 / 6, est: true }, 8: THIRDE },
  NJ: { 6: HALFE }, // adaptive test since spring 2026: only the grade 6 blueprint has a part without a calculator, and it gives no size
  IN: all({ cats: ['ns'], est: true }),
  KS: all(THIRDE), KY: { ...low(HALFE), ...all(HALFE) }, LA: all(THIRD), MD: low(HALFE),
  MA: { 7: HALF, 8: HALF }, RI: { 7: HALF, 8: HALF },
  MN: { ...low({ off: 4 }), ...all({ off: 4 }) },
  MT: { 6: { items: /Divide Fractions|Computational Fluency/ }, 7: { items: /Rational Numbers/ }, 8: { items: /Irrational Numbers|Exponent Rules/ } },
  NC: { ...low({ off: 20 }), ...all({ off: 15 }) },
  ND: all({ cats: ['n'], est: true }),
  NE: all({ off: .5, last: true, est: true }),
  NH: { 6: HALFE }, NM: { ...low(HALF), ...all(HALF) }, NY: { 6: HALF }, OH: { 6: HALF, 7: HALF },
  SC: all(THIRDE), TN: { ...low({ off: .475 }), ...all({ off: .35 }) }, UT: { 6: HALFE },
  VA: { 4: { off: 12 }, 5: { off: 12 }, 6: { off: 9 }, 7: { off: 7 } },
  WI: all(THIRDE), WV: { 6: { cats: ['EE'] } }
};
const report = ST._calc = { bad: [] };
for (const [c, by] of Object.entries(S)) for (const [g, o] of Object.entries(by)){
  const m = ST.tests[c] && ST.tests[c].math, G = m && m.grades && m.grades[g];
  if (!G){ report.bad.push(`${c} ${g}: no math profile`); continue; }
  const len = G.len || m.len, cats = G.cats || m.cats, mix = G.mix || m.mix, plan = { last: !!o.last, est: !!o.est };
  if (o.items){ plan.items = Object.keys(cats).filter(k => o.items.test(cats[k])); if (!plan.items.length) report.bad.push(`${c} ${g}: no category matches ${o.items}`); }
  else if (o.cats){ if (o.cats.some(k => !mix[k])) report.bad.push(`${c} ${g}: unknown category in ${o.cats}`);
    const tot = Object.values(mix).reduce((a, b) => a + b, 0); plan.cats = o.cats; plan.off = Math.round(len * o.cats.reduce((a, k) => a + (mix[k] || 0), 0) / tot); }
  else plan.off = o.off < 1 ? Math.round(len * o.off) : o.off;
  if (!plan.items && !(plan.off > 0 && plan.off < len)) report.bad.push(`${c} ${g}: no-calculator part is ${plan.off} of ${len}`);
  m.grades[g] = { ...G, calcOff: plan };
}
// States whose released grade 6-8 questions are long, multi-sentence stories: at least about 35 in 100 of ours are too.
for (const c of ['VA', 'IA']) if (ST.tests[c] && ST.tests[c].math) ST.tests[c].math.wordy = .35;
// The "about" text: one plain sentence about the two parts takes the place of the older "try some of it by hand" advice.
const done = new Set(); // two states can share one profile object
for (const c of Object.keys(S)){ const m = ST.tests[c] && ST.tests[c].math; if (!m || done.has(m)) continue; done.add(m); const was = m.about;
  m.about = function(g, p){ const t = typeof was === 'function' ? was.call(this, g, p || this) : was || '', P = (p || this).calcOff; if (!P || P.items) return t;
    const C = (p || this).calc, kind = (C ? C[g] : +g === 6 ? 'basic' : 'sci') === 'basic' ? 'four-function' : 'scientific', L = (p || this).len, on = L - P.off;
    const keep = t.replace(/([.!?])\s+(?=[A-Z])/g, '$1\n').split('\n').filter(s => !/calculator|by hand/i.test(s)).join(' ');
    return `${keep} The practice test has two parts, like test day: ${P.last ? `a ${kind} calculator is in the toolbar for the first ${on} questions, and the last ${P.off} are done without one` : `the first ${P.off} questions are done without a calculator, and a ${kind} calculator is in the toolbar for the other ${on}`}.${P.est ? ' The state does not publish exactly how its test is split, so the size of each part is our estimate.' : ''}`; }; }
}
