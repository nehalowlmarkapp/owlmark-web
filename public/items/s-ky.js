/* Kentucky Summative Assessment (KSA) Science, grades 4 and 7: the questions each test borrows from other grades.
   Nothing here is added to a grade's science bank. The lists sit in window.OWL_KY_SCI[4] and [7] and reach a test only
   through the Kentucky profile (state-sci.js, prof.extra), so no other state's test and no topic set shows them.

   WHY SEPARATE LISTS. Kentucky tests science once in each grade band, in grades 4, 7 and 11, and each test reaches back
   over the band:
   - Grade 4: the level descriptors speak of "the full range of disciplinary core ideas for grades K-4"
     (KDE, KSA Performance Level Descriptors, Grade 4, 9/2025). Our grade 4 bank holds grade 4 science only, so this file
     COPIES the grade 3 questions and investigation sets from the grade 3 bank. Owlmark has no science questions below
     grade 3.
   - Grade 7: the descriptors speak of "disciplinary core ideas for grades 5-7" (same document, Grade 7, 9/2025). Kentucky
     assigns each middle school standard to grade 6, 7 or 8 (Kentucky Academic Standards for Science, revised 2022,
     in law July 2023). Grade 6: MS-PS1-1, PS1-4, PS2-1, PS2-4, LS1-6, LS2-1, LS2-2, LS2-3, ESS1-1 to 1-3, ESS2-1 to 2-6.
     Grade 7: MS-PS1-2, PS1-5, PS1-6, PS2-2, PS2-3, PS2-5, PS3-1 to 3-5, PS4-1 to 4-3, LS1-1, LS1-2, LS1-3, LS1-7, LS1-8.
     Our grade 7 bank follows another course sequence, so this file COPIES the questions on those standards that it lacks
     from the grade 8 bank (which holds every middle school standard and the grade 6 questions as review copies), and the
     grade 5 questions and sets on grade 5 standards from the grade 5 bank.
     HOW THE GRADE LISTS WERE READ: the state's standards document was readable only as far as grade 5
     (education.ky.gov/districts/legal/Documents/KAS-Science-508- CLEAN - FINAL.pdf). The grade 6 and 7 lists above are the
     earlier Kentucky lists (thewonderofscience.com/kentucky-ms-integrated, not a state site) with the moves that KDE's
     "KAS for Science At a Glance" lists for the 2022 revision applied: to grade 6, PS2-4 and LS1-6; to grade 7, PS2-2,
     PS3-1 and LS1-8; to grade 8, LS1-4, LS1-5 and PS1-3. KDE's grade 7 alternate assessment targets name 6-PS1-4, 6-PS2-1,
     6-LS2-1, 6-ESS2-2 to 2-4, 7-PS2-2, 7-PS3-4 and 7-LS1-3, which agrees with these lists.

   Copies get new ids ("ky4-" or "ky7-" + the old id), keep their investigation set and its written question, and carry the
   plain skill name of the grade they come from for the parent report. Every question, storyline and table is Owlmark's own.
   No state or vendor question was copied. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK || {}, TP = window.OWL_TOPICS || {};
const code = it => (it.align && it.align.TEKS) || '';
const items = g => (BK['S' + g] || {}).items || [];
const skillOf = (it, grades) => { if (!TP.match) return undefined; for (const g of grades){ const t = (TP['S' + g] || []).find(x => TP.match(x, it)); if (t) return t.name.replace(/^Grade \d review: /, ''); } return undefined; };
const copy = (tag, grades) => it => { const { rev, nat, ...c } = it; const s = skillOf(it, grades); return { ...c, id: tag + it.id, ky: true, ...(s ? { skill: s } : {}) }; };
const pass = (g, list) => { if (!ST) return; const P = (BK['S' + g] || {}).passages || {}; for (const it of list) for (const k of [].concat(it.psg || [])) if (P[k] && !ST.passages[k]) ST.passages[k] = P[k]; };
const plain = it => !it.pool && !it.ma && !it.nos && !it.ga && !it.fl;

// Grade 4 test: the grade 3 bank (forces and magnets, life cycles, traits, fossils, survival, weather, climate and hazards).
const G3 = items(3).filter(it => plain(it) && /^3-(PS|LS|ESS)\d-\d$/.test(code(it)));
pass(3, G3);

// Grade 7 test, from the grade 8 bank: Kentucky's grade 6 and 7 standards, except the review copies of grade 7 questions
// (ids s8-7...), which the grade 7 bank already holds.
const KY67 = /^MS-(PS1-[12456]|PS2-[1-5]|PS3-[1-5]|PS4-[123]|LS1-[123678]|LS2-[123]|ESS1-[123]|ESS2-[1-6])$/;
const KY7SETS8 = new Set(['g8carts', 'g8coil', 'g8ramp', 'g8rope', 'g8lamp', 'g8planets', 'g6cup', 'g6heat', 'g6race', 'g6towns', 'g6pans', 'g6mix', 'g6tube', 'g6touch', 'g6egg', 'g6roof', 'g8moons', 'g6oven', 'g6bounce', 'g6scope', 'g6breeze', 'g8pull', 'g8charge', 'g8pane', 'g8season', 'g8carbon', 'g8rust', 'g8isles', 'g8five', 'g8sands', 'g8skate', 'g8wagon', 'g8maglev', 'g8quiet', 'g8rise', 'g8tilt', 'g8hidden', 'g8comet', 'g8field', 'g8four', 'g8aster', 'g8compass', 'g8tank', 'g8hail', 'g8fork', 'g8filter']);
const G8 = items(8).filter(it => plain(it) && !(/^s8-(7\d{3}$|r)/.test(it.id) && +it.rev === 7) && (it.psg ? KY7SETS8.has([].concat(it.psg)[0]) : KY67.test(code(it))));
pass(8, G8);
// Grade 7 test, from the grade 5 bank: questions on grade 5 standards (matter, gravity, energy in food, plants, food webs,
// Earth's systems, water, the Sun and stars, shadows and the night sky) and the twenty-eight sets on those standards.
const KY5 = /^5-(PS[123]|LS[12]|ESS[123])-|^5\.6[ABC]$|^5\.9A$|^5\.10A$|^5\.12A$|^SC\.5\.P\.[89]\.1$/;
const KY7SETS5 = new Set(['mdwater', 'mdshadow', 'mdnight', 'mdlog', 'mdsugar', 'mdpowder', 'mdradish', 'mdjar',
  'mdbottle', 'mdspoon', 'mdcup', 'mdworm', 'mdowl', 'mdduck', 'mdmount', 'mdstars', 'mdgarden',
  'mdlamps', 'mdnoon', 'mdlake', 'mdcreek', 'mdlakes', 'mdsalt', 'mdtoss', 'mdcurds', 'mdsorter', 'mdhummer', 'mddung', 'mdmoss', 'mdmush', 'mdsalmon', 'mdmussel', 'mdsmell', 'mdsand', 'mdbutter', 'mdplaster', 'mdorange', 'mdsun', 'mdcups']);
const dens = it => /\bdens/i.test([it.stem, ...(it.choices || [])].join(' '));
const G5 = items(5).filter(it => plain(it) && !it.rev && (it.psg ? !!it.md && KY7SETS5.has([].concat(it.psg)[0]) : KY5.test(code(it)) && !dens(it)));
pass(5, G5);

window.OWL_KY_SCI = { 4: G3.map(copy('ky4-', [3])), 7: G8.map(copy('ky7-', [8, 6, 7])).concat(G5.map(it => ({ ...copy('ky7-', [5])(it), ky5: true }))) };
}
