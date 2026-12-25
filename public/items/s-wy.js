/* Wyoming WY-TOPP Science, grade 4: the questions the test borrows from our grade 3 and grade 5 science banks.
   Nothing here is added to the grade 4 science bank. The list sits in window.OWL_WY_SCI[4] and reaches a test only
   through the Wyoming profile (state-sci.js, prof.extra), so no other state's test and no topic set shows it.

   WHY A SEPARATE LIST. Wyoming's grade 4 science blueprint (2026+ Science Summative Assessment Blueprint, Wyoming
   Department of Education, for the 2023 standards) tests only five standards: 4-PS3-4 (a device that changes energy
   from one form to another), 4-PS4-1 (a model of waves), 4-PS4-3 (sending information with patterns), 4-LS1-1
   (structures of plants and animals and what they do) and 4-ESS1-1 (rock layers and fossils as evidence that a
   landscape changed). A full practice test needs more questions on these five than the grade 4 bank holds, and the
   grade 3 and grade 5 banks have questions on the same ideas under other states' codes: circuits that turn
   electrical energy into light, sound and motion; body parts and plant parts and their jobs; rock layers and
   fossils. This file COPIES those questions, standard by standard, and three investigation sets.

   Copies get new ids ("wy4-" + the old id) and the code of their Wyoming standard (also kept in wyc), so the
   parent report files them under the grade 4 skill for that standard. Only one-point questions that are answered on the screen are copied. Questions that name another
   state are left out. Every question, storyline and table is Owlmark's own. No state or vendor question was copied. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK || {};
const code = it => (it.align && it.align.TEKS) || '';
const OTHER = /\b(Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Everglades)\b/;
const text = it => [it.stem].concat(it.choices || [], it.tiles || [], it.why || []).join(' ') + ' ' + ((it.fig && it.fig.title) || '');
const key = it => [].concat(it.psg)[0];
const TYPES = ['mc', 'ebsr', 'multi', 'drag', 'drop', 'match', 'hot'];
// [Wyoming standard, bank, bank codes, words the question's stem must have, words it must not have]. The first line that fits wins.
const MAP = [
  // Circuits as devices that change electrical energy into light, sound, motion or heat. Questions that only sort
  // materials into conductors and insulators are left out.
  ['4-PS3-4', 'S5', /^5\.8B$/, null, /across the gap|places one object|conductor|insulator/i],
  // Structures of animals and plants and the jobs they do. The grade 5 questions on kidneys, the bladder, the liver
  // and the small intestine go past grade 4, and the questions on how plants respond to light and gravity are
  // another standard.
  ['4-LS1-1', 'S5', /^5\.13A$/],
  ['4-LS1-1', 'S5', /^SC\.5\.L\.14\.1$/, /pumps blood|chest|eyes, ears|stomach do|skeleton|muscles|skin/i],
  ['4-LS1-1', 'S5', /^SC\.3\.L\.14\.1$/, /roots?\b|leaves|food coloring|pollen|ovary|part of a plant/i, /window|upside down|on its side|box with a hole/i],
  ['4-LS1-1', 'S5', /^SC\.5\.L\.14\.2$/, /trunk|oxygen/i],
  // Rock layers and fossils as evidence of how a place has changed.
  ['4-ESS1-1', 'S5', /^3\.12D$/],
  ['4-ESS1-1', 'S5', /^5\.10B$/, /fossil shell|layers of rock/i],
  ['4-ESS1-1', 'S3', /^3-LS4-1$/, /mountain|rock|layer|cliff/i]];
// Investigation sets: The Lunchbox Alarm (a device, with a question on choosing a design), The Island Finches, The
// Road Cut and The Cliff by the Road.
const SETS = { mdalarm: ['S5', '4-PS3-4'], mdbeak: ['S5', '4-LS1-1'], mdcliff: ['S5', '4-ESS1-1'], g3cliff: ['S3', '4-ESS1-1'] };
const sci = c => /-PS/.test(c) ? 'ps' : /-LS/.test(c) ? 'ls' : 'es';
const pass = (bk, it) => { if (!ST) return; const P = (BK[bk] || {}).passages || {}; for (const k of [].concat(it.psg || [])) if (P[k] && !ST.passages[k]) ST.passages[k] = P[k]; };
const build = () => { const out = [], seen = new Set();
  const add = (it, bk, wy) => { if (seen.has(it.id)) return; seen.add(it.id); const { rev, nat, ma, nos, ga, fl, nc, oh, ok, pa, sc, md, pe, skill, ...c } = it;
    out.push({ ...c, id: 'wy4-' + it.id, cat: sci(wy), align: { 'FL-BEST': wy, TEKS: wy }, wy: true, wyc: wy }); pass(bk, it); };
  for (const bk of ['S5', 'S3']) for (const it of (BK[bk] || {}).items || []) {
    if (it.tn || it.va || it.ut || it.ok || it.pa || it.nc || it.oh || it.wi || !TYPES.includes(it.type) || (it.points || 1) > 1 || OTHER.test(text(it))) continue;
    if (it.psg) { const s = SETS[key(it)]; if (s && s[0] === bk) add(it, bk, s[1]); continue; }
    const m = MAP.find(([, b, re, must, not]) => b === bk && re.test(code(it)) && (!must || must.test(it.stem)) && !(not && not.test(it.stem)));
    if (m) add(it, bk, m[0]); }
  return out; };
window.OWL_WY_SCI = { 4: build() };
}
