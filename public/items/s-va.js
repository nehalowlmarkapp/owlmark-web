/* Virginia SOL Science, grades 5 and 8: the questions each test borrows from our science banks.
   Nothing here is added to a grade's science bank. The lists sit in window.OWL_VA_SCI[grade] and reach a test only
   through the Virginia profile (state-sci.js, prof.extra), so no other state's test and no topic set shows them.

   WHY SEPARATE LISTS. Virginia's 2018 Science Standards of Learning are its own. The Grade 5 Science test covers the
   grade 4 and grade 5 standards (oceans, Virginia's resources, sound, light, electricity), and the Grade 8 Science
   test covers grade 6, Life Science and Physical Science (watersheds, water, air, cells, heredity, atoms, waves,
   electricity). Our banks follow other standards, so this file COPIES, standard by standard, the stand-alone
   questions from our banks that fit a Virginia standard on the test blueprint (Virginia's tests have no question
   sets). Questions written only for Virginia sit in the banks themselves (s5-va.js and s8-va.js, flag va) and are
   not copied here.

   Copies get new ids ("va" + grade + "-" + the old id), carry their Virginia standard in vac and a plain skill name
   for the parent report. Written-answer questions and questions that name another state are left out. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK || {}, TP = window.OWL_TOPICS || {};
const code = it => (it.align && it.align.TEKS) || '';
const OTHER = /\b(Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Washington|Wisconsin|Wyoming|Everglades|Guadalupe|Gulf of Mexico|Cape Cod|Okefenokee|Outer Banks|Smoky Mountains)\b/;
const text = it => [it.stem].concat(it.choices || [], it.tiles || [], (it.parts || []).flatMap(p => [p.stem].concat(p.choices || [])), it.text || [], it.why || []).join(' ') + ' ' + ((it.fig && it.fig.title) || '');
// What a question asks (its stem, or the stems of its two parts): the words lists below are tested against this.
const asks = it => [it.stem].concat((it.parts || []).map(p => p.stem)).join(' ');
const inTopic = (bk, id, it) => { const t = (TP[bk] || []).find(x => x.id === id); return !!t && TP.match(t, it); };
// [Virginia standard, bank, topic of that bank (or a pattern for the bank's codes), words the question must have,
// words it must not have]. The first line that fits wins.
const MAP = {
  5: [
    // Force, Motion, Energy, and Matter
    ['5.5', 'S5', 'energy', /sound|pluck|guitar|drum|rubber band|pitch|vibrat|bottles/i],
    ['5.6', 'S5', 'energy', /flashlight|shadow|mirror/i],
    ['5.2', 'S5', 'energy'],
    ['5.5', 'S4', 'etransfer', /\bsound|\bbell\b|doorbell/i, /person who pushes the door/i],
    ['5.2', 'S4', 'etransfer'],
    ['5.3', 'S5', 'force', null, /magnet/i], ['5.3', 'S4', 'speed'], ['5.3', 'S3', 'forces'], ['5.3', 'S3', 'motion'], ['5.3', 'S5', /^5-PS2-1$/],
    ['5.7', 'S5', 'matter'], ['5.7', 'S5', 'mix'], ['5.7', 'S5', 'part'], ['5.7', 'S5', 'states'],
    // Electricity, Sound, and Light
    ['5.4', 'S5', 'circuit'], ['5.4', 'S5', 'static'],
    ['5.6', 'S5', 'light'], ['5.6', 'S4', 'light', null, /code|message|pattern|signal|cabins/i],
    // Living Systems and Ecosystem Interactions
    ['4.4b', 'S5', 'eco', /drought|flood|hurricane|storm/i], ['4.4b', 'S3', 'survive', /with no rain|drought|flood|hurricane|storm/i],
    ['4.2', 'S5', 'plants'], ['4.2', 'S4', 'structures'], ['4.2', 'S5', /^(5-LS1-1|L\.5\.3A\.[12])$/], ['4.2', 'S3', 'lifecycle'], ['5.8', 'S5', 'adapt', /layers of rock|fossil/i], ['4.2', 'S5', 'adapt'],
    ['4.3', 'S5', 'eco'], ['4.3', 'S5', 'classify'], ['4.3', 'S5', /^(5-PS3-1|5-LS2-1)$/], ['4.3', 'S3', /^(3-LS4-4|3\.LS4\.[12])$/],
    // Earth/Space Systems and Earth Resources
    ['4.4', 'S5', 'wx'], ['4.4', 'S5', /^4\.10C$/], ['4.4', 'S3', 'weather'], ['4.4', 'S3', 'climate'],
    ['4.5', 'S5', 'solar', null, /galaxy|\bstars?\b/i], ['4.5', 'S5', 'sky', /planets?\b/i],
    ['4.6', 'S5', 'sky', null, /constellation|\bstars\b|eclipse/i],
    ['5.9', 'S5', 'land', /resource|renewable|wind farm|fossil fuels/i], ['5.9', 'S4', 'resources'], ['5.9', 'S5', /^5-ESS3-1$/],
    ['5.8', 'S5', 'land'], ['5.8', 'S5', 'rocks'], ['5.8', 'S4', 'erosion'], ['5.8', 'S4', 'layers'], ['5.8', 'S4', /^4-ESS2-2$/], ['5.8', 'S3', 'fossils']],
  8: [
    // Force, Motion, Energy, and Matter
    ['PS.5', 'S8', 'energy'], ['PS.5', 'S8', 'etrans'], ['PS.5', 'S8', 'thermal'],
    ['PS.2', 'S8', 'atoms'], ['PS.2', 'S8', 'ptable'], ['PS.2', 'S8', 'kinetic'], ['PS.2', 'S8', 'states'],
    ['PS.3', 'S8', 'density'], ['PS.3', 'S8', 'react'], ['PS.3', 'S8', 'conserve'], ['PS.3', 'S7', /^7\.PS3\.1$/],
    ['PS.7', 'S8', /^(8\.PS4\.3|P\.8\.6\.7)$/], ['PS.7', 'S8', 'waves', /light|lamp|glass|window|astronaut|mirror/i], ['PS.7', 'S8', 'light'], ['PS.7', 'S8', 'lenses'],
    ['PS.6', 'S8', 'waves'], ['PS.6', 'S8', 'sound'],
    ['PS.8', 'S8', 'forces'], ['PS.8', 'S8', 'motion'],
    ['PS.9', 'S8', /^OWLM\.CIRCUIT$/],
    ['PS.9', 'S8', 'fields'], ['PS.9', 'S8', 'static'],
    // Living Systems and Ecosystems
    ['6.8', 'S8', /^OWLM\.SHED$/], ['LS.2', 'S8', /^OWLM\.DIVIDE$/, null, /meiosis|egg|sperm|sisters|grow a new plant/i], ['LS.10', 'S8', /^OWLM\.DIVIDE$/],
    ['LS.7', 'S8', /^OWLM\.BIOME$/], ['6.7', 'S8', /^OWLM\.ATMOS$/],
    ['6.8', 'S8', /^MS-ESS3-3$/, /fertilizer|wetland|stream valley|storm drains|into a river|into the river/i],
    ['LS.2', 'S8', 'cells'], ['LS.2', 'S8', /^SC\.6\.L\.14\.2$/, /cell theory|Hooke/i], ['LS.2', 'S8', /^L\.8\.2A\.3$/],
    ['LS.3', 'S8', /^(SC\.6\.L\.14\.2|SC\.6\.L\.15\.1|MS-LS1-3)$/],
    ['LS.4', 'S8', 'photo'], ['LS.4', 'S7', /^7\.LS1\.7$/],
    ['6.6', 'S8', 'wcycle', /energy for|freez|frozen|condens|Why does rising air/i],
    ['LS.5', 'S8', 'cycles'], ['LS.5', 'S8', 'wcycle'],
    ['LS.8', 'S8', 'popul', /wildfire|drought|flood/i], ['LS.6', 'S8', 'popul', null, /disease|epidemic|illness/i],
    ['LS.7', 'S6', /^6\.LS2\.4$/], ['LS.7', 'S8', /^MS-LS1-4$/],
    ['LS.8', 'S8', /^MS-LS2-4$/], ['LS.8', 'S6', /^6\.LS2\.1$/],
    ['LS.9', 'S8', /^MS-LS2-5$/], ['LS.9', 'S6', /^6\.LS(2\.5|4\.1)$/],
    ['LS.11', 'S7', /^7\.LS3\.2$/], ['LS.10', 'S8', 'genes'], ['LS.10', 'S8', 'heredity'], ['LS.10', 'S8', /^(MS-LS3-2|L\.8\.2A\.2)$/], ['LS.10', 'S7', /^7\.LS3\.[13]$/],
    ['LS.11', 'S8', 'natsel'], ['LS.11', 'S8', 'evid'],
    // Earth and Space Systems
    ['6.2', 'S8', 'solar'], ['6.3', 'S8', 'moon'],
    ['6.4', 'S8', /^MS-ESS3-5$/],
    ['6.6', 'S8', 'climate', /coast|ocean current|Gulf Stream|salty/i], ['6.7', 'S8', 'climate'], ['6.7', 'S8', 'airmass'],
    ['6.9', 'S8', /^MS-ESS3-[34]$/], ['6.9', 'S8', 'resources'], ['6.9', 'S6', /^6\.ESS3\.2$/]]
};
// Left out by hand: the answers of this choose-two question are about eclipses, which Virginia's grade 4 standards do not cover.
const SKIP = new Set(['s5-0848']);
const skillOf = (it, bk) => { if (!TP.match) return undefined; const own = +bk.slice(1); for (const g of [own, 8, 7, 6, 5, 4, 3]){ const t = (TP['S' + g] || []).find(x => TP.match(x, it)); if (t) return t.name.replace(/^Grade \d review: /, ''); } return undefined; };
const build = g => { const out = [], seen = new Set();
  const add = (it, bk, va) => { if (seen.has(it.id)) return; seen.add(it.id); const { rev, nat, ma, nos, ga, fl, nc, oh, ok, pa, sc, tn, ut, ...c } = it; const s = it.skill || skillOf(it, bk);
    out.push({ ...c, id: 'va' + g + '-' + it.id, va: true, vac: va, ...(s ? { skill: s } : {}) }); };
  for (const bk of ['S3', 'S4', 'S5', 'S6', 'S7', 'S8']) for (const it of (BK[bk] || {}).items || []) {
    if (it.va || (it.pool && !/^OWLM\./.test(code(it))) || it.fl3 || it.psg || it.type === 'write' || (it.points || 1) > 2 || SKIP.has(it.id) || OTHER.test(text(it))) continue;
    const m = (MAP[g] || []).find(([, b, how, must, not]) => b === bk && (typeof how === 'string' ? inTopic(bk, how, it) : how.test(code(it))) && (!must || must.test(asks(it))) && !(not && not.test(asks(it))));
    if (m) add(it, bk, m[0]); }
  return out; };
window.OWL_VA_SCI = {}; for (const g of [5, 8]) window.OWL_VA_SCI[g] = build(g);
}
