/* Named state tests. Each entry: how a full-length practice test for that state is built.
   Category rules sort existing Owlmark questions (tagged with Florida B.E.S.T. codes, which line up with the
   Common Core skills taught in most states) into the state's reporting categories. Practice only: not
   affiliated with or endorsed by any state education agency or test vendor; never copies released items. */
{
const ST = window.OWL_STATE;
// Code helpers: 'MA.4.NSO.2.3' -> domain 'NSO', cluster 2, benchmark 3.
const parts = it => { const m = /^MA\.\w+\.([A-Z]+)\.(\d+)\.(\d+)/.exec((it.align && it.align['FL-BEST']) || ''); return m ? { d: m[1], c: +m[2], b: +m[3] } : null; };
const own = (it, cats) => it.align && !it.align['FL-BEST'] && cats[it.cat] ? it.cat : null; // state-only questions already carry the state's category

/* ===== Texas: STAAR =====
   Checked 2026-12-16 against TEA STAAR blueprints (effective 2022-23; spring 2027 is the last STAAR before the
   HB 8 through-year tests start in 2027-28) and the TEA calculator policy and assessment FAQ.
   Math, 4 reporting categories (questions per category, midpoint of TEA's range):
     G3 30 Qs: 7-9 / 11-13 / 5-7 / 3-5   G4 32: 7-9 / 10-12 / 8-10 / 3-5   G5 34: 5-7 / 15-17 / 7-9 / 3-5
     G6 36: 8-10 / 13-15 / 5-7 / 6-8     G7 38: 4-6 / 14-16 / 11-13 / 5-7  G8 40: 2-4 / 15-17 / 14-16 / 5-7
   About 1 in 4 questions are 2-point non-multiple-choice (typed answers, select-all, etc.).
   No strict time limit: most students finish in about 3 hours; sessions run 3-4 hours, extra time to end of day.
   Calculators: not allowed in grades 3-7; graphing calculator required in grade 8. */
const TXM = { num: 'Numerical Representations and Relationships', comp: 'Computations and Algebraic Relationships',
  geo: 'Geometry and Measurement', data: 'Data Analysis and Personal Financial Literacy' };
// Which TEKS reporting category a Florida-coded question belongs to, by grade. Notes say which TEKS strand it matches.
const TX_CAT = {
  3: p => p.d === 'NSO' && p.c === 1 || p.d === 'FR' ? 'num'            // 3.2 place value, 3.3 fractions
    : p.d === 'NSO' || p.d === 'AR' ? 'comp'                            // 3.4 computation, 3.5 algebraic reasoning
    : p.d === 'DP' ? 'data' : 'geo',                                    // 3.8 data; 3.6-3.7 geometry and measurement (area too)
  4: p => p.d === 'NSO' && p.c === 1 || p.d === 'FR' && p.c === 1 ? 'num' // 4.2 place value and decimals, 4.3A-D fractions
    : p.d === 'NSO' || p.d === 'FR' || p.d === 'AR' ? 'comp'            // 4.3E, 4.4, 4.5
    : p.d === 'GR' && p.c === 2 ? 'comp'                                // 4.5D perimeter and area formulas sit in category 2
    : p.d === 'DP' ? 'data' : 'geo',
  5: p => p.d === 'NSO' && p.c === 1 ? 'num'                            // 5.2 decimal place value, compare, round
    : p.d === 'NSO' || p.d === 'FR' || p.d === 'AR' ? 'comp'            // 5.3 computation, 5.4 algebraic reasoning
    : p.d === 'DP' ? 'data' : 'geo',                                    // 5.5-5.8 geometry, volume, conversions, coordinate plane
  6: p => p.d === 'NSO' && p.c === 1 || p.d === 'AR' && p.c === 3 ? 'num' // 6.2 number sets, 6.4-6.5 ratios, rates, percents
    : p.d === 'NSO' || p.d === 'AR' ? 'comp'                            // 6.3 operations, 6.6-6.10 expressions and equations
    : p.d === 'DP' ? 'data' : 'geo',                                    // 6.8 area/volume, 6.11 coordinate plane
  7: p => p.d === 'NSO' && p.c === 1 || p.d === 'DP' && p.c === 2 ? 'num' // 7.2 number sets, 7.6 probability (category 1 in grade 7)
    : p.d === 'NSO' || p.d === 'AR' ? 'comp'                            // 7.3 operations, 7.4 proportionality, 7.7-7.11
    : p.d === 'DP' ? 'data' : 'geo',                                    // 7.12 data; 7.5, 7.8-7.9 geometry
  8: p => p.d === 'NSO' && p.b <= 2 ? 'num'                             // 8.2 real numbers, approximating irrationals
    : p.d === 'NSO' && p.b >= 6 ? 'num'                                 // 8.2C-D scientific notation, ordering real numbers
    : p.d === 'NSO' || p.d === 'AR' || p.d === 'F' ? 'comp'             // 8.4-8.5 slope and functions, 8.8 equations
    : p.d === 'DP' ? 'data' : 'geo'                                     // 8.11 data; 8.3, 8.6-8.10 geometry
};
const mathTX = {
  short: 'STAAR Math', test: 'STAAR Mathematics practice', minutes: 0, nonMC: .23,
  timeNote: 'no time limit, like test day', calc: { 8: 'graphing' },
  quota: [{ cat: 'data', n: 2, test: it => !!(it.align && it.align.TEKS) }], // about half of category 4 is personal financial literacy
  cats: TXM,
  grades: {
    3: { len: 30, mix: { num: 8, comp: 12, geo: 6, data: 4 } },
    4: { len: 32, mix: { num: 8, comp: 11, geo: 9, data: 4 } },
    5: { len: 34, mix: { num: 6, comp: 16, geo: 8, data: 4 } },
    6: { len: 36, mix: { num: 9, comp: 14, geo: 6, data: 7 } },
    7: { len: 38, mix: { num: 5, comp: 15, geo: 12, data: 6 } },
    8: { len: 40, mix: { num: 3, comp: 16, geo: 15, data: 6 } }
  },
  cat(it, g){ const o = own(it, TXM); if (o) return o; const p = parts(it); return p ? TX_CAT[g](p) : 'comp'; },
  about(g){ return `Built like the Texas STAAR Grade ${g} math test: ${this.len} questions across the four STAAR reporting categories, including money and personal financial literacy, with typed-answer questions mixed in like the STAAR non-multiple-choice items. ${g === '8' ? 'Grade 8 students may use a graphing calculator on STAAR, so keep one handy.' : 'Calculators are not allowed on STAAR in this grade, so use scratch paper.'} STAAR has no strict time limit (most students finish in about 3 hours), so this practice is untimed too.`; },
  tips: {
    num: 'Read big numbers, decimals and fractions out loud together, and compare prices at the store ("Which is more, 0.6 or 0.58?").',
    comp: 'Turn chores and recipes into problems: "3 bags of 12 apples, how many?" Ask your child to explain each step out loud.',
    geo: 'Measure things at home (a table, a box, a room) and find perimeter, area or volume together.',
    data: 'Make a simple budget together: income, saving, spending and sharing. Read a graph in the news or a sports page and ask questions about it.'
  },
  note: 'Practice scores show strengths and next steps. They are not official STAAR scores and do not predict a STAAR result. Owlmark is not affiliated with the Texas Education Agency.'
};

/* STAAR Reading Language Arts, grades 3-5 (TEA blueprint effective 2022-23, checked 2026-12-16):
   41 questions: Reading 24-26 questions (2 single passages + 1 paired set), Writing 15-17 (2 revising passages,
   2 editing passages, 1 extended constructed response essay based on a source text). 38 one-point items,
   2 two-point items, 1 essay worth 10 points. Genres: fiction, poetry, drama, literary nonfiction, informational,
   argumentative, correspondence, persuasive. No strict time limit. Grades 6-8 RLA: 45 questions (reading banks
   for 6-8 are not built yet, so older children practice with grade 5 until they are). */
const TXR = { read: 'Reading', write: 'Writing' };
const editLang = it => it.cat === 'lang' && (it.tag === 'punct' || it.tag === 'gram'); // capitals, punctuation and grammar items work as one-sentence editing questions
const readTX = {
  short: 'STAAR Reading', test: 'STAAR Reading Language Arts practice', minutes: 0, pools: ['W'],
  timeNote: 'no time limit, like test day', cats: TXR,
  grades: { 3: { len: 41, mix: { read: 25, write: 16 } }, 4: { len: 41, mix: { read: 25, write: 16 } }, 5: { len: 41, mix: { read: 25, write: 16 } } },
  onTest: it => !it.practice || editLang(it),
  cat: it => it.cat === 'write' || editLang(it) ? 'write' : 'read',
  quota: [
    { cat: 'write', n: 1, from: 30, test: it => it.type === 'write' },               // the essay comes near the end
    { cat: 'write', n: 10, test: it => it.cat === 'write' && it.type !== 'write' }    // revising and editing drafts before one-sentence items
  ],
  about(g){ return `Built like the Texas STAAR Grade ${g} reading language arts test: ${this.len} questions. About 25 are reading questions about stories, poems and articles. About 16 are writing questions: fixing and improving student drafts (revising and editing), plus one essay about a short article. The essay is not scored by the app; you will see it on the report with a checklist and a sample answer. STAAR has no strict time limit, so this practice is untimed too.`; },
  writeNote: 'On STAAR, this essay is scored by trained readers for how well it is organized and developed and for conventions. Read it together and check each line.',
  tips: {
    read: 'Read together every day and ask "What is this mostly about?" and "How do you know?" Point to the sentence in the text that proves the answer.',
    write: 'When your child writes, read it aloud together. Ask: Does every sentence fit? Can two short sentences be joined? Are capitals and end marks right?'
  },
  note: 'Practice scores show strengths and next steps. They are not official STAAR scores and do not predict a STAAR result. Owlmark is not affiliated with the Texas Education Agency.'
};

ST.tests.TX = { name: 'STAAR', state: 'Texas', math: mathTX, read: readTX };

/* ===== Smarter Balanced (California CAASPP and other member states) =====
   Checked 2026-12-16 against the Smarter Balanced Mathematics Summative Assessment Blueprint (in use since the
   2018-19 administration, as posted for CAASPP): each test is a computer-adaptive part (CAT) plus a performance
   task (PT), reported by claim.
     Grades 3-5: Claim 1 Concepts and Procedures 17-20 items; Claims 2 and 4 Problem Solving / Modeling and Data
     Analysis 8-10; Claim 3 Communicating Reasoning 8-10 (Claims 2-4 together 18-20 per test).
     Grades 6-8: Claim 1 16-20; Claims 2/4 8-10; Claim 3 8-10.
   Not timed. Item types: multiple choice, multiple select, typed numbers and equations, tables, short written
   explanations. Calculators only on some grade 6-8 items. Oregon (OSAS) gives a shortened version and Michigan and
   Vermont use their own tests, so they are not listed here. */
const SBM = { c1: 'Concepts and Procedures', c24: 'Problem Solving, Modeling and Data Analysis', c3: 'Communicating Reasoning' };
const C3 = /\b(which statement|is (he|she|they) (correct|right)|true\?|explain|reason|mistake|error|agree|which (is|are) true|always|never|prove|justif|why does|how do you know|which sentence|compare)/i;
const C24 = /(\$|store|bought|buy|cost|graph|table|plot|chart|data|recipe|miles|feet|team|class|students|game|garden|party|trip|map|survey|has \d|had \d|each|altogether|in all|how many more|left)/i;
const mathSB = {
  minutes: 0, nonMC: .3, pools: ['MR'], timeNote: 'no time limit, like test day', cats: SBM,
  grades: { 3: { len: 38, mix: { c1: 19, c24: 9, c3: 10 } }, 4: { len: 38, mix: { c1: 19, c24: 9, c3: 10 } }, 5: { len: 38, mix: { c1: 19, c24: 9, c3: 10 } },
    6: { len: 37, mix: { c1: 18, c24: 9, c3: 10 } }, 7: { len: 37, mix: { c1: 18, c24: 9, c3: 10 } }, 8: { len: 37, mix: { c1: 18, c24: 9, c3: 10 } } },
  cat: it => it.reason || C3.test(it.stem || '') ? 'c3' : C24.test(it.stem || '') || it.fig ? 'c24' : 'c1',
  quota: [{ cat: 'c3', n: 6, test: it => !!it.reason }],
  tips: {
    c1: 'Practice the basic skills a few minutes a day: facts, place value, fractions. Ask your child to show the steps on paper.',
    c24: 'Turn everyday moments into word problems (shopping, cooking, sports scores) and ask your child to explain which operation to use and why.',
    c3: 'Make a mistake on purpose ("Is 3/4 smaller than 1/2?") and ask your child to prove whether you are right. Explaining is a skill this test scores.'
  }
};

/* ELA (same consortium blueprint, as of 2018-19): Claim 1 Reading 14-16 items in grades 3-5 (2 literary + 2 informational
   passages) and 14-17 in 6-8; Claim 2 Writing 6 CAT items + a full essay in the performance task; Claim 3 Listening
   8-9 items about 3-4 audio clips; Claim 4 Research 8 CAT items + performance task. */
const SB_NAME = { CA: ['California', 'CAASPP'], CT: ['Connecticut', 'Smarter Balanced'], DE: ['Delaware', 'DeSSA'], HI: ['Hawaii', 'Smarter Balanced'], ID: ['Idaho', 'ISAT'],
  NV: ['Nevada', 'SBAC'], SD: ['South Dakota', 'Smarter Balanced'], WA: ['Washington', 'Smarter Balanced'], DC: ['District of Columbia', 'DC CAPE'] };
const SBR = { read: 'Reading', write: 'Writing', listen: 'Listening', research: 'Research' };
const readSB = {
  minutes: 0, pools: ['W', 'LR'], timeNote: 'no time limit, like test day', cats: SBR,
  grades: { 3: { len: 41, mix: { read: 15, write: 9, listen: 8, research: 9 } }, 4: { len: 41, mix: { read: 15, write: 9, listen: 8, research: 9 } }, 5: { len: 41, mix: { read: 15, write: 9, listen: 8, research: 9 } } },
  onTest: it => !it.practice || editLang(it),
  cat: it => it.cat === 'write' || editLang(it) ? 'write' : it.cat === 'listen' || it.cat === 'research' ? it.cat : 'read',
  quota: [{ cat: 'write', n: 1, from: 30, test: it => it.type === 'write' }, { cat: 'write', n: 4, test: it => it.cat === 'write' && it.type !== 'write' }],
  writeNote: 'On the real test, this essay is the performance task. Trained readers score it for organization and purpose, evidence and elaboration, and conventions. Read it together and check each line.',
  tips: {
    read: 'Read together every day and ask "What is the main idea?" and "Which sentence proves it?"',
    write: 'Have your child reread their writing out loud and fix one thing: a missing capital, a run-on, or a better word.',
    listen: 'Listen to a short podcast, audiobook or news story together, then ask two questions about it without replaying.',
    research: 'When your child looks something up, ask "Who wrote this? Is it a fact or an opinion? Which part answers your question?"'
  }
};
for (const [code, [state, nm]] of Object.entries(SB_NAME)){
  const full = nm === 'Smarter Balanced' || nm === 'SBAC' ? nm : `${nm} (Smarter Balanced)`;
  ST.tests[code] = { name: nm, state, math: { ...mathSB, short: `${nm} Math`, test: `${full} Mathematics practice`,
    about(g){ return `Built like the ${state} ${full} Grade ${g} math test: ${this.len} questions in the three areas the test reports: concepts and procedures, problem solving and modeling, and communicating reasoning (deciding whether an answer is right and why). The real test adapts to your child and ends with a performance task; this practice mixes the same kinds of questions. ${+g >= 6 ? 'A calculator is allowed on some grade ' + g + ' questions.' : 'Calculators are not used in this grade.'} It is not timed.`; },
    note: `Practice scores show strengths and next steps. They are not official ${nm} scores and do not predict a ${nm} result. Owlmark is not affiliated with Smarter Balanced or the ${state} education department.` },
    read: { ...readSB, short: `${nm} ELA`, test: `${full} English Language Arts practice`,
    about(g){ return `Built like the ${state} ${full} Grade ${g} English language arts test: ${this.len} questions in the four areas the test reports. Reading: stories and articles. Writing: fixing and improving drafts, plus an essay about a short article. Listening: your child presses Play to hear a short talk or story, then answers. Research: choosing good sources and details. The essay is not scored by the app; you will see it on the report with a checklist and a sample answer. It is not timed.`; },
    note: `Practice scores show strengths and next steps. They are not official ${nm} scores and do not predict a ${nm} result. Owlmark is not affiliated with Smarter Balanced or the ${state} education department.` } };
}
}
