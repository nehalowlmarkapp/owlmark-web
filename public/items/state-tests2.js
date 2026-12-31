/* More named state tests, built from two shared recipes:
   mathCC: a state math test reported by Common Core domains or groups of domains (each state names its own
   categories; a map says which domain goes where), and readCC: a state reading test reported by literature,
   informational text, vocabulary/language and writing. Blueprint facts are in the comment above each state, with
   the date they were checked against that state's education department. Practice only: not affiliated with or
   endorsed by any state education agency or test vendor; never copies released items. */
{
const ST = window.OWL_STATE, cc = ST.ccDomain;
const parts = it => { const m = /^MA\.\w+\.([A-Z]+)\.(\d+)\.(\d+)/.exec((it.align && it.align['FL-BEST']) || ''); return m ? { d: m[1], c: +m[2], b: +m[3] } : null; };
const editLang = it => it.cat === 'lang' && (it.tag === 'punct' || it.tag === 'gram');
const isDraft = it => /^w\d-/.test(it.id || '');
const disclaim = (nm, agency) => `Practice scores show strengths and next steps. They are not official ${nm} scores and do not predict a ${nm} result. Owlmark is not affiliated with ${agency}.`;
const C24 = /(\$|store|bought|buy|cost|graph|table|plot|chart|data|recipe|miles|feet|team|class|students|game|garden|party|trip|map|survey|has \d|had \d|each|altogether|in all|how many more|left)/i;
const calcNote = { none: 'Calculators are not allowed in this grade.' };

// At-home tips by Common Core domain; each state category gets the tip of the first domain it holds.
const TIP_D = { OA: 'Practice times tables and "missing number" puzzles (3 × ? = 24).', NBT: 'Round prices at the store and add them in your head.', NF: 'Cut food into equal parts and name and compare the fractions.',
  MD: 'Measure things at home, tell time, and read graphs together.', G: 'Find shapes, angles and lines of symmetry around the house.', RP: 'Compare unit prices at the store and double or halve recipes.',
  NS: 'Use a thermometer or a bank balance to talk about negative numbers and decimals.', EE: 'Turn a sentence into an equation ("5 more than a number is 12") and solve it.',
  F: 'Make a table for a weekly allowance and graph it.', SP: 'Collect data (heights, game scores) and find the mean and median.' };

/* mathCC(o): o = { nm, agency, short, test, timeNote, nonMC, pools, quota, catFn(it, g, prof) -> key or null,
   grades: { g: { len, cats: { key: name }, of: { domain: key or null (null = not on this test) }, mix, minutes? } },
   about(g, prof) -> text, tips? } */
function mathCC(o){
  const tips = { ...(o.tips || {}) };
  for (const gr of Object.values(o.grades)) for (const [d, k] of Object.entries(gr.of)) if (k && !tips[k] && TIP_D[d]) tips[k] = TIP_D[d];
  return { short: o.short, test: o.test, minutes: 0, nonMC: o.nonMC == null ? .15 : o.nonMC, timeNote: o.timeNote || 'untimed practice', pools: o.pools, quota: o.quota,
    grades: o.grades, tips,
    onTest(it, g){ return !it.practice && this.of[cc(it, g)] !== null; },
    cat(it, g){ const k = o.catFn && o.catFn(it, g, this); if (k) return k; return this.of[cc(it, g)] || Object.keys(this.cats)[0]; },
    about(g){ return o.about(g, this); },
    note: disclaim(o.nm, o.agency) };
}

ST.mathCC = mathCC; // used by state files loaded later (items/state-in.js); ST.readCC is set below

/* Reading passages carry no genre, so a passage counts as literature or informational text by which kind of
   question most often uses it (vocabulary questions then follow their passage). */
const GENRE = window.OWL_MEMO();
function genre(it, g){
  if (it.cat === 'lit' || it.cat === 'inf') return it.cat;
  const gk = 'R' + g;
  if (!GENRE[gk]){ const u = {}, b = window.OWL_BANK[gk];
    for (const x of (b && b.items) || []) if (x.psg && (x.cat === 'lit' || x.cat === 'inf')) for (const k of new Set([String(x.psg), ...[].concat(x.psg)])){ const c = u[k] = u[k] || { lit: 0, inf: 0 }; c[x.cat]++; }
    GENRE[gk] = Object.fromEntries(Object.entries(u).map(([p, c]) => [p, c.lit >= c.inf ? 'lit' : 'inf'])); }
  return GENRE[gk][String(it.psg)] || (Array.isArray(it.psg) && GENRE[gk][it.psg[0]]) || 'inf'; // a pair with no story or article question of its own goes by its first text
}
/* readCC(o): o = { nm, agency, short, test, timeNote, cats, grades: { g: { len, mix, minutes?, quota? } },
   essay (long essays from pool W), sr (2-point answers from pool SR), drafts (revising/editing drafts from W),
   lang (one-sentence grammar and punctuation questions), voc (vocabulary is its own category), listen (pool LR),
   about(g, prof), writeNote, tips } */
const RC = { lit: 'Reading literature', inf: 'Reading informational text', voc: 'Vocabulary', lang: 'Language and editing', resp: 'Written responses', listen: 'Listening', research: 'Research' };
// Our banks keep summaries, comparing texts and rhetoric in the same group as vocabulary (Florida's "across genres" group). They are
// reading questions, so a state that counts vocabulary on its own gets them as literature or informational text (found 2026-12-29).
const NOTVOC = /\.R\.3\.[234]$/;
ST.notVoc = it => it.cat === 'voc' && NOTVOC.test((it.align && it.align['FL-BEST']) || '');
function readCC(o){
  const pools = [].concat(o.essay || o.drafts ? ['W'] : [], o.essay ? ['EW'] : [], o.sr ? ['SR'] : [], o.listen ? ['LR'] : []);
  for (const gr of Object.values(o.grades)) gr.cap = (gr.cap || []).concat([{ n: gr.resp || gr.mix.resp || 0, test: it => it.type === 'write' }]); // no more written answers than the test has
  return { short: o.short, test: o.test, minutes: 0, pools, alt: !!o.alt, timeNote: o.timeNote || 'untimed practice', grades: o.grades,
    cats: Object.fromEntries(o.cats.map(k => [k, (o.names || {})[k] || RC[k]])),
    onTest(it, g){
      if (it.type === 'write') return it.solo && !it.essay ? !!(o.sr && (o.sr === true || o.sr(g))) : !!(o.essay && (o.essay === true || o.essay(g)));
      if (editLang(it)) return !!o.lang;
      if (it.cat === 'write') return !!(o.drafts && (o.drafts === true || o.drafts(g))); // revising and editing drafts
      if (it.cat === 'listen') return o.listen === true;
      if (it.cat === 'research') return !!o.listen;                    // listen: 'research' = research sets only
      return !it.practice;
    },
    cat(it, g){
      if (it.own && this.cats[it.cat]) return it.cat; // a state's own categories (Alabama grade 3: phonological awareness, fluency, phonics)
      if (it.type === 'write') return 'resp';
      if (it.cat === 'write') return this.cats.write ? 'write' : this.cats.lang ? 'lang' : 'resp'; // draft questions
      if (editLang(it)) return this.cats.lang ? 'lang' : this.cats.write ? 'write' : 'resp';         // one-sentence grammar and punctuation
      if (it.cat === 'listen' || it.cat === 'research') return this.cats[it.cat] ? it.cat : 'inf';
      if (it.cat === 'voc' && this.cats.voc && (o.across || !ST.notVoc(it))) return 'voc'; // across: South Carolina's own "Across Genres" category
      return genre(it, g);
    },
    about(g){ return o.about(g, this); },
    writeNote: o.writeNote || 'On test day, trained readers score written answers with a rubric. Read the answer together and check each line.',
    tips: { lit: 'After reading a story together, ask "What lesson does the character learn? Which part shows it?"', inf: 'After reading an article, ask "What is the main idea? Which two details prove it?"',
      voc: 'When you meet a new word, ask your child to guess its meaning from the sentence, then check together.', lang: 'Proofread a short note together: capitals, end marks, commas and verbs that match.',
      resp: 'Practice answers that state an idea, give evidence from the text, and explain it.', listen: 'Listen to a short podcast or audiobook together, then ask two questions without replaying.',
      research: 'When your child looks something up, ask "Which source is best? Which part answers your question?"', ...(o.tips || {}) },
    note: disclaim(o.nm, o.agency) };
}
ST.readCC = readCC;
/* Pool 'EW' (essay from a bank passage): one longer essay prompt for each single reading passage in the bank, so
   tests with two essays (IAR, NJSLA, TCAP) can run many times without repeating a prompt. Literature passages get
   a literary analysis prompt, informational passages an explanatory one. Not scored by the app. */
ST.lazy.EW = gk => {
  const b = window.OWL_BANK[gk]; if (!b || !b.passages || gk === 'RK' || gk === 'R1') return []; // no essays in kindergarten and grade 1
  const g = gk.slice(1), out = [], R = ST.lib.rng('owl-ew-' + gk), seen = new Set();
  for (const x of b.items){
    if (x.practice || typeof x.psg !== 'string' || seen.has(x.psg) || !b.passages[x.psg]) continue;
    seen.add(x.psg); const p = b.passages[x.psg], kind = p.poem ? 'lit' : genre({ psg: x.psg }, g), T = `"${p.title}"`;
    const lit = [`Write an essay that explains how the main character in ${T} changes from the beginning to the end. Use details from the story to support your ideas.`,
      `Write an essay that explains a theme of ${T}. Explain how the author develops this theme, using details from the text.`,
      `Write an essay about how the character's actions in ${T} lead to the ending. Use details from the text to support your essay.`];
    const inf = [`Write an essay that explains the most important ideas in ${T}. Use facts and details from the article to support your explanation.`,
      `Write an essay that explains how the author of ${T} supports the main idea. Use at least three details from the text.`,
      `Write an essay that explains what readers can learn from ${T} and why it matters. Use facts and details from the text.`];
    const stem = (kind === 'lit' ? lit : inf)[Math.floor(R() * 3)];
    out.push({ id: `ew-${gk.toLowerCase()}-${x.psg}`, cat: 'resp', type: 'write', solo: true, essay: true, diff: Math.min(3, (p.diff || 2) + 1), psg: x.psg,
      align: { CCSS: `${kind === 'inf' ? 'RI' : 'RL'}.${g}.${kind === 'inf' ? 2 : 3}, W.${g}.2, W.${g}.9` }, stem,
      plan: ['Introduce the topic and state your main idea.', 'Write two or three body paragraphs, each with details from the text.', 'Explain how each detail supports your idea.', 'End with a conclusion.'],
      len: 'Write 3 to 5 paragraphs.',
      rubric: ['Begins with a clear main idea that answers the prompt', 'Uses details and quotes from the text that fit the idea', 'Explains how the details support the idea', 'Ideas are in a logical order with linking words (for example, also, because, in the end)', 'Has a conclusion', 'Uses correct capitals, punctuation and spelling'] });
  }
  // Paired texts that carry their own essay prompt (items/r5..r8-level.js: pair + essay on the first text).
  for (const [k, p] of Object.entries(b.passages)) if (p.pair && p.essay && b.passages[p.pair])
    out.push({ id: `ew-${gk.toLowerCase()}-${k}-pair`, cat: 'resp', type: 'write', solo: true, essay: true, lvl: true, diff: 3, psg: [k, p.pair],
      align: { CCSS: `RI.${g}.9, W.${g}.2, W.${g}.9` }, stem: p.essay,
      plan: ['Introduce both texts and state your main idea.', 'Write a paragraph about the first text, with details from it.', 'Write a paragraph about the second text, with details from it.', 'Explain how the two are alike or different.', 'End with a conclusion.'],
      len: 'Write 4 to 5 paragraphs.',
      rubric: ['Begins with a clear main idea that answers the prompt', 'Uses details from BOTH texts', 'Explains how the two texts are alike or different', 'Ideas are in a logical order with linking words (for example, however, in contrast, both)', 'Has a conclusion', 'Uses correct capitals, punctuation and spelling'] });
  return out;
};
const essayQ = (n, from) => Array.from({ length: n }, (_, i) => ({ cat: 'resp', n: i + 1, from: from[i], test: it => it.type === 'write' }));
const essayF = (n, from) => Array.from({ length: n }, (_, i) => ({ cat: 'resp', n: i + 1, from: from[i], force: true, test: it => it.type === 'write' && (!!it.essay || !it.solo) })); // forced: short tests otherwise fill up before the essay
const draftQ = (cat, n) => ({ cat, n, test: it => it.type !== 'write' && isDraft(it) });

/* ===== Tennessee: TCAP =====
   Checked 2026-12-16 against TDOE TCAP math blueprints (June 2025) and assessment overviews. Math grades 3-8:
   37-42 operational items. G3 Computation with Whole Numbers 22-30% (3.OA.A, 3.OA.C, 3.NBT.A), Fractions 15-20%,
   Number Relationships and Patterns 15-20% (3.OA.B, 3.OA.D), Geometric and Measurement Concepts 35-43%.
   G4 27-33 / 30-38 / 17-20 (4.OA.B-C, 4.NBT.A) / 15-23. G5 Computation incl. decimals and expressions 20-25,
   Fractions 25-33, Number Relationships and Patterns 15-20 (5.OA.B, 5.NBT.A), Geometric and Measurement 27-35.
   G6 Number Relationships 30-40, Expressions and Equations 30-35, Ratios and Rates 12-18, Geometry and Data 15-20.
   G7 17-23 / 25-30 / Proportional Reasoning 17-25 / 25-38. G8 Number Relationships (8.NS, 8.EE.A) 17-23,
   Expressions and Equations 22-30, Functions 17-25, Geometry and Data 30-35. All selected response (multiple choice
   and multiple select), 1 point each. Three subparts, the first without a calculator: 110 minutes in grades 3-5 (22-24 of 43-53
   questions without), 115 in grades 6-8 (Grades 3-5 and 6-8 Math Assessment Overviews, June 2026). Four-function calculator in
   grades 3-5 (Math Calculator Guidance 2026). ELA time: 180 minutes in grades 3-4, 200 in grade 5, 230 in grades 6-8 (ELA
   Assessment Overviews); the unscored writing tryout added in spring 2027 is left out.
   ELA grades 3-5: Part 1 writing (G3: 3 passage sets each with a short writing prompt, 3 x 40 min; G4-5: 2 sets each
   with an essay, 2 x 80 min) and Part 2 reading (6 passage sets, 100-120 min) with 4-7 editing items. */
const TNC = { cw: 'Computation with Whole Numbers', fr: 'Fractions', nrp: 'Number Relationships and Patterns', gm: 'Geometric and Measurement Concepts',
  nr: 'Number Relationships', ee: 'Expressions and Equations', rr: 'Ratios and Rates', pr: 'Proportional Reasoning', gd: 'Geometry and Data', fn: 'Functions' };
const pick = keys => Object.fromEntries(keys.map(k => [k, TNC[k]]));
const tnMath = mathCC({ nm: 'TCAP', agency: 'the Tennessee Department of Education', short: 'TCAP Math', test: 'TCAP Mathematics practice', nonMC: .1,
  timeNote: 'untimed practice',
  grades: {
    // Grade 2 (optional for districts). TCAP Assessment Blueprint, Math - Grade 2 (Nick's download, 2026-12-22): 37-42 operational
    // items; Computation with Whole Numbers (2.OA.A, 2.OA.B, 2.NBT.B) 25-33% of items, Number Relationships and Patterns (2.OA.C,
    // 2.OA.D, 2.NBT.A) 22-30%, Measurement Concepts (2.MD.A-C) 22-30%, Data and Geometric Concepts (2.MD.D, 2.G.A) 15-23%.
    // Built at 40: 12 / 10 / 10 / 8. (The 2018 overview's 53 items included field-test items.) Two no-calculator subparts, 82 minutes,
    // answers in a booklet, part read aloud (Grade 2 Mathematics Assessment Overview).
    2: { len: 40, cats: { cw: TNC.cw, nrp: TNC.nrp, ms: 'Measurement Concepts', dg: 'Data and Geometric Concepts' }, of: { OA: 'nrp', NBT: 'cw', MD: 'ms', G: 'dg' }, mix: { cw: 12, nrp: 10, ms: 10, dg: 8 } },
    3: { len: 40, minutes: 110, cats: pick(['cw', 'fr', 'nrp', 'gm']), of: { OA: 'cw', NBT: 'cw', NF: 'fr', MD: 'gm', G: 'gm' }, mix: { cw: 10, fr: 7, nrp: 7, gm: 16 } },
    4: { len: 40, minutes: 110, cats: pick(['cw', 'fr', 'nrp', 'gm']), of: { OA: 'cw', NBT: 'cw', NF: 'fr', MD: 'gm', G: 'gm' }, mix: { cw: 12, fr: 14, nrp: 7, gm: 7 } },
    5: { len: 40, minutes: 110, cats: { ...pick(['cw', 'fr', 'nrp', 'gm']), cw: 'Computation with Whole Numbers and Decimals; Evaluating Expressions' }, of: { OA: 'cw', NBT: 'cw', NF: 'fr', MD: 'gm', G: 'gm' }, mix: { cw: 9, fr: 12, nrp: 7, gm: 12 } },
    6: { len: 40, minutes: 115, cats: pick(['nr', 'ee', 'rr', 'gd']), of: { NS: 'nr', EE: 'ee', RP: 'rr', G: 'gd', SP: 'gd' }, mix: { nr: 14, ee: 13, rr: 6, gd: 7 } },
    7: { len: 40, minutes: 115, cats: pick(['nr', 'ee', 'pr', 'gd']), of: { NS: 'nr', EE: 'ee', RP: 'pr', G: 'gd', SP: 'gd' }, mix: { nr: 8, ee: 11, pr: 8, gd: 13 } },
    8: { len: 40, minutes: 115, cats: pick(['nr', 'ee', 'fn', 'gd']), of: { NS: 'nr', EE: 'ee', F: 'fn', G: 'gd', SP: 'gd' }, mix: { nr: 8, ee: 10, fn: 8, gd: 14 } }
  },
  // Number relationships and patterns (grades 3-5): place value, properties, factors and patterns, by Florida benchmark.
  catFn(it, g){ g = +g;
    if (g === 2){ const p = parts(it); if (!p) return null; // adding and subtracting = computation; place value, equations, even/odd, arrays = number relationships
      return p.d === 'NSO' ? (p.c === 1 ? 'nrp' : 'cw') : p.d === 'AR' ? (p.c === 1 ? 'cw' : 'nrp') : p.d === 'M' ? 'ms' : p.d === 'DP' || p.d === 'GR' || p.d === 'FR' ? 'dg' : null; }
    if (g > 5){ const p = parts(it); return g === 8 && p && p.d === 'NSO' ? 'nr' : null; }
    const d = cc(it, g), p = parts(it); if (!p || (d !== 'OA' && d !== 'NBT')) return null;
    if (g === 3) return p.d === 'AR' ? 'nrp' : 'cw';
    if (g === 4) return p.d === 'NSO' && p.c === 1 || p.d === 'AR' && p.c >= 2 ? 'nrp' : 'cw';
    return p.d === 'NSO' && p.c === 1 || p.d === 'AR' && p.c === 3 ? 'nrp' : 'cw'; },
  about: (g, p) => +g === 2 ? `Built like the Tennessee TCAP Grade 2 math test, which districts may choose to give: ${p.len} questions across the four reporting categories (adding and subtracting, number relationships and patterns, measurement, and data and shapes), in the same balance as the state blueprint (37 to 42 scored questions). The real test has two parts (82 minutes), no calculator, and the teacher reads part of it aloud. This practice is untimed, and every question has a Read to me button.` : `Built like the Tennessee TCAP Grade ${g} math test: ${p.len} questions across the four TCAP reporting categories, in the same balance as the state blueprint. On TCAP every question is multiple choice or "choose all that apply". The timer matches test day: ${+g <= 5 ? 110 : 115} minutes, which the real test splits into three parts. The first part does not allow a calculator.`
});
const tnRead = readCC({ nm: 'TCAP', agency: 'the Tennessee Department of Education', short: 'TCAP ELA', test: 'TCAP English Language Arts practice',
  cats: ['lit', 'inf', 'lang', 'resp'], drafts: true, essay: g => +g >= 4 || +g === 2, sr: g => +g === 3,
  timeNote: 'untimed practice (test day: a writing part and a reading part)',
  grades: {
    // Grade 2 (optional for districts). TCAP Assessment Blueprint, English Language Arts - Grade 2 (Nick's download, 2026-12-22):
    // 29-34 operational items, 40 points. Reading: Informational Text 25-44% of items, Reading: Literature 25-44%, Foundational
    // Literacy 31-56% (phonics and word recognition 4-12 points, vocabulary 2-8, word composition 2-8, sentence composition 2-8),
    // Written Expression 4-8% of items (10 points). Built at 32: 9 / 9 / 12 (phonics 5, vocabulary 3, spelling and sentences 4) / 2.
    // Phonics, sentence and writing questions are the printed grade 2 ones in items/al-r2.js (pool TN-R2). Overview: the teacher
    // reads the writing passages and prompts aloud; parts are 13 to 28 minutes each.
    2: { len: 32, cats: { lit: 'Reading: Literature', inf: 'Reading: Informational Text', phon: 'Foundational Literacy: phonics and word recognition', voc: 'Foundational Literacy: vocabulary', lang: 'Foundational Literacy: spelling and sentences', resp: 'Written Expression' },
      mix: { lit: 9, inf: 9, phon: 5, voc: 3, lang: 4, resp: 2 },
      quota: [{ cat: 'phon', n: 5, force: true, test: it => it.own && it.cat === 'phon' }, { cat: 'lang', n: 4, force: true, test: it => it.own && it.cat === 'lang' }, { cat: 'resp', n: 2, from: 12, force: true, test: it => it.type === 'write' && it.own }] },
    3: { len: 45, minutes: 180, mix: { lit: 18, inf: 20, lang: 5, resp: 2 }, quota: [draftQ('lang', 5), ...essayF(2, [10, 26])] }, // Grades 3-5 ELA overview (re-read 2026-12-21): grade 3 has two short written answers, grades 4-5 one multi-paragraph response
    4: { len: 45, minutes: 180, mix: { lit: 19, inf: 20, lang: 5, resp: 1 }, quota: [draftQ('lang', 5), ...essayF(1, [10])] },
    5: { len: 45, minutes: 200, mix: { lit: 19, inf: 20, lang: 5, resp: 1 }, quota: [draftQ('lang', 5), ...essayF(1, [10])] },
    // Grades 6-8 (added 2026-12-21; ELA Grades 6-8 Assessment Overview and grade 7 blueprint revised June 2023): four subparts, 230 minutes,
    // ONE writing prompt (16 of 56 points), 30-42 operational items: Literature and Informational about a third each, Vocabulary 13-18%, Conventions 13-14%.
    ...Object.fromEntries([6, 7, 8].map(g => [g, { len: 38, minutes: 230, mix: { lit: 16, inf: 16, lang: 5, resp: 1 }, quota: [draftQ('lang', 5), ...essayF(1, [10])] }])) },
  about: (g, p) => +g === 2 ? `Built like the Tennessee TCAP Grade 2 English language arts test, which districts may choose to give: ${p.len} questions in the same balance as the state blueprint (29 to 34 scored questions). Reading questions about stories and articles, phonics, vocabulary, spelling and sentence questions, and two short pieces of writing about a text. On test day the teacher reads the writing passages aloud; here every question has a Read to me button. This practice is untimed. Written answers are not scored by the app; you will see them on the report with a checklist.` : `Built like the Tennessee TCAP Grade ${g} English language arts test: ${p.len} questions. Reading questions about stories, poems and articles, a short editing passage ("make no change" or fix the underlined part), and ${+g === 3 ? 'two short written answers about a text' : 'one essay written from a text'}, like the TCAP writing part. The timer matches test day: ${+g >= 6 ? 230 : +g === 5 ? 200 : 180} minutes in all, in several parts, so take breaks. Written answers are not scored by the app; you will see them on the report with a checklist.`,
  writeNote: 'On TCAP, writing is scored with a state rubric for focus, development, organization and language. Read the answer together and check each line.'
});
ST.tests.TN = { name: 'TCAP', state: 'Tennessee', math: tnMath, read: tnRead };
tnMath.calc = { 3: 'basic', 4: 'basic', 5: 'basic', 6: 'basic', 7: 'sci', 8: 'sci' };

/* ===== North Carolina: End-of-Grade (EOG) =====
   Checked 2026-12-16 against NCDPI EOG test specifications. Math: 40 operational items in grades 3-5 (20 calculator
   inactive, 20 active), 45 in grades 6-8 (15 inactive, 30 active); four-option multiple choice, gridded/numeric
   entry and technology-enhanced, 1 point each. Domain weights G3 OA 32-36%, NBT 9-13, NF 28-32, MD+G 23-27.
   G4 14-18 / 25-29 / 30-34 / 23-27. G5 9-13 / 25-29 / 39-43 / 19-23. G6 RP 24-28, NS 20-24, EE 22-26, G 12-16,
   SP 12-16. G7 RP 24-28, NS 8-12, EE 20-24, G 16-20, SP 22-26. G8 NS+EE 24-28, F 28-32, G 24-28, SP 16-20.
   Reading: grades 3-5 have 5 selections x 8 items = 40 operational four-option multiple-choice items
   (literature 38-42%, informational 46-50%, language L.4-L.5 13-15%). Most students take about 120 minutes;
   the maximum is 180 minutes.
   Re-checked 2026-12-21 from the NCDPI EOG page Nick sent (specifications dated April 9, 2026, Edition 5): math unchanged.
   Reading grades 6-8: 6 operational selections with 5-8 items each, 44 operational items (52 with the field-test
   selection); literature 36-41%, informational 43-47%, language 11-16%. Calculators: four-function with memory key on
   the calculator-active half in grades 3-5, scientific in grades 6-8 (grade 8 also has a graphing calculator). */
const NCD = { OA: 'Operations and Algebraic Thinking', NBT: 'Number and Operations in Base Ten', NF: 'Number and Operations: Fractions', MDG: 'Measurement and Data; Geometry',
  RP: 'Ratios and Proportional Relationships', NS: 'The Number System', EE: 'Expressions and Equations', G: 'Geometry', SP: 'Statistics and Probability', NSEE: 'The Number System; Expressions and Equations', F: 'Functions' };
const ncC = keys => Object.fromEntries(keys.map(k => [k, NCD[k]]));
const ncE = { OA: 'OA', NBT: 'NBT', NF: 'NF', MD: 'MDG', G: 'MDG' };
const ncMath = mathCC({ nm: 'NC EOG', agency: 'the North Carolina Department of Public Instruction', short: 'NC EOG Math', test: 'North Carolina End-of-Grade Mathematics practice', nonMC: .1,
  timeNote: 'untimed practice (test day: about 2 hours for most students)',
  grades: {
    3: { len: 40, cats: ncC(['OA', 'NBT', 'NF', 'MDG']), of: ncE, mix: { OA: 14, NBT: 4, NF: 12, MDG: 10 } },
    4: { len: 40, cats: ncC(['OA', 'NBT', 'NF', 'MDG']), of: ncE, mix: { OA: 6, NBT: 11, NF: 13, MDG: 10 } },
    5: { len: 40, cats: ncC(['OA', 'NBT', 'NF', 'MDG']), of: ncE, mix: { OA: 4, NBT: 11, NF: 16, MDG: 9 } },
    6: { len: 45, cats: ncC(['RP', 'NS', 'EE', 'G', 'SP']), of: { RP: 'RP', NS: 'NS', EE: 'EE', G: 'G', SP: 'SP' }, mix: { RP: 12, NS: 10, EE: 11, G: 6, SP: 6 } },
    7: { len: 45, cats: ncC(['RP', 'NS', 'EE', 'G', 'SP']), of: { RP: 'RP', NS: 'NS', EE: 'EE', G: 'G', SP: 'SP' }, mix: { RP: 12, NS: 4, EE: 10, G: 8, SP: 11 } },
    8: { len: 45, cats: ncC(['NSEE', 'F', 'G', 'SP']), of: { NS: 'NSEE', EE: 'NSEE', F: 'F', G: 'G', SP: 'SP' }, mix: { NSEE: 12, F: 13, G: 12, SP: 8 } }
  },
  about: (g, p) => `Built like the North Carolina End-of-Grade Grade ${g} math test: ${p.len} questions across the same domains, in the same balance as the state test specifications. Most questions are multiple choice with four choices; a few need a typed number, like the EOG gridded questions. On test day ${+g <= 5 ? 'half the questions' : '15 of the 45 questions'} must be done without a calculator and the rest allow a ${+g <= 5 ? 'four-function' : 'scientific'} calculator, so do the first ${+g <= 5 ? 'half' : 'third'} by hand. Most students finish in about 2 hours; this practice is untimed.`
});
const ncRead = readCC({ nm: 'NC EOG', agency: 'the North Carolina Department of Public Instruction', short: 'NC EOG Reading', test: 'North Carolina End-of-Grade Reading practice',
  cats: ['lit', 'inf'], // word-meaning (L.4-L.5) questions are asked about the passages, so they count with their passage here
  timeNote: 'untimed practice (test day: about 2 hours for most students)',
  grades: { 3: { len: 40, mix: { lit: 18, inf: 22 } }, 4: { len: 40, mix: { lit: 18, inf: 22 } }, 5: { len: 40, mix: { lit: 18, inf: 22 } },
    6: { len: 42, mix: { lit: 19, inf: 23 } }, 7: { len: 42, mix: { lit: 19, inf: 23 } }, 8: { len: 42, mix: { lit: 19, inf: 23 } } },
  about: (g, p) => `Built like the North Carolina End-of-Grade Grade ${g} reading test: ${p.len} multiple-choice questions ${+g >= 6 ? '(the real test counts 44) ' : ''}about stories, poems and articles, with about 2 in 5 on literature and the rest on informational text, including questions on word meanings. Most students finish in about 2 hours; this practice is untimed.`
});
ST.tests.NC = { name: 'NC End-of-Grade', state: 'North Carolina', math: ncMath, read: ncRead };
ST.tests.NC.math.calc = { 3: 'basic', 4: 'basic', 5: 'basic', 6: 'sci', 7: 'sci', 8: 'sci' };

/* ===== Ohio: Ohio's State Tests (OST) =====
   Checked 2026-12-16 against ODEW Spring 2026 subscale ranges, the Spring 2026 technical summary and the OST testing
   times. Math maximum raw score 49 in grades 3-5 and 52 in grades 6-8. Points by reporting category:
   G3 Multiplication and Division 14, Numbers and Operations 11, Geometry 13, Fractions 11. G4 Multiplication and
   Division 19, Fractions 18, Geometry 12. G5 Fractions 17, Decimals 20, Geometry 12. G6 Ratios and Proportions 13,
   Expressions and Equations 17, Geometry and Statistics 11, The Number System 11. G7 Ratios and Proportions 12,
   The Number System 16, Geometry 11, Statistics and Probability 13. G8 Expressions and Equations 15, Functions 11,
   Geometry 15, Number System 11. Two parts: grades 3-5 math 75 + 75 minutes, grades 6-8 90 + 90.
   ELA grades 3-5 (two parts of 90 minutes): Reading for Information 16, Reading for Literature 15-16, Writing 8
   points (written answers scored for elaboration, organization and conventions). Item counts are not published,
   so this practice keeps the point balance. */
const OHC = { md: 'Multiplication and Division', no: 'Numbers and Operations', ge: 'Geometry', fr: 'Fractions', dec: 'Decimals', rp: 'Ratios and Proportions', ee: 'Expressions and Equations',
  gs: 'Geometry and Statistics', ns: 'The Number System', sp: 'Statistics and Probability', fn: 'Functions' };
const ohC = keys => Object.fromEntries(keys.map(k => [k, OHC[k]]));
/* Ohio math blueprints (ODEW, revised July 2018; Nick's files 2026-12-21). Total 49-51 points in grades 3-5.
   G3 Multiplication and Division 12-16 points, Number and Operations 11-13, Geometry 11-13, Fractions 11-13.
   G4 Multiplication and Division 17-21, Fractions 17-21, Geometry 11-13. G5 Fractions 17-21, Decimals 17-21,
   Geometry 11-13. Modeling and Reasoning at least 20% of every test. DOK 1: 9-16 points, DOK 2: 23-33, DOK 3: 5-13.
   The blueprints file single standards differently from their domain, so ohStd moves them:
   G3 3.NBT.3 = Multiplication and Division; 3.MD.1-3 = Number and Operations; 3.MD.4 = Fractions.
   G4 4.MD.2-3 = Multiplication and Division; 4.MD.4 = Fractions. G5 5.MD.1 = Decimals; 5.MD.2 = Fractions; 5.OA.3 = Geometry. */
/* Grades 6-8 math blueprints (ODEW, revised July 2018; Nick's files 2026-12-21). Total 52-54 points.
   G6 Ratios and Proportions 13-17, Expressions and Equations 17-23, Geometry and Statistics 11-13 (includes 6.NS.8),
   The Number System 11-13. G7 Ratios and Proportions 12-16, The Number System 15-19 (includes all of 7.EE),
   Geometry 11-13, Statistics and Probability 12-15. G8 Equations and Expressions 11-15 (8.EE.5-8 and all of 8.SP),
   Functions 11-15, Geometry 15-19, The Number System 11-13 (8.NS and 8.EE.1-4). DOK 1: 8-16 points, DOK 2: 25-34, DOK 3: 8-16. */
const ohStd = { 6: { 'NS.8': 'gs' }, 8: { 'EE.1': 'ns', 'EE.2': 'ns', 'EE.3': 'ns', 'EE.4': 'ns' }, 3: { 'NBT.3': 'md', 'MD.1': 'no', 'MD.2': 'no', 'MD.3': 'no', 'MD.4': 'fr' }, 4: { 'MD.2': 'md', 'MD.3': 'md', 'MD.4': 'fr' }, 5: { 'MD.1': 'dec', 'MD.2': 'fr', 'OA.3': 'ge' } };
const ohMemo = {};
const ohCat = (it, g) => { const T = ohStd[+g]; if (!T) return null; const k = g + ':' + it.id; if (k in ohMemo) return ohMemo[k];
  let c = it.align && it.align.CCSS ? String(it.align.CCSS).split(',')[0].trim() : '';
  if (!c){ const TP = window.OWL_TOPICS, C = window.OWL_CCSS, t = TP && C && TP[g] && C[g] && TP[g].find(x => TP.match(x, it)), e = t && C[g][t.id]; c = (e && e.cc[0]) || ''; }
  const m = /^\d\.([A-Z]+)\.(?:[A-Z]\.)?(\d+)/.exec(c);
  return ohMemo[k] = (m && T[m[1] + '.' + m[2]]) || null; };
const ohMath = mathCC({ nm: "Ohio's State Tests", agency: 'the Ohio Department of Education and Workforce', short: 'Ohio State Test Math', test: "Ohio's State Test in Mathematics practice", nonMC: .6, catFn: ohCat,
  grades: {
    3: { len: 49, minutes: 150, cats: ohC(['md', 'no', 'ge', 'fr']), of: { OA: 'md', NBT: 'no', NF: 'fr', MD: 'ge', G: 'ge' }, mix: { md: 14, no: 11, ge: 13, fr: 11 } },
    4: { len: 49, minutes: 150, cats: ohC(['md', 'fr', 'ge']), of: { OA: 'md', NBT: 'md', NF: 'fr', MD: 'ge', G: 'ge' }, mix: { md: 19, fr: 18, ge: 12 } },
    5: { len: 49, minutes: 150, cats: { ...ohC(['fr', 'dec', 'ge']), dec: 'Decimals and Operations' }, of: { OA: 'dec', NBT: 'dec', NF: 'fr', MD: 'ge', G: 'ge' }, mix: { fr: 17, dec: 20, ge: 12 } },
    6: { len: 52, minutes: 180, cats: ohC(['rp', 'ee', 'gs', 'ns']), of: { RP: 'rp', EE: 'ee', G: 'gs', SP: 'gs', NS: 'ns' }, mix: { rp: 13, ee: 17, gs: 11, ns: 11 } },
    7: { len: 52, minutes: 180, cats: ohC(['rp', 'ns', 'ge', 'sp']), of: { RP: 'rp', NS: 'ns', EE: 'ns', G: 'ge', SP: 'sp' }, mix: { rp: 12, ns: 16, ge: 11, sp: 13 } },
    8: { len: 52, minutes: 180, cats: { ...ohC(['ee', 'fn', 'ge', 'ns']), ee: 'Equations and Expressions (with statistics)', ns: 'The Number System (with exponents and scientific notation)' }, of: { EE: 'ee', F: 'fn', G: 'ge', NS: 'ns', SP: 'ee' }, mix: { ee: 15, fn: 11, ge: 15, ns: 11 } }
  },
  about: (g, p) => `Built like Ohio's State Test in Grade ${g} mathematics: ${p.len} questions across the Ohio reporting categories, in the balance of the official blueprint (${+g <= 5 ? '49 to 51' : '52 to 54'} points). As on Ohio's released questions and practice test, most questions need a typed number or equation, a choice of several answers, or a table or match to complete, and only about one in three is plain multiple choice. The timer matches test day: two parts of ${+g <= 5 ? 75 : 90} minutes (${p.minutes} minutes in all). ${+g <= 5 ? 'There is no calculator in this grade, as on test day.' : +g <= 7 ? 'On test day the scientific calculator is offered in Part 2 only, so try the first half without it.' : 'The scientific calculator is offered for the whole test, as on test day.'}`
});
/* Tools, from the Ohio practice resources Nick saved 2026-12-21 (Desmos guidance Dec 2025, practice site guidance,
   reference sheets updated July 2018): no calculator in grades 3-5; Desmos scientific in Part 2 of grades 6-7 and on
   all of grade 8; reference sheet in grades 4-8 (none in grade 3). Facts only; our own layout. Lengths: released
   questions sit at positions up to 46-51 in the online math tests, so 49 and 52 questions (one per point) is close. */
const ohMet = [['1 kilometer', '1,000 meters'], ['1 meter', '100 centimeters'], ['1 centimeter', '10 millimeters'], ['1 kilogram', '1,000 grams'], ['1 liter', '1,000 milliliters']];
const ohCus = [['1 pound', '16 ounces'], ['1 cup', '8 fluid ounces'], ['1 pint', '2 cups'], ['1 quart', '2 pints'], ['1 gallon', '4 quarts']];
const ohPre = ['Metric prefixes', [['kilo-', '1,000'], ['hecto-', '100'], ['deca-', '10'], ['deci-', '0.1 or 1⁄10'], ['centi-', '0.01 or 1⁄100'], ['milli-', '0.001 or 1⁄1000']]];
ohMath.calc = { 6: 'sci', 7: 'sci', 8: 'sci' };
ohMath.ref = g => +g === 4 ? [['Metric units', ohMet], ['Time', [['1 hour', '60 minutes']]], ohPre]
  : +g === 5 ? [['Customary units', [['1 mile', '5,280 feet'], ['1 yard', '3 feet'], ['1 yard', '36 inches'], ['1 foot', '12 inches'], ...ohCus]], ['Metric units', ohMet], ['Time', [['1 hour', '60 minutes'], ['1 minute', '60 seconds']]], ohPre]
  : +g >= 6 ? [['Customary units', [['1 mile', '1,760 yards'], ['1 mile', '5,280 feet'], ...ohCus]], ['Metric units', ohMet],
      ...(+g === 8 ? [['Volume', [['Cylinder', 'V = πr²h'], ['Pyramid', 'V = ⅓Bh'], ['Cone', 'V = ⅓πr²h'], ['Sphere', 'V = 4⁄3πr³']]]] : [])] : [];
ohMath.refNote = "the Ohio's State Tests reference sheet for this grade";
/* Ohio ELA blueprints (ODEW, revised 5/10/2024; Nick's files 2026-12-21). Grades 3-5: 40-42 points = Reading Literary
   Text 14-16 (about half of reading), Reading Informational Text 14-16, and one essay in Part 1 worth 10 points (opinion or
   informative/explanatory). Grades 6-8: 60-62 points = Literary 16-20 (about 45%), Informational 20-24 (about 55%, with
   history and science texts), and two essays, one in each part, 20 points (argument or informative/explanatory).
   Vocabulary is reported inside each reading category; there is no separate editing category. DOK 4 = the essays.
   Points, not question counts, are published; with mostly one-point questions our lengths are 30 + 1 and 36 + 2. */
const ohRead = readCC({ nm: "Ohio's State Tests", agency: 'the Ohio Department of Education and Workforce', short: 'Ohio State Test ELA', test: "Ohio's State Test in English Language Arts practice",
  cats: ['lit', 'inf', 'resp'], names: { lit: 'Reading Literary Text', inf: 'Reading Informational Text', resp: 'Writing: essay' }, // word-meaning questions count with their passage, as in the blueprint
  essay: true,
  grades: { 3: { len: 31, minutes: 180, mix: { inf: 15, lit: 15, resp: 1 }, quota: essayQ(1, [13]) },
    4: { len: 31, minutes: 180, mix: { inf: 15, lit: 15, resp: 1 }, quota: essayQ(1, [13]) },
    5: { len: 31, minutes: 180, mix: { inf: 15, lit: 15, resp: 1 }, quota: essayQ(1, [13]) },
    6: { len: 38, minutes: 210, mix: { inf: 20, lit: 16, resp: 2 }, quota: essayQ(2, [14, 33]) },
    7: { len: 38, minutes: 210, mix: { inf: 20, lit: 16, resp: 2 }, quota: essayQ(2, [14, 33]) },
    8: { len: 38, minutes: 210, mix: { inf: 20, lit: 16, resp: 2 }, quota: essayQ(2, [14, 33]) } },
  about: (g, p) => `Built like Ohio's State Test in Grade ${g} English language arts: about ${p.len} questions in the balance of the official blueprint: ${+g <= 5 ? 'half on stories and poems and half on articles, plus one essay written from a text, which is worth 10 of the 40 to 42 points on test day' : 'a little more on articles than on stories and poems, plus two essays written from texts, which are worth 20 of the 60 to 62 points on test day'}. Essays are not scored by the app; you will see them on the report with a checklist. The timer matches test day: two parts of ${+g <= 5 ? 90 : 105} minutes.`,
  writeNote: "On Ohio's State Tests, written answers are scored for elaboration, organization and conventions. Read the answer together and check each line."
});
ST.tests.OH = { name: "Ohio's State Tests", state: 'Ohio', math: ohMath, read: ohRead };

/* ===== Illinois IAR (New Meridian test design; New Jersey shared it until its adaptive test of spring 2026, see below) =====
   Illinois checked 2026-12-16 against the ISBE IAR technical report (2025-26) and "IAR Demystified". Math: 3 sections
   of 60 minutes (180); grades 3-5 no calculator. Items: G3 33 (27 Type I concepts and skills, 3 Type II reasoning,
   3 Type III modeling), G4-8 31 (25 + 3 + 3). Points: Major Content about 39%, Additional and Supporting 19%,
   Reasoning 19%, Modeling 23%. ELA: 2 sections, 75 minutes each in grade 3 and 90 in grades 4-8. Each test has a
   Research Simulation Task and either a Literary Analysis Task or a Narrative Writing Task, each with one essay
   (prose constructed response); other questions are 2-point evidence-based selected response and tech-enhanced.
   Reading is 55% of points in grade 3 and 60% in grades 4-8 (Literary, Informational, Vocabulary); writing is
   the essays. New Jersey checked 2026-12-16 against the NJDOE NJSLA companion guides and grade 3 blueprint: same
   task design; math 3 units of 60 minutes (grades 3-5 no calculator); ELA 2 units (75 minutes in grade 3, 90 in
   grades 4-8); grade 3 has 24-28 selected-response reading points (12-14 questions) plus two essays. */
const PC = { A: 'Major Content', B: 'Additional and Supporting Content', C: 'Expressing Mathematical Reasoning', D: 'Modeling and Application' };
const majorOf = { 3: ['OA', 'NF', 'MD'], 4: ['OA', 'NBT', 'NF'], 5: ['NBT', 'NF', 'MD'], 6: ['RP', 'NS', 'EE'], 7: ['RP', 'NS', 'EE'], 8: ['EE', 'F', 'G'] };
const ofMajor = g => Object.fromEntries(['OA', 'NBT', 'NF', 'MD', 'G', 'RP', 'NS', 'EE', 'F', 'SP'].map(d => [d, majorOf[g].includes(d) ? 'A' : 'B']));
const nmMath = (nm, agency, short, test, state, lens) => mathCC({ nm, agency, short, test, nonMC: .2, pools: ['MR'],
  quota: [{ cat: 'C', n: 3, test: it => !!it.reason }],
  grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, { len: lens[g], minutes: 180, cats: PC, of: ofMajor(g),
    mix: lens[g] === 33 ? { A: 18, B: 9, C: 3, D: 3 } : { A: 17, B: 8, C: 3, D: 3 } }])),
  catFn: it => it.reason ? 'C' : (it.stem || '').length > 90 && C24.test(it.stem || '') ? 'D' : null,
  tips: { C: 'Make a mistake on purpose ("Is 3/4 smaller than 1/2?") and ask your child to prove whether you are right.', D: 'Turn shopping, cooking and sports into multi-step word problems and ask your child to explain each step.' },
  about: (g, p) => `Built like the ${state} Grade ${g} math test: ${p.len} questions in the four areas it reports: major content, additional and supporting content, reasoning (deciding whether an answer is right and why), and modeling (multi-step real-world problems). ${+g <= 5 ? 'Calculators are not allowed in grades 3-5.' : 'Part of the test does not allow a calculator.'} The timer matches test day: three sections of 60 minutes.`
});
// Vocabulary questions are asked about the passages, so they count with their passage's text type here.
const nmRead = (nm, agency, short, test, state, grades) => readCC({ nm, agency, short, test, cats: ['lit', 'inf', 'resp'], essay: true,
  names: { lit: 'Reading: Literary Text (with vocabulary)', inf: 'Reading: Informational Text (with vocabulary)', resp: 'Writing: essays' }, grades,
  about: (g, p) => `Built like the ${state} Grade ${g} English language arts test: ${p.len} questions. Questions about stories and articles (on test day most have a Part A and a Part B that asks for evidence), vocabulary questions, and two essays written from the texts, like the literary analysis and research simulation tasks. Essays are not scored by the app; you will see them on the report with a checklist. The timer matches test day: two sections of ${+g === 3 ? 75 : 90} minutes.`,
  writeNote: 'On test day, essays are scored for reading comprehension, written expression, and knowledge of language and conventions. Read the essay together and check each line.'
});
/* Illinois re-checked 2026-12-21 from isbe.net/iar (Nick's link): 2026 ELA High Level Blueprints, Math High Level Blueprint,
   Unit Testing Times, Mathematics Calculator Policy. ELA grade 3: 24-28 points of two-point reading questions (12-14
   questions; literary 6-8, informational 6) + 2 essays, 54-55 points. Grades 4-8: 36 points = 18 two-point reading
   questions (literary 10 incl. the short or paired text set, informational 8 in the research task) + 2 essays, 67-74
   points. Math 33 / 31 tasks, 52 points in every grade. Calculators: none grades 3-5, four-function with square root and
   percent grades 6-7, scientific grade 8. Spring 2027 window: online March 1-April 16, paper March 1-April 2. */
const ilG = g => g === 3 ? { len: 15, minutes: 150, resp: 2, mix: { lit: 7, inf: 6, resp: 2 }, quota: essayF(2, [5, 10]) } : { len: 20, minutes: 180, resp: 2, mix: { lit: 10, inf: 8, resp: 2 }, quota: essayF(2, [5, 10]) };
ST.tests.IL = { name: 'IAR', state: 'Illinois',
  math: nmMath('IAR', 'the Illinois State Board of Education', 'IAR Math', 'Illinois Assessment of Readiness (IAR) Mathematics practice', 'Illinois Assessment of Readiness (IAR)', { 3: 33, 4: 31, 5: 31, 6: 31, 7: 31, 8: 31 }),
  read: nmRead('IAR', 'the Illinois State Board of Education', 'IAR ELA', 'Illinois Assessment of Readiness (IAR) English Language Arts practice', 'Illinois Assessment of Readiness (IAR)', { 3: ilG(3), 4: ilG(4), 5: ilG(5), 6: ilG(6), 7: ilG(7), 8: ilG(8) }) };
ST.tests.IL.math.calc = { 6: 'basic', 7: 'basic', 8: 'sci' };
/* New Jersey: NJSLA-Adaptive, given since spring 2026 (read 2026-12-30: nj.gov/education/assessment/adaptive, mathblueprints.shtml,
   elablueprints.shtml, faq.shtml, and the NJDOE broadcast of February 6, 2026 on testing times). It no longer shares the Illinois design.
   Math: 41 questions in grades 3 to 5, 46 in grades 6 and 7, 43 in grade 8, in the reporting groups below (min to max; ours is inside each);
   two sessions of 75 minutes; all machine-scored, no written reasoning. No calculator in grades 3 to 5, four-function in 6 and 7 (grade 6
   also has a part without one), scientific in grade 8. ELA: 32 questions in grade 3, 34 in grades 4 and 5, 36 in grades 6 to 8: four
   passage sets (one of them with more than one text), literary 12 to 14, informational 12 to 16, language 4 to 6 (conventions and word
   meaning) and one long writing task; reading is two sessions of 75 minutes and writing one of 90. The reading and math parts adapt. */
const njTopic = (it, g, ids) => { const t = window.OWL_TOPICS[g].find(t => window.OWL_TOPICS.match(t, it)); return !!t && ids.includes(t.id); };
const NJD = { 3: ['graphs', 'lineplot'], 4: ['data'], 5: ['data'] }; // questions about graphs and data count with geometry, not with measurement
const NJC = { OA: 'Operations and Algebraic Thinking', NB: 'Base Ten and Fractions', M: 'Measurement', GD: 'Geometry and Data Literacy', NBT: 'Number and Operations in Base Ten', NF: 'Fractions', OM: 'Operations, Algebraic Thinking and Measurement',
  RP: 'Ratios and Proportional Relationships', NS: 'The Number System', EE: 'Expressions and Equations', GS: 'Geometry, Statistics and Probability', EN: 'Expressions, Equations and the Number System', G: 'Geometry', FS: 'Functions, Statistics and Probability' };
const njM = (mix, of) => ({ len: Object.values(mix).reduce((a, b) => a + b), minutes: 150, cats: Object.fromEntries(Object.keys(mix).map(k => [k, NJC[k]])), of, mix });
const njMath = mathCC({ nm: 'NJSLA', agency: 'the New Jersey Department of Education', short: 'NJSLA Math', test: 'NJSLA Mathematics practice', nonMC: .35,
  grades: { 3: njM({ OA: 13, NB: 11, M: 11, GD: 6 }, { OA: 'OA', NBT: 'NB', NF: 'NB', MD: 'M', G: 'GD' }),
    4: njM({ NBT: 11, NF: 12, OM: 11, GD: 7 }, { OA: 'OM', NBT: 'NBT', NF: 'NF', MD: 'OM', G: 'GD' }),
    5: njM({ NBT: 12, NF: 12, OM: 10, GD: 7 }, { OA: 'OM', NBT: 'NBT', NF: 'NF', MD: 'OM', G: 'GD' }),
    6: njM({ RP: 11, NS: 12, EE: 12, GS: 11 }, { RP: 'RP', NS: 'NS', EE: 'EE', G: 'GS', SP: 'GS' }),
    7: njM({ RP: 11, NS: 11, EE: 11, GS: 13 }, { RP: 'RP', NS: 'NS', EE: 'EE', G: 'GS', SP: 'GS' }),
    8: njM({ EN: 15, G: 15, FS: 13 }, { NS: 'EN', EE: 'EN', F: 'FS', SP: 'FS', G: 'G' }) },
  catFn: (it, g) => NJD[g] && njTopic(it, g, NJD[g]) ? 'GD' : null,
  about: (g, p) => `Built like the New Jersey Student Learning Assessment (NJSLA) Grade ${g} math test, in its new form since spring 2026: ${p.len} questions in the areas of the state blueprint. ${+g <= 5 ? 'There is no calculator in grades 3 to 5, as on test day.' : +g === 8 ? 'A scientific calculator is offered, as on test day.' : 'A basic calculator is offered, as on test day.'} The timer matches test day: two sessions of 75 minutes. The real test adapts to your child, and this practice mixes easier and harder questions.` });
njMath.calc = { 6: 'basic', 7: 'basic', 8: 'sci' };
const njR = (lit, inf) => { const len = lit + inf + 6; return { len, minutes: 240, resp: 1, mix: { lit, inf, lang: 5, resp: 1 }, quota: [{ cat: 'lang', n: 3, test: it => (it.own || it.cat) === 'voc' }, ...essayF(1, [len - 6])] }; };
const njRead = readCC({ nm: 'NJSLA', agency: 'the New Jersey Department of Education', short: 'NJSLA ELA', test: 'NJSLA English Language Arts practice', cats: ['lit', 'inf', 'lang', 'resp'], essay: true, lang: true,
  names: { lit: 'Reading Literary Texts', inf: 'Reading Informational Texts', lang: 'Language', resp: 'Writing: essay' },
  grades: { 3: njR(13, 13), 4: njR(14, 14), 5: njR(14, 14), 6: njR(14, 16), 7: njR(14, 16), 8: njR(14, 16) },
  about: (g, p) => `Built like the New Jersey Student Learning Assessment (NJSLA) Grade ${g} English language arts test, in its new form since spring 2026: ${p.len} questions. Questions about stories and articles, language questions about word meaning and sentences, and one long writing task. The essay is not scored by the app; you will see it on the report with a checklist. The timer matches test day: two reading sessions of 75 minutes and one writing session of 90. The real reading test adapts to your child, and this practice mixes easier and harder questions.`,
  writeNote: 'On test day, the essay gets one score for ideas and organization and one for sentences, grammar and spelling. Read the essay together and check each line.' });
{ const base = njRead.cat; njRead.cat = function(it, g){ return it.cat === 'voc' && !ST.notVoc(it) ? 'lang' : base.call(this, it, g); }; } // the state counts word-meaning questions as Language
ST.tests.NJ = { name: 'NJSLA', state: 'New Jersey', math: njMath, read: njRead };

/* ===== Michigan: M-STEP (grades 3-7; grade 8 takes the PSAT 8/9) =====
   2026-12-21: checked against the MDE Guide to State Assessments (2025-26, updated Feb 2026) and the spring 2026
   M-STEP Test Administration Manual: ELA and math are computer adaptive in grades 3-7, untimed (planning times ELA 2:00,
   math 1:30 in grades 3-5 and 2:00 in grades 6-7); every ELA student writes one passage-based essay; headphones for
   listening; no calculators in grades 3-5, embedded basic calculator in grade 6 and scientific in grade 7. Grade 8
   takes the PSAT 8/9 for ELA and math (not offered here). ELA grades 6-7 and the essay added. The 2026-27 guide
   (spring 2027: online Apr 5-May 14) keeps the same grades and times; MDE also runs an optional winter 2027
   Passage-based Writing field test (one passage, 5-6 questions, one essay, 30-45 minutes), which is separate.
   Blueprint (March 2021, still posted): ELA Reading 14-16, Writing 13-14, Listening 8-9, Research 8-9, no performance task.
   Checked 2026-12-16 against the MDE M-STEP math and ELA blueprint (Smarter Balanced items, no performance task):
   Math Concepts and Procedures 19-20 items, Problem Solving 3-5, Communicating Reasoning 7-9, Modeling and Data
   Analysis 4-6. ELA Reading 14-16, Writing 13-14, Listening 8-9, Research 8-9. */
const MIM = { c1: 'Concepts and Procedures', c24: 'Problem Solving, Modeling and Data Analysis', c3: 'Communicating Reasoning' };
const C3 = /\b(which statement|is (he|she|they) (correct|right)|true\?|explain|reason|mistake|error|agree|which (is|are) true|always|never|prove|justif|why does|how do you know|which sentence|compare)/i;
ST.tests.MI = { name: 'M-STEP', state: 'Michigan',
  math: mathCC({ nm: 'M-STEP', agency: 'the Michigan Department of Education', short: 'M-STEP Math', test: 'M-STEP Mathematics practice', nonMC: .3, pools: ['MR'],
    quota: [{ cat: 'c3', n: 5, test: it => !!it.reason }],
    grades: Object.fromEntries([3, 4, 5, 6, 7].map(g => [g, { len: 36, cats: MIM, of: {}, mix: { c1: 19, c24: 9, c3: 8 } }])),
    catFn: it => it.reason || C3.test(it.stem || '') ? 'c3' : C24.test(it.stem || '') || it.fig ? 'c24' : 'c1',
    tips: { c1: 'Practice the basic skills a few minutes a day and ask your child to show the steps.', c24: 'Turn everyday moments into word problems and ask which operation to use and why.', c3: 'Make a mistake on purpose and ask your child to prove whether you are right.' },
    about: (g, p) => `Built like the Michigan M-STEP Grade ${g} math test: ${p.len} questions in the areas M-STEP reports: concepts and procedures, problem solving and modeling, and communicating reasoning (deciding whether an answer is right and why). It uses the same kinds of questions as Smarter Balanced tests. ${+g <= 5 ? 'Calculators are not allowed in grades 3-5.' : +g === 6 ? 'A basic calculator is built into the grade 6 test.' : 'A scientific calculator is built into the grade 7 test.'} M-STEP is untimed, so this practice is too.` }),
  read: readCC({ nm: 'M-STEP', agency: 'the Michigan Department of Education', short: 'M-STEP ELA', test: 'M-STEP English Language Arts practice',
    cats: ['lit', 'inf', 'write', 'listen', 'research', 'resp'], names: { lit: 'Reading: literature', inf: 'Reading: informational text', write: 'Writing', resp: 'Passage-based writing' }, drafts: true, lang: true, listen: true, essay: true,
    alt: true, // Michigan's sample item sets use choose-two and two-part questions for listening and research (Nick's MI M-STEP folder, 2026-12-22)
    timeNote: 'no time limit, like test day (plan about 2 hours)',
    grades: Object.fromEntries([3, 4, 5, 6, 7].map(g => [g, g <= 5
      ? { len: 45, mix: { lit: 8, inf: 7, write: 13, listen: 8, research: 8, resp: 1 }, quota: [draftQ('write', 5), ...essayQ(1, [34])] }
      : { len: 40, mix: { lit: 7, inf: 7, write: 10, listen: 8, research: 7, resp: 1 }, quota: [draftQ('write', 5), ...essayQ(1, [30])] }])),
    about: (g, p) => `Built like the Michigan M-STEP Grade ${g} English language arts test: ${p.len} questions in the areas it reports: reading, writing (fixing and improving drafts), listening (your child presses Play to hear a short talk, story or speech, then answers) and research, plus one passage-based essay, like the M-STEP Passage-based Writing prompt. The essay is not scored by the app; you will see it on the report with a checklist. The real test adapts to each student, so its length varies. M-STEP is untimed, so this practice is too. Schools plan about two hours.` }) };
ST.tests.MI.read.pools = ST.tests.MI.read.pools.concat(['RX']); // research sets for grades 6-8 (items/research-x.js)
/* ----- Michigan K-2: Early Literacy and Mathematics Benchmark Assessments (added 2026-12-26) -----
   MDE's own test for kindergarten to grade 2, offered to districts free in fall, winter and spring (MDE Guide to State
   Assessments 2026-27, updated December 2026). It is not a required state test, and many districts use another one.
   Item counts are from the MDE blueprint page "Mathematics & ELA Blueprints" (updated April 2022, still posted 2026-12):
     Math  K  Counting and Cardinality 8, Operations 5, Base Ten 2, Measurement and Data 4, Geometry 7 (26)
           G1 Operations 13, Base Ten 9, Measurement and Data 7, Geometry 5 (34)
           G2 Operations 5, Base Ten 10, Measurement and Data 16, Geometry 5 (36)
     ELA   K  Literary 6, Informational 6, Foundational 10, Writing 6, Language 8 (36)
           G1 6, 6, 9, 6, 9 (36)     G2 7, 8, 6, 8, 10 (39)
   Untimed, two parts per subject; a recorded voice reads the test in kindergarten and grade 1 (Test Administration Manual
   2026-27). The blueprint names no standards or question types, so the choice of skills inside each part is ours. */
{
const note = `Practice scores show strengths and next steps. They are not official scores and do not predict a result on the Michigan benchmark. Owlmark is not affiliated with the Michigan Department of Education.`;
const MD5 = { CC: 'Counting and Cardinality', OA: 'Operations and Algebraic Thinking', NBT: 'Number and Operations in Base Ten', MD: 'Measurement and Data', G: 'Geometry' };
const gn = g => g === 'K' ? 'Kindergarten' : 'Grade ' + g, voice = g => String(g) === '2' ? '' : ' The owl reads each question aloud, as a recorded voice does on the real test.';
const optional = 'Districts choose whether to give this state benchmark, so ask your school if it uses it.';
// Common Core domain of a K-2 math question, through its practice topic (items/ccss.js). Fraction words are Geometry in Common Core.
const dom = (it, g) => { const T = window.OWL_TOPICS, C = window.OWL_CCSS, t = T && T[g] && T[g].find(x => T.match(x, it)), e = t && C && C[g] && C[g][t.id], c = String((it.align && it.align.CCSS) || (e && e.cc[0]) || '').split(',')[0].trim(), m = /^\w\.([A-Z]+)\./.exec(c); return m ? m[1] : null; };
const M = ST.tests.MI.math, RD = ST.tests.MI.read, base = { minutes: 0, timeNote: 'untimed, like test day', nonMC: 0, note };
const mg = (len, mix) => ({ ...base, name: 'Early Mathematics Benchmark', short: 'MI Benchmark Math', test: 'Michigan Early Mathematics Benchmark practice', len, mix, cats: Object.fromEntries(Object.keys(mix).map(k => [k, MD5[k]])), of: {}, quota: [], pools: [],
  onTest: (it, g) => !it.practice && !it.reason && it.type !== 'write' && dom(it, String(g)) in mix, cat: (it, g) => dom(it, String(g)) || 'OA',
  tips: { CC: 'Count real things together: stairs, crackers, toy cars. Ask "Which group has more?"', OA: 'Tell quick adding and taking-away stories at dinner.', NBT: 'Bundle straws or sticks into tens and ones, then name the number.', MD: 'Compare lengths, read a clock, and count coins together.', G: 'Hunt for circles, squares, cones and boxes around the house.' },
  about(g){ return `Built from the Michigan Department of Education's blueprint for its ${gn(g)} Early Mathematics Benchmark: ${len} questions with the same number in each area as the state lists.${voice(g)} Like the real test, this practice is untimed. ${optional}`; } });
Object.assign(M.grades, { K: mg(26, { CC: 8, OA: 5, NBT: 2, MD: 4, G: 7 }), 1: mg(34, { OA: 13, NBT: 9, MD: 7, G: 5 }), 2: mg(36, { OA: 5, NBT: 10, MD: 16, G: 5 }) });

const RN = { lit: 'Reading: Stories and Poems', inf: 'Reading: Articles', found: 'Reading: Foundational Skills', write: 'Writing', lang: 'Language' };
// A passage is an article when any of its questions uses an informational-text benchmark (R.2.x).
const INF = window.OWL_MEMO(), isInf = (it, g) => { const m = INF[g] = INF[g] || new Set(window.OWL_BANK['R' + g].items.filter(x => x.psg && /\.R\.2\.\d$/.test((x.align && x.align['FL-BEST']) || '')).flatMap(x => [].concat(x.psg))); return [].concat(it.psg).some(p => m.has(p)); };
const rcat = (it, g) => { if (it.own === true) return it.cat; // the writing questions in items/mi-k2.js and the grade 2 phonics questions
  if (it.psg) return isInf(it, g) ? 'inf' : 'lit';
  if (it.wk) return it.wk === 'enc' ? 'lang' : 'found';           // spelling is a language standard (L.2); word reading and sounds are foundational
  return /\.F\.1\.\d$/.test((it.align && it.align['FL-BEST']) || '') ? 'found' : 'lang'; };
const rTest = it => { if (it.type && it.type !== 'mc') return false; if (it.own === true || it.wk) return true;
  // By benchmark, not it.cat: the app rewrites it.cat to this profile's category. C.3.1 = grammar and punctuation, V.1 = word meaning, F.1 = letters and sounds.
  const c = (it.align && it.align['FL-BEST']) || ''; return it.psg ? !it.practice : /\.(C\.3|V\.1|F\.1)\.\d$/.test(c); };
// slots: how many questions each passage gets, so every part has exactly the blueprint's count.
const one = n => Array.from({ length: n }, () => ({ n: 1 })), sl = (lit, inf, f, w, l) => ({ lit: lit.map(n => ({ n })), inf: inf.map(n => ({ n })), found: one(f), write: one(w), lang: one(l) });
const rgr = (g, len, slots) => ({ ...base, name: 'Early Literacy Benchmark', short: 'MI Benchmark ELA', test: 'Michigan Early Literacy Benchmark practice', len, slots: { [g]: slots }, mix: Object.fromEntries(Object.entries(slots).map(([k, a]) => [k, a.reduce((t, x) => t + x.n, 0)])), cats: RN, quota: [{ cat: 'lang', n: Math.floor(slots.lang.length / 3), test: it => it.wk === 'enc' }], cap: [{ n: Math.ceil(slots.lang.length / 3), test: it => it.wk === 'enc' }], pools: [], alt: false,
  onTest: it => rTest(it), cat: (it, x) => rcat(it, String(x)), scoreNote: 'Each question is worth 1 point.',
  tips: { lit: 'After a story, ask "Who was in it? What was the problem? How did it end?"', inf: 'After an article, ask "What did we learn? What part told us?"', found: 'Play sound games in the car, and have your child read a short, easy book aloud every day.', write: 'Have your child tell you a true story in order: first, next, last. Then write it down together.', lang: 'Point out capitals and end marks on signs, and talk about what new words mean.' },
  about(){ return `Built from the Michigan Department of Education's blueprint for its ${gn(g)} Early Literacy Benchmark: ${len} questions with the same number in each area as the state lists. That is ${this.mix.lit} on stories and poems, ${this.mix.inf} on articles, ${this.mix.found} on ${g === '2' ? 'phonics and word reading' : 'letters, sounds and word reading'}, ${this.mix.write} on writing and ${this.mix.lang} on language.${g === '2' ? '' : ' The owl reads the questions aloud, but not the words your child is asked to read.'} The blueprint does not list question types, so the writing questions are our own kind. Like the real test, this practice is untimed. ${optional}`; } });
Object.assign(RD.grades, { K: rgr('K', 36, sl([3, 3], [3, 3], 10, 6, 8)), 1: rgr('1', 36, sl([3, 3], [3, 3], 9, 6, 9)), 2: rgr('2', 39, sl([4, 3], [4, 4], 6, 8, 10)) });

/* ----- Georgia K-2 (added 2026-12-30) -----
   Georgia offers its districts an optional K-2 check in mathematics and English language arts, run by DRC (BEACON Early Years); the
   state pays for it. Read in the two "Georgia DRC BEACON Early Years" K-2 assessment blueprints (August 2024, sent by Nehal 2026-12-30):
     Math (34 questions that count, 1 point each, in every grade)
       K  Numerical Reasoning 12 (counting and sequences 6; teen numbers, comparing, adding and subtracting 6), Patterning and Algebraic
          Reasoning 6, Measurement and Data Reasoning 8, Geometric and Spatial Reasoning 8
       G1 12 (numbers to 120: 6; adding and subtracting: 6), 6, 10, 6     G2 12 (numbers, adding and subtracting to 1,000: 6; equal groups: 6), 6, 10, 6
     ELA (points; interpreting + constructing texts)
       K  Foundations 16, Language 6 + 4, Texts 6 + 4 (36)   G1 14, 6 + 5, 8 + 5 (38)   G2 8, 10 + 6, 10 + 6 (40)
     Three to five more questions on the real test are tryouts and do not count.
   DRC's "GA Early Years FAQs" (drcbeacontraining.com, November 2024): optional, no time limit, usually 30 to 40 minutes a subject, adapts
   to the child. DRC's "Introducing DRC BEACON Early Years": a recorded voice reads passages and questions in K and grade 1, and the questions
   only in grade 2. The blueprints name standards, not question types; a separate part given by the teacher (reading aloud, naming letters
   fast) is left out, because Owlmark does not record children. The writing questions are the ones in items/mi-k2.js. */
{
const GM = ST.tests.GA.math, GR = ST.tests.GA.read;
const gnote = 'Practice scores show strengths and next steps. They are not official scores and do not predict a result on any school test. Owlmark is not affiliated with the Georgia Department of Education or with DRC.';
const opt = 'Georgia pays for this check, and each district chooses whether to use it, so ask your school. The real one, called BEACON Early Years, has no time limit and usually takes 30 to 40 minutes for each subject. It also gets easier or harder as your child answers.';
const GC = { NR: 'Numerical Reasoning', PAR: 'Patterning and Algebraic Reasoning', MDR: 'Measurement and Data Reasoning', GSR: 'Geometric and Spatial Reasoning' };
// practice topic -> [area, group inside Numerical Reasoning]
const GT = { K: { count: 'a', seq: 'a', cmp: 'b', teen: 'b', facts: 'b', word: 'b', ten: 'b', coins: 'b', pat: 'PAR', meas: 'MDR', data: 'MDR', shapes: 'GSR', build: 'GSR' },
  1: { count: 'a', pv: 'a', cmp: 'a', more: 'a', facts: 'b', addsub2: 'b', three: 'b', word: 'b', eq: 'b', pat: 'PAR', time: 'MDR', money: 'MDR', len: 'MDR', data: 'MDR', frac: 'GSR', shapes: 'GSR' },
  2: { pv: 'a', cmp: 'a', more: 'a', skip: 'a', facts: 'a', add100: 'a', add1000: 'a', word: 'a', eq: 'a', even: 'b', arrays: 'b', pat: 'PAR', len: 'MDR', time: 'MDR', money: 'MDR', data: 'MDR', frac: 'GSR', shapes: 'GSR' } };
const topicOf = (it, g) => { if (it.ownTp) return it.ownTp; const T = window.OWL_TOPICS, t = T && T[g] && T[g].find(x => T.match(x, it)); return t ? t.id : ''; };
const role = (it, g) => GT[g][topicOf(it, g)] || '', area = r => r === 'a' || r === 'b' ? 'NR' : r;
const gmath = (g, mix) => ({ ...base, note: gnote, name: 'Georgia K–2 check', short: 'GA K–2 Math', test: 'Georgia K–2 Mathematics practice', len: 34, mix, cats: GC, of: {}, pools: [],
  quota: [{ cat: 'NR', n: 6, test: it => role(it, g) === 'a' }], cap: [{ n: 6, test: it => role(it, g) === 'a' }, { n: 6, test: it => role(it, g) === 'b' }],
  onTest: it => (!it.practice || topicOf(it, g) === 'pat' || topicOf(it, g) === 'coins') && !it.reason && it.type !== 'write' && !!role(it, g), cat: it => area(role(it, g)) || 'NR',
  tips: { NR: 'Count real things together, and tell quick adding and taking-away stories at dinner.', PAR: 'Make a pattern with socks, spoons or claps, and ask "What comes next? How do you know?"', MDR: 'Compare lengths, read a clock, count coins and look at simple graphs together.', GSR: 'Hunt for circles, squares, cones and boxes around the house, and cut a sandwich into equal parts.' },
  about(){ return `Built from the blueprint of the K–2 math check that Georgia offers to its schools: 34 questions, shared out the way the blueprint asks: 12 on numbers, adding and subtracting, 6 on patterns, ${mix.MDR} on measurement and data, and ${mix.GSR} on shapes.${voice(g)} This practice is untimed. ${opt}`; } });
Object.assign(GM.grades, { K: gmath('K', { NR: 12, PAR: 6, MDR: 8, GSR: 8 }), 1: gmath('1', { NR: 12, PAR: 6, MDR: 10, GSR: 6 }), 2: gmath('2', { NR: 12, PAR: 6, MDR: 10, GSR: 6 }) });

const GN = { found: 'Foundations: Letters, Sounds and Words', lang: 'Language: Grammar and Word Meaning', lit: 'Texts: Stories and Poems', inf: 'Texts: Articles', write: 'Texts: Writing' };
const gread = (g, len, slots) => ({ ...rgr(g, len, slots), note: gnote, name: 'Georgia K–2 check', short: 'GA K–2 ELA', test: 'Georgia K–2 English Language Arts practice', cats: GN, quota: [], cap: [],
  cat: (it, x) => it.wk ? 'found' : rcat(it, String(x)), // Georgia counts spelling as phonics
  about(){ const m = this.mix; return `Built from the blueprint of the K–2 reading and language check that Georgia offers to its schools: ${len} questions, shared out the way the blueprint asks: ${m.found} on ${g === '2' ? 'phonics, spelling and word reading' : 'letters, sounds and word reading'}, ${m.lang} on grammar and word meaning, ${m.lit + m.inf} on stories, poems and articles, and ${m.write} on writing.${g === '2' ? '' : ' The owl reads the questions aloud, but not the words your child is asked to read.'} The blueprint does not list question types, so the writing questions are our own kind. This practice is untimed. ${opt} A teacher also listens to each child read aloud. That part is not in this practice.`; } });
Object.assign(GR.grades, { K: gread('K', 36, sl([3], [3], 16, 4, 10)), 1: gread('1', 38, sl([4], [4], 14, 5, 11)), 2: gread('2', 40, sl([3, 2], [3, 2], 8, 6, 16)) });
}
}
/* ===== Arizona: AASA (Arizona's Academic Standards Assessment) =====
   Checked 2026-12-16 against the ADE AASA 2025 technical report and the 2025-26 AASA test information. Math: 45
   operational items in grades 3-5 and 47 in grades 6-8, 1 point each, two untimed units; calculators only in part of
   grades 7-8. Blueprint ranges: G3 OA 38-42%, NBT 9-13, NF 18-22, MD 26-28, G 1-4. G4 OA 22-26, NBT 24-28, NF 29-33,
   MD 9-13, G 4-7. G5 OA 4-8, NBT 31-35, NF 31-35, MD 18-20, G 7-11. G6 RP 19-23, NS 28-32, EE 29-33, G+SP 15-19.
   G7 RP 19-23, NS 19-23, EE 23-27, G+SP 27-35. G8 F 21-25, EE 29-33, G 17-21, SP+NS 19-27.
   ELA: 44 operational items in grade 3 and 42 in grades 4-8 (8 passages), plus one 10-point writing prompt
   (informative/explanatory or opinion/argument). Grades 3-5: Literature 26-35%, Informational 26-35%, Listening up to
   13%, Writing and Language 26-38%. Untimed.
   Re-checked 2026-12-21 from the ADE AASA page Nick sent: ELA blueprint dated February 2026 (grades 6-8: Literature
   24-31%, Informational 30-38% including Listening up to 13%, Writing and Language 30-38%; listening only on the
   computer test), calculator guidance (none in grades 3-6; scientific calculator in Math Unit 1 only in grades 7-8,
   none in Unit 2). Spring 2027: writing April 12-23, reading and math April 12-May 7. Grade 3 also has an Oral Reading
   Fluency unit (0-3% of the score), which we do not offer (no voice recording). */
const AZC = { OANBT: 'Operations and Algebraic Thinking; Number and Operations in Base Ten', NF: 'Number and Operations: Fractions', MDG: 'Measurement and Data; Geometry',
  RP: 'Ratios and Proportional Relationships', NS: 'The Number System', EE: 'Expressions and Equations', GSP: 'Geometry; Statistics and Probability', F: 'Functions', G: 'Geometry', SPNS: 'Statistics and Probability; The Number System' };
const azC = keys => Object.fromEntries(keys.map(k => [k, AZC[k]]));
const az35 = { OA: 'OANBT', NBT: 'OANBT', NF: 'NF', MD: 'MDG', G: 'MDG' };
ST.tests.AZ = { name: 'AASA', state: 'Arizona',
  math: mathCC({ nm: 'AASA', agency: 'the Arizona Department of Education', short: 'AASA Math', test: "Arizona's Academic Standards Assessment (AASA) Mathematics practice", nonMC: .2,
    timeNote: 'no time limit, like test day',
    grades: {
      3: { len: 45, cats: azC(['OANBT', 'NF', 'MDG']), of: az35, mix: { OANBT: 23, NF: 9, MDG: 13 } },
      4: { len: 45, cats: azC(['OANBT', 'NF', 'MDG']), of: az35, mix: { OANBT: 23, NF: 14, MDG: 8 } },
      5: { len: 45, cats: azC(['OANBT', 'NF', 'MDG']), of: az35, mix: { OANBT: 18, NF: 15, MDG: 12 } },
      6: { len: 47, cats: azC(['RP', 'NS', 'EE', 'GSP']), of: { RP: 'RP', NS: 'NS', EE: 'EE', G: 'GSP', SP: 'GSP' }, mix: { RP: 10, NS: 14, EE: 15, GSP: 8 } },
      7: { len: 47, cats: azC(['RP', 'NS', 'EE', 'GSP']), of: { RP: 'RP', NS: 'NS', EE: 'EE', G: 'GSP', SP: 'GSP' }, mix: { RP: 10, NS: 10, EE: 12, GSP: 15 } },
      8: { len: 47, cats: azC(['F', 'EE', 'G', 'SPNS']), of: { F: 'F', EE: 'EE', G: 'G', SP: 'SPNS', NS: 'SPNS' }, mix: { F: 11, EE: 15, G: 9, SPNS: 12 } }
    },
    about: (g, p) => `Built like the Arizona AASA Grade ${g} math test: ${p.len} questions across the AASA reporting categories, in the same balance as the state blueprint. Some questions need a typed answer, like the AASA equation and graphing items. ${+g <= 6 ? 'Calculators are not allowed in this grade.' : 'A scientific calculator is allowed only in the first of the two math units in grade ' + g + ', so try the second half by hand.'} The real test is untimed, so this practice is too.` }),
  read: readCC({ nm: 'AASA', agency: 'the Arizona Department of Education', short: 'AASA ELA', test: "Arizona's Academic Standards Assessment (AASA) English Language Arts practice",
    cats: ['lit', 'inf', 'listen', 'lang', 'resp'], names: { lang: 'Writing and Language', resp: 'Writing prompt' }, drafts: true, lang: true, listen: true, essay: true,
    timeNote: 'no time limit, like test day',
    grades: { 3: { len: 45, mix: { lit: 14, inf: 13, listen: 4, lang: 13, resp: 1 }, quota: [draftQ('lang', 5), ...essayQ(1, [6])] },
      4: { len: 43, mix: { lit: 13, inf: 13, listen: 4, lang: 12, resp: 1 }, quota: [draftQ('lang', 5), ...essayQ(1, [6])] },
      5: { len: 43, mix: { lit: 13, inf: 13, listen: 4, lang: 12, resp: 1 }, quota: [draftQ('lang', 5), ...essayQ(1, [6])] },
      ...Object.fromEntries([6, 7, 8].map(g => [g, { len: 43, mix: { lit: 12, inf: 11, listen: 4, lang: 15, resp: 1 }, quota: [draftQ('lang', 6), ...essayQ(1, [6])] }])) },
    about: (g, p) => `Built like the Arizona AASA Grade ${g} English language arts test: ${p.len} questions. It starts with a writing prompt (an essay using a text, like the AASA writing unit), then reading questions about stories and articles, a few listening questions (your child presses Play), and writing and language questions about student drafts. The essay is not scored by the app; you will see it on the report with a checklist. The real test is untimed.`,
    writeNote: 'On AASA, the writing prompt is scored with a state rubric for statement of purpose, organization, evidence and elaboration, and conventions. Read it together and check each line.' }) };
ST.tests.AZ.math.calc = { 7: 'sci', 8: 'sci' }; // none in grades 3-6 (ADE calculator guidance)

/* ===== Maryland: MSTAR (replaces MCAP from 2026-27) =====
   Checked 2026-12-16 against MSDE MSTAR blueprints (September 2026) and the MSTAR transition summary (about 25%
   shorter than MCAP; multi-stage adaptive). Math share of test: Content 56% / Reasoning 22% / Modeling 22% in grades
   3-5 and 52 / 24 / 24 in grades 6-8. Content domains (% of whole test): G3 Numbers and Operation Sense 28-34,
   Algebraic Thinking 9-13, Geometric Reasoning and Measurement 3-9, Data and Statistics 3-9; G4 28-31 / 9-16 / 6-9 /
   3-9; G5 31-38 / 9-13 / 6-9 / 3-9; G6 9-15 / 24-29 / 3-9 / 6-12; G7 3-9 / 24-29 / 6-12 / 9-12; G8 3-6 / 29-35 / 6-9 /
   6-12. Item counts and time (read 2026-12-30 in the September 2026 blueprints, msde.maryland.gov/media/27333 for grade 3 and
   27340 for grade 8, and marylandpublicschools.org for grades 4 to 7; the time also in MSDE's adaptive testing explainer,
   msde.maryland.gov/media/29192): grades 3-5 have 34-36 items and 32 points, with one 3-point written item each in Reasoning
   and Modeling; grades 6-8 have 29-30 items and 34 points, with one 3-point and one 4-point written item in each of the two;
   120 minutes in three blocks of 40. Ours: 35 questions (2 written) in grades 3-5, 30 (4 written) in grades 6-8.
   ELA grades 3-5: 41 points (34 reading, 7 writing), about 35-51 items in grade 3 and 34-48 in grades 4-5, 210
   minutes; reading split evenly between literature and informational text; 75-90% single-answer multiple choice. */
const MDC = { NOS: 'Numbers and Operation Sense', AT: 'Algebraic Thinking', GR: 'Geometric Reasoning and Measurement', DAS: 'Reasoning with Data and Statistics', R: 'Reasoning', M: 'Modeling' };
const mdOf = g => +g <= 5 ? { NBT: 'NOS', NF: 'NOS', OA: 'AT', G: 'GR', MD: 'GR' } : { NS: 'NOS', RP: 'AT', EE: 'AT', F: 'AT', G: 'GR', SP: 'DAS' };
const mdMix = { 3: [11, 4, 2, 2, 8, 8], 4: [10, 4, 3, 2, 8, 8], 5: [11, 4, 3, 2, 8, 7], 6: [3, 8, 2, 3, 7, 7], 7: [2, 8, 3, 3, 7, 7], 8: [2, 10, 2, 2, 7, 7] };
ST.tests.MD = { name: 'MSTAR', state: 'Maryland',
  math: mathCC({ nm: 'MSTAR', agency: 'the Maryland State Department of Education', short: 'MSTAR Math', test: 'Maryland MSTAR Mathematics practice', nonMC: .2, pools: ['MR'],
    quota: [{ cat: 'R', n: 5, test: it => !!it.reason }],
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, { len: g < 6 ? 35 : 30, minutes: 120, explain: g < 6 ? 2 : 4, cats: MDC, of: mdOf(g), mix: Object.fromEntries(Object.keys(MDC).map((k, i) => [k, mdMix[g][i]])) }])),
    catFn(it, g){ if (it.explain) return /mistake|agree|correct|right|claim|says|true/i.test(it.stem) ? 'R' : 'M'; if (it.reason) return 'R'; const s = it.stem || ''; if (s.length > 100 && C24.test(s)) return 'M';
      const p = parts(it); return p && cc(it, g) === 'MD' && p.d === 'DP' ? 'DAS' : null; },
    tips: { R: 'Make a mistake on purpose and ask your child to prove whether you are right.', M: 'Turn shopping, cooking and sports into multi-step word problems.' },
    about: (g, p) => `Built like the Maryland MSTAR Grade ${g} math test: ${p.len} questions in the same balance as the state blueprint: content skills (number sense, algebraic thinking, geometry and measurement, data), reasoning (deciding whether an answer is right and why) and modeling (multi-step real-world problems). ${+g < 6 ? 'Two' : 'Four'} of the questions are written answers, as on the real test. The app does not score them; you will see them on the report with a checklist. The timer matches test day: 120 minutes, which the real test splits into three blocks of 40. The real test also adapts in stages to your child.` }),
  read: readCC({ nm: 'MSTAR', agency: 'the Maryland State Department of Education', short: 'MSTAR ELA', test: 'Maryland MSTAR English Language Arts practice',
    cats: ['lit', 'inf', 'lang', 'resp'], names: { lang: 'Writing: conventions', resp: 'Writing: written expression' }, lang: true, essay: true,
    // Grade 3 (MSTAR ELA Blueprint Grade 3, September 2026, Nick's upload 2026-12-21): informational 25-42%, literature 25-42%,
    // Reading Foundational Skills (phonics and word recognition, RF.3) 13-15%, writing 17%; 35-51 items, 41 points.
    grades: { 3: { len: 39, minutes: 210, cats: { lit: 'Reading: literature', inf: 'Reading: informational text', phon: 'Reading foundational skills: phonics and word recognition', lang: 'Writing: conventions', resp: 'Writing: written expression' },
        mix: { lit: 14, inf: 14, phon: 6, lang: 4, resp: 1 }, quota: [{ cat: 'phon', n: 6, force: true, test: it => it.own && it.cat === 'phon' }, ...essayF(1, [26])] },
      4: { len: 39, minutes: 210, mix: { lit: 17, inf: 17, lang: 4, resp: 1 }, quota: essayF(1, [26]) },
      5: { len: 39, minutes: 210, mix: { lit: 17, inf: 17, lang: 4, resp: 1 }, quota: essayF(1, [26]) },
      // Grades 6-8 (added 2026-12-21; MSTAR ELA blueprints, September 2026): 41 points (Reading 34, Writing 7), about 33-47 items, 210 minutes.
      // Share of test: grades 6-7 informational 38-52%, literature 28-44%; grade 8 informational 42-58%, literature about 35-42%.
      6: { len: 38, minutes: 210, mix: { lit: 15, inf: 18, lang: 4, resp: 1 }, quota: essayF(1, [26]) }, 7: { len: 38, minutes: 210, mix: { lit: 15, inf: 18, lang: 4, resp: 1 }, quota: essayF(1, [26]) },
      8: { len: 38, minutes: 210, mix: { lit: 14, inf: 19, lang: 4, resp: 1 }, quota: essayF(1, [26]) } },
    about: (g, p) => `Built like the Maryland MSTAR Grade ${g} English language arts test: ${p.len} questions, mostly reading (${+g >= 6 ? 'articles a little more than stories' : 'stories and articles in equal measure'}), ${+g === 3 ? 'phonics and word-reading questions (a reported part of the grade 3 test), ' : ''}plus grammar and punctuation questions and one written response from a text. The written response is not scored by the app; you will see it on the report with a checklist. The timer matches test day: 210 minutes.` }) };
ST.tests.MD.math.calc = { 3: 'basic', 4: 'basic', 5: 'basic', 6: 'basic', 7: 'basic', 8: 'sci' }; // MSDE Mathematics Assessment Tools Policy v2 SY26-27: four-function in grades 6-7, scientific in grade 8, all sections. Grades 3-5: four-function, active in sections 2 and 3 only, and section 2 mixes both kinds (Mathematics Assessment Tools Policy, marylandpublicschools.org, read 2026-12-30).
/* ===== South Carolina: SC READY =====
   Checked 2026-12-16 against SCDE SC READY test blueprints for 2026-27 and the SC READY overview. Not timed (about
   105 minutes for grades 3-5 math, 80 for grades 6-8 with a no-calculator part first). Math: 50 operational items in
   every grade. Items by reporting category, grades 3/4/5/6/7/8: Data, Probability and Statistical Reasoning 7-10 /
   7-9 / 8-10 / 9-11 / 11-14 / 8-10; Measurement, Geometry and Spatial Reasoning 15-18 / 12-15 / 11-14 / 11-14 / 13-17 /
   15-19; Numerical Reasoning 15-18 / 12-15 / 9-11 / 7-9 / 6-8 / 7-9; Patterns, Algebra and Functional Reasoning 9-13 /
   15-19 / 17-21 / 18-21 / 14-18 / 14-18. ELA grades 3-5: 50 operational items: Reading Literary Text 8-12, Reading
   Informational Text 8-12, Reading Across Genres (vocabulary) 7-10, Writing 14-16 plus one 4-point text-dependent
   writing (TDW) essay, Research and Evaluating Ideas 6-8. */
const SCC = { DPSR: 'Data, Probability and Statistical Reasoning', MGSR: 'Measurement, Geometry and Spatial Reasoning', NR: 'Numerical Reasoning', PAFR: 'Patterns, Algebra and Functional Reasoning' };
const scMix = { 3: [8, 16, 16, 10], 4: [8, 13, 13, 16], 5: [9, 12, 10, 19], 6: [10, 12, 8, 20], 7: [12, 15, 7, 16], 8: [9, 17, 8, 16] };
ST.tests.SC = { name: 'SC READY', state: 'South Carolina',
  math: mathCC({ nm: 'SC READY', agency: 'the South Carolina Department of Education', short: 'SC READY Math', test: 'SC READY Mathematics practice', nonMC: .15,
    timeNote: 'no time limit, like test day',
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, { len: 50, cats: SCC,
      of: { NBT: 'NR', NF: 'NR', NS: 'NR', OA: 'PAFR', EE: 'PAFR', F: 'PAFR', RP: 'PAFR', MD: 'MGSR', G: 'MGSR', SP: 'DPSR' },
      mix: Object.fromEntries(Object.keys(SCC).map((k, i) => [k, scMix[g][i]])) }])),
    catFn(it, g){ const p = parts(it); return p && cc(it, g) === 'MD' && p.d === 'DP' ? 'DPSR' : null; },
    tips: { DPSR: 'Read graphs and tables in the news or on a cereal box, and ask questions about them.', MGSR: 'Measure things at home and find shapes, angles and areas together.',
      NR: 'Compare prices and fractions of food; talk about place value in big numbers.', PAFR: 'Look for patterns and write "missing number" equations together.' },
    about: (g, p) => `Built like the SC READY Grade ${g} math test: ${p.len} questions across the four SC READY reporting categories, in the same balance as the state blueprint. Some questions need a typed answer. ${+g >= 6 ? 'The test starts with a part that does not allow a calculator.' : ''} SC READY is not timed, so this practice is untimed too.` }),
  read: readCC({ nm: 'SC READY', agency: 'the South Carolina Department of Education', short: 'SC READY ELA', test: 'SC READY English Language Arts practice',
    cats: ['lit', 'inf', 'voc', 'write', 'research', 'resp'], names: { voc: 'Reading Across Genres (vocabulary)', write: 'Writing', research: 'Research and Evaluating Ideas', resp: 'Text-dependent writing (TDW)' },
    drafts: true, lang: true, listen: 'research', essay: true, timeNote: 'no time limit, like test day', across: true,
    // Grades 6-8 (added 2026-12-21; SC READY ELA 6-8 blueprint 2026-27): 55 operational items: Literary 8-12, Informational 8-12,
    // Reading Across Genres 8-12, Writing 16-20 plus one 4-point TDW essay, Research and Evaluating Ideas 8-10. Two sessions (writing about 100 min, reading about 75).
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, g < 6 ? { len: 50, mix: { lit: 10, inf: 10, voc: 8, write: 14, research: 7, resp: 1 }, quota: [draftQ('write', 10), ...essayF(1, [6])] }
      : { len: 55, mix: { lit: 10, inf: 10, voc: 9, write: 17, research: 8, resp: 1 }, quota: [draftQ('write', 12), ...essayF(1, [6])] }])),
    about: (g, p) => `Built like the SC READY Grade ${g} English language arts test: ${p.len} questions. A writing part (one text-dependent essay, questions that fix and improve drafts, and research questions about choosing good sources) and a reading part (stories, poems and articles, plus word-meaning questions). The essay is not scored by the app; you will see it on the report with a checklist. SC READY is not timed.`,
    writeNote: 'On SC READY, the text-dependent writing (TDW) essay is scored on a 1-4 rubric. Read it together and check each line.' }) };
ST.tests.SC.read.pools = ST.tests.SC.read.pools.concat(['RX']); // research sets for grades 6-8 (items/research-x.js)
ST.tests.SC.math.calc = { 6: 'sci', 7: 'sci', 8: 'sci' }; // SCDE calculator requirements: calculator section only; grade 6 four-function and scientific, grades 7-8 scientific and graphing
/* ===== Minnesota: MCA =====
   Checked 2026-12-16 against MDE test specifications. Math MCA-III (2007 standards), online form: 42 operational
   items per grade (32-40 multiple choice, 2-10 technology-enhanced). Items by strand, grades 3/4/5/6/7/8:
   Number and Operation 18-20 / 16-20 / 15-21 / 11-19 / 12-16 / 6-8; Algebra 6-8 / 7-8 / 9-13 / 10-13 / 13-18 / 18-29;
   Geometry and Measurement 10-13 / 10-14 / 8-10 / 8-11 / 7-9 / 6-8; Data Analysis (and Probability) 6-7 / 6-7 / 6-7 /
   6-8 / 7-9 / 6-7. Part of the test is a no-calculator segment. Reading MCA-IV (specifications December 2025): 42
   items in every grade, 6-9 passages; Themes, Central Ideas, Details and Vocabulary 15-19 items; Structure, Author's
   Perspective, Arguments, Relevancy and Credibility 23-27 items. */
const MNC = { NO: 'Number and Operation', AL: 'Algebra', GM: 'Geometry and Measurement', DA: 'Data Analysis and Probability' };
const mnMix = { 3: [19, 7, 10, 6], 4: [18, 7, 11, 6], 5: [18, 10, 8, 6], 6: [15, 12, 9, 6], 7: [14, 14, 7, 7], 8: [7, 22, 7, 6] };
const ccNum = it => { const m = /^(RL|RI)\.\w+\.(\d+)/.exec((it.align && it.align.CCSS) || ''); return m ? +m[2] : /^L\./.test((it.align && it.align.CCSS) || '') ? 4 : 0; };
ST.tests.MN = { name: 'MCA', state: 'Minnesota',
  math: mathCC({ nm: 'MCA', agency: 'the Minnesota Department of Education', short: 'MCA Math', test: 'Minnesota Comprehensive Assessments (MCA) Mathematics practice', nonMC: .12,
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, { len: 42, cats: MNC,
      of: { NBT: 'NO', NF: 'NO', NS: 'NO', RP: g === 6 ? 'NO' : 'AL', OA: 'AL', EE: 'AL', F: 'AL', MD: 'GM', G: 'GM', SP: 'DA' },
      mix: Object.fromEntries(Object.keys(MNC).map((k, i) => [k, mnMix[g][i]])) }])),
    catFn(it, g){ const p = parts(it), d = cc(it, g); if (!p) return null;
      if (d === 'OA' && p.d === 'NSO') return 'NO';                    // multiplication and division facts are Number and Operation in Minnesota
      if (d === 'MD' && p.d === 'DP') return 'DA'; return null; },
    about: (g, p) => `Built like the Minnesota MCA Grade ${g} math test: ${p.len} questions across the four MCA strands, in the same balance as the state test specifications. Most are multiple choice, with a few typed answers. Part of the test does not allow a calculator, so practice without one. This practice is untimed.` }),
  read: readCC({ nm: 'MCA', agency: 'the Minnesota Department of Education', short: 'MCA Reading', test: 'Minnesota Comprehensive Assessments (MCA) Reading practice',
    cats: ['tcd', 'sap'], names: { tcd: 'Themes, Central Ideas, Details and Vocabulary', sap: "Structure, Author's Perspective, Arguments, Relevancy and Credibility" },
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, { len: 42, mix: { tcd: 17, sap: 25 } }])), // same 42 items and category ranges in every grade (Reading MCA-IV Test Specifications, Dec 2025); grades 6-8 added 2026-12-21
    about: (g, p) => `Built like the Minnesota Reading MCA Grade ${g} test: ${p.len} questions about stories, poems and articles, in the two MCA reporting areas: themes, central ideas, details and vocabulary; and structure, author's perspective and arguments. This practice is untimed.`,
    tips: { tcd: 'After reading, ask "What is this mostly about? Which details show it?" and talk about one new word.', sap: 'Ask "Why did the author write this? How is it organized? Which reason is strongest?"' } }) };
ST.tests.MN.math.calc = { 3: 'basic', 4: 'basic', 5: 'basic', 6: 'sci', 7: 'sci', 8: 'graphing' }; // all but four questions; see state-calc.js
ST.tests.MN.read.cat = it => ccNum(it) >= 5 ? 'sap' : 'tcd';           // Common Core reading standards 1-4 and vocabulary vs 5-9
/* ===== Alabama: ACAP Summative =====
   Checked 2026-12-16 against the Alabama Achieves 2024 ACAP Summative test blueprints (possible points). Math: 42
   points in grades 3-5 and 46 in grades 6-8. G3 Operations and Algebraic Thinking 13, Base Ten 6, Fractions 7, Data
   Analysis, Measurement and Geometry 16; G4 8 / 8 / 12 / 14; G5 6 / 9 / 16 / 11. G6 Proportional Reasoning 6, Number
   Systems and Operations 15, Algebra and Functions 13, Data Analysis, Statistics and Probability 6, Geometry and
   Measurement 6; G7 6 / 10 / 6 / 15 / 9; G8 Numbers, Algebra and Functions 29, Data 6, Geometry and Measurement 11.
   ELA 58 points: G4 Phonics 6, Vocabulary 6, Comprehension 30, Writing 6, Text-Dependent Writing 10 (listening 6 of the
   reading points); G5 similar (Vocabulary 6-8, Comprehension 28-30). Grade 3 (added 2026-12-21): Phonological Awareness 6, Phonics 6,
   Fluency 6, Vocabulary 6, Comprehension 18 (6 of them listening), Writing 6, Text-Dependent Writing 10; 49 questions,
   180 minutes (55 + 50 + 60 + 15). The technical report's Figure 2 shows phonological awareness and fluency are
   headphone questions in session 1 (multiple choice), not a read-aloud to an examiner; an earlier note here was
   wrong about that. Those questions are in items/al-r3.js (heard through the browser's voice).
   2026-12-21, ACAP Summative 2024 Technical Report (Nick's zip from alabamaachieves.org): math is two timed sessions,
   50 + 50 minutes in grades 3-5 (21 + 21 questions that count) and 110 minutes in grades 6-8 (G6 35 + 75, G7 30 + 80,
   G8 25 + 85); session 1 is non-calculator in every grade and session 2 allows a calculator in grades 6-8 (15 / 13 / 10
   of the 46 questions are in the non-calculator session). The report does not name the calculator type. Every math
   question is worth 1 point. ELA grades 4-8: 49 questions that count, 58 points, four sessions, 185 minutes
   (50 + 45 + 60 + 30): session 1 = 2 listening passages (6 questions) + 12 standalone questions (phonics and
   vocabulary in 4-5; language and vocabulary literacy in 6-8); sessions 2 and 4 = 2 comprehension passages each
   (11-13 questions); session 3 = 6 standalone questions (writing in 4-5, research literacy in 6-8) + one
   text-dependent writing prompt worth 10 points. Grades 6-8 categories: Critical Literacy 24-30, Language Literacy
   6-8, Research Literacy 6, Vocabulary Literacy 6-8, Text-Dependent Writing 10. We have no listening clips or
   research sets for grades 6-8 yet, so those practice tests leave them out and say so. */
const ALC = { OA: 'Operations and Algebraic Thinking', NBT: 'Operations with Numbers: Base Ten', NF: 'Operations with Numbers: Fractions', DMG: 'Data Analysis, Measurement and Geometry',
  PR: 'Proportional Reasoning', NSO: 'Number Systems and Operations', AF: 'Algebra and Functions', DSP: 'Data Analysis, Statistics and Probability', GM: 'Geometry and Measurement', NAF: 'Numbers, Algebra and Functions' };
const alC = keys => Object.fromEntries(keys.map(k => [k, ALC[k]]));
const al35 = { OA: 'OA', NBT: 'NBT', NF: 'NF', MD: 'DMG', G: 'DMG' }, al67 = { RP: 'PR', NS: 'NSO', EE: 'AF', SP: 'DSP', G: 'GM' };
const AL68 = { len: 49, minutes: 185, cats: { lit: 'Critical Literacy: literature', inf: 'Critical Literacy: informational text', listen: 'Critical Literacy: listening', voc: 'Vocabulary Literacy', lang: 'Language Literacy', research: 'Research Literacy', resp: 'Text-Dependent Writing' },
  mix: { lit: 11, inf: 11, listen: 6, voc: 7, lang: 7, research: 6, resp: 1 }, quota: essayQ(1, [34]) };
ST.tests.AL = { name: 'ACAP', state: 'Alabama',
  math: mathCC({ nm: 'ACAP', agency: 'the Alabama State Department of Education', short: 'ACAP Math', test: 'Alabama ACAP Summative Mathematics practice', nonMC: .2,
    grades: {
      // Grade 2 (added 2026-12-21; 2024 Summative Test Blueprints - Math): 38 points: Operations and Algebraic Thinking 7, Base Ten 11, Data Analysis, Measurement and Geometry 20.
      2: { len: 38, cats: alC(['OA', 'NBT', 'DMG']), of: { OA: 'OA', NBT: 'NBT', MD: 'DMG', G: 'DMG' }, mix: { OA: 7, NBT: 11, DMG: 20 } },
      3: { len: 42, minutes: 100, cats: alC(['OA', 'NBT', 'NF', 'DMG']), of: al35, mix: { OA: 13, NBT: 6, NF: 7, DMG: 16 } },
      4: { len: 42, minutes: 100, cats: alC(['OA', 'NBT', 'NF', 'DMG']), of: al35, mix: { OA: 8, NBT: 8, NF: 12, DMG: 14 } },
      5: { len: 42, minutes: 100, cats: alC(['OA', 'NBT', 'NF', 'DMG']), of: al35, mix: { OA: 6, NBT: 9, NF: 16, DMG: 11 } },
      6: { len: 46, minutes: 110, cats: alC(['PR', 'NSO', 'AF', 'DSP', 'GM']), of: al67, mix: { PR: 6, NSO: 15, AF: 13, DSP: 6, GM: 6 } },
      7: { len: 46, minutes: 110, cats: alC(['PR', 'NSO', 'AF', 'DSP', 'GM']), of: al67, mix: { PR: 6, NSO: 10, AF: 6, DSP: 15, GM: 9 } },
      8: { len: 46, minutes: 110, cats: alC(['NAF', 'DSP', 'GM']), of: { NS: 'NAF', EE: 'NAF', F: 'NAF', SP: 'DSP', G: 'GM' }, mix: { NAF: 29, DSP: 6, GM: 11 } }
    },
    about: (g, p) => `Built like the Alabama ACAP Summative Grade ${g} math test: ${p.len} questions across the ACAP reporting categories, in the same balance as the ${p.len}-point state blueprint. Some questions need a typed answer. ${p.minutes ? `The full practice test is timed at ${p.minutes} minutes, the total of the two timed sessions on test day.` : 'This practice is untimed.'}${+g >= 6 ? ` On test day the first session (${{ 6: 15, 7: 13, 8: 10 }[g]} of the 46 questions) is done without a calculator and the second session allows one, so try the first part without the calculator.` : ' No calculator is used in this grade.'}` }),
  read: readCC({ nm: 'ACAP', agency: 'the Alabama State Department of Education', short: 'ACAP ELA', test: 'Alabama ACAP Summative English Language Arts practice',
    cats: ['lit', 'inf', 'voc', 'listen', 'lang', 'resp'], names: { lit: 'Comprehension: literature', inf: 'Comprehension: informational text', lang: 'Writing', resp: 'Text-dependent writing' },
    drafts: true, lang: true, listen: true, essay: true,
    tips: { pa: 'Play sound games in the car: "Say stop. Now say it without the first sound."', flu: 'Keep a short list of common words on the fridge and read it together until each word comes in a snap.', phon: 'When your child meets a long word, cover part of it and read one syllable at a time.' },
    grades: {
      // Grade 2 (added 2026-12-21; 2024 Summative Test Blueprints and technical report Table 2.1): same shape as grade 3, 49 questions, 58 points.
      // Session times for grade 2 were not found, so the practice is untimed. Its heard, phonics, writing, listening and essay questions are in items/al-r2.js.
      2: { len: 49, cats: { pa: 'Phonological awareness', flu: 'Fluency', phon: 'Phonics', voc: 'Vocabulary', lit: 'Comprehension: literature', inf: 'Comprehension: informational text', listen: 'Comprehension: listening', lang: 'Writing', resp: 'Text-dependent writing' },
        mix: { pa: 6, flu: 6, phon: 6, voc: 6, lit: 6, inf: 6, listen: 6, lang: 6, resp: 1 },
        quota: [...['pa', 'flu', 'phon', 'lang', 'listen'].map(c => ({ cat: c, n: 6, force: true, test: it => it.own && it.cat === c })), { cat: 'resp', n: 1, from: 34, force: true, test: it => it.type === 'write' && it.own }] },
      3: { len: 49, minutes: 180, cats: { pa: 'Phonological awareness', flu: 'Fluency', phon: 'Phonics', voc: 'Vocabulary', lit: 'Comprehension: literature', inf: 'Comprehension: informational text', listen: 'Comprehension: listening', lang: 'Writing', resp: 'Text-dependent writing' },
        mix: { pa: 6, flu: 6, phon: 6, voc: 6, lit: 6, inf: 6, listen: 6, lang: 6, resp: 1 }, quota: [...['pa', 'flu', 'phon'].map(c => ({ cat: c, n: 6, force: true, test: it => it.own && it.cat === c })), draftQ('lang', 5), ...essayQ(1, [34])] },
      4: { len: 49, minutes: 185, mix: { lit: 12, inf: 12, voc: 12, listen: 6, lang: 6, resp: 1 }, quota: [draftQ('lang', 5), ...essayQ(1, [34])] },
      5: { len: 49, minutes: 185, mix: { lit: 12, inf: 12, voc: 12, listen: 6, lang: 6, resp: 1 }, quota: [draftQ('lang', 5), ...essayQ(1, [34])] },
      6: AL68, 7: AL68, 8: AL68 },
    about: (g, p) => `Built like the Alabama ACAP Summative Grade ${g} English language arts test: ${p.len} questions. ${+g === 2 ? 'Sound and word questions your child listens to (rhymes, first and last sounds, and finding a common word after hearing it), phonics and vocabulary questions, reading comprehension about stories and articles, listening questions, writing questions, and one short piece of writing about a text. Your child presses Listen or Play for the parts that are heard, so use headphones or a quiet room.' : +g === 3 ? 'Sound and word questions your child listens to (changing the sounds in a word, and finding a common word after hearing it), phonics and vocabulary questions, reading comprehension about stories and articles, listening questions, writing questions about a student draft, and one text-dependent essay. Your child presses Listen or Play for the parts that are heard, so use headphones or a quiet room.' : +g >= 6 ? 'Critical literacy questions about stories and articles, listening questions (your child presses Play to hear a short talk, story or speech, so use headphones or a quiet room), vocabulary, language and research questions, and one text-dependent essay.' : 'Reading comprehension about stories and articles, word meanings, listening questions (your child presses Play), writing questions about a student draft, and one text-dependent essay.'} The ${+g === 2 ? 'writing' : 'essay'} is not scored by the app; you will see it on the report with a checklist. ${p.minutes ? `The full practice test is timed at ${p.minutes} minutes, the total of the four timed sessions on test day.` : 'This practice is untimed, so take breaks between parts as your child needs them.'}` }) };
ST.tests.AL.read.pools = ST.tests.AL.read.pools.concat(['RX']); // research sets for grades 6-8 (items/research-x.js)
// Calculator in session 2 of grades 6-8; the technical report does not name the type (set like Mississippi's, also on DRC INSIGHT: assumption).
ST.tests.AL.math.calc = { 6: 'basic', 7: 'basic', 8: 'sci' };

/* ===== Kentucky: KSA (Kentucky Summative Assessment) =====
   Checked 2026-12-16 against KDE's 2025-26 KSA Testing Items and Times chart, the KSA mathematics blueprint and the
   reading blueprint (June 2026). Math: 42 questions in grade 3, 40 in grade 4, 39 in grade 5, 40 in grades 6-8, 120
   minutes; Part A has no calculator. Domains: G3 OA 30-35%, NBT 15-20, NF 20-25, MD 15-20, G 10-15; G4-5 OA 15-20,
   NBT 25-30, NF 25-30, MD 10-15, G 10-15; G6 RP 10-15, NS 30-35, EE 25-30, G 15-20, SP 15-20; G7 RP 20-25, NS 15-20,
   EE 20-25, G 20-25, SP 20-25; G8 EE 25-30, F 25-30, NS 10-15, G 25-30, SP 10-15. Reading: 40 questions in grade 3,
   41-42 in grade 4, 38 in grade 5 (120-140 minutes); Key Ideas and Details, Craft and Structure, Integration of
   Knowledge and Ideas each 30-35%, half literary and half informational; grades 4-5 include an extended response. */
const KYD = { OA: 'Operations and Algebraic Thinking', NBT: 'Number and Operations in Base Ten', NF: 'Number and Operations: Fractions', MD: 'Measurement and Data', G: 'Geometry',
  RP: 'Ratios and Proportional Relationships', NS: 'The Number System', EE: 'Expressions and Equations', SP: 'Statistics and Probability', F: 'Functions' };
const kyMath = (len, mix, minutes) => ({ len, ...(minutes ? { minutes } : {}), cats: Object.fromEntries(Object.keys(mix).map(k => [k, KYD[k]])), of: Object.fromEntries(Object.keys(mix).map(k => [k, k])), mix });
ST.tests.KY = { name: 'KSA', state: 'Kentucky',
  math: mathCC({ nm: 'KSA', agency: 'the Kentucky Department of Education', short: 'KSA Math', test: 'Kentucky Summative Assessment (KSA) Mathematics practice', nonMC: .15,
    grades: { 3: kyMath(42, { OA: 14, NBT: 7, NF: 9, MD: 7, G: 5 }, 120), 4: kyMath(40, { OA: 7, NBT: 11, NF: 11, MD: 5, G: 6 }, 120), 5: kyMath(39, { OA: 7, NBT: 11, NF: 11, MD: 5, G: 5 }, 120),
      6: kyMath(40, { RP: 5, NS: 12, EE: 11, G: 6, SP: 6 }, 120), 7: kyMath(40, { RP: 9, NS: 7, EE: 8, G: 8, SP: 8 }, 120), 8: kyMath(40, { EE: 11, F: 10, NS: 5, G: 10, SP: 4 }, 120) },
    about: (g, p) => `Built like the Kentucky KSA Grade ${g} math test: ${p.len} questions across the same domains, in the same balance as the state blueprint. The real test has one part with no calculator and one part with a ${+g >= 6 ? 'scientific' : 'four-function'} calculator, so do about half of this practice by hand. The timer matches test day: 120 minutes.` }),
  read: readCC({ nm: 'KSA', agency: 'the Kentucky Department of Education', short: 'KSA Reading', test: 'Kentucky Summative Assessment (KSA) Reading practice',
    cats: ['kid', 'cs', 'iki', 'resp'], names: { kid: 'Key Ideas and Details', cs: 'Craft and Structure', iki: 'Integration of Knowledge and Ideas', resp: 'Extended response' }, essay: g => +g >= 4,
    timeNote: 'untimed practice (test day: about 2 hours)',
    grades: { 3: { len: 40, mix: { kid: 14, cs: 13, iki: 13 } }, 4: { len: 42, mix: { kid: 14, cs: 14, iki: 13, resp: 1 }, quota: essayF(1, [28]) }, 5: { len: 38, mix: { kid: 13, cs: 12, iki: 12, resp: 1 }, quota: essayF(1, [26]) },
      // Grades 6-8 (added 2026-12-21; 2025-26 Testing Items and Times chart): 37-38 questions with 1-2 extended responses; 45% literary, 55% informational.
      6: { len: 38, mix: { kid: 13, cs: 12, iki: 12, resp: 1 }, quota: essayF(1, [26]) }, 7: { len: 38, mix: { kid: 13, cs: 12, iki: 12, resp: 1 }, quota: essayF(1, [26]) }, 8: { len: 38, mix: { kid: 13, cs: 12, iki: 12, resp: 1 }, quota: essayF(1, [26]) } },
    about: (g, p) => `Built like the Kentucky KSA Grade ${g} reading test: ${p.len} questions about stories and articles (${+g >= 6 ? 'a few more articles than stories' : 'half each'}) in the three KSA reporting areas: key ideas and details, craft and structure, and integration of knowledge and ideas${+g >= 4 ? ', plus one extended written response' : ''}. ${+g >= 4 ? 'The written response is not scored by the app; you will see it on the report with a checklist. ' : ''}Most students finish the real test in about 2 hours; this practice is untimed.`,
    tips: { kid: 'Ask "What happened, and why? Which sentence proves it?"', cs: 'Talk about why the author chose a word, a heading or a point of view.', iki: 'Compare two texts or a text and a picture on the same topic: what does each add?' } }) };
ST.tests.KY.math.calc = { 3: 'basic', 4: 'basic', 5: 'basic', 6: 'sci', 7: 'sci', 8: 'sci' }; // KDE Calculator Use Policy for State Testing (8/23)
ST.tests.KY.read.cat = it => it.type === 'write' ? 'resp' : (n => n >= 7 ? 'iki' : n >= 4 ? 'cs' : 'kid')(ccNum(it));
/* ===== Kansas: KAP (Kansas Assessment Program) =====
   Checked 2026-12-16 against the KAP summative blueprints (effective spring 2025, updated November-December 2025),
   which give domain shares but not item counts, so this practice uses 40 questions in that balance.
   Math: G3 OA 20-35%, NBT 13-18, NF 13-18, MD 35-50, G 3-8; G4 18-28 / 20-30 / 35-50 / 8-18 / 3-13; G5 3-8 / 25-35 /
   38-48 / 15-25 / 5-15; G6 RP 13-18, NS 30-45, EE 28-38, G 5-10, SP 12-22; G7 13-18 / 18-23 / 15-25 / 18-28 / 22-37;
   G8 NS 3-8, EE 25-38, F 22-32, G 25-35, SP 12-17. ELA grades 3-4: Writing 20-30%, Reading Literary 35-45%, Reading
   Informational 30-40%; grade 5: 20-30 / 35-45 / 35-45. */
const ksMath = mix => ({ len: 40, cats: Object.fromEntries(Object.keys(mix).map(k => [k, KYD[k]])), of: Object.fromEntries(Object.keys(mix).map(k => [k, k])), mix });
ST.tests.KS = { name: 'KAP', state: 'Kansas',
  math: mathCC({ nm: 'KAP', agency: 'the Kansas State Department of Education', short: 'KAP Math', test: 'Kansas Assessment Program (KAP) Mathematics practice', nonMC: .15,
    grades: { 3: ksMath({ OA: 10, NBT: 6, NF: 6, MD: 16, G: 2 }), 4: ksMath({ OA: 8, NBT: 9, NF: 15, MD: 5, G: 3 }), 5: ksMath({ OA: 2, NBT: 11, NF: 16, MD: 7, G: 4 }),
      6: ksMath({ RP: 6, NS: 13, EE: 12, G: 3, SP: 6 }), 7: ksMath({ RP: 6, NS: 7, EE: 7, G: 9, SP: 11 }), 8: ksMath({ NS: 2, EE: 12, F: 10, G: 11, SP: 5 }) },
    about: (g, p) => `Built like the Kansas KAP Grade ${g} math test: ${p.len} questions across the same domains, in the same balance as the state blueprint. The real test has 40 to 50 questions in two sessions and is not timed. ${+g >= 6 ? 'Each session starts with a section where no calculator is allowed, so do some of this practice by hand.' : 'No calculator is allowed in this grade.'} This practice is untimed.` }),
  read: readCC({ nm: 'KAP', agency: 'the Kansas State Department of Education', short: 'KAP ELA', test: 'Kansas Assessment Program (KAP) English Language Arts practice',
    cats: ['lit', 'inf', 'write'], names: { lit: 'Reading: Literary', inf: 'Reading: Informational', write: 'Writing (text types and language)' }, drafts: true, lang: true,
    grades: { 3: { len: 40, mix: { lit: 16, inf: 14, write: 10 }, quota: [draftQ('write', 5)] }, 4: { len: 40, mix: { lit: 16, inf: 14, write: 10 }, quota: [draftQ('write', 5)] }, 5: { len: 40, mix: { lit: 15, inf: 15, write: 10 }, quota: [draftQ('write', 5)] },
      // Grades 6-8 (added 2026-12-21; ELA blueprint updated 12/1/2025): G6-7 Writing 15-25%, Literary 35-45, Informational 40-50; G8 20-30 / 32-42 / 37-47.
      6: { len: 40, mix: { lit: 15, inf: 17, write: 8 }, quota: [draftQ('write', 4)] }, 7: { len: 40, mix: { lit: 15, inf: 17, write: 8 }, quota: [draftQ('write', 4)] }, 8: { len: 40, mix: { lit: 14, inf: 16, write: 10 }, quota: [draftQ('write', 5)] } },
    about: (g, p) => `Built like the Kansas KAP Grade ${g} English language arts test: ${p.len} questions in the same balance as the state blueprint: reading literature, reading informational text, and writing (improving and editing student drafts). The real test has 40 to 50 questions in two sessions and is not timed; most students need about 45 minutes per session. This practice is untimed.` }) };
ST.tests.KS.math.calc = { 6: 'sci', 7: 'sci', 8: 'sci' }; // KAP Summative Test Administrator Manual: no calculator in grades 3-5; grades 6-8 four-function or scientific, in the calculator sections only
/* ===== Virginia: SOL tests =====
   Rebuilt 2026-12-21 from VDOE documents in Nick's folder (doe.virginia.gov): test blueprints for the 2023 Mathematics
   SOL and 2024 English SOL (both updated July 2026), the approved calculator list, and the fall 2026 released item
   sets with scoring guides. The online test is computer adaptive (math 30 / 36 / 36 / 44 / 44 / 44 scored items,
   reading 28 in grades 3-5 and 31 in grades 6-8); this practice follows the longer fixed form in the same blueprint.
   Math, fixed form: G3 40 = Number and Number Sense 14, Computation and Estimation 11, Measurement and Geometry 8,
   Probability, Statistics, Patterns, Functions and Algebra 7. G4 40 = 11 / 12 / 9 / 8. G5 45 = 8 / 14 / 9 / 14.
   G6 45 = 8 / 9 / 10 / 18. G7 48 = Number, Number Sense, Computation and Estimation 13, Measurement and Geometry 11,
   Probability, Statistics, Patterns, Functions and Algebra 24. G8 48 = 9 / 12 / 27.
   Calculators: none in grade 3; four-function on the calculator part only in grades 4-5; scientific on the calculator
   part only in grades 6-7; scientific on the whole test in grade 8. Items without a calculator: G4 11-13, G5 10-14,
   G6 7-11, G7 5-9. The released sets are about 80-85% multiple choice (the rest: fill in the blank, multiple select,
   drag and drop), which matches the blueprint's 10-30% technology-enhanced range. SOL tests are untimed.
   Reading, fixed form: G3-4 40 items in 5 passage sets = literary texts and vocabulary 22, informational 18. G5 40 =
   18 / 22. G6-8 45 = 20 / 25. Grades 5 and 8 also take an Integrated Reading and Writing component on another day
   (one informational passage set with 6 questions and one writing prompt); here it is one essay at the end. */
const VAC = { NNS: 'Number and Number Sense', CE: 'Computation and Estimation', MG: 'Measurement and Geometry', PSPFA: 'Probability, Statistics, Patterns, Functions and Algebra' };
const VAC7 = { N: 'Number, Number Sense, Computation and Estimation', MG: VAC.MG, PSPFA: VAC.PSPFA };
const VAR = { lit: 'Literary texts and vocabulary', inf: 'Informational texts and vocabulary' }, VARW = { ...VAR, resp: 'Integrated reading and writing' };
ST.tests.VA = { name: 'SOL', state: 'Virginia',
  math: mathCC({ nm: 'Virginia SOL', agency: 'the Virginia Department of Education', short: 'Virginia SOL Math', test: 'Virginia Standards of Learning (SOL) Mathematics practice', nonMC: .18,
    grades: { 3: { len: 40, cats: VAC, of: {}, mix: { NNS: 14, CE: 11, MG: 8, PSPFA: 7 } }, 4: { len: 40, cats: VAC, of: {}, mix: { NNS: 11, CE: 12, MG: 9, PSPFA: 8 } },
      5: { len: 45, cats: VAC, of: {}, mix: { NNS: 8, CE: 14, MG: 9, PSPFA: 14 } }, 6: { len: 45, cats: VAC, of: {}, mix: { NNS: 8, CE: 9, MG: 10, PSPFA: 18 } },
      7: { len: 48, cats: VAC7, of: {}, mix: { N: 13, MG: 11, PSPFA: 24 } }, 8: { len: 48, cats: VAC7, of: {}, mix: { N: 9, MG: 12, PSPFA: 27 } } },
    catFn(it, g){ const p = parts(it); g = +g;
      if (!p) return g >= 7 ? 'N' : 'CE';
      if (p.d === 'GR' || p.d === 'M') return 'MG';
      if (g >= 7) return p.d === 'NSO' || (g === 7 && p.d === 'AR' && p.c === 3) ? 'N' : 'PSPFA'; // grade 7: percent and proportion problems are computation in the SOL
      if (g === 6) return p.d === 'NSO' ? (p.c === 1 || p.c === 3 ? 'NNS' : 'CE') : 'PSPFA';
      if (p.d === 'NSO' || p.d === 'FR') return p.c === 1 ? 'NNS' : 'CE';
      return p.d === 'AR' || p.d === 'DP' ? 'PSPFA' : 'MG'; },
    tips: { NNS: 'Read and compare big numbers, decimals and fractions out loud.', CE: 'Estimate the total at the store, then check it together.', N: 'Work out sale prices, tips and unit prices together, first by estimating.', MG: 'Measure things at home and find perimeter and area.', PSPFA: 'Read graphs together and look for number patterns.' },
    about: (g, p) => `Built like the Virginia SOL Grade ${g} mathematics test: ${p.len} questions across the ${+g >= 7 ? 'three' : 'four'} SOL reporting categories, in the same balance as the state blueprint for the full-length form. The online SOL test is adaptive and shorter, with questions from the same categories. About half the questions are multiple choice. The rest ask for a typed answer, more than one choice, drag-and-drop, shading or a graph, like the state's practice item sets. ${{ 3: 'Calculators are not allowed in grade 3.', 4: 'On test day a four-function calculator is allowed on one part only, and 11 to 13 questions must be done without it, so do the number and computation questions by hand.', 5: 'On test day a four-function calculator is allowed on one part only, and 10 to 14 questions must be done without it, so do the number and computation questions by hand.', 6: 'On test day a scientific calculator is allowed on one part only, and 7 to 11 questions must be done without it, so try the number and computation questions by hand.', 7: 'On test day a scientific calculator is allowed on one part only, and 5 to 9 questions must be done without it, so try some number and algebra questions by hand.', 8: 'A scientific calculator is allowed on the whole test.' }[g]} The SOL test is untimed, and so is this practice.` }),
  read: readCC({ nm: 'Virginia SOL', agency: 'the Virginia Department of Education', short: 'Virginia SOL Reading', test: 'Virginia Standards of Learning (SOL) Reading practice',
    cats: ['lit', 'inf', 'resp'], names: VARW, essay: g => +g === 5 || +g === 8,
    grades: { 3: { len: 40, cats: VAR, mix: { lit: 22, inf: 18 } }, 4: { len: 40, cats: VAR, mix: { lit: 22, inf: 18 } },
      5: { len: 41, cats: VARW, mix: { lit: 18, inf: 22, resp: 1 }, quota: essayQ(1, [34]) },
      6: { len: 45, cats: VAR, mix: { lit: 20, inf: 25 } }, 7: { len: 45, cats: VAR, mix: { lit: 20, inf: 25 } },
      8: { len: 46, cats: VARW, mix: { lit: 20, inf: 25, resp: 1 }, quota: essayQ(1, [38]) } },
    about: (g, p) => `Built like the Virginia SOL Grade ${g} reading test: ${p.len - (p.mix.resp || 0)} questions about stories, poems and articles, with word-meaning questions, in the same balance as the state blueprint for the full-length form. The online SOL test is adaptive and shorter, with the same two categories.${p.mix.resp ? ` Grade ${g} students also take an Integrated Reading and Writing part on another day (one article with questions and one writing prompt), so this practice ends with one essay. The essay is not scored by the app; you will see it on the report with a checklist.` : ''} The SOL test is untimed, and so is this practice.` }) };
ST.tests.VA.math.calc = { 4: 'basic', 5: 'basic', 6: 'sci', 7: 'sci', 8: 'sci' };
// Released 2026 item sets: 30-44 items per grade with 5-6 not multiple choice (1-3 fill in the blank, 3-5 technology enhanced).
// Nick, 2026-12-22: "Virginia math should match the practice sets' format mix". The VDOE practice item sets in his folder run
// 45-58% one-answer multiple choice; the rest is drag-and-drop, select several, typed answers, shading and graphs (the released
// tests were 80-85% multiple choice, the mix used until now).
for (const v of Object.values(ST.tests.VA.math.grades)) v.kinds = { mc: .52, entry: .13, tei: .35 };
/* ===== Oregon: OSAS (Smarter Balanced items, shortened) =====
   Checked 2026-12-16 against ODE's OSAS math summative blueprint (2026-27, format unchanged) and the OSAS ELA
   blueprint. Math: computer-adaptive part with 17 scored items (Concepts and Procedures 10, Communicating Reasoning 4,
   Modeling and Data Analysis 3) plus a performance task of 4-6 items (problem solving, reasoning, modeling).
   Calculators from grade 6. ELA (2025-26): Reading about 11-12 items (about 4 literary, 7-8 informational), Writing 6
   items plus a full essay in the performance task, Listening 4, Research 4 (3 + 1 in the performance task). */
ST.tests.OR = { name: 'OSAS', state: 'Oregon',
  math: mathCC({ nm: 'OSAS', agency: 'the Oregon Department of Education', short: 'OSAS Math', test: 'Oregon Statewide Assessment System (OSAS) Mathematics practice', nonMC: .3, pools: ['MR', 'PT'],
    quota: [{ cat: 'c3', n: 3, test: it => !!it.reason }],
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, { len: 22, cats: MIM, of: {}, mix: { c1: 10, c24: 7, c3: 5 } }])),
    catFn: it => it.pt ? it.pt : it.reason || C3.test(it.stem || '') ? 'c3' : C24.test(it.stem || '') || it.fig ? 'c24' : 'c1',
    tips: { c1: 'Practice the basic skills a few minutes a day and ask your child to show the steps.', c24: 'Turn everyday moments into word problems and ask which operation to use and why.', c3: 'Make a mistake on purpose and ask your child to prove whether you are right.' },
    about: (g, p) => `Built like the Oregon OSAS Grade ${g} math test: ${p.len} questions in the areas OSAS reports: concepts and procedures, problem solving and modeling, and communicating reasoning (deciding whether an answer is right and why). ${ST.PERF} ${+g >= 6 ? 'A calculator is allowed on some questions.' : 'Calculators are not used in this grade.'} This practice is untimed.` }),
  read: readCC({ nm: 'OSAS', agency: 'the Oregon Department of Education', short: 'OSAS ELA', test: 'Oregon Statewide Assessment System (OSAS) English Language Arts practice',
    cats: ['lit', 'inf', 'write', 'resp', 'listen', 'research'], names: { write: 'Writing', resp: 'Writing: full essay' }, drafts: true, lang: true, listen: true, essay: true,
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, { len: 27, mix: { lit: 4, inf: 8, write: 6, resp: 1, listen: 4, research: 4 }, quota: [draftQ('write', 5), ...essayF(1, [20])] }])), // one blueprint for grades 3-8 (ODE OSAS ELA blueprint 2026-27)
    about: (g, p) => `Built like the Oregon OSAS Grade ${g} English language arts test: ${p.len} questions in the four areas it reports: reading, writing (improving drafts plus one full essay, like the performance task), listening (your child presses Play) and research. The essay is not scored by the app; you will see it on the report with a checklist. This practice is untimed.` }) };
ST.tests.OR.math.perf = 5; // performance task questions at the end (items/m-perf.js)
ST.tests.OR.read.pools = ST.tests.OR.read.pools.concat(['RX']); // research sets for grades 6-8 (items/research-x.js)

/* ===== Massachusetts MCAS and Rhode Island RICAS (Rhode Island gives the MCAS tests as RICAS) =====
   Checked 2026-12-16 against RIDE's RICAS grades 3-8 math test design (2019) and ELA test design update (2020), which
   follow the MCAS next-generation designs. Two untimed sessions. Math: grade 3 has 36 one-point items + 4 constructed
   responses (3 points each); grades 4-8 have 34 one-point + 2 two-point + 4 constructed responses (4 points each).
   Reporting categories (+/-5%): G3 OA 30%, NBT 15, NF 20, MD 25, G 10; G4 20 / 20 / 30 / 20 / 10; G5 15 / 30 / 25 / 20 /
   10; G6 RP 20, NS 20, EE 30, G 15, SP 15; G7 20 / 20 / 25 / 15 / 20; G8 NS+EE 40, F 20, G 30, SP 10. No calculator in
   grades 3-6; grades 7-8 allow one in session 2. ELA: 3 scored passage sets with 24-28 one-point and 3-5 two-point
   items; grades 3-4 also have 1 short response and 1 text-based essay, grade 5 has 2 essays. Reporting categories:
   grades 3-4 Reading 65%, Language 25%, Writing 10%; grade 5 55 / 25 / 20. Massachusetts plans a new grades 3-8 ELA
   design from 2027. */
// Florida teaches a few skills a year or more before the Massachusetts framework does (2017 framework, which follows Common
// Core): lines and symmetry (grade 4 there, 4.G.A.1 and 4.G.A.3), stem-and-leaf plots (not in it), and mean, median, mode
// and range (grade 6, 6.SP). Our grade 3 to 5 banks follow Florida, so those questions stay off the MCAS and RICAS practice
// tests; they remain in topic practice. Checked against the 2025 and 2026 MCAS forms, which have none of them in grades 3 to 5.
const MC_OFF = /stem-and-leaf|\bmedian\b|\bmode\b|\bmean\b|\brange\b/i;
const mcOff = (it, g) => { const p = parts(it); g = +g;
  if (g === 3) return !!p && p.d === 'GR' && p.c === 1 && p.b !== 2;
  if (g === 4 || g === 5) return (!!p && p.d === 'DP' && p.c === 1 && p.b === 2) || MC_OFF.test([it.stem].concat(Array.isArray(it.parts) ? it.parts.map(x => x.stem) : []).join(' '));
  return false; };
const mcMath = (st, nm, agency) => { const r = mcMath0(st, nm, agency), on0 = r.onTest; r.onTest = function(it, g){ return on0.call(this, it, g) && !mcOff(it, g); }; return r; };
const mcMath0 = (st, nm, agency) => mathCC({ nm, agency, short: `${nm} Math`, test: `${nm} Mathematics practice`, nonMC: .2,
  grades: { 3: kyMath(40, { OA: 12, NBT: 6, NF: 8, MD: 10, G: 4 }), 4: kyMath(40, { OA: 8, NBT: 8, NF: 12, MD: 8, G: 4 }), 5: kyMath(40, { OA: 6, NBT: 12, NF: 10, MD: 8, G: 4 }),
    6: kyMath(40, { RP: 8, NS: 8, EE: 12, G: 6, SP: 6 }), 7: kyMath(40, { RP: 8, NS: 8, EE: 10, G: 6, SP: 8 }),
    8: { len: 40, cats: { NSEE: 'The Number System; Expressions and Equations', F: 'Functions', G: 'Geometry', SP: 'Statistics and Probability' }, of: { NS: 'NSEE', EE: 'NSEE', F: 'F', G: 'G', SP: 'SP' }, mix: { NSEE: 16, F: 8, G: 12, SP: 4 } } },
  about: (g, p) => `Built like the ${st} ${nm} Grade ${g} mathematics test: ${p.len} questions across the same domains, in the same balance as the test design. Some questions need a typed answer, like the ${nm} short-answer items. Four questions ask for a written explanation, like the ${nm} constructed-response items; they are not scored by the app, and you will see them on the report with a checklist. ${+g <= 6 ? 'Calculators are not allowed in this grade.' : 'Session 1 does not allow a calculator.'} ${nm} is untimed, so this practice is too.` });
const mcRead = (st, nm, agency) => { const r = readCC({ nm, agency, short: `${nm} ELA`, test: `${nm} English Language Arts practice`,
    cats: ['read', 'lang', 'resp'], names: { read: 'Reading', lang: 'Language (vocabulary and conventions)', resp: 'Writing (essays and short responses)' }, lang: true, essay: true, sr: g => +g <= 4,
    grades: { 3: { len: 32, mix: { read: 22, lang: 8, resp: 2 }, quota: essayQ(2, [10, 24]) }, 4: { len: 32, mix: { read: 22, lang: 8, resp: 2 }, quota: essayQ(2, [10, 24]) }, 5: { len: 32, mix: { read: 22, lang: 8, resp: 2 }, quota: essayQ(2, [10, 24]) } },
    about: (g, p) => `Built like the ${st} ${nm} Grade ${g} English language arts test: ${p.len} questions. Reading questions about stories, poems and articles, language questions (word meanings, grammar and punctuation), and ${+g <= 4 ? 'one short written response and one text-based essay' : 'two text-based essays'}. Written answers are not scored by the app; you will see them on the report with a checklist. ${nm} is untimed, so this practice is too.`,
    writeNote: `On ${nm}, essays are scored for idea development and for conventions. Read the answer together and check each line.` });
  r.cat = it => it.type === 'write' ? 'resp' : editLang(it) || it.cat === 'voc' && !ST.notVoc(it) ? 'lang' : 'read'; return r; };
ST.tests.MA = { name: 'MCAS', state: 'Massachusetts', math: mcMath('Massachusetts', 'MCAS', 'the Massachusetts Department of Elementary and Secondary Education'), read: mcRead('Massachusetts', 'MCAS', 'the Massachusetts Department of Elementary and Secondary Education') };
ST.tests.RI = { name: 'RICAS', state: 'Rhode Island', math: mcMath('Rhode Island', 'RICAS', 'the Rhode Island Department of Education'), read: mcRead('Rhode Island', 'RICAS', 'the Rhode Island Department of Education') };
ST.tests.RI.math.calc = ST.tests.MA.math.calc = { 7: 'sci', 8: 'sci' }; // RIDE RICAS page: grades 3-6 no calculator; grade 7 five-function or scientific, grade 8 scientific or graphing, session 2 only (MCAS has the same rule)

/* ===== New Mexico: NM-MSSA =====
   Rebuilt 2026-12-21 from Nick's folder of PED and Cognia documents (web.ped.nm.gov, Cognia New Mexico help site):
   math blueprint (revised April 2026), ELA/SLA blueprint (April 2026), test specifications (rev. 2024 / 2025),
   calculator policy, 2026-27 fact sheet, FAQs and the paper practice tests with answer keys. An earlier note here
   (37 items) was wrong: the blueprint counts points, and the specifications give the items.
   Math: fixed form, two sessions (no calculator, then calculator), untimed, about 60 + 60 minutes. Operational items:
   G3-5 47 (45 one-point machine-scored + 2 three-point constructed response, 51 points), G6-7 50 (48 + 2, 54 points),
   G8 51 (49 + 2, 55 points). Concepts and procedures points: G3 OA 16-19, NBT 4-7, NF 6-9, MD 12-15, G 2-5 (of 49);
   G4 9-12 / 9-12 / 15-18 / 5-8 / 2-5; G5 4-7 / 11-14 / 11-14 / 11-14 / 3-6; G6 RP 8-11, NS 11-14, EE 14-17, G 5-8,
   SP 5-8 (of 52); G7 8-11 / 7-10 / 15-18 / 5-8 / 8-11; G8 F 9-12, NS 3-6, EE 15-18, G 10-13, SP 7-10 (of 53).
   Calculator in session 2 only: four-function with square root in grades 3-6, scientific in grades 7-8.
   The paper practice tests are about 83% multiple choice, with 1-4 multi-select and the 2 constructed-response items.
   ELA: 33 operational items, 44 points, untimed, about 60 + 90 minutes. Session 1 Reading: 3 passage sets, 17 one-point
   + 3 two-point items (23 points; literary 65% in grades 3-5, informational 65% in grades 6-8). Session 2 Writing and
   Language: 3 passage sets, 10 one-point + 2 two-point items (writing analysis 9-11 points, language conventions 3-5)
   and one 7-point passage-based writing prompt (narrative, informative, or opinion / argument). */
ST.tests.NM = { name: 'NM-MSSA', state: 'New Mexico',
  math: mathCC({ nm: 'NM-MSSA', agency: 'the New Mexico Public Education Department', short: 'NM-MSSA Math', test: 'New Mexico Measures of Student Success and Achievement (NM-MSSA) Mathematics practice', nonMC: .16,
    timeNote: 'no time limit, like test day (plan about 2 hours)',
    catFn(it, g, prof){ return it.align && it.align.CCSS && prof.cats[it.cat] ? it.cat : null; }, // questions written for this test (items/nm-math7.js)
    grades: { 3: kyMath(47, { OA: 17, NBT: 6, NF: 8, MD: 13, G: 3 }), 4: kyMath(47, { OA: 10, NBT: 10, NF: 16, MD: 7, G: 4 }), 5: kyMath(47, { OA: 6, NBT: 12, NF: 13, MD: 12, G: 4 }),
      6: kyMath(50, { RP: 10, NS: 12, EE: 15, G: 7, SP: 6 }), 7: kyMath(50, { RP: 10, NS: 8, EE: 16, G: 7, SP: 9 }), 8: kyMath(51, { F: 10, NS: 4, EE: 16, G: 12, SP: 9 }) },
    about: (g, p) => `Built like the New Mexico NM-MSSA Grade ${g} math test: ${p.len} questions across the same domains, in the same balance as the state blueprint. Most questions are multiple choice, a few ask for more than one answer or a typed answer, and two ask your child to solve a problem and explain the thinking in writing. Those two are not scored by the app; you will see them on the report with a checklist. On test day the first session is done without a calculator and the second allows a ${+g >= 7 ? 'scientific' : 'four-function'} calculator, so try the first half by hand. NM-MSSA is untimed, so this practice is too. Schools plan about two hours.` }),
  read: readCC({ nm: 'NM-MSSA', agency: 'the New Mexico Public Education Department', short: 'NM-MSSA ELA', test: 'New Mexico Measures of Student Success and Achievement (NM-MSSA) English Language Arts practice',
    cats: ['lit', 'inf', 'write', 'resp'], names: { lit: 'Reading: literary text', inf: 'Reading: informational text', write: 'Writing and language', resp: 'Writing prompt' }, drafts: true, lang: true, essay: true,
    timeNote: 'no time limit, like test day (plan about 2.5 hours)',
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, { len: 33, mix: g <= 5 ? { lit: 13, inf: 7, write: 12, resp: 1 } : { lit: 7, inf: 13, write: 12, resp: 1 }, quota: [draftQ('write', 8), ...essayQ(1, [26])] }])),
    about: (g, p) => `Built like the New Mexico NM-MSSA Grade ${g} English language arts test: ${p.len} questions. A reading part with ${+g <= 5 ? 'more stories and poems than articles' : 'more articles than stories'}, then a writing and language part with questions about improving and editing student drafts and one essay that uses a passage. The essay is not scored by the app; you will see it on the report with a checklist. NM-MSSA is untimed, so this practice is too. Schools plan about 60 minutes for reading and 90 minutes for writing and language.`,
    writeNote: 'On NM-MSSA, trained readers score the essay for the writing itself (ideas, organization and use of the passage) and for conventions (grammar, capitals, punctuation and spelling). Read the answer together and check each line.' }) };
ST.tests.NM.math.calc = { 3: 'basic', 4: 'basic', 5: 'basic', 6: 'basic', 7: 'sci', 8: 'sci' };
// Paper practice tests: 39-44 of 47-51 questions are multiple choice, 1-4 multi-select, the rest typed or constructed response.
for (const v of Object.values(ST.tests.NM.math.grades)) v.kinds = { mc: .84, entry: .05, tei: .11 };
/* Grade 7 (2026-12-23). The paper practice test has 47 multiple-choice questions, 1 multi-select and 2 written answers; the online
   test swaps some for technology-enhanced questions. All but the written answers are worth 1 point, so two-part 2-point tasks
   (prof.two) are kept to about two a test.
   NM7 = the Common Core standard a question fits. Each geometry standard is asked once before any is asked twice, and both sampling
   and compound probability come up. Cylinders are left out (grade 8 in Common Core). */
{
  const F7 = { 'GR.1.1': '7.G.B.6', 'GR.1.2': '7.G.B.6', 'GR.1.3': '7.G.B.4', 'GR.1.4': '7.G.B.4', 'GR.1.5': '7.G.A.1', 'DP.1.1': '7.SP.B.4', 'DP.1.2': '7.SP.B.4', 'DP.1.3': '7.SP.A.2', 'DP.2.1': '7.SP.C.5', 'DP.2.2': '7.SP.C.7', 'DP.2.3': '7.SP.C.7', 'DP.2.4': '7.SP.C.7' }, fl = it => (it.align && it.align['FL-BEST']) || '';
  const NM7 = it => (it.align && it.align.CCSS) || F7[fl(it).slice(5)] || '', q7 = (cat, n, re) => ({ cat, n, test: it => re.test(NM7(it)) });
  const m = ST.tests.NM.math; m.grades[7].two = .04;
  m.grades[7].quota = [q7('G', 1, /G\.B\.6/), q7('G', 1, /G\.A\.3/), q7('G', 1, /G\.B\.5/), q7('G', 1, /G\.A\.1/), q7('G', 1, /G\.B\.4/), q7('G', 1, /G\.A\.2/), q7('G', 2, /G\.B\.6/),
    q7('SP', 1, /SP\.A/), q7('SP', 1, /SP\.C\.8/), q7('SP', 1, /SP\.B/), q7('SP', 2, /SP\.C\.8/), q7('SP', 2, /SP\.A/), q7('SP', 2, /SP\.B/), q7('SP', 3, /SP\.C/)];
  m.onTest = (base => function(it, g){ return base.call(this, it, g) && !(+g === 7 && /^MA\.7\.GR\.2/.test(fl(it))); })(m.onTest);
}
/* ===== Wyoming: WY-TOPP =====
   Checked 2026-12-16 against the WDE 2026 math summative blueprint and the ELA blueprint (grade 3 changes from 2024-25),
   which give domain shares but not item counts (the test adapts), so this practice uses 40 questions in that balance.
   Math: G3 OA 21-29%, NBT 7-14, NF 25-32, MD 21-25, G 10-14; G4 6-13 / 26-30 / 26-33 / 16-23 / 10-13; G5 13-20 / 26-33 /
   26-33 / 10-13 / 10-13; G6 RP 6-10, NS 26-30, EE 30-37, G 10-17, SP 10-17; G7 RP 13-17, NS 6-13, EE 16-20, G 23-30,
   SP 26-33; G8 NS 10-13, EE 23-30, F 13-20, G 26-33, SP 13-17. ELA: G3 Literature 40-45%, Informational 31-36%,
   Language/Vocabulary 22-27%, Listening 0-6%; G4 38-42 / 36-40 / 22-27 / 0-6; G5 27-31 / 29-33 / 20-24 / 0-6, Writing 20%. */
ST.tests.WY = { name: 'WY-TOPP', state: 'Wyoming',
  math: mathCC({ nm: 'WY-TOPP', agency: 'the Wyoming Department of Education', short: 'WY-TOPP Math', test: 'WY-TOPP Mathematics practice', nonMC: .15,
    grades: { 3: ksMath({ OA: 10, NBT: 4, NF: 11, MD: 10, G: 5 }), 4: ksMath({ OA: 4, NBT: 11, NF: 12, MD: 8, G: 5 }), 5: ksMath({ OA: 7, NBT: 12, NF: 12, MD: 5, G: 4 }),
      6: ksMath({ RP: 3, NS: 12, EE: 14, G: 5, SP: 6 }), 7: ksMath({ RP: 6, NS: 4, EE: 7, G: 11, SP: 12 }), 8: ksMath({ NS: 5, EE: 11, F: 6, G: 12, SP: 6 }) },
    about: (g, p) => `Built like the Wyoming WY-TOPP Grade ${g} math test: ${p.len} questions across the same domains, in the same balance as the state blueprint. The state does not publish a fixed number of questions, so this practice uses ${p.len}. It mixes typed answers, two-part questions and drag-and-drop with multiple choice, like the state's practice tests. This practice is untimed.` }),
  read: readCC({ nm: 'WY-TOPP', agency: 'the Wyoming Department of Education', short: 'WY-TOPP ELA', test: 'WY-TOPP English Language Arts practice',
    cats: ['lit', 'inf', 'voc', 'listen', 'write', 'resp'], names: { voc: 'Language and vocabulary', write: 'Writing', resp: 'Writing: essay' }, listen: true, drafts: g => +g === 5 || +g === 7, essay: g => +g === 5 || +g === 7, lang: false,
    grades: { 3: { len: 40, mix: { lit: 16, inf: 13, voc: 9, listen: 2 } }, 4: { len: 40, mix: { lit: 15, inf: 14, voc: 9, listen: 2 } },
      5: { len: 40, mix: { lit: 11, inf: 12, voc: 8, listen: 2, write: 6, resp: 1 }, quota: [draftQ('write', 5), ...essayF(1, [30])] },
      // Grades 6-8 (added 2026-12-21; ELA blueprint approved Aug 6 2024): G6 and G8 Literature 33-38%, Informational 40-44, Language/Vocabulary 22-27, Listening 0-7; G7 24-29 / 31-35 / 20-24 / 0-6 and Writing 20%.
      6: { len: 40, mix: { lit: 14, inf: 15, voc: 9, listen: 2 } }, 7: { len: 40, mix: { lit: 10, inf: 13, voc: 8, listen: 2, write: 6, resp: 1 }, quota: [draftQ('write', 5), ...essayF(1, [30])] }, 8: { len: 40, mix: { lit: 14, inf: 15, voc: 9, listen: 2 } } },
    about: (g, p) => `Built like the Wyoming WY-TOPP Grade ${g} English language arts test: ${p.len} questions in the same balance as the state blueprint: reading literature, reading informational text, word meanings, and two listening questions (your child presses Play)${+g === 5 || +g === 7 ? ', plus writing questions about a student draft and one essay (not scored by the app; you will see it on the report with a checklist)' : ''}. This practice is untimed.` }) };

/* Wyoming, 2026-12-22: Pearson runs WY-TOPP from 2026-27 (WDE memo of Oct 6 2025; 2026-27 Test Administration Manual:
   ELA with embedded writing in grades 5, 7 and 9). Nick's folder has captures of the new public practice tests (elementary,
   middle and high school bands). They are format samples, not real forms: math about 7 of 22 one-answer multiple choice,
   6 typed, 4-5 two-part, the rest drag, drop-down and select-all; ELA almost all two-part questions on sets of two or
   three texts, each set ending in an essay. Used as models for format only: math moves to about half multiple choice,
   reading to about half other formats with the choose-two and two-part alternates (alt). Neither document says whether
   the Pearson test adapts or how many questions it has, so the about text no longer says the test adapts. */
for (const v of Object.values(ST.tests.WY.math.grades)) v.kinds = { mc: .48, entry: .24, tei: .28 };
ST.tests.WY.read.alt = true; ST.tests.WY.read.nonMC = .45;
// Writing rubric: WY-TOPP ELA Exemplars, grades 5 and 7 (November 2026, sent by Nehal): one essay from one or more passages.
ST.tests.WY.read.writeNote = 'On WY-TOPP, the essay is scored in two parts: 0 to 4 points for understanding the texts and explaining your ideas with evidence, and 0 to 3 points for language, spelling and punctuation. Read the essay together and check each line.';
/* ===== Louisiana: LEAP 2025 =====
   Rebuilt 2026-12-21 from the LDOE assessment guidance page Nick sent (doe.louisiana.gov): LEAP assessment guides for
   grades 3-8 mathematics and grades 3-8 English language arts (all dated July 2026, spring 2027 window), the LEAP
   calculator policy, and the practice test answer keys for ELA grades 3, 5 and 8.
   Math, grades 3-5: 3 sessions of 65 minutes (195), 37 operational tasks, 52 points: Major Content 24-27 tasks
   (27 points), Additional and Supporting Content 7-9 tasks (9 points), Mathematical Reasoning and Modeling 4 tasks
   (16 points; constructed response worth 3, 4 or 6 points). No calculator. Grades 6-8: sessions of 60, 75 and 75
   minutes (210), 37 tasks, 55 points: Major 22-27 tasks (27 points), Additional and Supporting 4-9 (9 points),
   Reasoning and Modeling 5 tasks (19 points). Session 1 has no calculator; sessions 2-3 allow a four-function
   calculator in grades 6-7 and a scientific calculator in grade 8.
   ELA: 3 timed sessions: grade 3 75 + 45 + 45 minutes (165), grades 4-8 90 + 55 + 45 (190). Session 1 is one writing
   task (research simulation, literary analysis or narrative writing, with one essay) plus a reading passage set;
   sessions 2 and 3 are literary and informational passage sets. Reading reports literary text, informational text and
   vocabulary. The guide gives NO question or point counts. The practice tests (an older, longer layout with three
   writing tasks) show the set sizes: a writing task has 6-8 two-point questions and one essay, a passage set 4-6
   questions. Our length (26 reading questions in grade 3, 30 in grades 4-8, plus one essay) is an estimate built
   from those set sizes and the session times, and the about text says so.
   Checked again 2026-12-21 against Nick's folder (LA LEAP, 412 files). No document there gives counts for the current
   one-task design either. The 2024 technical report (Tables 3.2-3.8, the older TWO-task design) gives: grade 3
   20 two-point reading questions + 2 essays in 210 minutes (75 + 75 + 60); grades 4-5 24 + 2 in 240; grades 6-8
   28 + 2 in 260. A task session was 90 minutes for 10 reading questions + 1 essay (grades 4-8); a reading session
   60-80 minutes for 6-10 scored questions plus a field-test set. Scaling that to the current times (165 / 190) gives
   about 24 reading questions + 1 essay in grade 3 and about 28 + 1 in grades 4-8 (field-test questions included), so
   the estimate was lowered from 26 / 30 to 24 / 28. Every reading question on LEAP is worth 2 points (two-part,
   multiple-select or technology-enhanced); ours are mostly one-part.
   Math practice test answer keys (older 43-task forms): of the one-point questions only about 30% are single-answer
   multiple choice, about 27% typed numbers, the rest multiple-select, drag and other technology types. Set kinds. */
const LAC = { A: 'Major Content', B: 'Additional and Supporting Content', C: 'Mathematical Reasoning and Modeling' };
const LAR = { lit: 'Reading: literary text and vocabulary', inf: 'Reading: informational text and vocabulary', resp: 'Writing' };
ST.tests.LA = { name: 'LEAP 2025', state: 'Louisiana',
  math: mathCC({ nm: 'LEAP 2025', agency: 'the Louisiana Department of Education', short: 'LEAP Math', test: 'LEAP 2025 Mathematics practice', nonMC: .2, pools: ['MR'],
    quota: [{ cat: 'C', n: 2, test: it => !!it.reason }],
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, g <= 5 ? { len: 37, minutes: 195, cats: LAC, of: ofMajor(g), mix: { A: 25, B: 8, C: 4 } } : { len: 37, minutes: 210, cats: LAC, of: ofMajor(g), mix: { A: 24, B: 8, C: 5 } }])),
    catFn: it => it.reason || it.explain || ((it.stem || '').length > 90 && C24.test(it.stem || '') && /\b(and|then)\b/.test(it.stem || '')) ? 'C' : null,
    tips: { C: 'Ask your child to explain each step of a word problem out loud, and to check whether an answer makes sense.' },
    about: (g, p) => `Built like the Louisiana LEAP 2025 Grade ${g} math test: ${p.len} questions in the three LEAP reporting categories: major content, additional and supporting content, and reasoning and modeling (explaining answers and solving multi-step real-world problems). Many questions ask your child to type a number or choose more than one answer, as on LEAP, instead of picking one choice. Two questions ask for a written explanation; they are not scored by the app, and you will see them on the report with a checklist. ${+g <= 5 ? 'Calculators are not allowed in grades 3-5.' : `On test day session 1 does not allow a calculator and sessions 2 and 3 allow a ${+g === 8 ? 'scientific' : 'four-function'} calculator, so try the first third by hand.`} The timer matches test day: ${p.minutes} minutes over three sessions.` }),
  read: readCC({ nm: 'LEAP 2025', agency: 'the Louisiana Department of Education', short: 'LEAP ELA', test: 'LEAP 2025 English Language Arts practice',
    cats: ['lit', 'inf', 'resp'], names: LAR, essay: true,
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, g === 3 ? { len: 25, minutes: 165, mix: { lit: 12, inf: 12, resp: 1 }, quota: essayQ(1, [8]) } : { len: 29, minutes: 190, mix: { lit: 14, inf: 14, resp: 1 }, quota: essayQ(1, [8]) }])),
    about: (g, p) => `Built like the Louisiana LEAP 2025 Grade ${g} English language arts test: reading questions about stories and articles, word-meaning questions, and one essay that uses a passage, like the writing task in session 1. The essay is not scored by the app; you will see it on the report with a checklist. The state's guide gives the session times but not the number of questions, so the length here (about ${p.len - 1} questions and one essay) is Owlmark's estimate from the state's practice tests. The timer matches test day: ${p.minutes} minutes over three sessions.`,
    writeNote: 'On LEAP, trained readers score the essay with a rubric for how well it uses the passages, how it is organized and developed, and its grammar, spelling and punctuation. Read the answer together and check each line.' }) };
ST.tests.LA.math.calc = { 6: 'basic', 7: 'basic', 8: 'sci' };
for (const v of Object.values(ST.tests.LA.math.grades)) v.kinds = { mc: .35, entry: .27, tei: .38 };
/* ===== West Virginia: WVGSA (West Virginia General Summative Assessment) =====
   Checked 2026-12-16 against the WVDE WVGSA test blueprints (items per reporting category; totals are the sums).
   Math: G3 OA 10-13, NBT and NF 13-16, MD and G 8-10; G4 8-11 / 15-18 / 8-10; G5 8-11 / 14-17 / 9-11; G6 RP and NS 13-16,
   EE 10-13 (no-calculator section), G and SP 8 (calculator section); G7 RP and NS, EE, G, SP 8-10 each; G8 EE and NS 11-13,
   F 8-10, G and SP 13-15. ELA grades 3-5: Reading Literary 15-17, Reading Informational 12-14, Listening 0-3,
   Language 8-10, one written response. */
const WVC = { OA: 'Operations and Algebraic Thinking', NN: 'Number and Operations in Base Ten and Fractions', MDG: 'Measurement, Data and Geometry', RPNS: 'Ratios and Proportional Relationships; The Number System',
  EE: 'Expressions and Equations', GSP: 'Geometry; Statistics and Probability', G: 'Geometry', SP: 'Statistics and Probability', EENS: 'Expressions and Equations; The Number System', F: 'Functions' };
const wv = (keys, of, mix) => ({ len: Object.values(mix).reduce((a, b) => a + b), cats: Object.fromEntries(keys.map(k => [k, WVC[k]])), of, mix });
const wv35 = { OA: 'OA', NBT: 'NN', NF: 'NN', MD: 'MDG', G: 'MDG' };
ST.tests.WV = { name: 'WVGSA', state: 'West Virginia',
  math: mathCC({ nm: 'WVGSA', agency: 'the West Virginia Department of Education', short: 'WVGSA Math', test: 'West Virginia General Summative Assessment (WVGSA) Mathematics practice', nonMC: .2,
    grades: { 3: wv(['OA', 'NN', 'MDG'], wv35, { OA: 12, NN: 14, MDG: 9 }), 4: wv(['OA', 'NN', 'MDG'], wv35, { OA: 9, NN: 17, MDG: 9 }), 5: wv(['OA', 'NN', 'MDG'], wv35, { OA: 9, NN: 16, MDG: 10 }),
      6: wv(['RPNS', 'EE', 'GSP'], { RP: 'RPNS', NS: 'RPNS', EE: 'EE', G: 'GSP', SP: 'GSP' }, { RPNS: 15, EE: 12, GSP: 8 }),
      7: wv(['RPNS', 'EE', 'G', 'SP'], { RP: 'RPNS', NS: 'RPNS', EE: 'EE', G: 'G', SP: 'SP' }, { RPNS: 9, EE: 9, G: 9, SP: 9 }),
      8: wv(['EENS', 'F', 'GSP'], { EE: 'EENS', NS: 'EENS', F: 'F', G: 'GSP', SP: 'GSP' }, { EENS: 12, F: 9, GSP: 14 }) },
    about: (g, p) => `Built like the West Virginia WVGSA Grade ${g} math test: ${p.len} questions across the WVGSA reporting categories, in the same balance as the state blueprint. Some questions need a typed answer. ${+g === 6 ? 'The first section does not allow a calculator.' : ''} This practice is untimed.` }),
  read: readCC({ nm: 'WVGSA', agency: 'the West Virginia Department of Education', short: 'WVGSA ELA', test: 'West Virginia General Summative Assessment (WVGSA) English Language Arts practice',
    cats: ['lit', 'inf', 'listen', 'lang', 'resp'], names: { lang: 'Language', resp: 'Writing: written response' }, lang: true, listen: true, essay: true,
    // Grades 6-8 (added 2026-12-21; WVDE ELA 6-8 blueprint): Reading Literary 12-14, Informational 15-17, Listening 0-3, Language 8-10, one written response.
    grades: Object.fromEntries([3, 4, 5, 6, 7, 8].map(g => [g, { len: 41, mix: g < 6 ? { lit: 16, inf: 13, listen: 2, lang: 9, resp: 1 } : { lit: 13, inf: 16, listen: 2, lang: 9, resp: 1 }, quota: essayF(1, [30]) }])),
    about: (g, p) => `Built like the West Virginia WVGSA Grade ${g} English language arts test: ${p.len} questions. Reading questions about stories, poems and articles (including paired texts), a couple of listening questions (your child presses Play), language questions, and one written response. The written response is not scored by the app; you will see it on the report with a checklist. This practice is untimed.` }) };
/* ===== Alaska: AK STAR =====
   Checked 2026-12-16 against the DEED AK STAR test blueprint (target item counts; the test adapts). Math: G3 Operations
   and Algebraic Thinking 11, Number and Operations 8, Measurement and Data 10, Geometry 3; G4 5 / 14 / 6 / 6; G5 3 / 16 /
   8 / 5; G6 Ratio and Proportion 8, Number System 8, Expressions and Equations 9, Geometry 6, Statistics and Probability
   6; G7 7 / 6 / 9 / 7 / 7; G8 Number System 1, Expressions and Equations 10, Functions 11, Geometry 9, Statistics and
   Probability 5. Two constructed-response items (argumentation, modeling) sit inside these counts. ELA: G3 Literature 8,
   Informational 8, Vocabulary 5, Language 8, Writing 9 (including 1 constructed response); G4 8 / 9 / 5 / 8 / 9; G5 8 /
   11 / 5 / 8 / 9. */
const AKD = { ...KYD, NO: 'Number and Operations' };
const akM = mix => ({ len: Object.values(mix).reduce((a, b) => a + b), cats: Object.fromEntries(Object.keys(mix).map(k => [k, AKD[k]])), of: { OA: 'OA', NBT: 'NO', NF: 'NO', MD: 'MD', G: 'G', RP: 'RP', NS: 'NS', EE: 'EE', F: 'F', SP: 'SP' }, mix });
ST.tests.AK = { name: 'AK STAR', state: 'Alaska',
  math: mathCC({ nm: 'AK STAR', agency: 'the Alaska Department of Education and Early Development', short: 'AK STAR Math', test: 'AK STAR Mathematics practice', nonMC: .2,
    grades: { 3: akM({ OA: 11, NO: 8, MD: 10, G: 3 }), 4: akM({ OA: 5, NO: 14, MD: 6, G: 6 }), 5: akM({ OA: 3, NO: 16, MD: 8, G: 5 }),
      6: akM({ RP: 8, NS: 8, EE: 9, G: 6, SP: 6 }), 7: akM({ RP: 7, NS: 6, EE: 9, G: 7, SP: 7 }), 8: akM({ NS: 1, EE: 10, F: 11, G: 9, SP: 5 }) },
    about: (g, p) => `Built like the Alaska AK STAR Grade ${g} math test: ${p.len} questions across the same strands, in the same balance as the state blueprint. Some questions need a typed answer. The real test adapts to your child; this practice is untimed.` }),
  read: readCC({ nm: 'AK STAR', agency: 'the Alaska Department of Education and Early Development', short: 'AK STAR ELA', test: 'AK STAR English Language Arts practice',
    cats: ['lit', 'inf', 'voc', 'lang', 'write', 'resp'], names: { lang: 'Language', write: 'Writing', resp: 'Writing: constructed response' }, lang: true, drafts: true, essay: true,
    grades: { 3: { len: 38, mix: { lit: 8, inf: 8, voc: 5, lang: 8, write: 8, resp: 1 }, quota: [draftQ('write', 5), ...essayQ(1, [28])] },
      4: { len: 39, mix: { lit: 8, inf: 9, voc: 5, lang: 8, write: 8, resp: 1 }, quota: [draftQ('write', 5), ...essayQ(1, [28])] },
      5: { len: 41, mix: { lit: 8, inf: 11, voc: 5, lang: 8, write: 8, resp: 1 }, quota: [draftQ('write', 5), ...essayF(1, [30])] },
      // Grades 6-8 (added 2026-12-21; DEED AK STAR test blueprint, spring 2024 file): G6 Literature 9-10, Informational 10-12, Vocabulary 4-6, Language 7-9,
      // Writing 9 (1 constructed response); G7-8 7-9 / 10-12 / 5-6 / 8-10 / 9-11; 42+ items plus the constructed response.
      6: { len: 43, mix: { lit: 10, inf: 11, voc: 5, lang: 8, write: 8, resp: 1 }, quota: [draftQ('write', 5), ...essayF(1, [30])] },
      7: { len: 43, mix: { lit: 8, inf: 11, voc: 5, lang: 9, write: 9, resp: 1 }, quota: [draftQ('write', 5), ...essayF(1, [30])] },
      8: { len: 43, mix: { lit: 8, inf: 11, voc: 5, lang: 9, write: 9, resp: 1 }, quota: [draftQ('write', 5), ...essayF(1, [30])] } },
    about: (g, p) => `Built like the Alaska AK STAR Grade ${g} English language arts test: ${p.len} questions in the same balance as the state blueprint: literature, informational text, vocabulary, language, and writing (improving a student draft plus one written response). The written response is not scored by the app; you will see it on the report with a checklist. This practice is untimed.` }) };

/* ===== Wisconsin: Forward Exam =====
   Checked 2026-12-16 against DPI's Spring 2026 Forward Exam User's Guide to Interpreting Reports (points per
   reporting category; item counts are not published). Math (CCSS domains) G3 44 points: OA 14, NBT 5, NF 9, MD 11,
   G 5; G4 48: 11/11/14/7/5; G5 48: 5/14/14/10/5; G6 48: RP 11, NS 12, EE 14, G 6, SP 5; G7 48: 11/11/11/7/8;
   G8 48: NS 5, EE 14, F 11, G 11, SP 7. Two math sessions in grades 3-5, three in 6-8 (calculator in two).
   ELA 52 points, three sessions: Reading Key Ideas and Details G3-5 11/12/9, Craft and Structure/Integration
   7/7/10, Vocabulary 6/5/5; Writing/Language Text Types and Purposes 17/15/16, Inquiry 5/7/6, Conventions 6/6/6.
   Item types: multiple choice, multiselect, two-part evidence-based, technology-enhanced and short-write tasks.
   We use one question per point, except Text Types, where one written response stands in for several points. */
const WIW = { kid: 'Reading: Key Ideas and Details', cs: 'Reading: Craft and Structure / Integration of Knowledge', voc: 'Reading: Vocabulary Use',
  write: 'Writing: Text Types and Purposes', research: 'Writing: Inquiry to Build and Present Knowledge', lang: 'Language Conventions' };
const wiQ = n => [{ cat: 'write', n: 1, from: 12, force: true, test: it => it.type === 'write' }, { cat: 'write', n: 2, from: 30, force: true, test: it => it.type === 'write' }, { cat: 'write', n, test: it => it.type !== 'write' && isDraft(it) }];
ST.tests.WI = { name: 'Forward Exam', state: 'Wisconsin',
  math: mathCC({ nm: 'Forward Exam', agency: 'the Wisconsin Department of Public Instruction', short: 'Forward Math', test: 'Wisconsin Forward Exam Mathematics practice', nonMC: .2,
    grades: { 3: kyMath(44, { OA: 14, NBT: 5, NF: 9, MD: 11, G: 5 }), 4: kyMath(48, { OA: 11, NBT: 11, NF: 14, MD: 7, G: 5 }), 5: kyMath(48, { OA: 5, NBT: 14, NF: 14, MD: 10, G: 5 }),
      6: kyMath(48, { RP: 11, NS: 12, EE: 14, G: 6, SP: 5 }), 7: kyMath(48, { RP: 11, NS: 11, EE: 11, G: 7, SP: 8 }), 8: kyMath(48, { NS: 5, EE: 14, F: 11, G: 11, SP: 7 }) },
    about: (g, p) => `Built like the Wisconsin Forward Exam Grade ${g} math test: ${p.len} questions across the same domains, in the same balance as the state's ${p.len}-point design. Some questions need a typed answer or more than one choice. ${+g >= 6 ? 'On test day a calculator is built into two of the three sessions. ' : 'Calculators are not used in this grade. '}This practice is untimed, like test day.` }),
  read: readCC({ nm: 'Forward Exam', agency: 'the Wisconsin Department of Public Instruction', short: 'Forward ELA', test: 'Wisconsin Forward Exam English Language Arts practice',
    cats: ['kid', 'cs', 'voc', 'write', 'research', 'lang'], names: WIW, essay: true, drafts: true, lang: true, listen: 'research', timeNote: 'untimed practice, like test day',
    // 2026 Forward Test Designs (read 2026-12-21): three sessions, 47 items in grades 3-4 and 49 in grades 5-8 (39 scored, 52 points),
    // with TWO short-write prompts (3 points each), one in session 1 and one in session 2. ELA blueprint (grades 3-8): Reading 24 points
    // (Key Ideas 6-12, Craft/Integration 4-10, Vocabulary 4-6), Writing/Language 28 (Text Types 10-18, Inquiry 4-8, Conventions 4-6).
    grades: { 3: { len: 47, resp: 2, mix: { kid: 11, cs: 7, voc: 6, write: 12, research: 5, lang: 6 }, quota: wiQ(6) },
      4: { len: 47, resp: 2, mix: { kid: 12, cs: 7, voc: 5, write: 11, research: 6, lang: 6 }, quota: wiQ(5) },
      5: { len: 48, resp: 2, mix: { kid: 10, cs: 10, voc: 5, write: 12, research: 5, lang: 6 }, quota: wiQ(5) },
      6: { len: 48, resp: 2, mix: { kid: 10, cs: 9, voc: 5, write: 12, research: 6, lang: 6 }, quota: wiQ(5) },
      7: { len: 48, resp: 2, mix: { kid: 10, cs: 9, voc: 5, write: 12, research: 6, lang: 6 }, quota: wiQ(5) },
      8: { len: 48, resp: 2, mix: { kid: 10, cs: 9, voc: 5, write: 12, research: 6, lang: 6 }, quota: wiQ(5) } },
    about: (g, p) => `Built like the Wisconsin Forward Exam Grade ${g} English language arts test: ${p.len} questions in the six areas the test reports. Reading: key ideas, craft and structure, and word meanings. Writing and language: improving a student draft, two short written responses, choosing and using sources, and grammar and punctuation. The written responses are not scored by the app; you will see them on the report with a checklist. This practice is untimed, like test day.`,
    tips: { kid: 'Ask "What happened, and why? Which sentence proves it?"', cs: 'Talk about why the author chose a word, a heading or a point of view, and compare two texts on one topic.', write: 'Have your child write a few sentences about a book, then reread them aloud and make one part clearer.' } }) };
ST.tests.WI.read.pools = ST.tests.WI.read.pools.concat(['RX']); // research sets for grades 6-8 (items/research-x.js)
ST.tests.WI.read.cat = function(it, g){
  if (it.type === 'write' || (it.cat === 'write' && isDraft(it))) return 'write';
  if (editLang(it)) return 'lang';
  if (it.cat === 'research' || it.cat === 'listen') return 'research';
  if (it.cat === 'voc' && !ST.notVoc(it)) return 'voc';
  return ccNum(it) >= 4 ? 'cs' : 'kid';
};

/* ===== Maine: Maine Through Year Assessment (spring summative) =====
   Checked 2026-12-16 against Maine DOE's Spring 2026 Summative Computer-Adaptive Assessment Blueprint (4.9.2026):
   27 items (about 30-31 points) in reading and in math, grades 3-8; reading items are all passage-based, 4-8 per
   passage or pair. Reading: G3 literary 12-14, informational 8-9, vocabulary 5-7; G4 11-12 / 9-11 / 5-7; G5 9-11 /
   9-11 / 5-7; G6 9-11 / 9-12 / 5-7; G7-8 8-9 / 12-14 / 5-7. Math: G3 OA 6, Numbers and Operations (NBT + NF) 9,
   MD 8, G 4; G4 5/13/5/4; G5 4/14/5/4; G6 Operations and Algebraic Thinking (EE) 7, Ratios and Number Systems 12,
   G 4, SP 4; G7 5/11/6/5; G8 Operations and Algebraic Thinking (EE + F) 13, Number Systems 4, G 6, SP 4.
   The real test adapts and may include adjacent-grade items; this practice stays on grade. */
const MEN = { OA: 'Operations and Algebraic Thinking', NO: 'Numbers and Operations', MD: 'Measurement and Data', G: 'Geometry', RN: 'Ratios and Number Systems', NS: 'Number Systems', SP: 'Statistics and Probability' };
const meM = (of, mix) => ({ len: 27, cats: Object.fromEntries(Object.keys(mix).map(k => [k, MEN[k]])), of, mix });
const me35 = { OA: 'OA', NBT: 'NO', NF: 'NO', MD: 'MD', G: 'G' }, me67 = { EE: 'OA', RP: 'RN', NS: 'RN', G: 'G', SP: 'SP' };
ST.tests.ME = { name: 'Maine Through Year', state: 'Maine',
  math: mathCC({ nm: 'Maine Through Year Assessment', agency: 'the Maine Department of Education', short: 'Maine Math', test: 'Maine Through Year Assessment Mathematics practice (spring)',
    grades: { 3: meM(me35, { OA: 6, NO: 9, MD: 8, G: 4 }), 4: meM(me35, { OA: 5, NO: 13, MD: 5, G: 4 }), 5: meM(me35, { OA: 4, NO: 14, MD: 5, G: 4 }),
      6: meM(me67, { OA: 7, RN: 12, G: 4, SP: 4 }), 7: meM(me67, { OA: 5, RN: 11, G: 6, SP: 5 }), 8: meM({ EE: 'OA', F: 'OA', NS: 'NS', G: 'G', SP: 'SP' }, { OA: 13, NS: 4, G: 6, SP: 4 }) },
    about: (g, p) => `Built like the spring Maine Through Year Assessment for Grade ${g} math: ${p.len} questions in the same reporting categories and balance as the state blueprint. The real test adapts to your child; this practice mixes easier and harder questions. It is untimed.` }),
  read: readCC({ nm: 'Maine Through Year Assessment', agency: 'the Maine Department of Education', short: 'Maine Reading', test: 'Maine Through Year Assessment Reading practice (spring)',
    cats: ['lit', 'inf', 'voc'], names: { lit: 'Literary text', inf: 'Informational text', voc: 'Vocabulary' },
    grades: { 3: { len: 27, mix: { lit: 13, inf: 8, voc: 6 } }, 4: { len: 27, mix: { lit: 12, inf: 10, voc: 5 } }, 5: { len: 27, mix: { lit: 10, inf: 11, voc: 6 } },
      6: { len: 27, mix: { lit: 10, inf: 11, voc: 6 } }, 7: { len: 27, mix: { lit: 8, inf: 13, voc: 6 } }, 8: { len: 27, mix: { lit: 8, inf: 13, voc: 6 } } },
    about: (g, p) => `Built like the spring Maine Through Year Assessment for Grade ${g} reading: ${p.len} questions, all about reading passages (4 to 8 questions per passage), in the state's balance of literary text, informational text and vocabulary. The real test adapts to your child. This practice is untimed.` }) };

/* ===== Vermont: VTCAP (Cognia) =====
   Checked 2026-12-16 against the public VTCAP 2025-26 test specifications. Math: 37 operational items in grades 3-5
   (33 one-point + 2 three-point + 2 six-point constructed responses, 51 points), 40 in grades 6-7 (54 points), 41 in
   grade 8 (55 points); two sessions, about 110-130 minutes. Point targets: G3 OA 12-18, NBT/NF 13-17, MD/G 14-19;
   G4 10-16 / 18-26 / 9-14; G5 7-11 / 18-28 / 14-22; G6 RP 8-12, NS/EE 16-24, G/SP 12-20; G7 8-12 / 14-22 / 16-22;
   G8 Functions 10-16, NS/EE 15-21, G/SP 20-28. ELA grades 3-8: 8 passage sets (incl. listening), 38-43 items plus one
   8-point writing prompt, 51 points: grades 3-5 Literary 15, Informational 8, Listening 6, Writing Analysis 9-11,
   Conventions 3-5, writing prompt 8; three sessions, about 160-170 minutes. Item counts below share points in
   proportion to the category midpoints. */
const VTN = { OA: 'Operations and Algebraic Thinking', NO: 'Number and Operations in Base Ten / Fractions', MG: 'Measurement and Data / Geometry',
  RP: 'Ratios and Proportional Relationships', NE: 'Number System and Expressions/Equations', GS: 'Geometry and Statistics/Probability', F: 'Functions' };
const vtM = (len, of, mix) => ({ len, minutes: 120, cats: Object.fromEntries(Object.keys(mix).map(k => [k, VTN[k]])), of, mix });
const vt35 = { OA: 'OA', NBT: 'NO', NF: 'NO', MD: 'MG', G: 'MG' }, vt67 = { RP: 'RP', NS: 'NE', EE: 'NE', G: 'GS', SP: 'GS' };
ST.tests.VT = { name: 'VTCAP', state: 'Vermont',
  math: mathCC({ nm: 'VTCAP', agency: 'the Vermont Agency of Education', short: 'VTCAP Math', test: 'Vermont Comprehensive Assessment Program (VTCAP) Mathematics practice', nonMC: .15,
    grades: { 3: vtM(37, vt35, { OA: 12, NO: 12, MG: 13 }), 4: vtM(37, vt35, { OA: 10, NO: 18, MG: 9 }), 5: vtM(37, vt35, { OA: 7, NO: 17, MG: 13 }),
      6: vtM(40, vt67, { RP: 9, NE: 17, GS: 14 }), 7: vtM(40, vt67, { RP: 9, NE: 15, GS: 16 }), 8: vtM(41, { F: 'F', NS: 'NE', EE: 'NE', G: 'GS', SP: 'GS' }, { F: 10, NE: 13, GS: 18 }) },
    about: (g, p) => `Built like the Vermont VTCAP Grade ${g} math test: ${p.len} questions in the three areas the test reports, in the same balance as the state test design. On test day four questions ask your child to show work and explain; here, typed-answer questions stand in for those. The timer is set to 120 minutes, about the length of the two test sessions.` }),
  read: readCC({ nm: 'VTCAP', agency: 'the Vermont Agency of Education', short: 'VTCAP ELA', test: 'Vermont Comprehensive Assessment Program (VTCAP) English Language Arts practice',
    cats: ['lit', 'inf', 'listen', 'write', 'lang', 'resp'], names: { lit: 'Literary text', inf: 'Informational text', listen: 'Listening', write: 'Writing analysis', lang: 'English language conventions', resp: 'Writing prompt' },
    essay: true, drafts: true, lang: true, listen: true,
    grades: { 3: { len: 41, minutes: 170, mix: { lit: 13, inf: 7, listen: 5, write: 10, lang: 5, resp: 1 }, quota: [draftQ('write', 6), ...essayQ(1, [30])] },
      4: { len: 41, minutes: 170, mix: { lit: 13, inf: 7, listen: 5, write: 10, lang: 5, resp: 1 }, quota: [draftQ('write', 6), ...essayQ(1, [30])] },
      5: { len: 41, minutes: 170, mix: { lit: 13, inf: 7, listen: 5, write: 10, lang: 5, resp: 1 }, quota: [draftQ('write', 6), ...essayF(1, [30])] },
      // Grades 6-8 (added 2026-12-21; Cognia public test specifications 2025-26): Literary 8 points, Informational 15, Listening 6; writing side as in grades 3-5.
      ...Object.fromEntries([6, 7, 8].map(g => [g, { len: 41, minutes: 170, mix: { lit: 7, inf: 13, listen: 5, write: 10, lang: 5, resp: 1 }, quota: [draftQ('write', 6), ...essayF(1, [30])] }])) },
    about: (g, p) => `Built like the Vermont VTCAP Grade ${g} English language arts test: ${p.len} questions. Reading stories and articles (more stories than articles in this grade), listening (your child presses Play), improving a student draft, grammar and punctuation, and one written response worth 8 points on test day. The written response is not scored by the app; you will see it on the report with a checklist. The timer is set to 170 minutes, about the length of the three test sessions.` }) };

/* ===== States without a public item-level blueprint (Nick shared a summary of public state information, 2026-12-16) =====
   IN ILEARN, CO CMAS, UT RISE, IA ISASP, AR ATLAS, MO MAP, MS MAAP, NE NSCAS, ND A+, NH SAS, MT MAST. Lengths, timing
   and parts (writing prompt, listening) follow that summary; we take the middle of each range. Mississippi math uses
   the MDE grades 3-8 math blueprint (domain item counts, 2016) scaled to 49/61 operational items. Elsewhere the topic
   balance follows a typical Common Core weighting (the Wisconsin Forward points per domain), and the about text says
   the length is approximate. Replace with the state blueprint when one is published. */
const CCW = { 3: { OA: 14, NBT: 5, NF: 9, MD: 11, G: 5 }, 4: { OA: 11, NBT: 11, NF: 14, MD: 7, G: 5 }, 5: { OA: 5, NBT: 14, NF: 14, MD: 10, G: 5 },
  6: { RP: 11, NS: 12, EE: 14, G: 6, SP: 5 }, 7: { RP: 11, NS: 11, EE: 11, G: 7, SP: 8 }, 8: { NS: 5, EE: 14, F: 11, G: 11, SP: 7 } };
const scaleMix = (w, len) => { const t = Object.values(w).reduce((a, b) => a + b, 0), m = {}, ks = Object.keys(w); let left = len;
  for (const k of ks){ m[k] = Math.floor(w[k] * len / t); left -= m[k]; }
  for (const k of [...ks].sort((a, b) => (w[b] * len / t % 1) - (w[a] * len / t % 1))) if (left > 0){ m[k]++; left--; }
  return m; };
const per = v => typeof v === 'function' ? g => v(+g) : () => v; // grades can arrive as strings
function estMath(o){ // o: nm, state, agency, short, test, len(g), minutes(g)?, weights(g)?, est
  const grades = {};
  for (const g of [3, 4, 5, 6, 7, 8]){ const len = per(o.len)(g), min = o.minutes && per(o.minutes)(g); grades[g] = kyMath(len, scaleMix((o.weights && o.weights[g]) || CCW[g], len), min); }
  return mathCC({ nm: o.nm, agency: o.agency, short: o.short, test: o.test, nonMC: o.nonMC, grades,
    about: (g, p) => `Built to match the ${o.state} ${o.nm} Grade ${g} math test as closely as public information allows: ${o.est === false ? '' : 'about '}${p.len} questions across the Common Core math domains${o.est === false ? ', in the same balance as the state blueprint' : ' in a typical balance (the state does not publish an item-level blueprint)'}. Some questions need a typed answer. ${p.minutes ? `The timer is set to ${p.minutes} minutes, like test day.` : 'The real test has no time limit, so this practice is untimed.'}` });
}
function estRead(o){ // o: nm, state, agency, short, test, len(g), essay(g) = number of essays, listen, lang (share), minutes(g)?, extra
  const grades = {};
  for (const g of [3, 4, 5, 6, 7, 8]){
    const len = per(o.len)(g), es = per(o.essay || 0)(g), li = o.listen ? 6 : 0, la = o.lang ? Math.round(len * per(o.lang)(g)) : 0, rest = len - es - li - la;
    const lit = Math.round(rest * (g <= 5 ? .5 : .4)), mix = { lit, inf: rest - lit };
    if (la) mix.lang = la; if (li) mix.listen = li; if (es) mix.resp = es;
    grades[g] = { len, mix, ...(o.minutes ? { minutes: per(o.minutes)(g) } : {}), ...(es ? { quota: essayQ(es, [Math.round(len * .35), Math.round(len * .7)]) } : {}) };
  }
  const parts = g => [per(o.essay || 0)(g) ? (per(o.essay)(g) > 1 ? `${per(o.essay)(g)} written responses` : 'one written response') : '', o.listen ? 'listening (your child presses Play)' : '', o.lang ? 'grammar and punctuation' : ''].filter(Boolean);
  return readCC({ nm: o.nm, agency: o.agency, short: o.short, test: o.test, cats: ['lit', 'inf', 'lang', 'listen', 'resp'], names: { lang: 'Language and editing', resp: 'Writing' },
    essay: g => per(o.essay || 0)(g) > 0, lang: !!o.lang, listen: !!o.listen, grades,
    about: (g, p) => `Built to match the ${o.state} ${o.nm} Grade ${g} English language arts test as closely as public information allows: about ${p.len} questions about stories and articles${parts(g).length ? ', plus ' + parts(g).join(', ') : ''}. The state does not publish an item-level blueprint, so the balance is typical rather than exact. ${per(o.essay || 0)(g) ? 'Written responses are not scored by the app; you will see them on the report with a checklist. ' : ''}${p.minutes ? `The timer is set to ${p.minutes} minutes, like test day.` : 'The real test has no time limit, so this practice is untimed.'}` });
}
const msW = { 3: { OA: 19, NBT: 5, NF: 8, MD: 13, G: 4 }, 4: { OA: 10, NBT: 12, NF: 13, MD: 10, G: 4 }, 5: { OA: 7, NBT: 14, NF: 14, MD: 8, G: 6 },
  6: { RP: 10, NS: 18, EE: 20, G: 6, SP: 7 }, 7: { RP: 9, NS: 10, EE: 13, G: 14, SP: 15 }, 8: { NS: 6, EE: 18, F: 13, G: 18, SP: 6 } }; // MDE blueprint counts, performance task added to its domain
const ESTS = [
  ['IN', 'ILEARN', 'Indiana', 'the Indiana Department of Education', { len: 44 }, { len: 45, essay: 1 }],
  ['CO', 'CMAS', 'Colorado', 'the Colorado Department of Education', { len: 30, minutes: 150 }, { len: 23, essay: 2, minutes: 270 }],
  ['UT', 'RISE', 'Utah', 'the Utah State Board of Education', { len: 42 }, { len: 44, essay: g => g === 5 || g === 8 ? 1 : 0 }],
  ['IA', 'LEAD', 'Iowa', 'the Iowa Department of Education', { len: 40 }, { len: 38 }],  // Iowa LEAD replaced ISASP in spring 2026 (Iowa DOE); no public blueprint found yet
  ['AR', 'ATLAS', 'Arkansas', 'the Arkansas Department of Education', { len: 41, minutes: 130 }, { len: 41, essay: 1, lang: .2, minutes: 105 }],
  ['MO', 'MAP', 'Missouri', 'the Missouri Department of Elementary and Secondary Education', { len: 45 }, { len: 50, essay: g => g === 4 || g === 8 ? 1 : 0, listen: true }],
  ['MS', 'MAAP', 'Mississippi', 'the Mississippi Department of Education', { len: g => g <= 5 ? 49 : 61, minutes: g => g <= 5 ? 127 : 157, weights: msW, est: false }, { len: g => g <= 5 ? 41 : 51, essay: 1, minutes: g => g <= 5 ? 263 : 288 }],
  ['NE', 'NSCAS', 'Nebraska', 'the Nebraska Department of Education', { len: 42 }, { len: 42 }],
  ['ND', 'ND A+', 'North Dakota', 'the North Dakota Department of Public Instruction', { len: g => g <= 5 ? 39 : 38 }, { len: g => g <= 5 ? 26 : 47, lang: g => g <= 5 ? 0 : .23 }],
  ['NH', 'NH SAS', 'New Hampshire', 'the New Hampshire Department of Education', { len: 40 }, { len: 45, essay: 1, listen: true, lang: .15 }],
  ['MT', 'MAST', 'Montana', 'the Montana Office of Public Instruction', { len: 40 }, { len: 36, lang: .22 }]
];
for (const [code, nm, state, agency, m, r] of ESTS){
  const long = { MT: 'MAST (spring window)', MO: 'MAP Grade-Level' }[code] || nm;
  ST.tests[code] = { name: nm, state,
    math: estMath({ ...m, nm, state, agency, short: `${nm} Math`, test: `${state} ${long} Mathematics practice` }),
    read: estRead({ ...r, nm, state, agency, short: `${nm} ELA`, test: `${state} ${long} English Language Arts practice` }) };
}
if (ST.tests.MS) ST.tests.MS.math.about = function(g){ return `Built like the Mississippi MAAP Grade ${g} math test: ${this.len} questions across the same domains, in the balance of the state blueprint. Some questions need a typed answer. The timer is set to ${this.minutes} minutes, like test day.`; };
if (ST.tests.MT) for (const k of ['math', 'read']){ const a = ST.tests.MT[k].about; ST.tests.MT[k].about = function(g){ return a.call(this, g) + ' Montana tests in short testlets across the year; this practice is like the spring window in one sitting.'; }; }
}
