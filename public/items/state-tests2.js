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

/* Reading passages carry no genre, so a passage counts as literature or informational text by which kind of
   question most often uses it (vocabulary questions then follow their passage). */
const GENRE = {};
function genre(it, g){
  if (it.cat === 'lit' || it.cat === 'inf') return it.cat;
  const gk = 'R' + g;
  if (!GENRE[gk]){ const u = {}, b = window.OWL_BANK[gk];
    for (const x of (b && b.items) || []) if (typeof x.psg === 'string' && (x.cat === 'lit' || x.cat === 'inf')){ const c = u[x.psg] = u[x.psg] || { lit: 0, inf: 0 }; c[x.cat]++; }
    GENRE[gk] = Object.fromEntries(Object.entries(u).map(([p, c]) => [p, c.lit >= c.inf ? 'lit' : 'inf'])); }
  return GENRE[gk][String(it.psg)] || 'inf';
}
/* readCC(o): o = { nm, agency, short, test, timeNote, cats, grades: { g: { len, mix, minutes?, quota? } },
   essay (long essays from pool W), sr (2-point answers from pool SR), drafts (revising/editing drafts from W),
   lang (one-sentence grammar and punctuation questions), voc (vocabulary is its own category), listen (pool LR),
   about(g, prof), writeNote, tips } */
const RC = { lit: 'Reading literature', inf: 'Reading informational text', voc: 'Vocabulary', lang: 'Language and editing', resp: 'Written responses', listen: 'Listening', research: 'Research' };
function readCC(o){
  const pools = [].concat(o.essay || o.drafts ? ['W'] : [], o.essay ? ['EW'] : [], o.sr ? ['SR'] : [], o.listen ? ['LR'] : []);
  for (const gr of Object.values(o.grades)) gr.cap = [{ n: gr.resp || gr.mix.resp || 0, test: it => it.type === 'write' }]; // no more written answers than the test has
  return { short: o.short, test: o.test, minutes: 0, pools, timeNote: o.timeNote || 'untimed practice', grades: o.grades,
    cats: Object.fromEntries(o.cats.map(k => [k, (o.names || {})[k] || RC[k]])),
    onTest(it, g){
      if (it.type === 'write') return it.solo && !it.essay ? !!(o.sr && (o.sr === true || o.sr(g))) : !!(o.essay && (o.essay === true || o.essay(g)));
      if (editLang(it)) return !!o.lang;
      if (it.cat === 'write') return !!o.drafts;                       // revising and editing drafts
      if (it.cat === 'listen' || it.cat === 'research') return !!o.listen;
      return !it.practice;
    },
    cat(it, g){
      if (it.type === 'write') return 'resp';
      if (editLang(it) || it.cat === 'write') return this.cats.lang ? 'lang' : this.cats.write ? 'write' : 'resp';
      if (it.cat === 'listen' || it.cat === 'research') return this.cats[it.cat] ? it.cat : 'inf';
      if (it.cat === 'voc' && this.cats.voc) return 'voc';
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
/* Pool 'EW' (essay from a bank passage): one longer essay prompt for each single reading passage in the bank, so
   tests with two essays (IAR, NJSLA, TCAP) can run many times without repeating a prompt. Literature passages get
   a literary analysis prompt, informational passages an explanatory one. Not scored by the app. */
ST.lazy.EW = gk => {
  const b = window.OWL_BANK[gk]; if (!b || !b.passages) return [];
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
  return out;
};
const essayQ = (n, from) => Array.from({ length: n }, (_, i) => ({ cat: 'resp', n: i + 1, from: from[i], test: it => it.type === 'write' }));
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
   and multiple select), 1 point each. Grades 3-5: 3 subparts, 110 minutes (first subpart no calculator).
   ELA grades 3-5: Part 1 writing (G3: 3 passage sets each with a short writing prompt, 3 x 40 min; G4-5: 2 sets each
   with an essay, 2 x 80 min) and Part 2 reading (6 passage sets, 100-120 min) with 4-7 editing items. */
const TNC = { cw: 'Computation with Whole Numbers', fr: 'Fractions', nrp: 'Number Relationships and Patterns', gm: 'Geometric and Measurement Concepts',
  nr: 'Number Relationships', ee: 'Expressions and Equations', rr: 'Ratios and Rates', pr: 'Proportional Reasoning', gd: 'Geometry and Data', fn: 'Functions' };
const pick = keys => Object.fromEntries(keys.map(k => [k, TNC[k]]));
const tnMath = mathCC({ nm: 'TCAP', agency: 'the Tennessee Department of Education', short: 'TCAP Math', test: 'TCAP Mathematics practice', nonMC: .1,
  timeNote: 'untimed practice',
  grades: {
    3: { len: 40, minutes: 110, cats: pick(['cw', 'fr', 'nrp', 'gm']), of: { OA: 'cw', NBT: 'cw', NF: 'fr', MD: 'gm', G: 'gm' }, mix: { cw: 10, fr: 7, nrp: 7, gm: 16 } },
    4: { len: 40, minutes: 110, cats: pick(['cw', 'fr', 'nrp', 'gm']), of: { OA: 'cw', NBT: 'cw', NF: 'fr', MD: 'gm', G: 'gm' }, mix: { cw: 12, fr: 14, nrp: 7, gm: 7 } },
    5: { len: 40, minutes: 110, cats: { ...pick(['cw', 'fr', 'nrp', 'gm']), cw: 'Computation with Whole Numbers and Decimals; Evaluating Expressions' }, of: { OA: 'cw', NBT: 'cw', NF: 'fr', MD: 'gm', G: 'gm' }, mix: { cw: 9, fr: 12, nrp: 7, gm: 12 } },
    6: { len: 40, cats: pick(['nr', 'ee', 'rr', 'gd']), of: { NS: 'nr', EE: 'ee', RP: 'rr', G: 'gd', SP: 'gd' }, mix: { nr: 14, ee: 13, rr: 6, gd: 7 } },
    7: { len: 40, cats: pick(['nr', 'ee', 'pr', 'gd']), of: { NS: 'nr', EE: 'ee', RP: 'pr', G: 'gd', SP: 'gd' }, mix: { nr: 8, ee: 11, pr: 8, gd: 13 } },
    8: { len: 40, cats: pick(['nr', 'ee', 'fn', 'gd']), of: { NS: 'nr', EE: 'ee', F: 'fn', G: 'gd', SP: 'gd' }, mix: { nr: 8, ee: 10, fn: 8, gd: 14 } }
  },
  // Number relationships and patterns (grades 3-5): place value, properties, factors and patterns, by Florida benchmark.
  catFn(it, g){ g = +g; if (g > 5){ const p = parts(it); return g === 8 && p && p.d === 'NSO' ? 'nr' : null; }
    const d = cc(it, g), p = parts(it); if (!p || (d !== 'OA' && d !== 'NBT')) return null;
    if (g === 3) return p.d === 'AR' ? 'nrp' : 'cw';
    if (g === 4) return p.d === 'NSO' && p.c === 1 || p.d === 'AR' && p.c >= 2 ? 'nrp' : 'cw';
    return p.d === 'NSO' && p.c === 1 || p.d === 'AR' && p.c === 3 ? 'nrp' : 'cw'; },
  about: (g, p) => `Built like the Tennessee TCAP Grade ${g} math test: ${p.len} questions across the four TCAP reporting categories, in the same balance as the state blueprint. On TCAP every question is multiple choice or "choose all that apply". ${+g <= 5 ? 'The test has three parts (110 minutes); the first part does not allow a calculator, so practice without one.' : 'Part of the test does not allow a calculator.'}`
});
const tnRead = readCC({ nm: 'TCAP', agency: 'the Tennessee Department of Education', short: 'TCAP ELA', test: 'TCAP English Language Arts practice',
  cats: ['lit', 'inf', 'lang', 'resp'], drafts: true, essay: g => +g >= 4, sr: g => +g === 3,
  timeNote: 'untimed practice (test day: a writing part and a reading part)',
  grades: { 3: { len: 46, mix: { lit: 18, inf: 20, lang: 5, resp: 3 }, quota: [draftQ('lang', 5), ...essayQ(3, [10, 22, 34])] },
    4: { len: 46, mix: { lit: 19, inf: 20, lang: 5, resp: 2 }, quota: [draftQ('lang', 5), ...essayQ(2, [12, 30])] },
    5: { len: 46, mix: { lit: 19, inf: 20, lang: 5, resp: 2 }, quota: [draftQ('lang', 5), ...essayQ(2, [12, 30])] } },
  about: (g, p) => `Built like the Tennessee TCAP Grade ${g} English language arts test: ${p.len} questions. Reading questions about stories, poems and articles, a short editing passage ("make no change" or fix the underlined part), and ${+g === 3 ? 'three short written answers about a text' : 'two essays written from a text'}, like the TCAP writing part. Written answers are not scored by the app; you will see them on the report with a checklist.`,
  writeNote: 'On TCAP, writing is scored with a state rubric for focus, development, organization and language. Read the answer together and check each line.'
});
ST.tests.TN = { name: 'TCAP', state: 'Tennessee', math: tnMath, read: tnRead };

/* ===== North Carolina: End-of-Grade (EOG) =====
   Checked 2026-12-16 against NCDPI EOG test specifications. Math: 40 operational items in grades 3-5 (20 calculator
   inactive, 20 active), 45 in grades 6-8 (15 inactive, 30 active); four-option multiple choice, gridded/numeric
   entry and technology-enhanced, 1 point each. Domain weights G3 OA 32-36%, NBT 9-13, NF 28-32, MD+G 23-27.
   G4 14-18 / 25-29 / 30-34 / 23-27. G5 9-13 / 25-29 / 39-43 / 19-23. G6 RP 24-28, NS 20-24, EE 22-26, G 12-16,
   SP 12-16. G7 RP 24-28, NS 8-12, EE 20-24, G 16-20, SP 22-26. G8 NS+EE 24-28, F 28-32, G 24-28, SP 16-20.
   Reading: grades 3-5 have 5 selections x 8 items = 40 operational four-option multiple-choice items
   (literature 38-42%, informational 46-50%, language L.4-L.5 13-15%). Most students take about 120 minutes;
   the maximum is 180 minutes. */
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
  about: (g, p) => `Built like the North Carolina End-of-Grade Grade ${g} math test: ${p.len} questions across the same domains, in the same balance as the state test specifications. Most questions are multiple choice with four choices; a few need a typed number, like the EOG gridded questions. On test day ${+g <= 5 ? 'half the questions' : 'the first 15 questions'} must be done without a calculator, so practice without one. Most students finish in about 2 hours; this practice is untimed.`
});
const ncRead = readCC({ nm: 'NC EOG', agency: 'the North Carolina Department of Public Instruction', short: 'NC EOG Reading', test: 'North Carolina End-of-Grade Reading practice',
  cats: ['lit', 'inf'], // word-meaning (L.4-L.5) questions are asked about the passages, so they count with their passage here
  timeNote: 'untimed practice (test day: about 2 hours for most students)',
  grades: { 3: { len: 40, mix: { lit: 18, inf: 22 } }, 4: { len: 40, mix: { lit: 18, inf: 22 } }, 5: { len: 40, mix: { lit: 18, inf: 22 } } },
  about: (g, p) => `Built like the North Carolina End-of-Grade Grade ${g} reading test: ${p.len} multiple-choice questions about stories, poems and articles, with about 2 in 5 on literature and the rest on informational text, including questions on word meanings. Most students finish in about 2 hours; this practice is untimed.`
});
ST.tests.NC = { name: 'NC End-of-Grade', state: 'North Carolina', math: ncMath, read: ncRead };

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
const ohMath = mathCC({ nm: "Ohio's State Tests", agency: 'the Ohio Department of Education and Workforce', short: 'Ohio State Test Math', test: "Ohio's State Test in Mathematics practice", nonMC: .2,
  grades: {
    3: { len: 45, minutes: 150, cats: ohC(['md', 'no', 'ge', 'fr']), of: { OA: 'md', NBT: 'no', NF: 'fr', MD: 'ge', G: 'ge' }, mix: { md: 13, no: 10, ge: 12, fr: 10 } },
    4: { len: 45, minutes: 150, cats: ohC(['md', 'fr', 'ge']), of: { OA: 'md', NBT: 'md', NF: 'fr', MD: 'ge', G: 'ge' }, mix: { md: 17, fr: 17, ge: 11 } },
    5: { len: 45, minutes: 150, cats: { ...ohC(['fr', 'dec', 'ge']), dec: 'Decimals and Operations' }, of: { OA: 'dec', NBT: 'dec', NF: 'fr', MD: 'ge', G: 'ge' }, mix: { fr: 16, dec: 18, ge: 11 } },
    6: { len: 48, minutes: 180, cats: ohC(['rp', 'ee', 'gs', 'ns']), of: { RP: 'rp', EE: 'ee', G: 'gs', SP: 'gs', NS: 'ns' }, mix: { rp: 12, ee: 16, gs: 10, ns: 10 } },
    7: { len: 48, minutes: 180, cats: ohC(['rp', 'ns', 'ge', 'sp']), of: { RP: 'rp', NS: 'ns', EE: 'ns', G: 'ge', SP: 'sp' }, mix: { rp: 11, ns: 15, ge: 10, sp: 12 } },
    8: { len: 48, minutes: 180, cats: { ...ohC(['ee', 'fn', 'ge', 'ns']), ns: 'The Number System, Statistics and Probability' }, of: { EE: 'ee', F: 'fn', G: 'ge', NS: 'ns', SP: 'ns' }, mix: { ee: 14, fn: 10, ge: 14, ns: 10 } }
  },
  about: (g, p) => `Built like Ohio's State Test in Grade ${g} mathematics: ${p.len} questions across the Ohio reporting categories, in the same balance as the ${+g <= 5 ? 49 : 52}-point state test. Some questions need a typed answer. The timer matches test day: two parts of ${+g <= 5 ? 75 : 90} minutes (${p.minutes} minutes in all).`
});
const ohRead = readCC({ nm: "Ohio's State Tests", agency: 'the Ohio Department of Education and Workforce', short: 'Ohio State Test ELA', test: "Ohio's State Test in English Language Arts practice",
  cats: ['inf', 'lit', 'lang', 'resp'], names: { inf: 'Reading for Information', lit: 'Reading for Literature', lang: 'Writing: language and editing', resp: 'Writing: written response' },
  lang: true, essay: true,
  grades: { 3: { len: 35, minutes: 180, mix: { inf: 15, lit: 15, lang: 4, resp: 1 }, quota: essayQ(1, [26]) },
    4: { len: 35, minutes: 180, mix: { inf: 15, lit: 15, lang: 4, resp: 1 }, quota: essayQ(1, [26]) },
    5: { len: 35, minutes: 180, mix: { inf: 15, lit: 15, lang: 4, resp: 1 }, quota: essayQ(1, [26]) } },
  about: (g, p) => `Built like Ohio's State Test in Grade ${g} English language arts: ${p.len} questions with the same balance as the state test: reading for information, reading for literature, and writing (editing questions plus one written response from a text). The written response is not scored by the app; you will see it on the report with a checklist. The timer matches test day: two parts of 90 minutes.`,
  writeNote: "On Ohio's State Tests, written answers are scored for elaboration, organization and conventions. Read the answer together and check each line."
});
ST.tests.OH = { name: "Ohio's State Tests", state: 'Ohio', math: ohMath, read: ohRead };

/* ===== Illinois IAR and New Jersey NJSLA (same New Meridian test design) =====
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
const ilG = g => ({ len: 20, minutes: g === 3 ? 150 : 180, resp: 2, mix: { lit: 8, inf: 8, resp: 4 }, quota: essayQ(2, [6, 12]) });
ST.tests.IL = { name: 'IAR', state: 'Illinois',
  math: nmMath('IAR', 'the Illinois State Board of Education', 'IAR Math', 'Illinois Assessment of Readiness (IAR) Mathematics practice', 'Illinois Assessment of Readiness (IAR)', { 3: 33, 4: 31, 5: 31, 6: 31, 7: 31, 8: 31 }),
  read: nmRead('IAR', 'the Illinois State Board of Education', 'IAR ELA', 'Illinois Assessment of Readiness (IAR) English Language Arts practice', 'Illinois Assessment of Readiness (IAR)', { 3: ilG(3), 4: ilG(4), 5: ilG(5) }) };
const njG = g => ({ len: g === 3 ? 16 : 18, minutes: g === 3 ? 150 : 180, resp: 2, mix: g === 3 ? { lit: 7, inf: 5, resp: 4 } : { lit: 7, inf: 7, resp: 4 }, quota: essayQ(2, [5, 10]) });
ST.tests.NJ = { name: 'NJSLA', state: 'New Jersey',
  math: nmMath('NJSLA', 'the New Jersey Department of Education', 'NJSLA Math', 'NJSLA Mathematics practice', 'New Jersey Student Learning Assessment (NJSLA)', { 3: 33, 4: 31, 5: 31, 6: 31, 7: 31, 8: 31 }),
  read: nmRead('NJSLA', 'the New Jersey Department of Education', 'NJSLA ELA', 'NJSLA English Language Arts practice', 'New Jersey Student Learning Assessment (NJSLA)', { 3: njG(3), 4: njG(4), 5: njG(5) }) };

/* ===== Michigan: M-STEP (grades 3-7; grade 8 takes the PSAT 8/9) =====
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
    about: (g, p) => `Built like the Michigan M-STEP Grade ${g} math test: ${p.len} questions in the areas M-STEP reports: concepts and procedures, problem solving and modeling, and communicating reasoning (deciding whether an answer is right and why). It uses the same kinds of questions as Smarter Balanced tests. This practice is untimed.` }),
  read: readCC({ nm: 'M-STEP', agency: 'the Michigan Department of Education', short: 'M-STEP ELA', test: 'M-STEP English Language Arts practice',
    cats: ['lit', 'inf', 'write', 'listen', 'research'], names: { lit: 'Reading: literature', inf: 'Reading: informational text', write: 'Writing' }, drafts: true, lang: true, listen: true,
    grades: Object.fromEntries([3, 4, 5].map(g => [g, { len: 44, mix: { lit: 6, inf: 5, write: 15, listen: 9, research: 9 }, quota: [draftQ('write', 5)] }])),
    about: (g, p) => `Built like the Michigan M-STEP Grade ${g} English language arts test: ${p.len} questions in the four areas it reports: reading, writing (fixing and improving drafts), listening (your child presses Play to hear a short talk, then answers) and research. This practice is untimed.` }) };
}
