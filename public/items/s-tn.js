/* Tennessee TCAP Science, grades 3 to 8: the questions each grade's test borrows from our science banks.
   Nothing here is added to a grade's science bank. The lists sit in window.OWL_TN_SCI[grade] and reach a test only
   through the Tennessee profile (state-sci.js, prof.extra), so no other state's test and no topic set shows them.

   WHY SEPARATE LISTS. Tennessee's Academic Standards for Science (State Board of Education, adopted 2022) place
   topics in different grades than the standards our banks follow. Grade 3 has states of matter, circuits, the solar
   system and the water cycle; grade 4 has food webs, waves and erosion; grade 5 has forces, traits, and the Sun,
   Earth and Moon; grade 6 has energy, ecosystems, weather and climate; grade 7 has chemistry, cells and heredity;
   grade 8 has atoms, forces, waves, evolution and plate tectonics. So each Tennessee grade gets its own pool: this
   file COPIES, standard by standard, the questions from any grade's bank that fit a Tennessee standard of that grade
   (TCAP Science blueprints 2026-27 list the standards per grade). Questions written only for Tennessee sit in the
   banks themselves (s3-tn.js to s8-tn.js, flag tn) and are not copied here.

   Copies get new ids ("tn" + grade + "-" + the old id), carry their Tennessee standard in tnc and a plain skill name
   for the parent report. Grades 3 to 5 take only multiple choice and choose-more-than-one questions, the two types on
   Tennessee's paper tests; grades 3 and 4 take no sets (their test has stand-alone questions only). Questions that
   name another state are left out. Every question, storyline and table is Owlmark's own. No state or vendor question
   was copied. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK || {}, TP = window.OWL_TOPICS || {};
const code = it => (it.align && it.align.TEKS) || '';
const OTHER = /\b(Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Texas|Utah|Vermont|Virginia|Washington|Wisconsin|Wyoming|Everglades|Guadalupe|Gulf of Mexico|Cape Cod|Chesapeake|Okefenokee|Outer Banks)\b/;
const text = it => [it.stem].concat(it.choices || [], it.tiles || [], it.why || []).join(' ') + ' ' + ((it.fig && it.fig.title) || '');
const key = it => [].concat(it.psg)[0];
const paper = it => it.type === 'mc' || it.type === 'multi';
// [Tennessee standard, bank, bank codes, words the question's stem must have, words it must not have]. The first line that fits wins.
const MAP = {
  3: [['3.PS1.1', 'S5', /^(5-PS1-1|SC\.5\.P\.8\.1)$/],
    ['3.PS1.2', 'S5', /^3\.6C$/], ['3.PS1.2', 'S5', /^SC\.5\.P\.9\.1$/, /heat|cool|warm|cold|melt|freez|boil|burn|stove|hot/i],
    ['3.PS1.3', 'S5', /^(5\.6A|SC\.4\.E\.6\.2)$/, null, /volcan|slate|flat layers|made of one mineral|form\b/i],
    ['3.PS3.3', 'S3', /^3-PS2-[34]$/, /magnet/i, /balloon|static/i], ['3.PS3.3', 'S5', /^(S5P3b|3\.7A)$/],
    ['3.PS2.1', 'S3', /^3-PS2-3$/], ['3.PS2.1', 'S5', /^(S5P2a|5-PS2-1)$/],
    ['3.PS3.2', 'S5', /^5\.8B$/], ['3.PS3.2', 'S4', /^4-PS3-[24]$/, /circuit|batter|wire/i],
    ['3.PS3.1', 'S5', /^SC\.5\.P\.10\.[12]$/], ['3.PS3.1', 'S4', /^4-PS3-2$/],
    ['3.LS1.1', 'S3', /^3-LS1-1$/], ['3.LS1.1', 'S5', /^SC\.4\.L\.16\.4$/],
    ['3.LS1.2', 'S4', /^4-LS1-1$/], ['3.LS1.2', 'S5', /^(5\.13A|SC\.5\.L\.14\.2|SC\.3\.L\.14\.1)$/],
    ['3.LS2.1', 'S3', /^3-LS2-1$/],
    ['3.LS4.1', 'S3', /^3-LS4-[34]$/],
    ['3.ESS1.1', 'S5', /^(SC\.5\.E\.5\.3|3\.9B)$/],
    ['3.ESS2.1', 'S5', /^5-ESS2-1$/],
    ['3.ESS2.2', 'S5', /^(5\.10A|4\.10A)$/, /water cycle|evaporat|condens|precipit|rain/i],
    ['3.ESS2.3', 'S3', /^3-ESS2-1$/], ['3.ESS2.3', 'S5', /^(SC\.5\.E\.7\.3|ESS\.5\.1\.2)$/],
    ['3.ESS2.4', 'S3', /^3-ESS2-2$/], ['3.ESS2.4', 'S5', /^4\.10C$/],
    ['3.ESS3.1', 'S3', /^3-ESS3-1$/], ['3.ESS3.1', 'S4', /^4-ESS3-2$/]],
  4: [['4.PS3.1', 'S4', /^4-PS3-1$/],
    ['4.PS3.2', 'S4', /^4-PS3-3$/],
    ['4.PS3.3', 'S4', /^4-PS3-4$/], ['4.PS3.3', 'S4', /^4-PS3-2$/, /batter|stored|fuel|food|crank|solar|device/i],
    ['4.PS4.1', 'S4', /^4-PS4-1$/], ['4.PS4.1', 'S5', /^4\.8A$/],
    ['4.PS4.2', 'S4', /^4-PS4-2$/], ['4.PS4.2', 'S5', /^5\.8C$/],
    ['4.PS4.3', 'S4', /^4-PS4-3$/],
    ['4.LS2.2', 'S5', /^(4\.12B|5\.12A|3\.12B)$/, /decompos|producer|consumer/i],
    ['4.LS2.3', 'S5', /^(3\.12B|5\.12A|4\.12B|5-LS2-1)$/, /remov|disappear|disease|kill|die off|new (species|animal|plant|fish)|introduc|added to/i],
    ['4.LS2.1', 'S5', /^(5-LS2-1|3\.12B|4\.12B)$/],
    ['4.LS2.4', 'S3', /^3-LS4-[34]$/], ['4.LS2.4', 'S5', /^5\.12A$/, /drought|flood|fire|dries|dry up|cut down|chang/i],
    ['4.LS4.1', 'S3', /^3-LS4-1$/], ['4.LS4.1', 'S5', /^3\.12D$/],
    ['4.ESS1.1', 'S5', /^5\.10C$/],
    ['4.ESS1.2', 'S4', /^4-ESS1-1$/],
    ['4.ESS2.1', 'S4', /^4-ESS2-1$/], ['4.ESS2.1', 'S5', /^(4\.10B|3\.10C)$/],
    ['4.ESS2.2', 'S4', /^4-ESS2-2$/],
    ['4.ESS3.1', 'S4', /^4-ESS3-1$/], ['4.ESS3.1', 'S5', /^(4\.11A|SC\.4\.E\.6\.3)$/], ['4.ESS3.1', 'S5', /^5\.10B$/, /fossil fuel|coal|oil|natural gas/i],
    ['4.ESS3.2', 'S5', /^(5-ESS3-1|3\.4\.3-5\.[A-G])$/]],
  5: [['5.PS1.1', 'S5', /^(SC\.5\.P\.8\.1|3\.6C)$/], ['5.PS1.1', 'S5', /^SC\.5\.P\.9\.1$/, /melt|freez|evaporat|boil|condens/i],
    ['5.PS1.2', 'S5', /^5-PS1-2$/], ['5.PS1.2', 'S5', /^5\.6C$/, /gram|mass|weigh|balance/i],
    ['5.PS1.3', 'S5', /^(5-PS1-4|5\.6B|SC\.5\.P\.9\.1)$/, null, /dissolv/i],
    ['5.PS2.1', 'S5', /^5\.7A$/], ['5.PS2.1', 'S3', /^3-PS2-1$/],
    ['5.PS2.2', 'S3', /^3-PS2-2$/], ['5.PS2.2', 'S5', /^PS\.5\.2\.2$/],
    ['5.PS2.3', 'S5', /^5-PS2-1$/],
    ['5.PS2.4', 'S5', /^5\.7B$/],
    ['5.LS1.1', 'S5', /^S5L2a$/],
    ['5.LS3.1', 'S5', /^S5L2b$/], ['5.LS3.1', 'S3', /^3-LS3-2$/],
    ['5.LS3.2', 'S3', /^3-LS3-1$/],
    ['5.ESS1.1', 'S5', /^5-ESS1-1$/],
    ['5.ESS1.2', 'S5', /^SC\.5\.E\.5\.1$/],
    ['5.ESS1.6', 'S5', /^5-ESS1-2$/, /constellation|stars? /i],
    ['5.ESS1.3', 'S5', /^(5-ESS1-2|5\.9A)$/],
    ['5.ESS1.4', 'S5', /^4\.9B$/],
    ['5.ESS1.5', 'S5', /^4\.9A$/]],
  6: [['6.PS3.1', 'S8', /^(MS-PS3-[125]|SC\.7\.P\.11\.2)$/],
    ['6.PS3.2', 'S8', /^MS-PS3-[34]$/],
    ['6.LS2.1', 'S8', /^MS-LS2-1$/],
    ['6.LS2.2', 'S8', /^MS-LS2-2$/],
    ['6.LS2.3', 'S8', /^MS-LS2-3$/],
    ['6.LS2.4', 'S8', /^OWLM\.BIOME$/], ['6.ESS2.2', 'S8', /^OWLM\.OCEAN$/, /salt|salin|denser|carried it/i, /500 grams/],
    ['6.LS2.4', 'S8', /^MS-LS2-4$/],
    ['6.LS4.1', 'S8', /^MS-LS2-5$/],
    ['6.ESS2.2', 'S8', /^MS-ESS2-6$/, /ocean current|surface current|Gulf Stream|salt|salin|deep water|sinks/i],
    ['6.ESS2.3', 'S8', /^MS-ESS2-6$/, /climate|milder|coast|mountain|rain shadow|July|January/i],
    ['6.ESS2.1', 'S8', /^MS-ESS2-6$/],
    ['6.ESS2.4', 'S8', /^MS-ESS2-4$/],
    ['6.ESS2.6', 'S8', /^MS-ESS3-5$/],
    ['6.ESS2.7', 'S8', /^MS-ESS2-5$/],
    ['6.ESS3.1', 'S8', /^MS-ESS3-[14]$/],
    ['6.ESS3.3', 'S8', /^MS-ESS3-3$/]],
  7: [['7.PS1.1', 'S8', /^(MS-PS1-1|SC\.8\.P\.8\.5)$/],
    ['7.PS1.2', 'S8', /^MS-PS1-2$/],
    ['7.PS1.3', 'S8', /^MS-PS1-4$/],
    ['7.PS1.4', 'S8', /^MS-PS1-5$/],
    ['7.PS3.2', 'S8', /^MS-LS1-7$/, /food|digest|molecule/i],
    ['7.LS1.1', 'S8', /^MS-LS1-2$/],
    ['7.LS1.3', 'S8', /^MS-LS1-3$/], ['7.LS1.3', 'S8', /^SC\.6\.L\.14\.2$/, /levels of organization|tissue|organ/i],
    ['7.LS1.2', 'S8', /^(MS-LS1-1|SC\.6\.L\.14\.2)$/],
    ['7.LS1.4', 'S8', /^MS-LS1-5$/],
    ['7.LS1.5', 'S8', /^MS-LS1-8$/],
    ['7.LS3.3', 'S8', /^(MS-LS3-2|8\.MS-LS3-4\(MA\))$/, /punnett|probab|allele|dominant|recessive|chance/i],
    ['7.LS1.6', 'S8', /^OWLM\.DIVIDE$/, /two sisters|grow a new plant/i],
    ['7.LS1.6', 'S8', /^MS-LS3-2$/],
    ['7.LS1.7', 'S8', /^MS-LS1-[67]$/],
    ['7.LS2.1', 'S8', /^MS-LS2-3$/],
    ['7.LS3.2', 'S8', /^MS-LS3-1$/, /mutation|change in (a |the |one )?gene/i],
    ['7.LS3.1', 'S8', /^MS-LS3-1$/]],
  8: [['8.PS1.1', 'S8', /^PS\.8\.1\.2$/],
    ['8.PS2.2', 'S8', /^MS-PS2-3$/, /electromagnet|coil|motor|generator/i],
    ['8.PS2.1', 'S8', /^(MS-PS2-[35]|S8P5\.b)$/],
    ['8.PS2.3', 'S8', /^MS-PS2-4$/],
    ['8.PS2.5', 'S8', /^MS-PS2-2$/],
    ['8.PS2.6', 'S8', /^MS-PS2-1$/],
    ['8.PS4.1', 'S8', /^(MS-PS4-1|S8P4\.[ceg])$/, /amplitude|frequency|wavelength|pitch|louder|wave speed|hertz/i],
    ['8.PS4.2', 'S8', /^(MS-PS4-2|SC\.7\.P\.10\.1|S8P4\.[ceg])$/], ['8.PS4.1', 'S8', /^MS-PS4-1$/],
    ['8.PS4.3', 'S8', /^MS-PS4-3$/],
    ['8.LS4.1', 'S8', /^MS-LS4-1$/],
    ['8.LS4.2', 'S8', /^MS-LS4-[23]$/],
    ['8.LS4.3', 'S8', /^MS-LS4-4$/],
    ['8.LS4.4', 'S8', /^MS-LS4-6$/],
    ['8.LS4.5', 'S8', /^MS-LS4-5$/],
    ['8.ESS2.1', 'S8', /^MS-ESS1-4$/, /extinct|died out|disappear/i],
    ['8.ESS2.2', 'S8', /^OWLM\.INTERIOR$/, null, /What drives the slow/],
    ['8.ESS2.2', 'S8', /^8\.ESS\.1$/],
    ['8.ESS2.3', 'S8', /^MS-ESS2-3$/, /convection|sea-?floor|spreading|ridge/i],
    ['8.ESS2.2', 'S8', /^MS-ESS2-3$/, /layers?\b|core|crust|thickest|liquid/i],
    ['8.ESS2.4', 'S8', /^MS-ESS2-3$/],
    ['8.ESS3.1', 'S8', /^MS-ESS3-2$/, /volcano|earthquake|plate/i]]
};
// Investigation sets (Tennessee calls them clusters), grades 5 to 8: set -> [bank, Tennessee standard].
const SETS = {
  5: { mdcup: ['S5', '5.PS1.1'], mdsugar: ['S5', '5.PS1.2'], mdbottle: ['S5', '5.PS1.2'], mdpowder: ['S5', '5.PS1.3'], mdswing: ['S5', '5.PS2.1'], g3rope: ['S3', '5.PS2.1'], g3cart: ['S3', '5.PS2.1'],
    g3swing: ['S3', '5.PS2.2'], mdpups: ['S5', '5.LS3.1'], g3sun: ['S3', '5.LS3.1'], g3pups: ['S3', '5.LS3.2'], g3beetles: ['S3', '5.LS4.1'], mdnight: ['S5', '5.ESS1.1'], mdshadow: ['S5', '5.ESS1.3'], mdstars: ['S5', '5.ESS1.6'],
    mdlamps: ['S5', '5.ESS1.1'], mdnoon: ['S5', '5.ESS1.3'], mdtoss: ['S5', '5.PS2.3'],
    mdsmell: ['S5', '5.PS1.1'], mdsand: ['S5', '5.PS1.1'], mdbutter: ['S5', '5.PS1.2'], mdplaster: ['S5', '5.PS1.3'], mdorange: ['S5', '5.PS2.3'], mdsun: ['S5', '5.ESS1.1'] },
  6: { g8hail: ['S8', '6.PS3.1'], g7acorn: ['S8', '6.LS2.1'], g8ramp: ['S8', '6.PS3.1'], g8ball: ['S8', '6.PS3.1'], g6cup: ['S8', '6.PS3.2'], g6heat: ['S8', '6.PS3.2'], m8metal: ['S8', '6.PS3.2'], g7deer: ['S8', '6.LS2.1'], g7compost: ['S8', '6.LS2.3'],
    g7lake: ['S8', '6.LS2.4'], m8kelp: ['S8', '6.LS2.4'], g6towns: ['S8', '6.ESS2.3'], m8coast: ['S8', '6.ESS2.3'], g6pans: ['S8', '6.ESS2.4'], m8front: ['S8', '6.ESS2.7'], g7mines: ['S8', '6.ESS3.1'],
    g6mix: ['S8', '6.PS3.2'], g6tube: ['S8', '6.PS3.1'], g6roof: ['S8', '6.ESS2.7'], g6idle: ['S8', '6.ESS3.3'], g7aphid: ['S8', '6.LS2.2'], g8water: ['S8', '6.ESS3.1'],
    g6oven: ['S8', '6.PS3.2'], g6bounce: ['S8', '6.PS3.1'], g6breeze: ['S8', '6.ESS2.1'], g6co2: ['S8', '6.ESS2.6'], g7turtle: ['S8', '6.LS4.1'] },
  7: { g7models: ['S8', '7.PS1.1'], g8elements: ['S8', '7.PS1.1'], g7bags: ['S8', '7.PS1.2'], g7ice: ['S8', '7.PS1.3'], g7burn: ['S8', '7.PS1.4'], g6race: ['S8', '7.LS1.3'], ok8sunflower: ['S8', '7.LS1.4'],
    ok8bud: ['S8', '7.LS1.6'], g7elodea: ['S8', '7.LS1.7'], g7compost: ['S8', '7.LS2.1'], g8petal: ['S8', '7.LS3.2'], m8peas: ['S8', '7.LS3.3'], g6egg: ['S8', '7.LS1.1'], g6touch: ['S8', '7.LS1.5'], g7balloon: ['S8', '7.PS1.3'], g7meal: ['S8', '7.PS3.2'], g6scope: ['S8', '7.LS1.2'], g6runner: ['S8', '7.LS1.6'],
    g7cabbage: ['S8', '7.PS1.2'], g7wax: ['S8', '7.PS1.3'], g7yeast: ['S8', '7.LS1.7'], g8carbon: ['S8', '7.PS1.1'], g8rust: ['S8', '7.PS1.4'], g8siam: ['S8', '7.LS3.2'], g8banana: ['S8', '7.LS1.6'], g8berry: ['S8', '7.LS1.6'], g8twig: ['S8', '7.LS1.4'] },
  8: { ok8clip: ['S8', '8.PS2.1'], g8charge: ['S8', '8.PS2.1'], g8pull: ['S8', '8.PS2.3'], g8pane: ['S8', '8.PS4.2'], g8resist: ['S8', '8.LS4.3'], g8coil: ['S8', '8.PS2.2'], ok8rover: ['S8', '8.PS2.3'], g8carts: ['S8', '8.PS2.5'], g8bumper: ['S8', '8.PS2.6'], g8rope: ['S8', '8.PS4.1'], g8lightbox: ['S8', '8.PS4.2'],
    g8signal: ['S8', '8.PS4.3'], g8horses: ['S8', '8.LS4.1'], g8limbs: ['S8', '8.LS4.2'], ok8embryo: ['S8', '8.LS4.2'], g8snails: ['S8', '8.LS4.4'], g8breed: ['S8', '8.LS4.5'], g7ridge: ['S8', '8.ESS2.4'],
    g8embryo: ['S8', '8.LS4.2'], g8whale: ['S8', '8.LS4.2'], g8tusk: ['S8', '8.LS4.3'], g8isles: ['S8', '8.ESS2.4'], g8five: ['S8', '8.ESS2.4'],
    g8skate: ['S8', '8.PS2.6'], g8wagon: ['S8', '8.PS2.5'], g8maglev: ['S8', '8.PS2.2'], g8quiet: ['S8', '8.PS4.2'],
    g8trilo: ['S8', '8.LS4.1'], g8aster: ['S8', '8.PS2.3'], g8compass: ['S8', '8.PS2.2'], g8tank: ['S8', '8.PS4.1'], g8fork: ['S8', '8.PS4.1'], g8filter: ['S8', '8.PS2.5'], g8mammal: ['S8', '8.LS4.1'] }
};
const skillOf = (it, bk) => { if (!TP.match) return undefined; const own = +bk.slice(1); for (const g of [own, 8, 7, 6, 5, 4, 3]){ const t = (TP['S' + g] || []).find(x => TP.match(x, it)); if (t) return t.name.replace(/^Grade \d review: /, ''); } return undefined; };
const pass = (bk, it) => { if (!ST) return; const P = (BK[bk] || {}).passages || {}; for (const k of [].concat(it.psg || [])) if (P[k] && !ST.passages[k]) ST.passages[k] = P[k]; };
const build = g => { const out = [], seen = new Set(), sets = SETS[g] || {};
  const add = (it, bk, tn) => { if (seen.has(it.id)) return; seen.add(it.id); const { rev, nat, ma, nos, ga, fl, nc, oh, ok, pa, sc, ...c } = it; const s = skillOf(it, bk);
    out.push({ ...c, id: 'tn' + g + '-' + it.id, tn: true, tnc: tn, ...(s ? { skill: s } : {}) }); pass(bk, it); };
  for (const bk of ['S3', 'S4', 'S5', 'S8']) for (const it of (BK[bk] || {}).items || []) {
    if ((g < 5 && bk === 'S5' && it.think && it.diff > 3) || it.tn || (it.pool && !/^OWLM\./.test(code(it))) || it.fl3 || it.type === 'write' || (it.points || 1) > 2 || OTHER.test(text(it)) || (g < 6 && !paper(it))) continue;
    if (it.psg) { const s = sets[key(it)]; if (s && s[0] === bk && !OTHER.test(JSON.stringify(((BK[bk] || {}).passages || {})[key(it)] || ''))) add(it, bk, s[1]); continue; }
    const m = (MAP[g] || []).find(([, b, re, must, not]) => b === bk && re.test(code(it)) && (!must || must.test(it.stem)) && !(not && not.test(it.stem)));
    if (m) add(it, bk, m[0]); }
  return out; };
window.OWL_TN_SCI = {}; for (const g of [3, 4, 5, 6, 7, 8]) window.OWL_TN_SCI[g] = build(g);
}
