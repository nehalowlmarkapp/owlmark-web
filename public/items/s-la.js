/* Louisiana LEAP 2025 Science, grades 6 and 7: the questions each test borrows from other grades' banks.
   Nothing here is added to a grade's science bank. The lists sit in window.OWL_LA_SCI[6] and [7] and reach a test only
   through the Louisiana profile (state-sci.js, prof.extra), so no other state's test and no topic set shows them.

   WHY SEPARATE LISTS. Louisiana tests every grade from 3 to 8 on that grade's own standards, and it gives each middle
   school standard to one grade (Louisiana Department of Education, LEAP Assessment Guides for Grade 6, 7 and 8 Science,
   July 2026, the reporting-category tables):
   - Grade 6: 6-MS-PS1-1, PS2-1 to PS2-5, PS3-1, PS3-2, PS4-1, PS4-2, ESS1-1 to ESS1-3, ESS3-4, LS1-1, LS1-2, LS2-1 to LS2-3.
   - Grade 7: 7-MS-PS1-2, PS1-4, PS1-5, PS3-4, ESS2-4 to ESS2-6, ESS3-5, LS1-3, LS1-6, LS1-7, LS2-4, LS2-5, LS3-2, LS4-4,
     LS4-5.
   - Grade 8 (taken straight from our grade 8 bank, nothing copied): 8-MS-PS1-1, PS1-3, PS1-6, PS3-3, PS3-5, ESS1-4, ESS2-1
     to ESS2-3, ESS3-1 to ESS3-3, LS1-4, LS1-5, LS3-1, LS4-1, LS4-2, LS4-3, LS4-6.
   Our grade 6 and 7 banks follow another course sequence. Our grade 8 bank holds every middle school standard (its own
   questions plus the grade 6 and 7 questions as review copies, ids s8-6... and s8-7...). So this file COPIES from the
   grade 8 bank the questions and investigation sets on Louisiana's grade 6 and grade 7 standards that the grade's own bank
   does not already hold.

   Copies get new ids ("la6-" or "la7-" + the old id), keep their investigation set and its written question, and carry a
   plain skill name for the parent report. Every question, storyline and table is Owlmark's own. No state or vendor
   question was copied. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK || {}, TP = window.OWL_TOPICS || {};
const code = it => (it.align && it.align.TEKS) || '';
const B8 = (BK.S8 || {}).items || [];
const skillOf = it => { if (!TP.match) return undefined; for (const g of [8, 6, 7]){ const t = (TP['S' + g] || []).find(x => TP.match(x, it)); if (t) return t.name.replace(/^Grade \d review: /, ''); } return undefined; };
const copy = tag => it => { const { rev, nat, ...c } = it; const s = skillOf(it); return { ...c, id: tag + it.id, la: true, ...(s ? { skill: s } : {}) }; };
const pass = list => { if (!ST) return; const P = (BK.S8 || {}).passages || {}; for (const it of list) for (const k of [].concat(it.psg || [])) if (P[k] && !ST.passages[k]) ST.passages[k] = P[k]; };
const plain = it => !it.pool && !it.ma && !it.nos && !it.ga && !it.fl;
const key = it => [].concat(it.psg)[0];

// Grade 6: everything on Louisiana's grade 6 standards except the review copies of our own grade 6 questions (s8-6...).
const LA6 = /^MS-(PS1-1|PS2-[1-5]|PS3-[12]|PS4-[12]|ESS1-[123]|ESS3-4|LS1-[12]|LS2-[123])$/;
const LA6SETS = new Set(['g8carts', 'g8skate', 'g8wagon', 'g8maglev', 'g8quiet', 'g8rise', 'g8tilt', 'g8hidden', 'g8comet', 'g8field', 'g8four', 'g8coil', 'g8ramp', 'g8rope', 'g7models', 'g8lamp', 'g8planets', 'g7deer', 'g7compost', 'g7aphid', 'g8moons', 'g8water', 'g8pull', 'g8charge', 'g8pane', 'g8season', 'g8aster', 'g8compass', 'g8tank', 'g8hail', 'g8fork', 'g8filter', 'g7acorn']);
const G6 = B8.filter(it => plain(it) && !(/^s8-(6\d{3}$|r)/.test(it.id) && +it.rev === 6) && (it.psg ? LA6SETS.has(key(it)) : LA6.test(code(it))));
// Grade 7: everything on Louisiana's grade 7 standards except the review copies of our own grade 7 questions (s8-7...).
const LA7 = /^MS-(PS1-[245]|PS3-4|ESS2-[456]|ESS3-5|LS1-[367]|LS2-[45]|LS3-2|LS4-[45])$/;
const LA7SETS = new Set(['g6heat', 'g6towns', 'g6pans', 'g6race', 'g8snails', 'g6mix', 'g6roof', 'g6runner', 'g6breeze', 'g6co2', 'g8resist', 'g8tusk', 'g8rust', 'g8banana', 'g8berry']);
const G7 = B8.filter(it => plain(it) && !(/^s8-(7\d{3}$|r)/.test(it.id) && +it.rev === 7) && (it.psg ? LA7SETS.has(key(it)) : LA7.test(code(it))));
pass(G6); pass(G7);

window.OWL_LA_SCI = { 6: G6.map(copy('la6-')), 7: G7.map(copy('la7-')) };
}
