/* Utah RISE Science, grades 4 to 8: the question clusters each grade's test borrows from our science banks.
   Nothing here is added to a grade's science bank. The lists sit in window.OWL_UT_SCI[grade] and reach a test only
   through the Utah profile (state-sci.js, prof.extra), so no other state's test and no topic set shows them.

   WHY SEPARATE LISTS. Utah's Science with Engineering Education (SEEd) standards group each grade's science into
   three to five strands of their own, and they place topics in different grades than the standards our banks follow:
   the Sun, stars, day and night are grade 4; Earth's systems and ecosystems are grade 5; the solar system, heat,
   weather and ecosystems are grade 6; forces, Earth's history, cells and heredity are grade 7; matter, energy,
   photosynthesis and respiration, and natural resources are grade 8. RISE Science is made only of clusters (one
   phenomenon with several linked questions), and its blueprint counts clusters per strand. So each grade's list is
   a list of whole clusters, each tagged with its Utah strand (utc, for example "6.3").

   Sources read for the strands and the blueprint: Utah State Board of Education, RISE Science Grades 4-5 and Grades
   6-8 Public-Facing Blueprints; Utah SEEd Standards; RISE Test Administration Manual 2026-2027. Coverage only: no
   state or vendor question was copied. */
{
const ST = window.OWL_STATE, BK = window.OWL_BANK || {}, TP = window.OWL_TOPICS || {};
const OTHER = /\b(Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Vermont|Virginia|Washington|Wisconsin|Wyoming|Everglades|Guadalupe|Gulf of Mexico|Cape Cod|Chesapeake|Okefenokee|Outer Banks)\b/;
const text = it => [it.stem, it.text].concat(it.choices || [], it.tiles || [], it.why || [], (it.parts || []).map(p => JSON.stringify(p))).join(' ') + ' ' + ((it.fig && it.fig.title) || '');
const key = it => [].concat(it.psg)[0];
// cluster: [bank, Utah strand]
const SETS = {
  4: { g4celery: ['S4', '4.1'], g4seed: ['S4', '4.1'], g4pulse: ['S4', '4.1'], g4catch: ['S4', '4.1'], g4turtle: ['S4', '4.1'], g4canyon: ['S4', '4.1'], g3cliff: ['S3', '4.1'], g4roots: ['S4', '4.1'], g4feet: ['S4', '4.1'], g4gizzard: ['S4', '4.1'], g4bees: ['S4', '4.1'], g4shells: ['S4', '4.1'],
    g4coins: ['S4', '4.2'], g4marble: ['S4', '4.2'], g4oven: ['S4', '4.2'], g4circuit: ['S4', '4.2'], mdalarm: ['S5', '4.2'], mdmarble: ['S5', '4.2'], g4crank: ['S4', '4.2'], g4rice: ['S4', '4.2'],
    g4tank: ['S4', '4.3'], g4box: ['S4', '4.3'], g4code: ['S4', '4.3'], mdbox: ['S5', '4.3'], g4harbor: ['S4', '4.3'], g4light: ['S4', '4.3'],
    mdnight: ['S5', '4.4'], mdshadow: ['S5', '4.4'], mdstars: ['S5', '4.4'], ut4globe: ['S5', '4.4'], mdlamps: ['S5', '4.4'], mdnoon: ['S5', '4.4'] },
  5: { g4trench: ['S4', '5.1'], g4flood: ['S4', '5.1'], g4ring: ['S4', '5.1'], g4shake: ['S4', '5.1'], g4tray: ['S4', '5.1'], g4ice: ['S4', '5.1'], g4dune: ['S4', '5.1'], mdwater: ['S5', '5.1'], mdmount: ['S5', '5.1'], mdrocks: ['S5', '5.1'], gully: ['S5', '5.1'],
    mdcup: ['S5', '5.2'], mdsugar: ['S5', '5.2'], mdbottle: ['S5', '5.2'], mdpowder: ['S5', '5.2'], mdspoon: ['S5', '5.2'], fizz: ['S5', '5.2'], powders: ['S5', '5.2'],
    mdradish: ['S5', '5.3'], mdduck: ['S5', '5.3'], mdowl: ['S5', '5.3'], mdlog: ['S5', '5.3'], mdjar: ['S5', '5.3'], mdworm: ['S5', '5.3'], mdgarden: ['S5', '5.3'], radish: ['S5', '5.3'], newpond: ['S5', '5.3'],
    mdlake: ['S5', '5.1'], mdcreek: ['S5', '5.1'], mdlakes: ['S5', '5.1'], mdcurds: ['S5', '5.2'], mdsorter: ['S5', '5.2'], mdhummer: ['S5', '5.3'], mddung: ['S5', '5.3'], mdsalt: ['S5', '5.3'],
    mdcups: ['S5', '5.1'], mdsmell: ['S5', '5.2'], mdsand: ['S5', '5.2'], mdbutter: ['S5', '5.2'], mdplaster: ['S5', '5.2'], mdmoss: ['S5', '5.3'], mdmush: ['S5', '5.3'], mdsalmon: ['S5', '5.3'], mdmussel: ['S5', '5.3'] },
  6: { g8aster: ['S8', '6.1'], g8lamp: ['S8', '6.1'], g8rise: ['S8', '6.1'], g8tilt: ['S8', '6.1'], g8hidden: ['S8', '6.1'], g8comet: ['S8', '6.1'], g8field: ['S8', '6.1'], g8four: ['S8', '6.1'], g8planets: ['S8', '6.1'], g8moons: ['S8', '6.1'], g8season: ['S8', '6.1'], g8pull: ['S8', '6.1'], ok8eclipse: ['S8', '6.1'], ok8string: ['S8', '6.1'],
    g7models: ['S8', '6.2'], g7ice: ['S8', '6.2'], g6cup: ['S8', '6.2'], g6heat: ['S8', '6.2'], m8metal: ['S8', '6.2'], g8blocks: ['S8', '6.2'], g6mix: ['S8', '6.2'], g7balloon: ['S8', '6.2'], g6oven: ['S8', '6.2'], g7wax: ['S8', '6.2'],
    g6pans: ['S8', '6.3'], m8front: ['S8', '6.3'], g6towns: ['S8', '6.3'], m8coast: ['S8', '6.3'], ut6green: ['S8', '6.3'], g6roof: ['S8', '6.3'], g6breeze: ['S8', '6.3'],
    g7acorn: ['S8', '6.4'], g7deer: ['S8', '6.4'], m8kelp: ['S8', '6.4'], g7compost: ['S8', '6.4'], g7lake: ['S8', '6.4'], g7aphid: ['S8', '6.4'], g7turtle: ['S8', '6.4'] },
  7: { g8filter: ['S8', '7.1'], g8berry: ['S8', '7.4'], g8mammal: ['S8', '7.5'], g8compass: ['S8', '7.1'], g8huddle: ['S8', '7.4'], g8twig: ['S8', '7.4'], g8banana: ['S8', '7.4'], g8trilo: ['S8', '7.5'], g8bumper: ['S8', '7.1'], g8skate: ['S8', '7.1'], g8wagon: ['S8', '7.1'], g8maglev: ['S8', '7.1'], g8carts: ['S8', '7.1'], g8coil: ['S8', '7.1'], g8magnet: ['S8', '7.1'], g8charge: ['S8', '7.1'],
    g7quarry: ['S8', '7.2'], g7ridge: ['S8', '7.2'], g8cliff: ['S8', '7.2'], ut7rock: ['S8', '7.2'], g7bend: ['S8', '7.2'], g8canyon: ['S8', '7.2'], g7crystal: ['S8', '7.2'], g8isles: ['S8', '7.2'], g8five: ['S8', '7.2'], g8sands: ['S8', '7.2'],
    g6race: ['S8', '7.3'], ut7cells: ['S8', '7.3'], ut7parts: ['S8', '7.3'], ut7levels: ['S8', '7.3'], g6egg: ['S8', '7.3'], g6scope: ['S8', '7.3'],
    g8petal: ['S8', '7.4'], g8breed: ['S8', '7.4'], g6squash: ['S8', '7.4'], m8peas: ['S8', '7.4'], g6runner: ['S8', '7.4'], g8siam: ['S8', '7.4'],
    g8horses: ['S8', '7.5'], g8limbs: ['S8', '7.5'], g8snails: ['S8', '7.5'], g8resist: ['S8', '7.5'], g8embryo: ['S8', '7.5'], g8tusk: ['S8', '7.5'], g8whale: ['S8', '7.5'], ok8embryo: ['S8', '7.5'] },
  8: { g7models: ['S8', '8.1'], g7bags: ['S8', '8.1'], g7ice: ['S8', '8.1'], g7burn: ['S8', '8.1'], g8elements: ['S8', '8.1'], g8blocks: ['S8', '8.1'], m8mix: ['S8', '8.1'], g7cabbage: ['S8', '8.1'], g8carbon: ['S8', '8.1'], g8rust: ['S8', '8.1'], g8fleece: ['S8', '8.1'],
    g8hail: ['S8', '8.2'], g8fork: ['S8', '8.2'], g8ramp: ['S8', '8.2'], g8magnet: ['S8', '8.2'], g8ball: ['S8', '8.2'], g8rope: ['S8', '8.2'], g8tank: ['S8', '8.2'], g8lightbox: ['S8', '8.2'], g8pane: ['S8', '8.2'], g8quiet: ['S8', '8.2'], g8signal: ['S8', '8.2'], g6tube: ['S8', '8.2'], g6bounce: ['S8', '8.2'],
    g7elodea: ['S8', '8.3'], g7compost: ['S8', '8.3'], ut8seeds: ['S8', '8.3'], ut8carbon: ['S8', '8.3'], g7meal: ['S8', '8.3'], g7yeast: ['S8', '8.3'],
    g7mines: ['S8', '8.4'], ut8temp: ['S8', '8.4'], ut8hazard: ['S8', '8.4'], ut8drip: ['S8', '8.4'], g6idle: ['S8', '8.4'], g7gauge: ['S8', '8.4'], g8water: ['S8', '8.4'], g6co2: ['S8', '8.4'], g7volcano: ['S8', '8.4'], g8tsun: ['S8', '8.4'] }
};
// A passage that names another state's place only as its setting is retold without the place.
const RETELL = { mdshadow: [' in Maryland', ''] };
const K = 5;
const skillOf = (it, bk) => { if (!TP.match) return undefined; const own = +bk.slice(1); for (const g of [own, 8, 7, 6, 5, 4, 3]){ const t = (TP['S' + g] || []).find(x => TP.match(x, it)); if (t) return t.name.replace(/^Grade \d review: /, ''); } return undefined; };
const psgOf = (bk, k) => { let p = ((BK[bk] || {}).passages || {})[k]; const r = RETELL[k]; if (p && r) p = JSON.parse(JSON.stringify(p).split(r[0]).join(r[1])); return p; };
const build = g => { const sets = SETS[g] || {}, by = {};
  for (const bk of ['S3', 'S4', 'S5', 'S8']) for (const it of (BK[bk] || {}).items || []) {
    if (!it.psg || it.type === 'write' || (it.points || 1) > 2 || OTHER.test(text(it))) continue;
    const k = key(it), s = sets[k]; if (!s || s[0] !== bk) continue; (by[k] = by[k] || []).push(it); }
  const out = [];
  for (const k of Object.keys(sets)) { const all = by[k] || [], bk = sets[k][0], p = psgOf(bk, k); if (all.length < K || !p || OTHER.test(JSON.stringify(p))) continue;
    const pk = RETELL[k] ? 'ut-' + k : k; if (ST && !ST.passages[pk]) ST.passages[pk] = p;
    for (const it of all) { const { rev, nat, ma, md, nos, ga, fl, nc, oh, ok, pa, sc, tn, ...c } = it; const s = it.skill || skillOf(it, bk);
      out.push({ ...c, id: 'ut' + g + '-' + it.id, psg: pk, ut: true, utc: sets[k][1], ...(s ? { skill: s } : {}) }); } }
  return out; };
window.OWL_UT_SCI = {}; for (const g of [4, 5, 6, 7, 8]) window.OWL_UT_SCI[g] = build(g);
}
