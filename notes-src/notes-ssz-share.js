/* Owl Notes shared between social studies sets. Many states teach the same skill with the same lesson, so the note is written once
   and listed here for the other courses. tools/mknotes.cjs copies it after every file is loaded.
   SHARE[set][topic id] = 'homeSet.key'. Add an object to change part of the copy: ['homeSet.key', { links: [...], name: '...' }].
   Links are the "Goes with" buttons: keys that the other course does not have are simply left out.
   A copy may be free only if the note is free in its home set too. Its page points search engines to the home page. */
(function(){
const S = window.OWL_NOTE_SHARE = window.OWL_NOTE_SHARE || {};
const add = (set, o) => Object.assign(S[set] = S[set] || {}, o);

// Delaware
add('HD6', { maps: ['H7.maps', { links: ['world', 'data', 'climate'] }], data: ['H7.geodata', { links: ['maps', 'settle', 'water'] }],
  water: ['H7.resources', { links: ['adapt', 'borders', 'together'] }], exchange: ['H7.regions', { links: ['culture', 'site', 'borders'] }],
  together: ['H7.cooperation', { links: ['borders', 'water', 'exchange'] }] });
add('HD7', { branches: ['V8.branches', { links: ['purpose', 'levels', 'framing'] }], papers: ['V8.ideas', { links: ['framing', 'majority', 'rights'] }],
  framing: ['V8.framing', { links: ['papers', 'branches', 'rights'] }], rights: ['V8.amend', { links: ['majority', 'freedoms', 'framing'] }],
  citizens: ['V8.citizens', { links: ['participate', 'elections', 'rights'] }], elections: ['V8.elections', { links: ['participate', 'media', 'citizens'] }],
  media: ['V8.media', { links: ['elections', 'participate', 'papers'] }], supply: ['H7.markets', { links: ['prices', 'trade', 'systems'] }],
  systems: ['H7.systems', { links: ['supply', 'freedoms', 'budget'] }] });
add('HD8', { constitution: ['H8.constitution', { links: ['principles', 'delaware', 'republic'] }], principles: ['H8.principles', { links: ['constitution', 'courts', 'jackson'] }],
  republic: 'H8.republic', courts: 'H8.courts', jackson: 'H8.jackson', west: 'H8.west', reform: 'H8.reform', inventions: 'H8.inventions',
  economy: 'H8.economy', immigration: 'H8.immigration', sectional: 'H8.sectional', civilwar: 'H8.civilwar', recon: 'H8.recon' });

// Kentucky
add('HK5', { explore: ['HI5.explore', { links: ['settle', 'contact', 'culture'] }], settle: ['HI5.settle', { links: ['explore', 'religion', 'regions'] }],
  contact: ['HI5.contact', { links: ['settle', 'kyhistory', 'culture'] }], colwork: ['HI5.life', { links: ['regions', 'slavery', 'economy'] }],
  revcause: ['HI5.resist', { links: ['docs', 'founding', 'selfgov'] }], docs: ['HI5.declare', { links: ['revcause', 'newgov', 'founding'] }],
  selfgov: ['HI5.roots', { links: ['newgov', 'docs', 'principles'] }], newgov: ['HI5.constitution', { links: ['branches', 'principles', 'rights'] }],
  branches: ['HI5.branches', { links: ['newgov', 'kygov', 'principles'] }], rights: ['HI5.rights', { links: ['newgov', 'citizens', 'principles'] }],
  market: ['HI5.price', { links: ['economy', 'special', 'choices'] }], maps: ['HI5.latlong', { links: ['kyplaces', 'regions'] }],
  regions: ['HI5.thirteen', { links: ['colwork', 'settle', 'maps'] }] });
add('HK8', { religions: 'H7.religions', colonies: 'H8.colonies', revolution: 'H8.revcause', republic: 'H8.republic', west: 'H8.west', inventions: 'H8.inventions',
  sectional: 'H8.sectional', civilwar: 'H8.civilwar', constitution: 'H8.constitution', principles: 'H8.principles', enterprise: 'H8.enterprise',
  movements: 'H8.reform', sources: 'H7.sources', ancient: 'H7.greecerome', govtypes: 'H7.govtypes', branches: ['V8.branches', { links: ['voting', 'constitution', 'principles'] }],
  systems: 'H7.systems', markets: 'H7.markets', routes: 'H7.routes', maps: 'H7.maps', rivers: 'H7.rivers', sections: 'H8.economy',
  culture: 'H7.regions', migration: 'H8.immigration', land: 'H8.geo' });
/* Michigan grade 5 */
add('HN5', { nations: ['HI5.nations', { links: ['explore', 'anishinaabek', 'exchange'] }], explore: ['HI5.explore', { links: ['nations', 'exchange', 'colonies'] }],
  africa: ['HL5.africa', { links: ['slavery', 'exchange', 'explore'] }], exchange: ['HL5.contact', { links: ['explore', 'nations', 'slavery'] }],
  colonies: ['HI5.settle', { links: ['explore', 'colonial', 'nations'] }], slavery: ['HL5.slavery', { links: ['africa', 'colonial', 'came'] }],
  colonial: ['HI5.life', { links: ['colonies', 'slavery', 'causes'] }], causes: ['HI5.resist', { links: ['declare', 'colonial', 'bill'] }],
  declare: ['HI5.declare', { links: ['causes', 'war', 'principles'] }], war: ['HL6.fight', { links: ['causes', 'declare', 'newgov'] }],
  newgov: ['HI5.constitution', { links: ['principles', 'branches', 'bill'] }], bill: ['HI5.rights', { links: ['newgov', 'principles', 'citizens'] }],
  branches: ['HI5.branches', { links: ['migov', 'principles', 'newgov'] }], taxes: ['HK5.taxes', { links: ['world', 'migov', 'citizens'] }],
  citizens: ['HK5.citizens', { links: ['purpose', 'bill', 'taxes'] }], choices: ['HL3.choices', { links: ['market', 'making', 'work'] }],
  market: ['HI5.price', { links: ['choices', 'making', 'world'] }], work: ['HI5.skills', { links: ['making', 'choices', 'cars'] }] });
/* Michigan grade 8 */
add('HN8', { articles: ['HM8.articles', { links: ['convention', 'constitution', 'presidents'] }], convention: ['HM8.convention', { links: ['articles', 'constitution', 'slavery'] }],
  constitution: ['HM8.constitution', { links: ['convention', 'presidents', 'govtypes'] }], presidents: ['HM8.presidents', { links: ['constitution', 'parties', 'convention'] }],
  parties: ['HM8.parties', { links: ['presidents', 'constitution', 'regions'] }], regions: ['H8.economy', { links: ['slavery', 'sections', 'west'] }],
  reform: ['HM8.reform', { links: ['slavery', 'sections', 'recon'] }], sections: ['HL7.sections', { links: ['west', 'slavery', 'civilwar'] }],
  civilwar: ['HM8.civilwar', { links: ['sections', 'recon', 'slavery'] }], recon: ['HM8.recon', { links: ['civilwar', 'century', 'constitution'] }],
  early: ['HL4.farming', { links: ['rivers', 'nomads', 'namerica'] }], rivers: ['H7.rivers', { links: ['early', 'classical', 'nomads'] }],
  classical: ['H7.greecerome', { links: ['empires', 'byzantium', 'rivers'] }], empires: ['HL4.empire', { links: ['classical', 'byzantium', 'routes'] }],
  routes: ['H7.routes', { links: ['africa', 'religions', 'nomads'] }], religions: ['H7.religions', { links: ['routes', 'byzantium', 'culture'] }],
  africa: ['HL5.africa', { links: ['routes', 'religions', 'namerica'] }], maps: ['H7.maps', { links: ['data', 'physical', 'connect'] }],
  data: ['H7.geodata', { links: ['maps', 'settle', 'systems'] }], physical: ['HD6.climate', { links: ['maps', 'environment', 'settle'] }],
  settle: ['HD6.settle', { links: ['data', 'physical', 'culture'] }], culture: ['HD6.culture', { links: ['connect', 'religions', 'settle'] }],
  connect: ['H7.regions', { links: ['culture', 'trade', 'maps'] }], environment: ['HD6.adapt', { links: ['physical', 'energy', 'settle'] }],
  govtypes: ['H7.govtypes', { links: ['cooperation', 'systems', 'constitution'] }], cooperation: ['H7.cooperation', { links: ['govtypes', 'trade', 'energy'] }],
  systems: ['H7.systems', { links: ['trade', 'govtypes', 'data'] }], trade: ['H7.markets', { links: ['systems', 'energy', 'connect'] }] });
/* Tennessee grade 6 */
add('HT6', { early: ['HL4.farming', { links: ['mesoland', 'egyptland', 'mesolife'] }], mesoland: ['HL4.meso', { links: ['mesolife', 'early', 'egyptland'] }],
  mesolife: ['H7.rivers', { links: ['mesoland', 'egyptland', 'india'] }], egyptland: ['HL4.egypt', { links: ['egyptlife', 'early', 'mesoland'] }],
  egyptlife: ['HL4.tombs', { links: ['egyptland', 'judaism', 'mesolife'] }], india: ['HL4.india', { links: ['indiafaith', 'silk', 'mesolife'] }],
  confucius: ['HL4.china', { links: ['chinarule', 'silk', 'indiafaith'] }], silk: ['HL4.silk', { links: ['confucius', 'empire', 'indiafaith'] }],
  greece: ['HL4.citystates', { links: ['greekwars', 'greeklife', 'republic'] }], greeklife: ['HL4.greeks', { links: ['greece', 'greekwars', 'republic'] }],
  republic: ['HL4.rome', { links: ['empire', 'builders', 'greece'] }], empire: ['HL4.empire', { links: ['republic', 'builders', 'christianity'] }] });
/* Tennessee grade 7 */
add('HT7', { byzantium: ['HN8.byzantium', { links: ['islam', 'scholars', 'church'] }], islam: ['HL5.islam', { links: ['scholars', 'goldsalt', 'crusades'] }],
  goldsalt: ['HL5.africa', { links: ['griots', 'islam', 'explorers'] }], feudal: ['HL5.feudal', { links: ['church', 'crusades', 'japan'] }],
  plague: ['HL5.crises', { links: ['mongols', 'feudal', 'renaissance'] }], renaissance: ['HL5.renaissance', { links: ['reformation', 'science', 'scholars'] }],
  science: ['HL5.science', { links: ['renaissance', 'reformation', 'explorers'] }], nations: ['HL5.nations', { links: ['empires', 'conquest', 'explorers'] }],
  empires: ['HL5.aztec', { links: ['nations', 'conquest', 'explorers'] }], explorers: ['HL5.explore', { links: ['conquest', 'colonies', 'science'] }],
  conquest: ['HL5.contact', { links: ['explorers', 'empires', 'colonies'] }] });
/* Tennessee grade 8 */
add('HT8', { first: ['HL6.first', { links: ['regions', 'empires', 'french'] }], regions: ['HL6.regions', { links: ['first', 'empires', 'cotton'] }],
  french: ['HM8.french', { links: ['protest', 'empires', 'declare'] }], protest: ['HM8.acts', { links: ['french', 'declare', 'war'] }],
  declare: ['HM8.declare', { links: ['protest', 'war', 'principles'] }], war: ['HM8.revwar', { links: ['declare', 'articles', 'protest'] }],
  convention: ['HM8.convention', { links: ['articles', 'principles', 'slavery'] }], principles: ['HM8.constitution', { links: ['convention', 'presidents', 'recon'] }],
  presidents: ['HM8.presidents', { links: ['principles', 'jefferson', 'statehood'] }], jefferson: ['HM8.louisiana', { links: ['presidents', 'war1812', 'destiny'] }],
  war1812: ['HM8.war1812', { links: ['jefferson', 'jackson', 'growth'] }], industry: ['HM8.immigrants', { links: ['growth', 'reform', 'cotton'] }],
  growth: ['HM8.growth', { links: ['industry', 'cotton', 'trails'] }], reform: ['HM8.reform', { links: ['slavery', 'industry', 'freedom'] }],
  jackson: ['HM8.jackson', { links: ['removal', 'war1812', 'statehood'] }], freedom: ['HM8.freedom', { links: ['battles', 'recon', 'slavery'] }],
  recon: ['HM8.recon', { links: ['tnrecon', 'freed', 'freedom'] }], freed: ['HM8.denied', { links: ['recon', 'tnrecon', 'freedom'] }] });
/* Virginia grade 7 */
add('HV7', { execjud: ['V8.branches', { links: ['congress', 'federal', 'courts'] }], parties: ['V8.elections', { links: ['voting', 'media', 'civic'] }],
  media: ['V8.media', { links: ['civic', 'parties', 'voting'] }], systems: ['H7.systems', { links: ['market', 'choices', 'govecon'] }],
  market: ['H7.markets', { links: ['choices', 'rules', 'world'] }], banks: ['HD7.money', { links: ['finance', 'govecon', 'business'] }] });
/* Wisconsin grade 4 */
add('HW4', { market: ['HI5.price', { links: ['trade', 'choices', 'money'] }], sources: ['HD4.sources', { links: ['views', 'change', 'causes'] }] });
/* Wisconsin grade 8 */
add('HW8', { market: ['H7.markets', { links: ['choices', 'trade', 'systems'] }], money: ['HD7.money', { links: ['measures', 'choices', 'taxes'] }],
  systems: ['H7.systems', { links: ['market', 'develop', 'choices'] }], environment: ['HD6.adapt', { links: ['places', 'maps', 'people'] }],
  sources: ['HD8.sources', { links: ['views', 'media', 'change'] }], rights: ['HV7.rights', { links: ['ideas', 'equal', 'citizen'] }],
  media: ['V8.media', { links: ['citizen', 'debate', 'sources'] }] });
})();
